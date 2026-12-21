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
