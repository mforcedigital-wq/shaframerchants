/* Shafra ↔ Supabase bridge. Loads after index.html's inline script and overrides its
   storage/auth/upload functions. If supabase-config.js is empty, the site works as before. */
(function(){
  const cfg = window.SHAFRA_SUPABASE || {};
  if(!cfg.url || !cfg.anonKey || !window.supabase){ console.info('Supabase not configured — using browser storage'); return; }
  const sb = window.supabase.createClient(cfg.url, cfg.anonKey);
  const BUCKET = 'product-images';
  let isStaff = false, syncTimer = null, lastIds = new Set(), adminOrders = [];

  const fromRow = r => ({ id:Number(r.id), name:r.name, cat:r.cat, price:Number(r.price), old:Number(r.old_price||r.price),
    emoji:r.emoji||'📦', tag:r.tag||'', desc:r.description||'', stock:Number(r.stock), rating:Number(r.rating||4),
    image:r.image||'', images:Array.isArray(r.images)?r.images:[] });
  const toRow = p => ({ id:Number(p.id), name:p.name, cat:p.cat, price:Number(p.price), old_price:Number(p.old||p.price),
    emoji:p.emoji||'📦', tag:p.tag||'', description:p.desc||'', stock:Number(p.stock)||0, rating:Number(p.rating)||4,
    image:p.image||'', images:p.images||[], updated_at:new Date().toISOString() });

  async function loadProducts(){
    const { data, error } = await sb.from('products').select('*').order('id',{ascending:false});
    if(error){ console.warn('Supabase products load failed', error.message); return; }
    if(data.length){
      products = data.map(fromRow).map(p=>window.fixCategory?window.fixCategory(p):p); lastIds = new Set(products.map(p=>p.id));
      try{ localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products)); }catch{}
      renderProducts(); renderFeatured(); if(isStaff) renderAdminTable();
    }
  }

  async function uploadDataUrl(dataUrl, name){
    const blob = await (await fetch(dataUrl)).blob();
    const ext = blob.type.includes('webp') ? 'webp' : 'jpg';
    const path = `${Date.now()}-${Math.random().toString(36).slice(2,8)}-${name}.${ext}`;
    const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: blob.type, cacheControl:'31536000' });
    if(error) throw error;
    return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  // ---- Products: any admin save/delete/import calls persistProducts(), so sync from there
  const origPersist = persistProducts;
  window.persistProducts = function(){
    const ok = origPersist();
    if(isStaff){ clearTimeout(syncTimer); syncTimer = setTimeout(syncProducts, 400); }
    return ok;
  };
  async function syncProducts(){
    const snapshot = products.slice();
    const { error } = await sb.from('products').upsert(snapshot.map(toRow));
    if(error){ toast('Supabase save failed: '+error.message); return; }
    const keep = new Set(snapshot.map(p=>p.id));
    const gone = [...lastIds].filter(id=>!keep.has(id));
    if(gone.length){ const r = await sb.from('products').delete().in('id', gone); if(r.error){ toast('Delete failed: '+r.error.message); return; } }
    lastIds = keep; toast('Saved to Supabase ✓');
  }

  // ---- Images → Supabase Storage (replaces imgBB)
  window.isCdnConfigured = () => isStaff;
  window.processProductImage = async function(file){
    const c = await compressImageFile(file);
    try{
      const base = (file.name||'product').replace(/\.[^.]+$/,'').replace(/[^a-z0-9_-]/gi,'-').slice(0,40);
      return { src: await uploadDataUrl(c.dataUrl, base), via:'cdn', bytes:c.bytes };
    }catch(e){ toast('Upload failed: '+e.message+' — kept locally'); return { src:c.dataUrl, via:'local', bytes:c.bytes }; }
  };

  // ---- Admin login via Supabase Auth (username box = email)
  window.attemptLogin = async function(){
    const email = (document.getElementById('loginUser')?.value||'').trim();
    const pass = document.getElementById('loginPass')?.value||'';
    const err = document.getElementById('loginError');
    if(!email||!pass){ if(err) err.textContent='Enter your email and password.'; return; }
    const { data, error } = await sb.auth.signInWithPassword({ email, password: pass });
    if(error){ if(err) err.textContent='Login failed: '+error.message; return; }
    const { data: prof } = await sb.from('admin_users').select('role').eq('user_id', data.user.id).maybeSingle();
    if(!prof){ await sb.auth.signOut(); if(err) err.textContent='This account is not authorised for admin.'; return; }
    isStaff = true; setSessionUser({ username: email, role: prof.role });
    closeModal('loginModal'); toast('Welcome, '+email); openAdminDashboard(); loadOrders(); maybeOfferSeed();
  };
  const origLogout = logoutAdmin;
  window.logoutAdmin = function(){ isStaff=false; sb.auth.signOut(); origLogout(); };

  // ---- Orders: customers → place_order RPC; staff read them back
  const origWA = placeOrderWithWhatsApp;
  window.placeOrderWithWhatsApp = function(a){
    origWA(a);
    sb.rpc('place_order', { o:{ name:a.name, phone:a.phone, location:a.loc, items:a.itemSummary, orderItems:a.orderItems,
      subtotal:a.subtotal, total:a.total, payment:'WhatsApp' } }).then(r=>{ if(r.error) console.warn('order save failed', r.error.message); });
  };
  // M-Pesa orders: saved as "awaiting_payment" (stock is NOT reduced until staff mark them paid,
  // because the browser can't be trusted to say a payment succeeded).
  const origMpesa = placeOrderWithMpesa;
  window.placeOrderWithMpesa = async function(a){
    const before = orderHistory[0] && orderHistory[0].id;
    await origMpesa(a);
    const o = orderHistory[0];
    if(o && o.id !== before && o.orderRef){
      sb.rpc('place_order', { o:{ name:o.name, phone:o.phone, location:o.location, items:o.items, orderItems:o.orderItems,
        subtotal:o.subtotal, total:o.total, payment:'M-Pesa STK', orderRef:String(o.orderRef),
        status:'awaiting_payment', reduceStock:false } }).then(r=>{ if(r.error) console.warn('M-Pesa order save failed', r.error.message); });
    }
  };

  async function loadOrders(){
    const { data, error } = await sb.from('orders').select('*').order('created_at',{ascending:false}).limit(200);
    if(!error){ adminOrders = data; window.__shafraAdminOrders = data; renderOrderTable(); }
  }
  window.setOrderStatus = async function(id, status){
    const { error } = await sb.from('orders').update({ status }).eq('id', id);
    if(error){ toast('Update failed: '+error.message); return; }
    toast('Order marked '+status.replace('_',' ')); loadOrders(); if(status==='paid') loadProducts();
  };
  const origRenderOrders = renderOrderTable;
  window.renderOrderTable = function(){
    const tbody = document.getElementById('orderRows'); if(!tbody) return;
    if(!isStaff) return origRenderOrders();
    if(!adminOrders.length){ tbody.innerHTML='<tr><td colspan="5" style="text-align:center;color:var(--muted)">No orders yet.</td></tr>'; return; }
    tbody.innerHTML = adminOrders.map(o=>{
      const btns = o.status==='awaiting_payment' ? `<button class="filter" onclick="setOrderStatus('${o.id}','paid')">Mark paid</button> <button class="filter" onclick="setOrderStatus('${o.id}','cancelled')">Cancel</button>`
        : (o.status==='new'||o.status==='paid') ? `<button class="filter" onclick="setOrderStatus('${o.id}','completed')">Complete</button>` : '';
      const paidNow = (o.status==='paid'||o.status==='completed');
      const pr = `<button class="filter" onclick="printOrder('${o.id}')">${paidNow?'Print receipt':'Print order'}</button>`;
      return `<tr><td>${escapeHtml(new Date(o.created_at).toLocaleString('en-KE'))}</td><td>${escapeHtml(o.customer_name)}<br><small style="color:var(--muted)">${escapeHtml(o.phone)} · ${escapeHtml(o.location)}</small></td><td style="max-width:220px">${escapeHtml(o.items_summary)}</td><td>${money(o.total)}</td><td>${escapeHtml(o.payment)}<br><small><b>${escapeHtml(String(o.status).replace('_',' '))}</b>${o.order_ref?' · '+escapeHtml(o.order_ref):''}</small><div style="margin-top:6px">${btns} ${pr}</div></td></tr>`;
    }).join('');
  };

  // Change own password (username/email changes are done in Supabase)
  window.changeMyAccount = async function(){
    const sess = getSessionUser(); if(!sess){ toast('Sign in first'); return; }
    const cur = document.getElementById('myCurrentPass')?.value||'', n1 = document.getElementById('myNewPass')?.value||'', n2 = document.getElementById('myNewPass2')?.value||'';
    const st = isStrongPassword(n1); if(!st.ok){ alert(st.msg); return; }
    if(n1!==n2){ alert('Passwords do not match.'); return; }
    const chk = await sb.auth.signInWithPassword({ email:sess.username, password:cur });
    if(chk.error){ alert('Current password is incorrect.'); return; }
    const { error } = await sb.auth.updateUser({ password:n1 });
    if(error){ alert(error.message); return; }
    ['myCurrentPass','myNewPass','myNewPass2'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
    toast('Password updated');
  };
  document.getElementById('myNewUsername')?.closest('.field')?.remove();
  window.clearOrderHistory = function(){ toast('Orders are stored in Supabase — delete them in the dashboard if needed'); };

  // ---- One-click upload of the current catalogue (incl. base64 photos → Storage)
  async function maybeOfferSeed(){
    const { count } = await sb.from('products').select('*',{count:'exact',head:true});
    if(count===0 && confirm('Supabase has no products yet. Upload the current catalogue ('+products.length+' items) now?')) window.uploadCatalogueToSupabase();
  }
  window.uploadCatalogueToSupabase = async function(){
    if(!isStaff){ toast('Log in to admin first'); return; }
    toast('Uploading catalogue…');
    for(const p of products){
      try{
        if(p.image && p.image.startsWith('data:')) p.image = await uploadDataUrl(p.image, 'p'+p.id);
        p.images = await Promise.all((p.images||[]).map(u=>u&&u.startsWith('data:')?uploadDataUrl(u,'p'+p.id):u));
      }catch(e){ console.warn('image upload failed for', p.id, e.message); }
    }
    origPersist(); await syncProducts(); renderProducts(); renderAdminTable();
  };

  // Restore session on reload, then load live products for everyone
  sb.auth.getSession().then(async ({data})=>{
    if(data.session){
      const { data: prof } = await sb.from('admin_users').select('role').eq('user_id', data.session.user.id).maybeSingle();
      if(prof){ isStaff = true; setSessionUser({ username:data.session.user.email, role:prof.role }); }
    }
    loadProducts();
  });
})();
