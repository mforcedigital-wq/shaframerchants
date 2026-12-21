/* Shafra enhancements: floating checkout bar, smart suggestions, analytics + retargeting, SEO helpers.
   Loads after app.js. Safe to edit on its own. Tracking IDs live in tracking-config.js. */
(function(){
  const T = window.SHAFRA_TRACKING || {}, SITE = location.origin, $ = s => document.querySelector(s);
  const ready = f => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f();
  const wrap = (name, fn) => { const o = window[name]; if (typeof o !== 'function') return;
    window[name] = function(){ try{ fn.apply(this, arguments); }catch(e){} return o.apply(this, arguments); }; };

  /* ---------- Similar products ---------- */
  const kw = p => new Set((p.name||'').toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3));
  window.similarProducts = function(basis, n, exclude){
    const ex = new Set(exclude||[]), bk = basis.map(b => ({ b, k: kw(b) }));
    return products.filter(c => !ex.has(c.id) && Number(c.stock) > 0).map(c => {
      const ck = kw(c); let s = 0;
      bk.forEach(({b,k}) => { if(c.cat === b.cat) s += 2; k.forEach(w => { if(ck.has(w)) s += 3; });
        const r = c.price / (b.price || 1); if(r > .4 && r < 2.5) s += 1; });
      return { c, s };
    }).filter(x => x.s >= 2).sort((a,b) => b.s - a.s || (b.c.rating||0) - (a.c.rating||0)).slice(0, n).map(x => x.c);
  };

  /* ---------- Floating checkout bar ---------- */
  const bar = document.createElement('div');
  bar.id = 'cartBar'; bar.setAttribute('role','region'); bar.setAttribute('aria-label','Cart summary');
  bar.innerHTML = '<button class="cb-view" onclick="openCart()"><span id="cbText"></span></button><button class="cb-go" onclick="openCheckout()">Checkout →</button>';
  document.body.appendChild(bar);
  function updateBar(bump){
    const n = Object.values(cart).reduce((a,b) => a+b, 0);
    bar.classList.toggle('show', n > 0); document.body.classList.toggle('has-cartbar', n > 0);
    if(n > 0) $('#cbText').textContent = '🛒 ' + n + ' item' + (n > 1 ? 's' : '') + ' · ' + money(cartSubtotal());
    if(bump){ bar.classList.remove('bump'); void bar.offsetWidth; bar.classList.add('bump'); }
  }
  wrap('updateCartUI', () => setTimeout(updateBar, 0));

  /* ---------- "Customers also buy" inside the cart ---------- */
  function renderSuggest(){
    let s = $('#cartSuggest');
    if(!s){ const it = $('#cartItems'); if(!it) return; s = document.createElement('div'); s.id = 'cartSuggest'; it.insertAdjacentElement('afterend', s); }
    const inCart = products.filter(p => cart[p.id]);
    const list = inCart.length ? similarProducts(inCart, 3, inCart.map(p => p.id)) : [];
    s.innerHTML = list.length ? '<h4>Customers also buy</h4>' + list.map(p =>
      '<div class="sg-item"><div class="sg-name">' + escapeHtml(p.name) + '<small>' + money(p.price) + '</small></div>' +
      '<button class="filter" onclick="addToCart(' + p.id + ');renderCart()">+ Add</button></div>').join('') : '';
  }
  const _rc = window.renderCart; window.renderCart = function(){ _rc.apply(this, arguments); renderSuggest(); };

  /* ---------- Analytics (GA4, Google Ads, Meta Pixel) — only after consent ---------- */
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  let loaded = false;
  function loadTags(){
    if(loaded) return; loaded = true;
    if(T.ga4 || T.googleAds){
      const s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + (T.ga4 || T.googleAds); document.head.appendChild(s);
      gtag('js', new Date()); if(T.ga4) gtag('config', T.ga4); if(T.googleAds) gtag('config', T.googleAds);
    }
    if(T.metaPixel){
      (function(f,b,e,v,n,t,s){ if(f.fbq) return; n = f.fbq = function(){ n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if(!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', T.metaPixel); fbq('track', 'PageView');
    }
  }
  const item = (p, q) => ({ item_id: String(p.id), item_name: p.name, item_category: p.cat, price: Number(p.price), quantity: q || 1 });
  const cartItems = () => products.filter(p => cart[p.id]).map(p => item(p, cart[p.id]));
  function track(name, items, value, extra){
    if(!loaded) return; extra = extra || {};
    if(T.ga4 || T.googleAds) gtag('event', name, Object.assign({ currency: 'KES', value: value || 0, items: items || [] }, extra));
    const fb = { view_item:'ViewContent', add_to_cart:'AddToCart', begin_checkout:'InitiateCheckout', generate_lead:'Lead', purchase:'Purchase', search:'Search' }[name];
    if(window.fbq && fb) fbq('track', fb, Object.assign({ content_ids: (items||[]).map(i => i.item_id), content_type: 'product', currency: 'KES', value: value || 0 }, extra.search_term ? { search_string: extra.search_term } : {}));
    if(name === 'purchase' && T.googleAds && T.adsConversionLabel) gtag('event', 'conversion', { send_to: T.googleAds + '/' + T.adsConversionLabel, value: value || 0, currency: 'KES', transaction_id: extra.transaction_id });
  }
  wrap('addToCart', id => { const p = products.find(x => x.id === id); if(p && Number(p.stock) > 0){ track('add_to_cart', [item(p)], p.price); setTimeout(() => updateBar(true), 0); } });
  wrap('openCheckout', () => { if(Object.keys(cart).length) track('begin_checkout', cartItems(), cartSubtotal()); });
  wrap('productEnquiry', id => { const p = products.find(x => x.id === id); if(p) track('generate_lead', [item(p)], p.price, { method: 'whatsapp_enquiry' }); });
  ['placeOrderWithWhatsApp','placeOrderWithMpesa'].forEach(n => wrap(n, a => track('purchase', cartItems(), a && a.total, { transaction_id: 'SH' + Date.now(), payment_type: n.indexOf('Mpesa') > -1 ? 'mpesa' : 'whatsapp' })));
  ready(() => { const si = $('#searchInput'), tm = { t: 0 };
    if(si) si.addEventListener('input', () => { clearTimeout(tm.t); tm.t = setTimeout(() => { const v = si.value.trim(); if(v.length > 2) track('search', [], 0, { search_term: v }); }, 1200); }); });

  /* ---------- Consent banner (Kenya Data Protection Act friendly) ---------- */
  function consentInit(){
    if(!(T.ga4 || T.googleAds || T.metaPixel)) return;
    const c = localStorage.getItem('shafra_consent');
    if(T.consentRequired === false || c === 'yes'){ loadTags(); return; }
    if(c === 'no') return;
    const b = document.createElement('div'); b.id = 'consentBar';
    b.innerHTML = '<span>We use cookies to measure visits and show relevant offers. OK?</span><button id="cYes">Accept</button><button id="cNo">Decline</button>';
    document.body.appendChild(b);
    $('#cYes').onclick = () => { localStorage.setItem('shafra_consent', 'yes'); b.remove(); loadTags(); };
    $('#cNo').onclick = () => { localStorage.setItem('shafra_consent', 'no'); b.remove(); };
  }

  /* ---------- SEO: product deep links, titles, Product schema ---------- */
  const baseTitle = document.title;
  wrap('openDetail', id => { const p = products.find(x => x.id === id); if(!p) return;
    try{ history.replaceState(null, '', '?p=' + id); }catch(e){}
    document.title = p.name + ' – KSh ' + Number(p.price).toLocaleString('en-KE') + ' | Shafra Merchants';
    track('view_item', [item(p)], p.price); });
  wrap('closeModal', id => { if(id === 'detailModal'){ try{ history.replaceState(null, '', location.pathname); }catch(e){} document.title = baseTitle; } });
  function ldProducts(){
    let s = $('#ld-products');
    if(!s){ s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'ld-products'; document.head.appendChild(s); }
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: products.slice(0, 100).map((p, i) => {
      const r = reviews[p.id] || [], o = { '@type': 'Product', name: p.name, sku: String(p.id), category: p.cat, description: p.desc || p.name,
        brand: { '@type': 'Brand', name: 'Shafra Merchants' },
        offers: { '@type': 'Offer', url: SITE + '/?p=' + p.id, priceCurrency: 'KES', price: Number(p.price),
          availability: 'https://schema.org/' + (Number(p.stock) > 0 ? 'InStock' : 'OutOfStock'), itemCondition: 'https://schema.org/NewCondition' } };
      if(/^https?:/.test(p.image || '')) o.image = p.image;
      if(r.length) o.aggregateRating = { '@type': 'AggregateRating', ratingValue: getRealAvg(p).toFixed(1), reviewCount: r.length };
      return { '@type': 'ListItem', position: i + 1, item: o };
    }) });
  }
  let ldT; wrap('renderProducts', () => { clearTimeout(ldT); ldT = setTimeout(ldProducts, 800); });

  ready(() => {
    updateBar(); ldProducts(); consentInit();
    const m = location.search.match(/[?&]p=(\d+)/);
    if(m){ let tries = 0; const go = () => { if(products.find(x => x.id === Number(m[1]))) openDetail(Number(m[1])); else if(++tries < 4) setTimeout(go, 1500); }; go(); }
  });
})();

/* ================= Print order / receipt (staff, from Orders tab) ================= */
(function(){
  const esc = s => escapeHtml(String(s == null ? '' : s));
  function norm(o){
    let items = o.order_items || o.orderItems;
    if(typeof items === 'string'){ try{ items = JSON.parse(items); }catch(e){ items = null; } }
    items = Array.isArray(items) ? items.map(i => ({ name: i.name || i.item_name || 'Item', qty: Number(i.qty || i.quantity || 1), price: Number(i.price || i.unit_price || 0) })) : [];
    const total = Number(o.total || 0);
    const sub = o.subtotal != null && o.subtotal !== '' ? Number(o.subtotal) : (items.length ? items.reduce((a,i) => a + i.qty * i.price, 0) : total);
    return { ref: o.order_ref || o.orderRef || String(o.id).slice(-8).toUpperCase(),
      date: o.created_at ? new Date(o.created_at).toLocaleString('en-KE') : (o.date || new Date().toLocaleString('en-KE')),
      name: o.customer_name || o.name || '', phone: o.phone || '', loc: o.location || '', items, summary: o.items_summary || o.items || '',
      sub, total, coupon: o.coupon || '', pay: o.payment || '', status: String(o.status || '').toLowerCase(), mp: o.mpesa_receipt || o.mpesaReceipt || '' };
  }
  function docHtml(d){
    const paid = d.status === 'paid' || d.status === 'completed';
    const stamp = paid ? 'PAID' : (d.status === 'awaiting_payment' ? 'AWAITING PAYMENT' : 'ORDER RECEIVED');
    const title = paid ? 'Payment Receipt' : 'Order Confirmation';
    const no = 'SH-' + esc(d.ref);
    const rows = d.items.length ? d.items.map((i, n) => '<tr><td>' + (n + 1) + '</td><td>' + esc(i.name) + '</td><td class="r">' + i.qty + '</td><td class="r">' + money(i.price) + '</td><td class="r">' + money(i.qty * i.price) + '</td></tr>').join('')
      : '<tr><td>1</td><td colspan="4">' + esc(d.summary).replace(/\n/g, '<br>') + '</td></tr>';
    const adj = Math.round((d.total - d.sub) * 100) / 100;
    let tot = '';
    if(d.items.length){
      tot += '<tr><td>Subtotal</td><td>' + money(d.sub) + '</td></tr>';
      if(adj > 0) tot += '<tr><td>Delivery &amp; other charges</td><td>' + money(adj) + '</td></tr>';
      if(adj < 0) tot += '<tr><td>Discount' + (d.coupon ? ' (' + esc(d.coupon) + ')' : '') + '</td><td>&minus;' + money(-adj) + '</td></tr>';
    }
    tot += '<tr class="grand"><td>' + (paid ? 'Amount paid' : 'Total due') + '</td><td>' + money(d.total) + '</td></tr>';
    const note = paid ? 'Thank you for shopping with Shafra Merchants Ltd. Please keep this receipt as proof of payment.'
      : 'Thank you for your order. Payment is still pending; we will confirm availability, delivery cost and payment details with you.';
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + title + ' ' + no + ' - ' + esc(d.name) + '</title><style>' +
      '@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#1b1b1b;font-size:13px;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:4px solid #06452b;padding-bottom:14px}.brand{display:flex;gap:12px;align-items:center}.brand img{width:54px;height:54px;object-fit:contain}' +
      '.brand h1{margin:0;font-size:20px;color:#06452b;letter-spacing:.3px}.brand p{margin:3px 0 0;color:#555;font-size:11.5px;line-height:1.5}' +
      '.doc{text-align:right}.doc h2{margin:0;font-size:20px;color:#06452b}.doc p{margin:4px 0 0;font-size:12px;line-height:1.55}' +
      '.stamp{display:inline-block;margin-top:8px;border:2px solid ' + (paid ? '#1a8a4a' : '#c77700') + ';color:' + (paid ? '#1a8a4a' : '#c77700') + ';padding:3px 12px;border-radius:6px;font-weight:800;letter-spacing:1px;transform:rotate(-3deg)}' +
      '.cols{display:flex;gap:30px;margin:18px 0}.cols div{flex:1}.cols h3{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#06452b}.cols p{margin:0;line-height:1.6}' +
      'table{width:100%;border-collapse:collapse}.items th{background:#06452b;color:#fff;text-align:left;padding:9px 8px;font-size:12px}.items td{padding:9px 8px;border-bottom:1px solid #e3e3e3;vertical-align:top}.items tr:nth-child(even) td{background:#fafafa}.r{text-align:right}th.r{text-align:right}' +
      '.tot{width:290px;margin:14px 0 0 auto}.tot td{padding:6px 8px}.tot td:last-child{text-align:right}.tot .grand td{font-size:16px;font-weight:800;color:#06452b;border-top:2px solid #06452b;padding-top:10px}' +
      '.foot{margin-top:30px;padding-top:12px;border-top:1px solid #ddd;color:#555;font-size:11.5px;line-height:1.6}.foot b{color:#06452b}' +
      '</style></head><body><div class="top"><div class="brand"><img src="' + location.origin + '/shafra-logo.svg" alt=""><div><h1>SHAFRA MERCHANTS LTD</h1><p>Hardware &bull; Tools &bull; Home Improvement<br>Nairobi, Kenya &bull; +254 716 546 479<br>shaframerchantsltd@gmail.com</p></div></div>' +
      '<div class="doc"><h2>' + title.toUpperCase() + '</h2><p>No: <b>' + no + '</b><br>Date: ' + esc(d.date) + '</p><span class="stamp">' + stamp + '</span></div></div>' +
      '<div class="cols"><div><h3>Customer</h3><p><b>' + esc(d.name) + '</b><br>' + esc(d.phone) + '</p></div><div><h3>Delivery / pickup location</h3><p>' + esc(d.loc || '—') + '</p></div>' +
      '<div><h3>Payment</h3><p>' + esc(d.pay || '—') + (d.mp ? '<br>M-Pesa ref: ' + esc(d.mp) : '') + '<br>Status: ' + stamp.charAt(0) + stamp.slice(1).toLowerCase() + '</p></div></div>' +
      '<table class="items"><thead><tr><th style="width:30px">#</th><th>Item</th><th class="r" style="width:50px">Qty</th><th class="r" style="width:90px">Unit price</th><th class="r" style="width:100px">Amount</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<table class="tot">' + tot + '</table>' +
      '<div class="foot"><p><b>' + note + '</b></p><p>All amounts are in Kenya Shillings (KSh). Questions about this order? WhatsApp +254 716 546 479 and quote <b>' + no + '</b>.</p><p>Generated on ' + new Date().toLocaleString('en-KE') + '.</p></div></body></html>';
  }
  window.printOrder = function(key){
    const list = (window.__shafraAdminOrders || []).concat(typeof orderHistory !== 'undefined' ? orderHistory : []);
    const o = list.find(x => String(x.id) === String(key));
    if(!o){ toast('Order not found'); return; }
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(f);
    const d = f.contentWindow.document; d.open(); d.write(docHtml(norm(o))); d.close();
    setTimeout(() => { try{ f.contentWindow.focus(); f.contentWindow.print(); }catch(e){ toast('Could not open the print window'); } }, 600);
    setTimeout(() => f.remove(), 120000);
  };
})();

/* ================= Welcome pop-up for first-time visitors ================= */
(function(){
  const W = window.SHAFRA_WELCOME || {}, KEY = 'shafra_welcomed';
  let seen = false; try{ seen = !!localStorage.getItem(KEY); }catch(e){}
  if(seen || W.enabled === false) return;
  try{ if(typeof orderHistory !== 'undefined' && orderHistory.length) return; }catch(e){}
  let shown = false;
  function show(){
    if(shown) return; shown = true; try{ localStorage.setItem(KEY, '1'); }catch(e){}
    removeEventListener('scroll', onScroll);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, SECS = 10;
    const wrap = document.createElement('div'); wrap.id = 'welcomeWrap'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-label', 'Welcome');
    const cols = ['#f5a623', '#06452b', '#e5484d', '#3b82f6', '#a855f7', '#22c55e'];
    let conf = ''; if(!reduce) for(let i = 0; i < 22; i++){ const a = Math.random() * 360, d = 90 + Math.random() * 110;
      conf += '<i style="--x:' + Math.round(Math.cos(a * Math.PI / 180) * d) + 'px;--y:' + Math.round(Math.sin(a * Math.PI / 180) * d - 40) + 'px;--c:' + cols[i % cols.length] + ';--r:' + Math.round(Math.random() * 540) + 'deg;--dl:' + (Math.random() * .25).toFixed(2) + 's"></i>'; }
    const offer = W.offer ? '<div class="wl-offer">' + escapeHtml(W.offer) + (W.code ? ' <button class="wl-code" id="wlCode">' + escapeHtml(W.code) + '</button>' : '') + '</div>' : '';
    wrap.innerHTML = '<div class="wl-card"><div class="wl-conf">' + conf + '</div><button class="wl-x" id="wlX" aria-label="Close">×</button>' +
      '<svg class="wl-ico" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#f5a623"/><path d="M19 33l9 9 17-19" fill="none" stroke="#06452b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<h3>Congratulations &amp; Karibu!</h3><p class="wl-sub">You&rsquo;re a new visitor at <b>Shafra Merchants</b>. Quality hardware, clear prices, delivered across Kenya.</p>' +
      '<ul class="wl-list"><li>Order in minutes on WhatsApp or M-Pesa</li><li>Delivery to Nairobi &amp; nationwide</li><li>Tap <b>Add to cart</b> and checkout from the green bar</li></ul>' + offer +
      '<button class="wl-go" id="wlGo">Start shopping</button><div class="wl-bar"><span style="animation-duration:' + SECS + 's"></span></div></div>';
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('in'));
    let t = setTimeout(close, SECS * 1000);
    function close(){ clearTimeout(t); wrap.classList.remove('in'); wrap.classList.add('out'); setTimeout(() => wrap.remove(), 450); }
    document.getElementById('wlX').onclick = close;
    document.getElementById('wlGo').onclick = () => { close(); const el = document.getElementById('featured') || document.getElementById('products'); if(el) el.scrollIntoView({ behavior: 'smooth' }); };
    const c = document.getElementById('wlCode'); if(c) c.onclick = () => { try{ navigator.clipboard.writeText(W.code); toast('Code copied'); }catch(e){} };
  }
  function onScroll(){ if(scrollY > 280) show(); }
  addEventListener('scroll', onScroll, { passive: true });
  setTimeout(show, 25000);
})();

/* ================= Tidy product descriptions (works for every product) =================
   Understands: "Key Features: • a • b", one-per-line lists, "Title – explanation", "Label: value" specs,
   and long plain paragraphs (split into an intro + bullet points). */
(function(){
  const esc = s => escapeHtml(String(s == null ? '' : s));
  const SHOW = 5;
  window.formatDesc = function(raw){
    let src = String(raw || '').trim();
    if(!src) return '<p>Contact us for more details.</p>';
    // headings glued into a sentence, and inline bullets -> separate lines
    src = src.replace(/(\S+)\s+(key features|features|specifications|specs|includes|package includes|benefits)\s*:?\s+(?=[A-Z•●▪◦·\-*])/i, (m, a, b) => /^key$/i.test(a) ? m : a + '\n' + b + ':\n');
    src = src.replace(/\s*[•●▪◦·]\s*/g, '\n• ');
    let lines = src.split(/\r?\n+/);
    lines = lines.flatMap(l => l.split(/(?<=[.!?])\s+(?=[A-Z0-9])/));
    const secs = [{ h: '', items: [] }];
    let cur = secs[0];
    lines.forEach(line => {
      line = line.trim(); if(!line) return;
      const bul = /^([•\-*●▪◦·]\s*)/.test(line); line = line.replace(/^([•\-*●▪◦·]\s*)/, '').trim(); if(!line) return;
      const hd = line.match(/^([A-Za-z][A-Za-z &\/]{2,34}):$/);
      if(hd){ cur = { h: hd[1].trim(), items: [] }; secs.push(cur); return; }
      let t = '', x = line, m, spec = false;
      if((m = line.match(/^(.{2,60}?)\s+[–—]\s+(.+)$/)) || (m = line.match(/^(.{2,40}?)\s+-\s+(.+)$/))){ t = m[1].trim(); x = m[2].trim(); }
      else if((m = line.match(/^([A-Za-z][A-Za-z0-9 \/().]{1,28}):\s+(.{1,120})$/)) && !/[.!?]$/.test(m[1])){ t = m[1].trim(); x = m[2].trim(); spec = true; }
      if(!cur.h && (bul || t)){ cur = { h: spec ? 'Specifications' : 'Key features', items: [] }; secs.push(cur); }
      cur.items.push({ t, x });
    });
    // tidy intro: remove a phrase repeated twice, e.g. "Hinges for doors, a pair Hinges for doors, a Pair"
    const intro = secs[0].items;
    if(intro.length){ const d = intro[0].x.match(/^(.{12,}?)[,\s]*\1[,\s]*$/i); if(d) intro[0].x = d[1]; }
    // a long plain paragraph: first sentence stays as intro, the rest become bullet points
    if(secs.length === 1 && intro.length >= 4){ secs.push({ h: 'Details', items: intro.splice(1) }); }
    const total = secs.reduce((a, s) => a + s.items.length, 0);
    if(total < 2 && !secs.some(s => s.h)) return '<p>' + esc(src.replace(/\n• /g, ' ')) + '</p>';
    const li = f => '<li><div>' + (f.t ? '<b>' + esc(f.t) + '</b>' : '') + '<span>' + esc(f.x) + '</span></div></li>';
    return secs.filter(s => s.items.length).map(s => {
      if(!s.h) return s.items.map(f => '<p>' + esc((f.t ? f.t + ' – ' : '') + f.x) + '</p>').join('');
      let h = '<h5>' + esc(s.h.charAt(0).toUpperCase() + s.h.slice(1)) + '</h5><ul class="pfeat">' + s.items.slice(0, SHOW).map(li).join('') + '</ul>';
      if(s.items.length > SHOW) h += '<details><summary>Show all ' + s.items.length + ' items</summary><ul class="pfeat">' + s.items.slice(SHOW).map(li).join('') + '</ul></details>';
      return h;
    }).join('');
  };
})();
