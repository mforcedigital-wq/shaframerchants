
const PRODUCTS_KEY='shafra_products_v8',CART_KEY='shafra_cart_v5',WISH_KEY='shafra_wish_v5',ORDERS_KEY='shafra_orders_v5',THEME_KEY='shafra_theme_v5',RECENT_KEY='shafra_recent_v5',REVIEWS_KEY='shafra_reviews_v5',COMPARE_KEY='shafra_compare_v5',ADMIN_SESSION='shafra_admin_v6',USERS_KEY='shafra_users_v1',MPESA_URL_KEY='shafra_mpesa_url_v1',CDN_CFG_KEY='shafra_cdn_cfg_v1';
const DEFAULT_PRODUCTS=[
  {id:1,name:'Metal Cutting Disc 115mm',cat:'Accessories',price:50,old:60,emoji:'⚙️',tag:'Popular',desc:'METAL CUTTING DISC  115*1.2*22.2  T41  BLACK / DOUBLE NETS. Code: A0100007',stock:50,rating:4.3,images:[]},
  {id:2,name:'Metal Cutting Disc 180mm',cat:'Accessories',price:85,old:95,emoji:'⚙️',tag:'Featured',desc:'METAL CUTTING DISC  180*1.6*22.2  T41  BLACK / DOUBLE NETS. Code: A0100017',stock:50,rating:4.3,images:[]},
  {id:3,name:'Metal Cutting Disc 230mm',cat:'Accessories',price:100,old:112,emoji:'⚙️',tag:'Value',desc:'METAL CUTTING DISC  230*2.0*22.2   T41  BLACK / DOUBLE NETS. Code: A0100018',stock:50,rating:4.4,images:[]},
  {id:4,name:'Metal Cutting Disc 355mm',cat:'Accessories',price:200,old:224,emoji:'⚙️',tag:'Hot pick',desc:'Metal cutting disc 355*3.0*25.4mm. Code: A0100024',stock:50,rating:4.1,images:[]},
  {id:5,name:'Metal Grinding Wheel 115mm',cat:'Accessories',price:75,old:84,emoji:'🔘',tag:'Essential',desc:'METAL GRINDING WHEEL 115*6*22.2 T27 BLACK. Code: A0200010',stock:50,rating:4.4,images:[]},
  {id:6,name:'Metal Grinding Wheel 180mm',cat:'Accessories',price:130,old:145,emoji:'🔘',tag:'Sale',desc:'METAL GRINDING WHEEL 180*6*22.2 T27 BLACK. Code: A0200028',stock:50,rating:4.2,images:[]},
  {id:7,name:'Metal Grinding Wheel 230mm',cat:'Accessories',price:215,old:240,emoji:'🔘',tag:'Popular',desc:'METAL GRINDING WHEEL 230*6*22.2 T27 BLACK. Code: A0200034',stock:50,rating:4.7,images:[]},
  {id:8,name:'Turbo Diamond Grinding Wheel 180mm',cat:'Accessories',price:1450,old:1624,emoji:'🔘',tag:'Featured',desc:'Turbo diamond grinding wheel 20mm 180*20*22.2. Code: B1000016',stock:20,rating:4.3,images:[]},
  {id:9,name:'Economic Diamond Saw Blade 115mm',cat:'Accessories',price:185,old:207,emoji:'💎',tag:'Value',desc:'SEGMENT DIAMOND ECONOMIC SAW BLADE 115MM. Code: B0100125',stock:50,rating:4.1,images:[]},
  {id:10,name:'Turbo Diamond Saw Blade 115mm',cat:'Accessories',price:270,old:302,emoji:'💎',tag:'Hot pick',desc:'TURBO DIAMOND SAW BLADE 115*1.8*22.2. Code: B0300002',stock:50,rating:4.6,images:[]},
  {id:11,name:'Segmented Diamond Saw Blade 115mm',cat:'Accessories',price:300,old:336,emoji:'💎',tag:'Essential',desc:'SEGEMENTED DIAMOND SAW BLADE  115*1.8*22.2. Code: B0100002',stock:50,rating:4.0,images:[]},
  {id:12,name:'Rim Diamond Saw Blade 115mm',cat:'Accessories',price:300,old:336,emoji:'💎',tag:'Sale',desc:'RIM DIAMOND SAW BLADE 115*1.8*22.2. Code: B0200002',stock:50,rating:4.7,images:[]},
  {id:13,name:'Diamond Glass Saw Blade 115mm',cat:'Accessories',price:450,old:504,emoji:'💎',tag:'Popular',desc:'DIAMOND GLASS SAW BLADE 115*15*22.2MM. Code: E0611115',stock:50,rating:4.1,images:[]},
  {id:14,name:'Economic Diamond Saw Blade 180mm',cat:'Accessories',price:455,old:509,emoji:'💎',tag:'Featured',desc:'SEGMENT DIAMOND ECONOMIC SAW BLADE 180MM. Code: B0100180',stock:50,rating:4.9,images:[]},
  {id:15,name:'Single Row Diamond Wheel 7mm',cat:'Accessories',price:550,old:616,emoji:'💎',tag:'Value',desc:'SINGLE ROW DIAMOND WHEEL 7MM. Code: B1000006',stock:20,rating:4.3,images:[]},
  {id:16,name:'Economic Diamond Saw Blade 230mm',cat:'Accessories',price:660,old:739,emoji:'💎',tag:'Hot pick',desc:'SEGMENT DIAMOND ECONOMIC SAW BLADE 230MM. Code: B0100230',stock:20,rating:4.7,images:[]},
  {id:17,name:'Segmented Diamond Saw Blade 180mm',cat:'Accessories',price:700,old:784,emoji:'💎',tag:'Essential',desc:'SEGEMENTED DIAMOND SAW BLADE  180*2.2*22.2. Code: B0100005',stock:20,rating:4.8,images:[]},
  {id:18,name:'Rim Diamond Saw Blade 180mm',cat:'Accessories',price:700,old:784,emoji:'💎',tag:'Sale',desc:'RIM DIAMOND SAW BLADE 180*2.2*22.2. Code: B0200005',stock:20,rating:4.9,images:[]},
  {id:19,name:'Fiber Disc 115mm P36',cat:'Accessories',price:35,old:45,emoji:'📀',tag:'Popular',desc:'115MM FIBER DISC P36. Code: F0500019',stock:50,rating:4.5,images:[]},
  {id:20,name:'Fiber Disc 115mm P80',cat:'Accessories',price:35,old:45,emoji:'📀',tag:'Featured',desc:'115MM FIBER DISC P80. Code: F0500023',stock:50,rating:4.4,images:[]},
  {id:21,name:'Fiber Disc 180mm P36',cat:'Accessories',price:65,old:72,emoji:'📀',tag:'Value',desc:'180MM FIBER DISC P36. Code: F0500067',stock:50,rating:4.9,images:[]},
  {id:22,name:'Fiber Disc 180mm P80',cat:'Accessories',price:65,old:72,emoji:'📀',tag:'Hot pick',desc:'180MM FIBER DISC P80. Code: F0500071',stock:50,rating:4.5,images:[]},
  {id:23,name:'Economic Flap Disc 115mm P36',cat:'Accessories',price:70,old:78,emoji:'📀',tag:'Essential',desc:'Economic Aluminium oxide flap disc P36 115mm. Code: F0400115',stock:50,rating:4.1,images:[]},
  {id:24,name:'Economic Flap Disc 115mm P80',cat:'Accessories',price:70,old:78,emoji:'📀',tag:'Sale',desc:'Economic aluminium oxide flap disc P80 115MM. Code: F0423115',stock:50,rating:4.8,images:[]},
  {id:25,name:'Flap Disc 115mm P40',cat:'Accessories',price:75,old:84,emoji:'📀',tag:'Popular',desc:'T27 ALUMINUM OXIDE FLAP DISC 115 (25*16*80) P40. Code: F0400006',stock:50,rating:4.9,images:[]},
  {id:26,name:'Flap Disc 115mm P100',cat:'Accessories',price:75,old:84,emoji:'📀',tag:'Featured',desc:'T27 ALUMINUM OXIDE FLAP DISC 115 (25*16*80) P100. Code: F0400009',stock:50,rating:4.9,images:[]},
  {id:27,name:'Economic Flap Disc 180mm P40',cat:'Accessories',price:140,old:156,emoji:'📀',tag:'Value',desc:'Economic aluminium oxide flap disc P40 180mm. Code: F0421180',stock:50,rating:4.7,images:[]},
  {id:28,name:'Economic Flap Disc 180mm P100',cat:'Accessories',price:140,old:156,emoji:'📀',tag:'Hot pick',desc:'Economic aluminium oxide flap disc P100 180mm. Code: F0424180',stock:50,rating:4.9,images:[]},
  {id:29,name:'Velcro Disc 115mm P40',cat:'Accessories',price:15,old:25,emoji:'📄',tag:'Essential',desc:'VELCRO DISC115MM P40. Code: F0600016',stock:50,rating:4.7,images:[]},
  {id:30,name:'Velcro Disc 115mm P80',cat:'Accessories',price:15,old:25,emoji:'📄',tag:'Sale',desc:'VELCRO DISC115MM P80. Code: F0600018',stock:50,rating:4.7,images:[]},
  {id:31,name:'Sandpaper',cat:'Accessories',price:25,old:35,emoji:'📄',tag:'Popular',desc:'SALI SAND PAPER (CP35) 60. Code: F0100001',stock:50,rating:4.1,images:[]},
  {id:32,name:'Sandpaper',cat:'Accessories',price:25,old:35,emoji:'📄',tag:'Featured',desc:'SALI SAND PAPER (CP35) 100. Code: F0100003',stock:50,rating:4.6,images:[]},
  {id:33,name:'Sandpaper',cat:'Accessories',price:25,old:35,emoji:'📄',tag:'Value',desc:'SALI SAND PAPER (CP35) 150. Code: F0100005',stock:50,rating:4.4,images:[]},
  {id:34,name:'Velcro Disc 180mm P36',cat:'Accessories',price:25,old:35,emoji:'📄',tag:'Hot pick',desc:'VELCRO DISC 180MM P36. Code: F0600057',stock:50,rating:4.9,images:[]},
  {id:35,name:'Twisted Wire Cup Brush',cat:'Accessories',price:250,old:280,emoji:'🧹',tag:'Essential',desc:'TWISTED WIRE CUP BRUSH COLOR BOX PACKING. Code: C0200002',stock:50,rating:4.6,images:[]},
  {id:36,name:'Twisted Wire Cup Brush',cat:'Accessories',price:300,old:336,emoji:'🧹',tag:'Sale',desc:'TWISTED WIRE CUP BRUSH COLOR BOX PACKING 4/100  M14*2. Code: C0200004',stock:50,rating:4.9,images:[]},
  {id:37,name:'Crimped Wire Cup Brush',cat:'Accessories',price:330,old:369,emoji:'🧹',tag:'Popular',desc:'CRIMPED CUP WIRE BRUSH COLOR BOX PACKING 4/100  M14*2. Code: C0100004',stock:50,rating:4.9,images:[]},
  {id:38,name:'Crimped Circular Wire Brush',cat:'Accessories',price:400,old:448,emoji:'🧹',tag:'Featured',desc:'CRIMPED CIRCULAR WIRE BRUSH 6/150. Code: C0300004',stock:50,rating:4.0,images:[]},
  {id:39,name:'Bi-Metal Hacksaw Blade 12"',cat:'Accessories',price:70,old:78,emoji:'🪚',tag:'Value',desc:'SALI BI-METAL HACK SAW BLADE 12" 18/24TPI. Code: S03030001',stock:50,rating:4.2,images:[]},
  {id:40,name:'Economy TCT Saw Blade 115mm 40T',cat:'Accessories',price:380,old:425,emoji:'🪚',tag:'Hot pick',desc:'Economy TCT Saw Blade for Wood 115*40T',stock:50,rating:4.6,images:[]},
  {id:41,name:'Economy TCT Saw Blade 180mm 40T',cat:'Accessories',price:670,old:750,emoji:'🪚',tag:'Essential',desc:'Economy TCT Saw Blade for Wood 180*40T',stock:20,rating:4.6,images:[]},
  {id:42,name:'Economy TCT Saw Blade 230mm 80T',cat:'Accessories',price:1300,old:1456,emoji:'🪚',tag:'Sale',desc:'Economy tct saw blade 230*1.6*80T. Code: E0101019',stock:20,rating:4.7,images:[]},
  {id:43,name:'Economy TCT Saw Blade 250mm 80T',cat:'Accessories',price:1700,old:1904,emoji:'🪚',tag:'Popular',desc:'Economy tct saw blade 250*1.8*80T. Code: E0101024',stock:20,rating:4.6,images:[]},
  {id:44,name:'Economy TCT Saw Blade 300mm 80T',cat:'Accessories',price:2700,old:3024,emoji:'🪚',tag:'Featured',desc:'Economy tct saw blade 300*2.2*80T. Code: E0101029',stock:20,rating:4.8,images:[]},
  {id:45,name:'KC Woodworking Saw Blade 10\" 40T',cat:'Accessories',price:4000,old:4480,emoji:'🪚',tag:'Value',desc:'KC WOODWORKING SAW BLADE 10*40TAA',stock:8,rating:4.7,images:[]},
  {id:46,name:'KC Woodworking Saw Blade 12mm 60T',cat:'Accessories',price:5000,old:5600,emoji:'🪚',tag:'Hot pick',desc:'KC WOODWORKING SAW BLADE12*60T',stock:8,rating:4.0,images:[]},
  {id:47,name:'Claw Hammer 0.25kg',cat:'Hand Tools',price:300,old:336,emoji:'🧰',tag:'Essential',desc:'CLAW HAMMER 0.25KG. Code: S10035025',stock:50,rating:4.6,images:[]},
  {id:49,name:'Electric Impact Drill 550W',cat:'Power Tools',price:2900,old:3248,emoji:'🔌',tag:'Popular',desc:'ELECTRIC IMPACT DRILL 550W. Code: P210138P',stock:20,rating:4.9,images:[]},
  {id:50,name:'Electric Impact Drill 710W',cat:'Power Tools',price:4500,old:5040,emoji:'🔌',tag:'Featured',desc:'ELECTRIC IMPACT DRILL 710W. Code: P212113A',stock:8,rating:4.0,images:[]},
  {id:51,name:'Cordless Drill Set 12V',cat:'Power Tools',price:5930,old:6641,emoji:'🔌',tag:'Value',desc:'CORDLESS DRILL SET 12V (2 BATTERIES). Code: R2128212F',stock:8,rating:4.7,images:[]},
  {id:52,name:'Rotary Hammer 850W',cat:'Power Tools',price:7500,old:8400,emoji:'🔌',tag:'Hot pick',desc:'ROTARY HAMMER 850W. Code: P220028A',stock:8,rating:4.9,images:[]},
  {id:53,name:'Cordless Combination Hammer',cat:'Power Tools',price:9800,old:10976,emoji:'🔌',tag:'Essential',desc:'CORDLESS COMBINATION HAMMER(BRUSHLESS). Code: R2118201F',stock:8,rating:4.5,images:[]},
  {id:54,name:'Gasoline Water Pump 3"',cat:'Power Tools',price:17000,old:19040,emoji:'🔌',tag:'Sale',desc:'ECONOMY GASOLINE WATER PUMP  3"',stock:8,rating:4.3,images:[]},
  {id:57,name:'Tool Waist Bag',cat:'Hand Tools',price:650,old:728,emoji:'🧰',tag:'Value',desc:'SALI WAIST BAG 565*170*135MM',stock:20,rating:4.9,images:[]},
  {id:58,name:'Tool Waist Bag',cat:'Hand Tools',price:650,old:728,emoji:'🧰',tag:'Hot pick',desc:'SALI WAIST BAG 565*165*190MM',stock:20,rating:4.2,images:[]},
  {id:59,name:'Zipper Pocket Waist Bag',cat:'Hand Tools',price:730,old:817,emoji:'🧰',tag:'Essential',desc:'SALI ZIPPER POCKET WAIST BAG 560*165*190MM',stock:20,rating:4.8,images:[]},
  {id:60,name:'Hole Saw Set 16pcs',cat:'Hand Tools',price:850,old:952,emoji:'🧰',tag:'Sale',desc:'HOLE SAW SET 16PCS. Code: D0800105',stock:20,rating:4.5,images:[]},
  {id:61,name:'Electric Tester Pencil',cat:'Accessories',price:50,old:60,emoji:'📦',tag:'Popular',desc:'ELECTRIC TESTER PENCIL. Code: S05160001',stock:50,rating:4.4,images:[]},
  {id:62,name:'Star Hex Key Set 9pcs',cat:'Accessories',price:330,old:369,emoji:'📦',tag:'Featured',desc:'9PCS STAR END HEX KEY SET LONG. Code: S04013162',stock:50,rating:4.6,images:[]},
  {id:63,name:'Heavy Duty Pipe Wrench 24"',cat:'Accessories',price:1200,old:1344,emoji:'📦',tag:'Value',desc:'HEAVY DUTY PIPE WRENCH 24". Code: S01041024',stock:20,rating:4.1,images:[]},
  {id:64,name:'Rotary Tool Kit',cat:'Accessories',price:3450,old:3864,emoji:'📦',tag:'Hot pick',desc:'ROTARY TOOL KIT (DIE GRINDER). Code: P240219A',stock:8,rating:4.3,images:[]},
  {id:70,name:'Cylinder Door Lock Set',cat:'Door Locks',price:1850,old:2200,emoji:'🔒',tag:'Popular',desc:'Standard cylinder door lock set with keys. Suitable for residential and light commercial doors.',stock:25,rating:4.5,images:[]},
  {id:71,name:'Mortise Lock Body',cat:'Door Locks',price:2400,old:2800,emoji:'🔒',tag:'Featured',desc:'Heavy-duty mortise lock body for wooden and metal doors. Reliable security for home and office.',stock:18,rating:4.4,images:[]},
  {id:72,name:'Padlock 50mm',cat:'Door Locks',price:350,old:420,emoji:'🔒',tag:'Value',desc:'Hardened steel padlock 50mm with dual locking. Ideal for gates, stores and toolboxes.',stock:40,rating:4.3,images:[]},
  {id:73,name:'Lever Door Handle Pair',cat:'Handles',price:950,old:1150,emoji:'🚪',tag:'Popular',desc:'Modern lever door handle pair with rose plates. Suitable for interior doors.',stock:30,rating:4.6,images:[]},
  {id:74,name:'Pull Handle Stainless Steel',cat:'Handles',price:1250,old:1500,emoji:'🚪',tag:'Featured',desc:'Stainless steel pull handle for main doors and commercial entrances.',stock:20,rating:4.5,images:[]},
  {id:75,name:'Cabinet Handle Set (10pcs)',cat:'Handles',price:680,old:800,emoji:'🚪',tag:'Value',desc:'Furniture cabinet handles set of 10. Chrome finish for kitchen and wardrobe units.',stock:35,rating:4.2,images:[]},
  {id:76,name:'Curtain Rail Single Track 3m',cat:'Curtain Decor',price:1100,old:1350,emoji:'🪟',tag:'Popular',desc:'Single curtain rail track 3 metres with brackets and end caps. Easy install for homes and offices.',stock:22,rating:4.4,images:[]},
  {id:77,name:'Curtain Rod Double 2.5m',cat:'Curtain Decor',price:1650,old:1950,emoji:'🪟',tag:'Featured',desc:'Double curtain rod set 2.5m with finials and wall brackets. Ideal for layered curtains.',stock:15,rating:4.5,images:[]},
  {id:78,name:'Curtain Rings & Hooks Pack',cat:'Curtain Decor',price:280,old:350,emoji:'🪟',tag:'Value',desc:'Pack of curtain rings and hooks. Compatible with most standard curtain rails and rods.',stock:50,rating:4.1,images:[]}
];
const COUPONS_ENABLED=false; // freeze: set true and add codes to COUPONS to re-enable
const COUPONS={}; // was SHAFRA10 / WELCOME5 — disabled
let products=[],cart={},wishlist={},orderHistory=[],recentIds=[],reviews={},compareList=[],category="All",slide=0,payment="whatsapp",editingId=null,pendingProductImages=[],searchTimer=null,appliedCoupon=null,lastOrderData=null,mpesaBackendUrl="",imgbbApiKey="";
const money=n=>"KSh "+Number(n||0).toLocaleString("en-KE");

function loadState(){
  try{const s=JSON.parse(localStorage.getItem(PRODUCTS_KEY)||"null");products=Array.isArray(s)&&s.length?s:[...DEFAULT_PRODUCTS]}catch{products=[...DEFAULT_PRODUCTS]}
  products.forEach(fixCategory);
  try{cart=JSON.parse(localStorage.getItem(CART_KEY)||"{}")||{}}catch{cart={}}
  try{wishlist=JSON.parse(localStorage.getItem(WISH_KEY)||"{}")||{}}catch{wishlist={}}
  try{const o=JSON.parse(localStorage.getItem(ORDERS_KEY)||"[]");orderHistory=Array.isArray(o)?o:[]}catch{orderHistory=[]}
  try{const r=JSON.parse(localStorage.getItem(RECENT_KEY)||"[]");recentIds=Array.isArray(r)?r:[]}catch{recentIds=[]}
  try{reviews=JSON.parse(localStorage.getItem(REVIEWS_KEY)||"{}")||{}}catch{reviews={}}
  try{const c=JSON.parse(localStorage.getItem(COMPARE_KEY)||"[]");compareList=Array.isArray(c)?c:[]}catch{compareList=[]}
  mpesaBackendUrl=(localStorage.getItem(MPESA_URL_KEY)||"").trim().replace(/\/$/,"");
  try{
    const cfg=JSON.parse(localStorage.getItem(CDN_CFG_KEY)||"null");
    if(cfg&&typeof cfg==="object"){
      imgbbApiKey=(cfg.imgbbKey||cfg.key||"").trim();
    } else if(typeof cfg==="string"){
      imgbbApiKey=cfg.trim();
    }
  }catch{imgbbApiKey=""}
  const theme=localStorage.getItem(THEME_KEY)||"light";
  document.documentElement.setAttribute("data-theme",theme);updateThemeButton();
}
function isMpesaConfigured(){return !!(mpesaBackendUrl&&mpesaBackendUrl.length>8)}
function getMpesaBackendUrl(){return mpesaBackendUrl}
function saveMpesaConfig(){
  const url=(document.getElementById("adminMpesaUrl")?.value||"").trim().replace(/\/$/,"");
  mpesaBackendUrl=url;
  try{localStorage.setItem(MPESA_URL_KEY,url)}catch{}
  updateMpesaConfigUI();
  toast(url?"Payment server saved — M-Pesa available at checkout":"Payment server cleared — WhatsApp only");
}
function clearMpesaConfig(){
  mpesaBackendUrl="";
  try{localStorage.setItem(MPESA_URL_KEY,"")}catch{}
  const inp=document.getElementById("adminMpesaUrl");if(inp)inp.value="";
  updateMpesaConfigUI();
  toast("Payment server cleared — WhatsApp only");
}
function updateMpesaConfigUI(){
  const status=document.getElementById("mpesaConfigStatus");
  const inp=document.getElementById("adminMpesaUrl");
  if(inp&&document.activeElement!==inp)inp.value=mpesaBackendUrl||"";
  if(status){
    if(isMpesaConfigured())status.innerHTML=`<span style="color:#0b7042;font-weight:700">● M-Pesa STK enabled</span> — ${escapeHtml(mpesaBackendUrl)}`;
    else status.innerHTML=`<span style="color:var(--muted)">● WhatsApp checkout only (no payment server configured)</span>`;
  }
  updateCdnConfigUI();
}
function isCdnConfigured(){
  return !!(imgbbApiKey && imgbbApiKey.length>8);
}
function saveCdnConfig(){
  imgbbApiKey=(document.getElementById("adminImgbbKey")?.value||"").trim();
  try{localStorage.setItem(CDN_CFG_KEY,JSON.stringify({imgbbKey:imgbbApiKey}))}catch{}
  updateCdnConfigUI();
  toast(isCdnConfigured()?"imgBB saved — product photos upload to imgBB":"imgBB cleared — images stored in browser");
}
function clearCdnConfig(){
  imgbbApiKey="";
  try{localStorage.setItem(CDN_CFG_KEY,JSON.stringify({imgbbKey:""}))}catch{}
  const a=document.getElementById("adminImgbbKey");if(a)a.value="";
  updateCdnConfigUI();
  toast("imgBB cleared — images stored in browser only");
}
function updateCdnConfigUI(){
  const status=document.getElementById("cdnConfigStatus");
  const a=document.getElementById("adminImgbbKey");
  if(a&&document.activeElement!==a)a.value=imgbbApiKey||"";
  if(status){
    if(isCdnConfigured()){
      const masked=imgbbApiKey.length>8?(imgbbApiKey.slice(0,4)+"…" +imgbbApiKey.slice(-4)): "••••";
      status.innerHTML=`<span style="color:#0b7042;font-weight:700">● imgBB active</span> — key <code>${escapeHtml(masked)}</code>`;
    } else {
      status.innerHTML=`<span style="color:var(--muted)">● Browser storage only (base64). Add an imgBB API key to host images online.</span>`;
    }
  }
}
function persistProducts(){try{localStorage.setItem(PRODUCTS_KEY,JSON.stringify(products));return true}catch(e){alert("Could not save. Image may be too large.");return false}}
function persistCart(){try{localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch{}}
function persistWish(){try{localStorage.setItem(WISH_KEY,JSON.stringify(wishlist))}catch{}}
function persistOrders(){try{localStorage.setItem(ORDERS_KEY,JSON.stringify(orderHistory))}catch{}}
function persistRecent(){try{localStorage.setItem(RECENT_KEY,JSON.stringify(recentIds))}catch{}}
function persistReviews(){try{localStorage.setItem(REVIEWS_KEY,JSON.stringify(reviews))}catch{}}
function persistCompare(){try{localStorage.setItem(COMPARE_KEY,JSON.stringify(compareList))}catch{}}

function toggleTheme(){const h=document.documentElement,n=h.getAttribute("data-theme")==="dark"?"light":"dark";h.setAttribute("data-theme",n);try{localStorage.setItem(THEME_KEY,n)}catch{}updateThemeButton()}
function updateThemeButton(){const b=document.getElementById("themeToggle");if(!b)return;const d=document.documentElement.getAttribute("data-theme")==="dark";b.textContent=d?"☀️":"🌙"}

function getStockStatus(p){const s=Number(p.stock);if(!Number.isFinite(s)||s<=0)return{cls:"out",text:"● Out of stock"};if(s<=3)return{cls:"low",text:`● Only ${s} left`};return{cls:"in",text:"● In stock"}}
function getAvgRating(p){const list=reviews[p.id]||[];if(list.length)return list.reduce((s,r)=>s+r.stars,0)/list.length;return p.rating||0}
function hasRealReviews(p){return (reviews[p.id]||[]).length>0}
function getRealAvg(p){const l=reviews[p.id]||[];return l.length?l.reduce((s,r)=>s+r.stars,0)/l.length:0}
function ratingHtml(p){return hasRealReviews(p)?`<div class="stars">${starsHtml(getRealAvg(p))}</div>`:""}
function fixCategory(p){if(p&&/^(curtain|chrome\s+(bracket|cap))/i.test(p.name||""))p.cat="Curtain Decor";return p}
function starsHtml(r){const f=Math.round(r);return "★".repeat(f)+"☆".repeat(5-f)+` <span style="color:var(--muted);font-size:11px">(${r.toFixed(1)})</span>`}
function escapeHtml(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function cartSubtotal(){return products.reduce((s,p)=>{const q=cart[p.id]||0;return s+getUnitPrice(p,q)*q},0)}
function cartTotal(){let t=cartSubtotal();if(COUPONS_ENABLED&&appliedCoupon&&appliedCoupon.type==="percent")t=t*(1-appliedCoupon.value/100);return Math.round(t)}

function showSkeletons(){document.getElementById("productGrid").innerHTML=Array(8).fill(0).map(()=>`<div class="skeleton-card"><div class="skeleton-img"></div><div class="skeleton-line" style="width:40%"></div><div class="skeleton-line" style="width:80%"></div><div class="skeleton-line" style="width:60%"></div><div class="skeleton-line" style="width:50%;margin-bottom:16px"></div></div>`).join("")}
function updateFilterMeta(count,total){
  const el=document.getElementById("filterMeta");
  if(!el) return;
  const q=(document.getElementById("searchInput")?.value||"").trim();
  const minP=document.getElementById("minPrice")?.value;
  const maxP=document.getElementById("maxPrice")?.value;
  const stockOnly=document.getElementById("inStockOnly")?.checked;
  const parts=[];
  if(category&&category!=="All") parts.push(category);
  if(q) parts.push(`“${q}”`);
  if(minP||maxP) parts.push(`KSh ${minP||"0"} – ${maxP||"∞"}`);
  if(stockOnly) parts.push("in stock");
  const filterText=parts.length?` · Filtered by ${parts.join(" · ")}`:"";
  el.innerHTML=`Showing <strong>${count}</strong> of ${total} products${filterText}`;
}
function clearFilters(){
  category="All";
  const si=document.getElementById("searchInput"); if(si) si.value="";
  const min=document.getElementById("minPrice"); if(min) min.value="";
  const max=document.getElementById("maxPrice"); if(max) max.value="";
  const stock=document.getElementById("inStockOnly"); if(stock) stock.checked=false;
  const sort=document.getElementById("sortSelect"); if(sort) sort.value="default";
  const catSel=document.getElementById("catSelect"); if(catSel) catSel.value="All";
  renderProducts();
  toast("Filters cleared");
}
const IC={"gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1\"/>", "disc": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v3M12 18v3M3 12h3M18 12h3\"/>", "diamond": "<path d=\"M6 3h12l4 6-10 12L2 9z\"/><path d=\"M2 9h20M9 3l3 18 3-18\"/>", "saw": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3l1.5 2.5L16 4l.5 3 3-.5-1 2.8 2.7 1.2-2 2.2 1.8 2.3-3 .6.3 3-2.9-.8L14 20l-2-2-2 2-.8-2.9-2.9.8.3-3-3-.6 1.8-2.3-2-2.2L4.1 9.5 3 6.7l3 .5.5-3L9 5.5z\"/>", "plug": "<path d=\"M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z\"/><path d=\"M12 18v4\"/>", "sheet": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/>", "brush": "<path d=\"M18.4 2.6a2 2 0 0 1 3 3L12 15l-3-3z\"/><path d=\"M9 12c-3 0-5 2-5 5 0 2-1 3-2 4 4 1 9 0 10-4 0-1-1-3-3-5z\"/>", "toolbox": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M3 13h18M11 13v2h2v-2\"/>", "lock": "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/><circle cx=\"12\" cy=\"16\" r=\"1.2\"/>", "door": "<path d=\"M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18\"/><circle cx=\"15\" cy=\"12.5\" r=\"1\"/>", "curtain": "<path d=\"M3 4h18M5 4v16M19 4v16\"/><path d=\"M5 4c3 4 3 12 0 16M19 4c-3 4-3 12 0 16M12 4v6\"/>", "box": "<path d=\"M21 8v8l-9 5-9-5V8l9-5z\"/><path d=\"M3 8l9 5 9-5M12 13v8\"/>", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>", "truck": "<path d=\"M2 6h11v10H2zM13 9h4l3 3v4h-7\"/><circle cx=\"6.5\" cy=\"17.5\" r=\"1.8\"/><circle cx=\"16.5\" cy=\"17.5\" r=\"1.8\"/>", "chat": "<path d=\"M21 12a8 8 0 0 1-11.7 7L3 21l2-5.5A8 8 0 1 1 21 12z\"/>", "tag": "<path d=\"M3 12V4h8l10 10-8 8z\"/><circle cx=\"7.5\" cy=\"8.5\" r=\"1.3\"/>", "phone": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2.5\"/><path d=\"M11 18h2\"/>", "shield": "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>"};
const EMOJI_IC={'💎':'diamond','📀':'saw','🪚':'saw','🔌':'plug','📄':'sheet','⚙️':'gear','🔘':'disc','🧹':'brush','🧰':'toolbox','📦':'box','🔒':'lock','🚪':'door','🪟':'curtain'};
function icoSvg(k,sz){return '<svg class="ico" viewBox="0 0 24 24" width="'+(sz||24)+'" height="'+(sz||24)+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[k]||IC.box)+'</svg>';}
function prodArt(p){const k=EMOJI_IC[p.emoji]||({'Power Tools':'plug','Hand Tools':'wrench','Door Locks':'lock','Handles':'door','Curtain Decor':'curtain'}[p.cat])||'box';return '<span class="pmedal" data-cat="'+escapeHtml(p.cat||'')+'">'+icoSvg(k,34)+'</span>';}
/* Display helpers for the shop grid */
function cleanDesc(p){
  let d=String(p.desc||"").trim();
  if(!d)return "";
  let code="";
  const m=d.match(/\s*Code:\s*\S+\s*$/i);
  if(m){code=m[0].trim();d=d.slice(0,m.index).trim()}
  const words=t=>(t.toLowerCase().match(/[a-z]{3,}/g)||[]);
  const nameWords=words(String(p.name||""));
  const dWords=words(d);
  const isCaps=d===d.toUpperCase()&&/[A-Z]{3}/.test(d);
  // description that only repeats the title adds nothing: keep just the product code
  if(dWords.length&&dWords.filter(w=>nameWords.includes(w)).length/dWords.length>=0.7)d="";
  else if(d.toLowerCase().startsWith(String(p.name||"").toLowerCase()))d=d.slice(String(p.name).length).replace(/^[\s.,;:\-–—]+/,"");
  // sentence-case ALL CAPS text but keep short words / codes (KC, TCT, 18/24TPI) as typed
  if(d&&isCaps){
    d=d.replace(/[A-Za-z][A-Za-z-]*/g,w=>w.length>=4?w.toLowerCase():w);
    d=d.charAt(0).toUpperCase()+d.slice(1);
  }
  d=d.replace(/\s+/g," ").replace(/[\s.,;:]+$/,"");
  return [d,code].filter(Boolean).join(d&&code?". ":"");
}
function variantGroupLabel(variants){
  const labels=variants.map(v=>String(variantLabel(v)));
  if(labels.every(l=>/^\d+(\.\d+)?\s*(w|kw)\b/i.test(l)))return "Power";
  if(labels.every(l=>/^\d+(\.\d+)?\s*(v|ah)\b/i.test(l)))return "Voltage";
  return "Size / grit";
}
function renderProducts(){
  showSkeletons();
  setTimeout(()=>{
    const q=(document.getElementById("searchInput").value||"").toLowerCase().trim();
    const inStockOnly=document.getElementById("inStockOnly")?.checked;
    const minRaw=document.getElementById("minPrice")?.value;
    const maxRaw=document.getElementById("maxPrice")?.value;
    const minP=minRaw===""||minRaw==null?0:Number(minRaw);
    const maxP=maxRaw===""||maxRaw==null?Infinity:Number(maxRaw);
    let list=products.filter(p=>{
      const matchCat=category==="All"||p.cat===category;
      const hay=(p.name+" "+p.cat+" "+(p.desc||"")+" "+(p.tag||"")).toLowerCase();
      const matchQ=!q||hay.includes(q);
      const matchStock=!inStockOnly||Number(p.stock)>0;
      const matchPrice=(!Number.isFinite(minP)||p.price>=minP)&&(!Number.isFinite(maxP)||p.price<=maxP);
      return matchCat&&matchQ&&matchStock&&matchPrice;
    });
    const sort=document.getElementById("sortSelect")?.value||"default";
    if(sort==="low")list.sort((a,b)=>a.price-b.price);
    if(sort==="high")list.sort((a,b)=>b.price-a.price);
    if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==="rating")list.sort((a,b)=>getRealAvg(b)-getRealAvg(a));
    updateFilterMeta(list.length, products.length);
    // sync category UI
    document.querySelectorAll("[data-cat]").forEach(b=>b.classList.toggle("active",b.dataset.cat===category));
    const catSel=document.getElementById("catSelect");
    if(catSel && catSel.value!==category) catSel.value=category;
    const grid=document.getElementById("productGrid");
    if(!list.length){grid.innerHTML=`<div class="empty"><b>No matching products</b><p style="margin-top:8px">Try another search, category or price range — or message us on WhatsApp.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px"><button class="filter" onclick="clearFilters()">Clear filters</button><button class="primary" onclick="startWhatsApp()">Ask on WhatsApp</button></div></div>`}
    else{
      const groups = groupProducts(list);
      grid.innerHTML=groups.map(g=>{
        const selectedId = getSelectedId(g);
        const p = g.variants.find(v=>v.id===selectedId) || g.primary;
        const st=getStockStatus(p),inWish=!!wishlist[p.id],canAdd=Number(p.stock)>0,rating=getAvgRating(p),inComp=compareList.includes(p.id);
        const multi = g.variants.length > 1;
        const title = multi ? familyDisplayName(g.variants) : displayName(p);
        const variantUI = multi ? `<span class="variant-label">${variantGroupLabel(g.variants)}</span><div class="variant-picker">${g.variants.map(v=>{
          const active = v.id===selectedId;
          const oos = Number(v.stock)<=0;
          return `<button type="button" class="variant-chip ${active?'active':''}" ${oos?'disabled':''} onclick="selectVariant('${g.key.replace(/'/g,"\\'")}',${v.id})">${escapeHtml(variantLabel(v))}${oos?' · —':''}</button>`;
        }).join('')}</div>` : '';
        return `<article class="product" role="listitem" data-family="${escapeHtml(g.key)}">
          <div class="productvisual">
            <span class="tag ${p.tag==="Sale"?"sale":""} ${st.cls==="low"?"low":""}">${escapeHtml(p.tag||"Item")}</span>
            <button class="wish ${inWish?"active":""}" onclick="toggleWish(${p.id})" aria-label="Toggle wishlist">${inWish?"♥":"♡"}</button>
            <button class="compare-btn ${inComp?"active":""}" onclick="toggleCompare(${p.id})">${inComp?"✓ Comparing":"Compare"}</button>
            <div class="prodemoji">${p.image?`<img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy">`:prodArt(p)}</div>
          </div>
          <div class="productinfo">
            <small>${escapeHtml(p.cat)}</small>
            <h3>${escapeHtml(title)}</h3>
            ${ratingHtml(p)}
            ${variantUI}
            <div class="desc">${escapeHtml(cleanDesc(p))}</div>
            <div class="price">${money(p.price)}${p.old&&p.old>p.price?` <del>${money(p.old)}</del>`:""}${isBulkProduct(p)?` <span class="bulk-badge">Bulk available</span>`:""}</div>
            ${bulkTiersHtml(p)}
            <div class="stock ${st.cls}">${st.text}</div>
            <div class="prodfoot">
              <button class="add ${canAdd?"in-stock-anim":""}" ${canAdd?"":"disabled"} onclick="addToCart(${p.id})">${canAdd?"Add to cart":"Out of stock"}</button>
              <button class="view" onclick="openDetail(${p.id})">View</button>
              <button class="view" onclick="productEnquiry(${p.id})" aria-label="Ask about ${escapeHtml(p.name)} on WhatsApp" title="Ask on WhatsApp" style="color:#128c7e"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg></button>
            </div>
          </div>
        </article>`;
      }).join("");
    }
    renderRecent();renderFeatured();updateCompareBar();
  },160);
}
function debouncedSearch(){clearTimeout(searchTimer);searchTimer=setTimeout(renderProducts,220)}
function setCategory(c){category=c||"All";const catSel=document.getElementById("catSelect");if(catSel)catSel.value=category;renderProducts();document.getElementById("shop")?.scrollIntoView({behavior:"smooth"})}

function addToRecent(id){recentIds=[id,...recentIds.filter(x=>x!==id)].slice(0,8);persistRecent();renderRecent()}
function renderRecent(){
  const section=document.getElementById("recentSection"),strip=document.getElementById("recentStrip");
  const items=recentIds.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  if(!items.length){section.style.display="none";return}
  section.style.display="block";
  strip.innerHTML=items.map(p=>`<div class="recent-card" onclick="openDetail(${p.id})"><div class="emoji">${p.image?`<img src="${p.image}" alt="" style="width:48px;height:48px;object-fit:contain;margin:0 auto">`:prodArt(p)}</div><b>${escapeHtml(p.name)}</b><small>${money(p.price)}</small></div>`).join("");
}
function renderFeatured(){
  const strip=document.getElementById("featuredStrip");
  if(!strip)return;
  const tags=new Set(["Featured","Popular","Hot pick"]);
  let list=products.filter(p=>tags.has(p.tag)&&Number(p.stock)>0);
  if(list.length<4){
    const extra=products.filter(p=>!list.includes(p)&&Number(p.stock)>0).sort((a,b)=>getRealAvg(b)-getRealAvg(a));
    list=[...list,...extra].slice(0,8);
  }else list=list.slice(0,8);
  if(!list.length){strip.innerHTML=`<div class="empty"><b>No featured products yet</b>Mark items as Featured in Admin.</div>`;return}
  strip.innerHTML=list.map(p=>{
    const st=getStockStatus(p),canAdd=Number(p.stock)>0;
    return `<article class="featured-card" onclick="openDetail(${p.id})">
      <div class="featured-visual">
        <span class="tag ${p.tag==="Sale"?"sale":""}">${escapeHtml(p.tag||"Featured")}</span>
        <div class="prodemoji">${p.image?`<img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy">`:prodArt(p)}</div>
      </div>
      <div class="featured-info">
        <small>${escapeHtml(p.cat)}</small>
        <h3>${escapeHtml(displayName(p))}</h3>
        <div class="price">${money(p.price)}${p.old&&p.old>p.price?` <del style="font-size:11px;color:var(--muted);font-weight:500">${money(p.old)}</del>`:""}</div>
        <div class="prodfoot" onclick="event.stopPropagation()">
          <button class="add ${canAdd?"in-stock-anim":""}" style="flex:1" ${canAdd?"":"disabled"} onclick="addToCart(${p.id})">${canAdd?"Add to cart":"Out of stock"}</button>
          <button class="view" onclick="openDetail(${p.id})">View</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

/* COMPARE */
function toggleCompare(id){
  if(compareList.includes(id))compareList=compareList.filter(x=>x!==id);
  else{
    if(compareList.length>=3){toast("You can compare up to 3 products");return}
    compareList.push(id);
  }
  persistCompare();updateCompareBar();renderProducts();
}
function updateCompareBar(){
  const bar=document.getElementById("compareBar");
  document.getElementById("compCount").textContent=compareList.length;
  document.getElementById("compBarCount").textContent=compareList.length;
  if(!compareList.length){bar.classList.remove("open");return}
  bar.classList.add("open");
  const items=compareList.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  document.getElementById("compBarItems").innerHTML=items.map(p=>`<span class="comp-chip">${escapeHtml(p.name.slice(0,18))}<button onclick="toggleCompare(${p.id})">×</button></span>`).join("");
}
function clearCompare(){compareList=[];persistCompare();updateCompareBar();renderProducts()}
function openCompare(){
  if(compareList.length<2){toast("Select at least 2 products to compare");return}
  const items=compareList.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  let html=`<table class="compare-table"><thead><tr><th>Feature</th>${items.map(p=>`<th><div class="comp-name">${escapeHtml(p.name)}</div></th>`).join("")}</tr></thead><tbody>`;
  html+=`<tr><td><b>Image</b></td>${items.map(p=>`<td style="font-size:36px">${p.image?`<img src="${p.image}" alt="${escapeHtml(p.name)}" style="width:60px;height:60px;object-fit:contain;margin:auto">`:prodArt(p)}</td>`).join("")}</tr>`;
  html+=`<tr><td><b>Price</b></td>${items.map(p=>`<td class="comp-price">${money(p.price)}</td>`).join("")}</tr>`;
  html+=`<tr><td><b>Category</b></td>${items.map(p=>`<td>${escapeHtml(p.cat)}</td>`).join("")}</tr>`;
  html+=`<tr><td><b>Stock</b></td>${items.map(p=>`<td>${p.stock??"—"}</td>`).join("")}</tr>`;
  html+=`<tr><td><b>Rating</b></td>${items.map(p=>`<td>${hasRealReviews(p)?starsHtml(getRealAvg(p)):"—"}</td>`).join("")}</tr>`;
  html+=`<tr><td><b>Description</b></td>${items.map(p=>`<td style="text-align:left;font-size:12px">${escapeHtml(p.desc||"—")}</td>`).join("")}</tr>`;
  html+=`<tr><td><b>Action</b></td>${items.map(p=>`<td><button class="add" style="width:100%" onclick="addToCart(${p.id});closeModal('compareModal')">Add to cart</button></td>`).join("")}</tr>`;
  html+=`</tbody></table>`;
  document.getElementById("compareContent").innerHTML=html;
  document.getElementById("compareModal").classList.add("open");
}

function addToCart(id){
  const p=products.find(x=>x.id===id);if(!p||Number(p.stock)<=0){toast("This item is currently out of stock");return}
  const cur=cart[id]||0;if(cur>=Number(p.stock)){toast("No more stock available");return}
  cart[id]=cur+1;persistCart();updateCartUI();toast("Added to cart");
}
function changeQty(id,d){
  const p=products.find(x=>x.id===id);if(!p)return;
  let next=(cart[id]||0)+d;
  if(next<=0)delete cart[id];
  else if(next>Number(p.stock)){toast("Cannot exceed available stock");next=Number(p.stock);cart[id]=next}
  else cart[id]=next;
  persistCart();renderCart();updateCartUI();
}
function updateCartUI(){
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("mbCart").textContent=count;
  document.getElementById("cartTotal").textContent=money(cartSubtotal());
  document.getElementById("checkoutTotal").textContent=money(cartTotal());
  document.getElementById("statCart").textContent=count;
  const wc=Object.keys(wishlist).length;
  document.getElementById("wishCount").textContent=wc;
  document.getElementById("mbWish").textContent=wc;
  document.getElementById("statOrders").textContent=orderHistory.length;
  document.getElementById("compCount").textContent=compareList.length;
}
function openCart(){renderCart();document.getElementById("cartModal").classList.add("open")}
function renderCart(){
  const entries=products.filter(p=>cart[p.id]),box=document.getElementById("cartItems");
  const footer=document.getElementById("cartFooter");
  if(!entries.length){
    box.innerHTML=`<div class="empty empty-cart">
      <div class="empty-icon" aria-hidden="true">🛒</div>
      <b>Your cart is empty</b>
      <p>Add tools, locks, handles or accessories from the catalogue — or message us for a quick quote.</p>
      <div class="empty-actions">
        <button class="primary" style="margin:0" onclick="closeModal('cartModal');document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})">Browse products</button>
        <button class="filter" onclick="closeModal('cartModal');startWhatsApp()">Chat on WhatsApp</button>
      </div>
    </div>`;
    if(footer) footer.style.display="none";
    const ct=document.getElementById("cartTotal"); if(ct) ct.textContent=money(0);
    return;
  }
  if(footer) footer.style.display="";
  box.innerHTML=entries.map(p=>{
    const q=cart[p.id]||0;
    const unit=getUnitPrice(p,q);
    const line=unit*q;
    const saved = (Number(p.price)-unit)*q;
    const bulkNote = unit < Number(p.price) ? ` <span style="color:#0b7042;font-weight:700">· bulk rate</span>` : '';
    return `<div class="cartline"><div class="mini">${p.image?`<img src="${p.image}" alt="">`:prodArt(p)}</div><div class="grow"><b>${escapeHtml(p.name)}</b><small>${money(unit)} each${bulkNote} · Stock: ${p.stock??"—"}</small>${saved>0?`<small style="display:block;color:#0b7042">You save ${money(saved)} on this line</small>`:''}</div><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${q}</b><button onclick="changeQty(${p.id},1)">+</button></div></div>`;
  }).join("");
  // Delivery estimator + quote actions in cart
  let delivHtml = `<div class="cart-deliv">
    <label for="cartTown">Delivery estimate</label>
    <select id="cartTown" onchange="onCartTownChange()">
      <option value="">Select town / area</option>
      <option value="nairobi">Nairobi — from KSh 200</option>
      <option value="mombasa">Mombasa — from KSh 400</option>
      <option value="kisumu">Kisumu — from KSh 400</option>
      <option value="nakuru">Nakuru — from KSh 350</option>
      <option value="eldoret">Eldoret — from KSh 400</option>
      <option value="other">Other town / site — confirm on WhatsApp</option>
    </select>
    <div class="est" id="cartDelivEst">Pick a town to see fee and timing before checkout.</div>
  </div>
  <div class="cart-actions-row">
    <button class="filter" type="button" onclick="openQuoteFromCart()">📄 Get quote / print list</button>
    <button class="filter" type="button" onclick="shareCartWhatsApp()">💬 Send list on WhatsApp</button>
  </div>`;
  box.insertAdjacentHTML('beforeend', delivHtml);
  // restore previous town selection if any
  const prev = window.__cartTown || '';
  const sel = document.getElementById('cartTown');
  if(sel && prev){ sel.value = prev; onCartTownChange(); }
  updateCartUI();
}
function onCartTownChange(){
  const town = document.getElementById('cartTown')?.value || '';
  window.__cartTown = town;
  const box = document.getElementById('cartDelivEst');
  if(!box) return;
  if(!town){ box.innerHTML = 'Pick a town to see fee and timing before checkout.'; return; }
  const d = DELIVERY_FEES[town];
  if(!d){ box.innerHTML = 'Fee confirmed on WhatsApp.'; return; }
  if(d.fee != null){
    box.innerHTML = `Estimated delivery to <strong>${d.label}</strong>: <strong>${money(d.fee)}</strong><br><span style="opacity:.9">${d.note}</span>`;
  } else {
    box.innerHTML = `Delivery to <strong>${d.label}</strong>: fee confirmed on WhatsApp based on location and weight.<br><span style="opacity:.9">${d.note}</span>`;
  }
  // sync checkout town if open
  const bt = document.getElementById('buyerTown');
  if(bt && town) bt.value = town;
}
function shareCartWhatsApp(){
  const entries = products.filter(p=>cart[p.id]);
  if(!entries.length){ toast('Cart is empty'); return; }
  const lines = entries.map(p=>{
    const q = cart[p.id];
    const unit = getUnitPrice(p,q);
    return `• ${p.name} × ${q} @ ${money(unit)} = ${money(unit*q)}`;
  }).join('\n');
  const sub = cartSubtotal();
  const town = window.__cartTown || '';
  const d = town ? DELIVERY_FEES[town] : null;
  let msg = `Hi Shafra, I'd like a quote / to order:\n${lines}\n\nSubtotal: ${money(sub)}`;
  if(d) msg += `\nDelivery area: ${d.label}` + (d.fee!=null?` (est. ${money(d.fee)})`:'');
  msg += '\nPlease confirm availability and total.';
  sendWhatsAppMessage(msg);
}
function openQuoteFromCart(){
  const entries = products.filter(p=>cart[p.id]);
  if(!entries.length){ toast('Cart is empty'); return; }
  const lines = entries.map(p=>{
    const q = cart[p.id];
    const unit = getUnitPrice(p,q);
    return `${p.name}  ×${q}  @ ${money(unit)}  = ${money(unit*q)}`;
  });
  const sub = cartSubtotal();
  const town = window.__cartTown || '';
  const d = town ? DELIVERY_FEES[town] : null;
  const date = new Date().toLocaleDateString('en-KE', {year:'numeric',month:'short',day:'numeric'});
  let body = `SHAFRA MERCHANTS LTD — QUOTE / LIST\nDate: ${date}\n\n${lines.join('\n')}\n\nSubtotal: ${money(sub)}`;
  if(d) body += `\nDelivery (${d.label}): ${d.fee!=null?money(d.fee):'TBC on WhatsApp'}`;
  body += `\n\nPrices in KSh. Bulk rates applied where quantity qualifies.\nWhatsApp us to confirm stock and final total.`;
  // show modal
  let m = document.getElementById('quoteModal');
  if(!m){
    m = document.createElement('div');
    m.className = 'modalback';
    m.id = 'quoteModal';
    m.setAttribute('role','dialog');
    m.innerHTML = `<div class="modal" style="width:min(520px,100%)">
      <div class="modalhead"><h2>Quote / saved list</h2><button class="close" onclick="closeModal('quoteModal')" aria-label="Close">×</button></div>
      <div class="quote-preview" id="quoteBody"></div>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
        <button class="primary" style="flex:1" onclick="printQuote()">🖨 Print</button>
        <button class="filter" style="flex:1" onclick="shareCartWhatsApp();closeModal('quoteModal')">💬 WhatsApp</button>
        <button class="filter" onclick="copyQuote()">Copy text</button>
      </div>
    </div>`;
    document.body.appendChild(m);
  }
  document.getElementById('quoteBody').textContent = body;
  m.classList.add('open');
  window.__lastQuoteText = body;
}
function printQuote(){
  const text = window.__lastQuoteText || '';
  const w = window.open('', '_blank');
  if(!w){ toast('Allow pop-ups to print'); return; }
  w.document.write(`<!doctype html><html><head><title>Shafra Quote</title>
    <style>body{font-family:system-ui,sans-serif;padding:32px;max-width:640px;margin:auto;color:#111}
    pre{white-space:pre-wrap;font-size:13px;line-height:1.5} h1{font-size:18px;margin:0 0 8px}
    .muted{color:#666;font-size:12px}</style></head><body>
    <h1>Shafra Merchants Ltd</h1>
    <p class="muted">Quote / product list</p>
    <pre>${text.replace(/</g,'&lt;')}</pre>
    <script>window.onload=function(){window.print()}<\/script>
    </body></html>`);
  w.document.close();
}
function copyQuote(){
  const text = window.__lastQuoteText || '';
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>toast('Quote copied')).catch(()=>toast('Could not copy'));
  } else {
    toast('Copy not supported — use Print or WhatsApp');
  }
}

function toggleWish(id){if(wishlist[id])delete wishlist[id];else wishlist[id]=1;persistWish();updateCartUI();renderProducts();toast(wishlist[id]?"Added to wishlist":"Removed from wishlist")}
function openWishlist(){
  const entries=products.filter(p=>wishlist[p.id]),box=document.getElementById("wishItems");
  if(!entries.length){
    box.innerHTML=`<div class="empty empty-cart">
      <div class="empty-icon" aria-hidden="true">♡</div>
      <b>Wishlist is empty</b>
      <p>Tap the heart on any product to save it for later.</p>
      <div class="empty-actions">
        <button class="primary" style="margin:0" onclick="closeModal('wishModal');document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})">Browse products</button>
      </div>
    </div>`;
  } else {
    box.innerHTML=entries.map(p=>{const st=getStockStatus(p);return `<div class="cartline"><div class="mini">${p.image?`<img src="${p.image}" alt="">`:prodArt(p)}</div><div class="grow"><b>${escapeHtml(p.name)}</b><small>${money(p.price)} · ${st.text}</small></div><div style="display:flex;gap:6px"><button class="filter" onclick="addToCart(${p.id});closeModal('wishModal')">Add</button><button class="filter" onclick="toggleWish(${p.id});openWishlist()">Remove</button></div></div>`}).join("");
  }
  const shareRow=document.getElementById("wishShareRow");
  if(shareRow) shareRow.style.display=entries.length?"block":"none";
  document.getElementById("wishModal").classList.add("open");
}

function openDetail(id){
  const p=products.find(x=>x.id===id);if(!p)return;
  addToRecent(id);
  const st=getStockStatus(p),canAdd=Number(p.stock)>0,rating=getAvgRating(p);
  const imgs=[];if(p.image)imgs.push(p.image);if(Array.isArray(p.images))imgs.push(...p.images.filter(Boolean));if(!imgs.length)imgs.push(null);
  const related=window.similarProducts?similarProducts([p],3,[p.id]):products.filter(x=>x.id!==p.id&&x.cat===p.cat).slice(0,3);
  const productReviews=reviews[p.id]||[];
  document.getElementById("detailTitle").textContent=p.name;
  document.getElementById("detailContent").innerHTML=`
    <div class="detail-grid">
      <div>
        <div class="detail-visual" id="mainGallery">${imgs[0]?`<img src="${imgs[0]}" alt="${escapeHtml(p.name)}">`:prodArt(p)}</div>
        ${imgs.length>1?`<div class="gallery-thumbs">${imgs.map((src,i)=>`<button class="${i===0?"active":""}" onclick="setGalleryImage(${i})">${src?`<img src="${src}" alt="">`:`<span style="font-size:22px">${p.emoji||"📦"}</span>`}</button>`).join("")}</div>`:""}
      </div>
      <div>
        <small style="color:var(--navy2);font-weight:800;text-transform:uppercase;font-size:11px">${escapeHtml(p.cat)}</small>
        <h3 style="margin:7px 0;font-size:19px;color:var(--navy)">${escapeHtml(p.name)}</h3>
        ${ratingHtml(p)}
        <div class="price" style="font-size:21px">${money(p.price)}${p.old&&p.old>p.price?` <del style="font-size:12px">${money(p.old)}</del>`:""}</div>
        <div class="stock ${st.cls}" style="margin:7px 0 12px">${st.text}</div>
        <p style="font-size:13px;color:var(--muted);line-height:1.6;margin-bottom:14px">${escapeHtml(p.desc||"Contact us for more details.")}</p>
        <div style="display:flex;gap:9px;flex-wrap:wrap">
          <button class="primary ${canAdd?"in-stock-anim":""}" style="margin:0" ${canAdd?"":"disabled"} onclick="addToCart(${p.id});closeModal('detailModal')">${canAdd?"Add to cart":"Out of stock"}</button>
          <button class="filter" onclick="productEnquiry(${p.id})">Enquire on WhatsApp</button>
          <button class="filter" onclick="toggleWish(${p.id});openDetail(${p.id})">${wishlist[p.id]?"♥ In wishlist":"♡ Wishlist"}</button>
          <button class="filter" onclick="toggleCompare(${p.id});openDetail(${p.id})">${compareList.includes(p.id)?"✓ Comparing":"Compare"}</button>
          <button class="filter" onclick="shareProductWhatsApp(${p.id})" aria-label="Share on WhatsApp">Share</button>
          <button class="filter" onclick="shareProductCopy(${p.id})" aria-label="Copy product info">Copy details</button>
        </div>
        ${isBulkProduct(p)?`<div class="bulk-note"><span>📦</span><div><strong>Bulk pricing on this item</strong><br>${getBulkTiers(p).map(t=>`${t.min}+ pieces: <strong>${money(t.price)}</strong> each`).join(' · ')} — applied automatically in cart.</div></div>`:""}
      </div>
    </div>
    ${related.length?`<div class="related"><h4>You may also like</h4><div class="related-grid">${related.map(r=>`<div class="related-item" onclick="openDetail(${r.id})"><div class="remoji">${r.image?`<img src="${r.image}" alt="" style="width:40px;height:40px;object-fit:contain;margin:0 auto 4px">`:(r.emoji||"📦")}</div><b>${escapeHtml(r.name)}</b><small>${money(r.price)}</small></div>`).join("")}</div></div>`:""}
    <div class="reviews-box">
      <h4 style="font-size:13px;color:var(--navy);margin-bottom:10px">Customer reviews</h4>
      <div id="reviewList">${productReviews.length?productReviews.map(r=>`<div class="review-item"><div class="rev-stars">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</div><div>${escapeHtml(r.text)}</div><small>${escapeHtml(r.name)} · ${escapeHtml(r.date)}</small></div>`).join(""):`<p class="sub">No reviews yet. Be the first!</p>`}</div>
      <div style="margin-top:14px">
        <div class="field"><label>Your name</label><input id="revName" placeholder="Name"></div>
        <div class="field"><label>Rating</label><select id="revStars"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select></div>
        <div class="field"><label>Review</label><textarea id="revText" rows="2" placeholder="Share your experience..."></textarea></div>
        <button class="primary" style="margin:0" onclick="submitReview(${p.id})">Submit review</button>
      </div>
    </div>`;
  window._galleryImgs=imgs;window._galleryEmoji=p.emoji||"📦";
  // Sticky mobile action bar
  const stickyHtml = `<div class="detail-sticky">
    <button class="primary ${canAdd?"in-stock-anim":""}" style="margin:0" ${canAdd?"":"disabled"} onclick="addToCart(${p.id});closeModal('detailModal')">${canAdd?"Add to cart · "+money(p.price):"Out of stock"}</button>
    <button class="filter" onclick="productEnquiry(${p.id})">WhatsApp</button>
  </div>`;
  document.getElementById("detailContent").innerHTML += stickyHtml;
  document.getElementById("detailModal").classList.add("open");
  setTimeout(bindDetailLightbox, 50);
}
function setGalleryImage(i){
  const imgs=window._galleryImgs||[],main=document.getElementById("mainGallery");if(!main)return;
  main.innerHTML=imgs[i]?`<img src="${imgs[i]}" alt="">`:window._galleryEmoji;
  document.querySelectorAll(".gallery-thumbs button").forEach((b,idx)=>b.classList.toggle("active",idx===i));
}
function submitReview(productId){
  const name=document.getElementById("revName").value.trim(),stars=Number(document.getElementById("revStars").value),text=document.getElementById("revText").value.trim();
  if(!name||!text){toast("Please enter your name and review");return}
  if(!reviews[productId])reviews[productId]=[];
  reviews[productId].unshift({name,stars,text,date:new Date().toLocaleDateString("en-KE")});
  persistReviews();toast("Review submitted");openDetail(productId);
}

function openCheckout(){
  if(!Object.keys(cart).length){toast("Your cart is empty");return}
  appliedCoupon=null;
  const cIn=document.getElementById("couponCode"); if(cIn){cIn.value="";cIn.disabled=!COUPONS_ENABLED;}
  const cMsg=document.getElementById("couponMsg"); if(cMsg)cMsg.innerHTML="";
  const cSec=document.getElementById("couponSection"); if(cSec)cSec.style.display=COUPONS_ENABLED?"":"none";

  const mpesaOn=isMpesaConfigured();
  const mpesaBtn=document.getElementById("mpesaChoice");
  const waBtn=document.getElementById("waChoice");
  const notice=document.getElementById("checkoutNotice");
  if(mpesaBtn){
    mpesaBtn.style.display=mpesaOn?"block":"none";
    if(!mpesaOn){payment="whatsapp";mpesaBtn.classList.remove("selected");if(waBtn)waBtn.classList.add("selected")}
    else if(payment!=="mpesa"&&payment!=="whatsapp"){payment="mpesa";mpesaBtn.classList.add("selected");if(waBtn)waBtn.classList.remove("selected")}
  }
  if(notice){
    notice.innerHTML=mpesaOn
      ?'Pay with M-Pesa on your phone, or send your order on WhatsApp.'
      :'Send your order on WhatsApp to confirm stock and payment.';
  }
  closeModal("cartModal");document.getElementById("checkoutModal").classList.add("open");updateCartUI();updateDeliveryNote();
}
function choosePay(p){
  if(p==="mpesa"&&!isMpesaConfigured()){toast("M-Pesa is not configured");return}
  payment=p;
  document.getElementById("mpesaChoice")?.classList.toggle("selected",p==="mpesa");
  document.getElementById("waChoice")?.classList.toggle("selected",p==="whatsapp");
}
function applyCoupon(){
  const code=(document.getElementById("couponCode").value||"").trim().toUpperCase(),msg=document.getElementById("couponMsg");
  if(!COUPONS_ENABLED){
    appliedCoupon=null;
    if(msg) msg.innerHTML=`<div class="notice" style="margin:6px 0">Promo codes are currently unavailable.</div>`;
    updateCartUI();
    toast("Coupons are disabled");
    return;
  }
  if(!code){appliedCoupon=null;msg.innerHTML="";updateCartUI();return}
  if(COUPONS[code]){appliedCoupon=COUPONS[code];msg.innerHTML=`<div class="discount-applied">Coupon applied: ${appliedCoupon.label}</div>`;updateCartUI();toast("Coupon applied")}
  else{appliedCoupon=null;msg.innerHTML=`<div class="notice" style="margin:6px 0">Invalid coupon code</div>`;updateCartUI()}
}
function updateDeliveryNote(){
  const note=document.getElementById("deliveryNote");
  if(!note) return;
  const town=document.getElementById("buyerTown")?.value||"";
  const loc=(document.getElementById("buyerLocation")?.value||"").toLowerCase();
  const d=DELIVERY_FEES[town];
  if(d){
    if(d.fee!=null) note.textContent=`Estimated delivery to ${d.label}: KSh ${d.fee.toLocaleString("en-KE")}. Final fee confirmed before dispatch.`;
    else note.textContent="Delivery fee for your area will be confirmed on WhatsApp based on location and weight.";
    return;
  }
  if(!loc){note.textContent="Select a town and enter details so we can advise on delivery options and any fee.";return}
  if(loc.includes("nairobi")||loc.includes("mombasa")||loc.includes("kisumu"))note.textContent="Major towns usually have faster delivery options. Final fee is confirmed on WhatsApp.";
  else note.textContent="Delivery to your area will be confirmed with you. Fees depend on distance and courier.";
}
document.getElementById("buyerLocation")?.addEventListener("input",updateDeliveryNote);


/* ---- FAQ / Delivery / Track / Share / Bulk ---- */
function toggleFaq(btn){
  const item=btn.closest('.faq-item');
  const open=item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(x=>x.classList.remove('open'));
  if(!open) item.classList.add('open');
}

const DELIVERY_FEES={
  nairobi:{label:'Nairobi',fee:200,note:'Often same-day or next-day after confirmation'},
  mombasa:{label:'Mombasa',fee:400,note:'Typically 1–2 business days'},
  kisumu:{label:'Kisumu',fee:400,note:'Typically 1–3 business days'},
  nakuru:{label:'Nakuru',fee:350,note:'Typically 1–2 business days'},
  eldoret:{label:'Eldoret',fee:400,note:'Typically 1–3 business days'},
  other:{label:'Other town / site',fee:null,note:'Fee confirmed on WhatsApp based on location and weight'}
};

function onTownChange(){
  const town=document.getElementById('buyerTown')?.value||'';
  const loc=document.getElementById('buyerLocation');
  const box=document.getElementById('delivEstimate');
  if(!box) return;
  if(!town){box.classList.remove('show');box.innerHTML='';updateDeliveryNote();return}
  const d=DELIVERY_FEES[town];
  if(d){
    const feeText=d.fee!=null?`Estimated delivery: <strong>KSh ${d.fee.toLocaleString('en-KE')}</strong>`:'Delivery fee: <strong>confirmed on WhatsApp</strong>';
    box.innerHTML=`${feeText}<br><span style="opacity:.85">${d.note}</span>`;
    box.classList.add('show');
    if(loc && !loc.value.trim()) loc.placeholder=d.label+' — estate, road or site';
  }
  updateDeliveryNote();
}

function getDeliveryFee(){
  const town=document.getElementById('buyerTown')?.value||'';
  const d=DELIVERY_FEES[town];
  return d && d.fee!=null ? d.fee : 0;
}

function trackOrder(){
  const ref=(document.getElementById('trackRef')?.value||'').trim().toUpperCase();
  const box=document.getElementById('trackResult');
  if(!box) return;
  if(!ref){box.className='track-result show';box.innerHTML='Please enter an order reference.';return}

  // 1) Local order history (this browser)
  const local=orderHistory.find(o=>String(o.orderRef||o.id).toUpperCase()===ref || String(o.id)===ref);
  if(local){
    box.className='track-result show';
    box.innerHTML=`<b>Order found</b><br>
      Ref: ${escapeHtml(String(local.orderRef||local.id))}<br>
      Customer: ${escapeHtml(local.name||'')}<br>
      Items: ${escapeHtml(local.items||'')}<br>
      Total: <strong>${money(local.total)}</strong><br>
      Payment: ${escapeHtml(local.payment||'')}<br>
      Status: <strong>${escapeHtml(local.status||'recorded')}</strong><br>
      Date: ${escapeHtml(local.date||'')}`;
    return;
  }

  // 2) Optional: ask live backend if URL configured in Admin
  const backend=getMpesaBackendUrl();
  if(backend){
    box.className='track-result show';
    box.innerHTML='Checking server…';
    fetch(backend+'/api/orders/'+encodeURIComponent(ref))
      .then(r=>r.ok?r.json():Promise.reject())
      .then(data=>{
        box.innerHTML=`<b>Order found (server)</b><br>
          Ref: ${escapeHtml(data.orderRef||ref)}<br>
          Status: <strong>${escapeHtml(data.status||'')}</strong><br>
          Amount: ${money(data.amount||0)}<br>
          ${data.mpesaReceipt?'Receipt: '+escapeHtml(data.mpesaReceipt)+'<br>':''}
          ${data.resultDesc?escapeHtml(data.resultDesc):''}`;
      })
      .catch(()=>{
        box.innerHTML=`No order found for <strong>${escapeHtml(ref)}</strong> in this browser or on the server.<br>Message us on WhatsApp with your name and order details.`;
      });
    return;
  }

  box.className='track-result show';
  box.innerHTML=`No local order found for <strong>${escapeHtml(ref)}</strong>.<br>If you paid via M-Pesa STK, ensure the payment server is set in Admin, or contact us on WhatsApp.`;
}

function shareProductWhatsApp(id){
  const p=products.find(x=>x.id===id);
  if(!p) return;
  const msg=`Hi, I'm interested in this product from Shafra Merchants Ltd:\n${p.name}\nPrice: ${money(p.price)}\nPlease confirm availability.`;
  sendWhatsAppMessage(msg);
}

function shareProductCopy(id){
  const p=products.find(x=>x.id===id);
  if(!p) return;
  const text=`${p.name} — ${money(p.price)} | Shafra Merchants Ltd`;
  if(navigator.clipboard){
    navigator.clipboard.writeText(text).then(()=>toast('Product link text copied')).catch(()=>toast(text));
  } else {
    toast(text);
  }
}


function displayName(p){
  const n=(p.name||'').trim();
  // Keep short names; lightly clean spacing for long technical titles
  return n.replace(/\s+/g,' ').replace(/\*/g,'×');
}
function isBulkProduct(p){
  const n=(p.name||'').toUpperCase();
  return /DISC|BLADE|PAPER|FLAP|FIBER|VELCRO|GRINDING|CUTTING|SAND/.test(n);
}

/* ===== V6: bulk tiers, families, unit price ===== */
function getBulkTiers(p){
  if(!isBulkProduct(p)) return [];
  const base = Number(p.price)||0;
  // Sensible wholesale tiers for discs/blades/paper (approx 8% / 15%)
  return [
    {min:10, price: Math.max(1, Math.round(base * 0.92))},
    {min:50, price: Math.max(1, Math.round(base * 0.85))}
  ];
}
function getUnitPrice(p, qty){
  qty = Number(qty)||1;
  const tiers = getBulkTiers(p);
  let price = Number(p.price)||0;
  for(let i=tiers.length-1;i>=0;i--){
    if(qty >= tiers[i].min){ price = tiers[i].price; break; }
  }
  return price;
}
function bulkTiersHtml(p){
  const tiers = getBulkTiers(p);
  if(!tiers.length) return '';
  return `<div class="bulk-tiers">📦 Bulk: ${tiers.map(t=>`<strong>${t.min}+</strong> @ ${money(t.price)}`).join(' · ')}</div>`;
}
function familyKey(p){
  const n = (p.name||'').toLowerCase();
  // Group obvious size/grit variants
  let base = n
    .replace(/\b\d+(?:\.\d+)?\s*mm\b/g,'')
    .replace(/\bp\d+\b/g,'')
    .replace(/\b\d+t\b/g,'')
    .replace(/\b\d+\s*pcs?\b/g,'')
    .replace(/\b\d+(?:\.\d+)?\s*(kg|w|v|")\b/g,'')
    .replace(/\s+/g,' ')
    .trim();
  // Keep distinct product types separate
  return base || n;
}
function variantLabel(p){
  const n = p.name||'';
  const parts = [];
  const mm = n.match(/(\d+(?:\.\d+)?)\s*mm/i);
  if(mm) parts.push(mm[1]+'mm');
  const grit = n.match(/\bP(\d+)\b/i);
  if(grit) parts.push('P'+grit[1]);
  const teeth = n.match(/\b(\d+)T\b/i);
  if(teeth) parts.push(teeth[1]+'T');
  const inch = n.match(/(\d+(?:\.\d+)?)\s*"/);
  if(inch) parts.push(inch[1]+'"');
  const kg = n.match(/([\d.]+)\s*kg/i);
  if(kg) parts.push(kg[1]+'kg');
  const w = n.match(/(\d+)\s*W\b/i);
  if(w) parts.push(w[1]+'W');
  if(!parts.length){
    // sandpaper-style grit lives in the description, e.g. "SAND PAPER (CP35) 60"
    const g = String(p.desc||'').match(/\)\s*(\d{2,4})\b/);
    if(g) return 'Grit '+g[1];
    const dim = String(p.desc||'').match(/(\d+\*\d+\*\d+)\s*mm/i);
    if(dim) return dim[1].replace(/\*/g,'×')+'mm';
    // otherwise tell identical names apart by product code
    const code = String(p.desc||'').match(/Code:\s*(\S+)/i);
    if(code) return code[1];
    // fallback: last word-ish token
    const bits = n.split(/\s+/);
    return bits[bits.length-1] || n;
  }
  return parts.join(' ');
}
function groupProducts(list){
  const map = new Map();
  list.forEach(p=>{
    const k = familyKey(p);
    if(!map.has(k)) map.set(k, []);
    map.get(k).push(p);
  });
  // Only group when 2+ variants share the key AND they look like size variants
  const groups = [];
  map.forEach((arr, key)=>{
    if(arr.length >= 2){
      // sort by size-ish
      arr.sort((a,b)=>{
        const na = parseFloat((a.name.match(/(\d+(?:\.\d+)?)/)||[0,0])[1]);
        const nb = parseFloat((b.name.match(/(\d+(?:\.\d+)?)/)||[0,0])[1]);
        return na - nb;
      });
      groups.push({key, variants: arr, primary: arr[0]});
    } else {
      groups.push({key, variants: arr, primary: arr[0]});
    }
  });
  return groups;
}
function familyDisplayName(variants){
  const p = variants[0];
  let n = (p.name||'').trim();
  n = n.replace(/\b\d+(?:\.\d+)?\s*mm\b/gi,'').replace(/\bP\d+\b/gi,'').replace(/\b\d+T\b/gi,'').replace(/\s+/g,' ').trim();
  return n || p.name;
}
// selected variant per family on product cards (session only)
const selectedVariant = {};
function getSelectedId(group){
  if(group.variants.length === 1) return group.primary.id;
  const cur = selectedVariant[group.key];
  if(cur && group.variants.some(v=>v.id===cur)) return cur;
  return group.primary.id;
}
function selectVariant(key, id){
  selectedVariant[key] = id;
  // re-render just the card price/stock if possible; simplest: full re-render
  renderProducts();
}




/* ========== M-Pesa STK + WhatsApp checkout ========== */
const MPESA_API_KEY = ""; // optional: set same value as API_SECRET on backend

function placeOrder(){
  const name=document.getElementById("buyerName").value.trim();
  const phone=document.getElementById("buyerPhone").value.trim();
  const loc=document.getElementById("buyerLocation").value.trim();
  if(!name||!phone||!loc){toast("Please complete your name, phone and location");return}
  if(!/^(?:\+?254|0)?[17]\d{8}$/.test(phone.replace(/[\s-]/g,""))){toast("Enter a valid Kenyan phone number, e.g. 0712 345 678");return}
  for(const id of Object.keys(cart)){
    const p=products.find(x=>x.id==id);
    if(!p||cart[id]>Number(p.stock)){toast(`Insufficient stock for ${p?p.name:"an item"}`);return}
  }

  const lines=products.filter(p=>cart[p.id]).map(p=>`${p.name} x${cart[p.id]} @ ${money(getUnitPrice(p,cart[p.id]))} — ${money(getUnitPrice(p,cart[p.id])*cart[p.id])}`).join("\n");
  const subtotal=cartSubtotal(), total=cartTotal();
  const itemSummary=products.filter(p=>cart[p.id]).map(p=>`${p.name} ×${cart[p.id]}`).join(", ");
  const orderItems=products.filter(p=>cart[p.id]).map(p=>{const u=getUnitPrice(p,cart[p.id]);return {name:p.name,qty:cart[p.id],price:u,line:u*cart[p.id]}});

  // If M-Pesa selected and backend URL configured in Admin → STK Push
  const backendUrl=getMpesaBackendUrl();
  if(payment==="mpesa" && backendUrl){
    placeOrderWithMpesa({name,phone,loc,total,itemSummary,orderItems,subtotal,lines,backendUrl});
    return;
  }

  // Fallback: WhatsApp order flow (works immediately)
  placeOrderWithWhatsApp({name,phone,loc,total,itemSummary,orderItems,subtotal,lines});
}

async function placeOrderWithMpesa({name,phone,loc,total,itemSummary,orderItems,subtotal,lines,backendUrl}){
  const btn=document.querySelector("#checkoutModal .primary");
  if(btn){btn.disabled=true;btn.textContent="Sending M-Pesa prompt…"}
  toast("Sending payment request to your phone…");

  try{
    const headers={"Content-Type":"application/json"};
    if(MPESA_API_KEY) headers["x-api-key"]=MPESA_API_KEY;

    const res=await fetch(backendUrl+"/api/orders",{
      method:"POST",
      headers,
      body:JSON.stringify({
        name,
        phone,
        amount:total,
        items:itemSummary,
        location:loc
      })
    });
    const data=await res.json();

    if(!res.ok || !data.success){
      throw new Error(data.error || data.message || "Could not start M-Pesa payment");
    }

    // Save local order record as processing
    const orderRec={
      id:Date.now(),
      date:new Date().toLocaleString("en-KE"),
      name,phone,location:loc,
      items:itemSummary,total,
      payment:"M-Pesa STK",
      coupon:appliedCoupon?appliedCoupon.label:null,
      orderItems,subtotal,
      orderRef:data.orderRef,
      status:"processing"
    };
    orderHistory.unshift(orderRec);
    if(orderHistory.length>50) orderHistory=orderHistory.slice(0,50);
    persistOrders();
    lastOrderData=orderRec;

    closeModal("checkoutModal");
    document.getElementById("confirmText").textContent="Check your phone and enter your M-Pesa PIN to complete payment.";
    document.getElementById("confirmSummary").innerHTML=
      `<strong>Order ${escapeHtml(data.orderRef||"")}</strong><br>`+
      `${escapeHtml(itemSummary)}<br>`+
      `Total: <strong>${money(total)}</strong><br>`+
      `<div style="margin-top:8px"><span class="pulse-wait"></span><span id="mpesaStatusLive">Waiting for payment…</span></div>`+
      `<div style="margin-top:10px"><button class="filter" onclick="pollPaymentStatus('${escapeHtml(String(data.orderRef||'')).replace(/'/g,'')}','${escapeHtml(backendUrl).replace(/'/g,'')}',true)">Refresh status</button></div>`;
    document.getElementById("confirmModal").classList.add("open");

    // Start polling
    pollPaymentStatus(data.orderRef, backendUrl);

  }catch(err){
    console.error(err);
    toast(err.message || "M-Pesa request failed. Try WhatsApp instead.");
    // Offer WhatsApp fallback
    if(confirm("M-Pesa could not be started. Send order via WhatsApp instead?")){
      placeOrderWithWhatsApp({name,phone,loc,total,itemSummary,orderItems,subtotal,lines});
    }
  }finally{
    if(btn){btn.disabled=false;btn.textContent="Continue →"}
  }
}


function launchConfetti(){
  const colors=["#d7a52b","#0b7042","#12a35a","#06452b","#e8bc4a","#ffffff","#3ecf8e"];
  const layer=document.createElement("div");
  layer.className="confetti-layer";
  layer.setAttribute("aria-hidden","true");
  document.body.appendChild(layer);
  const count=48;
  for(let i=0;i<count;i++){
    const piece=document.createElement("div");
    piece.className="confetti-piece";
    const left=Math.random()*100;
    const delay=Math.random()*0.6;
    const duration=1.6+Math.random()*1.4;
    const size=6+Math.random()*8;
    piece.style.left=left+"%";
    piece.style.width=size+"px";
    piece.style.height=(size*1.4)+"px";
    piece.style.background=colors[i%colors.length];
    piece.style.animationDuration=duration+"s";
    piece.style.animationDelay=delay+"s";
    piece.style.transform=`rotate(${Math.random()*360}deg)`;
    layer.appendChild(piece);
  }
  setTimeout(()=>layer.remove(),3200);
}

function showPaymentSuccess(receipt){
  const box = document.querySelector("#confirmModal .confirm-box");
  const summary = document.getElementById("confirmSummary");
  const head = document.querySelector("#confirmModal .modalhead h2");
  if(head) head.textContent = "Payment successful";
  if(box){
    box.innerHTML = `
      <div class="success-anim">
        <div class="success-circle" aria-hidden="true">
          <svg viewBox="0 0 52 52"><polyline points="12,28 22,38 40,16"/></svg>
        </div>
        <div class="success-title">Payment received</div>
        <div class="success-sub">Thank you for your order</div>
        ${receipt ? `<div class="success-receipt">M-Pesa Receipt: ${escapeHtml(receipt)}</div>` : ""}
      </div>`;
  }
  if(summary){
    const items = lastOrderData ? escapeHtml(lastOrderData.items||"") : "";
    const total = lastOrderData ? money(lastOrderData.total) : "";
    summary.innerHTML = items ? `<div style="text-align:center;font-size:13px;margin-top:6px">${items}<br><strong>${total}</strong></div>` : "";
  }
  const ct=document.getElementById("confirmText");
  if(ct) ct.style.display="none";
  launchConfetti();
}

let _mpesaPollTimer=null;
function pollPaymentStatus(orderRef, backendUrl, once){
  if(_mpesaPollTimer) clearInterval(_mpesaPollTimer);

  const check=async()=>{
    try{
      const res=await fetch(backendUrl+"/api/orders/"+encodeURIComponent(orderRef));
      if(!res.ok) return;
      const data=await res.json();
      const el=document.getElementById("mpesaStatusLive");
      if(el) el.textContent = data.status || "…";

      if(data.status==="paid"){
        if(_mpesaPollTimer) clearInterval(_mpesaPollTimer);
        toast("Payment successful! Receipt: "+(data.mpesaReceipt||""));

        // Reduce stock only after confirmed payment
        products=products.map(p=>cart[p.id]?{...p,stock:Math.max(0,Number(p.stock)-cart[p.id])}:p);
        persistProducts();
        cart={}; appliedCoupon=null; persistCart(); updateCartUI(); renderProducts();

        // Update last order
        if(lastOrderData){
          lastOrderData.status="paid";
          lastOrderData.mpesaReceipt=data.mpesaReceipt;
          lastOrderData.payment="M-Pesa STK";
        }
        showPaymentSuccess(data.mpesaReceipt||"");
      }else if(data.status==="failed" || data.status==="cancelled"){
        if(_mpesaPollTimer) clearInterval(_mpesaPollTimer);
        toast(data.resultDesc || "Payment was not completed");
        if(el) el.textContent = data.status + (data.resultDesc?": "+data.resultDesc:"");
      }
    }catch(e){ /* network blip – keep polling */ }
  };

  check();
  if(!once){
    _mpesaPollTimer=setInterval(check, 3000);
    setTimeout(()=>{ if(_mpesaPollTimer) clearInterval(_mpesaPollTimer); }, 120000); // stop after 2 min
  }
}

function placeOrderWithWhatsApp({name,phone,loc,total,itemSummary,orderItems,subtotal,lines}){
  // Reduce stock for WhatsApp path (enquiry) – same as before
  products=products.map(p=>cart[p.id]?{...p,stock:Math.max(0,Number(p.stock)-cart[p.id])}:p);persistProducts();
  const orderRec={id:Date.now(),date:new Date().toLocaleString("en-KE"),name,phone,location:loc,items:itemSummary,total,payment:"WhatsApp",coupon:appliedCoupon?appliedCoupon.label:null,orderItems,subtotal};
  orderHistory.unshift(orderRec);if(orderHistory.length>50)orderHistory=orderHistory.slice(0,50);persistOrders();
  lastOrderData=orderRec;

  let msg=`Hello Shafra Merchants Ltd,\nI would like to place an order:\n${lines}\nSubtotal: ${money(subtotal)}`;
  if(appliedCoupon)msg+=`\nDiscount: ${appliedCoupon.label}`;
  msg+=`\nTotal: ${money(total)}\nName: ${name}\nPhone: ${phone}\nDelivery location: ${loc}\nPreferred payment: WhatsApp confirmation\nTown: ${(document.getElementById("buyerTown")?.value&&document.getElementById("buyerTown").selectedOptions[0].text)||"—"}\nPlease confirm stock, delivery fee and payment instructions.`;

  closeModal("checkoutModal");
  document.getElementById("confirmText").textContent="Your order details have been opened in WhatsApp.";
  document.getElementById("confirmSummary").innerHTML=`<strong>Summary</strong><br>${escapeHtml(itemSummary)}<br>Total: <strong>${money(total)}</strong>${appliedCoupon?`<br>Coupon: ${appliedCoupon.label}`:""}<br>Delivery: ${escapeHtml(loc)}`;
  document.getElementById("confirmModal").classList.add("open");
  sendWhatsAppMessage(msg);
  cart={};appliedCoupon=null;persistCart();updateCartUI();renderProducts();
}


/* PRINTABLE INVOICE */
function printInvoice(){
  if(!lastOrderData){toast("No order data available");return}
  const o=lastOrderData;
  const rows=(o.orderItems||[]).map(i=>`<tr><td style="padding:8px;border-bottom:1px solid #ddd">${escapeHtml(i.name)}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:center">${i.qty}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right">${money(i.price)}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right">${money(i.line)}</td></tr>`).join("");
  const html=`
    <div style="font-family:Arial,sans-serif;max-width:700px;margin:0 auto;padding:20px;color:#111">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #06452b;padding-bottom:16px;margin-bottom:20px">
        <div>
          <h1 style="margin:0;color:#06452b;font-size:22px">SHAFRA MERCHANTS LTD</h1>
          <p style="margin:4px 0 0;font-size:12px;color:#555">Hardware • Tools • Home Improvement<br>Kenya | +254 716 546 479<br>shaframerchantsltd@gmail.com</p>
        </div>
        <div style="text-align:right">
          <h2 style="margin:0;font-size:18px;color:#06452b">ORDER ENQUIRY</h2>
          <p style="margin:4px 0 0;font-size:12px">#${o.id}<br>${escapeHtml(o.date)}</p>
        </div>
      </div>
      <div style="margin-bottom:20px">
        <h3 style="margin:0 0 8px;font-size:14px;color:#06452b">Customer</h3>
        <p style="margin:0;font-size:13px">${escapeHtml(o.name)}<br>${escapeHtml(o.phone)}<br>${escapeHtml(o.location)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px">
        <thead><tr style="background:#f5f5f5"><th style="padding:8px;text-align:left">Item</th><th style="padding:8px;text-align:center">Qty</th><th style="padding:8px;text-align:right">Unit</th><th style="padding:8px;text-align:right">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div style="text-align:right;font-size:14px">
        <p>Subtotal: <strong>${money(o.subtotal||o.total)}</strong></p>
        ${o.coupon?`<p>Discount: ${escapeHtml(o.coupon)}</p>`:""}
        <p style="font-size:18px;color:#06452b">Total: <strong>${money(o.total)}</strong></p>
        <p style="font-size:12px;color:#555">Payment preference: ${escapeHtml(o.payment)}</p>
      </div>
      <div style="margin-top:30px;padding-top:16px;border-top:1px solid #ddd;font-size:11px;color:#666">
        <p>Order summary for Shafra Merchants Ltd. We will confirm stock, delivery fee and payment details with you shortly.</p>
        <p>© ${new Date().getFullYear()} Shafra Merchants Ltd</p>
      </div>
    </div>`;
  const el=document.getElementById("invoicePrint");
  el.innerHTML=html;el.style.display="block";
  window.print();
  setTimeout(()=>{el.style.display="none"},500);
}

function sendWhatsAppMessage(msg){window.open("https://wa.me/254716546479?text="+encodeURIComponent(msg),"_blank")}
function startWhatsApp(){sendWhatsAppMessage("Hello Shafra Merchants Ltd, I would like to make an enquiry / place an order.")}
function startWhatsAppOrder(){sendWhatsAppMessage("Hello Shafra Merchants Ltd, I would like to place an order. Please assist me.")}
function startWhatsAppInquiry(){sendWhatsAppMessage("Hello Shafra Merchants Ltd, I have a product inquiry. Please assist me.")}
function sendEnquiry(){const n=document.getElementById("enqName").value.trim(),p=document.getElementById("enqProduct").value.trim();if(!n||!p){toast("Enter your name and enquiry");return}sendWhatsAppMessage(`Hello Shafra Merchants Ltd, my name is ${n}. My enquiry: ${p}`)}
function productEnquiry(id){const p=products.find(x=>x.id===id);if(!p)return;sendWhatsAppMessage(`Hello Shafra Merchants Ltd, please confirm availability and latest price for ${p.name} (listed at ${money(p.price)}). I may want to order it. ${location.origin}`)}

function closeModal(id){document.getElementById(id).classList.remove("open")}
document.querySelectorAll(".modalback").forEach(back=>back.addEventListener("click",e=>{if(e.target===back)back.classList.remove("open")}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modalback.open").forEach(m=>m.classList.remove("open"))});

function goSlide(n){slide=n;document.querySelectorAll(".slide").forEach((x,i)=>x.classList.toggle("active",i===slide));document.querySelectorAll(".dot").forEach((x,i)=>x.classList.toggle("active",i===slide))}
function moveSlide(d){const n=document.querySelectorAll(".slide").length||1;goSlide((slide+d+n)%n)}
setInterval(()=>moveSlide(1),7000);

function toast(t){const x=document.getElementById("toast");x.textContent=t;x.style.display="block";clearTimeout(window._toast);window._toast=setTimeout(()=>{x.style.display="none"},2400)}

/* ========== MULTI-USER ACCOUNTS ========== */

function togglePasswordVisibility(inputId, btn){
  const input = document.getElementById(inputId);
  if(!input) return;
  const showing = input.type === 'text';
  input.type = showing ? 'password' : 'text';
  if(btn){
    btn.textContent = showing ? '👁' : '🙈';
    btn.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
    btn.title = showing ? 'Show password' : 'Hide password';
  }
}
function getSessionUser(){
  try{
    const raw=sessionStorage.getItem(ADMIN_SESSION);
    if(!raw) return null;
    if(raw==='1') return {username:'admin',role:'admin'}; // legacy
    return JSON.parse(raw);
  }catch(e){return null}
}
function setSessionUser(user){
  sessionStorage.setItem(ADMIN_SESSION,JSON.stringify({username:user.username,role:user.role}));
}
function clearSessionUser(){sessionStorage.removeItem(ADMIN_SESSION)}

/* ---- Admin PIN (gate before username/password) ---- */
const ADMIN_PIN_KEY = 'shafra_admin_pin_v1';
const DEFAULT_ADMIN_PIN = '2026';

function getAdminPin(){
  try{
    const p = localStorage.getItem(ADMIN_PIN_KEY);
    return (p && p.length >= 4) ? p : DEFAULT_ADMIN_PIN;
  }catch(e){ return DEFAULT_ADMIN_PIN; }
}
function setAdminPin(newPin){
  try{ localStorage.setItem(ADMIN_PIN_KEY, String(newPin)); return true; }
  catch(e){ return false; }
}

function openAdmin(){
  const session = getSessionUser();
  if(session && session.username){ openAdminDashboard(); return; }
  // First ask for PIN
  const pinErr = document.getElementById('pinError');
  if(pinErr) pinErr.textContent = '';
  const pinInp = document.getElementById('pinInput');
  if(pinInp){ pinInp.value = ''; }
  document.getElementById('pinModal').classList.add('open');
  setTimeout(()=> document.getElementById('pinInput')?.focus(), 120);
}

function checkAdminPin(){
  const entered = (document.getElementById('pinInput')?.value || '').trim();
  const err = document.getElementById('pinError');
  if(!entered || entered.length < 4){
    if(err) err.textContent = 'Enter the 4-digit PIN.';
    return;
  }
  if(entered !== getAdminPin()){
    if(err) err.textContent = 'Incorrect PIN.';
    toast('Incorrect PIN');
    const pinInp = document.getElementById('pinInput');
    if(pinInp){ pinInp.value = ''; pinInp.focus(); }
    return;
  }
  // PIN correct → show username/password login
  closeModal('pinModal');
  const loginErr = document.getElementById('loginError');
  if(loginErr) loginErr.textContent = '';
  const u = document.getElementById('loginUser'); if(u) u.value = '';
  const p = document.getElementById('loginPass'); if(p) p.value = '';
  document.getElementById('loginModal').classList.add('open');
  setTimeout(()=> document.getElementById('loginUser')?.focus(), 100);
}

async function attemptLogin(){ const e=document.getElementById('loginError'); if(e) e.textContent='Admin login needs Supabase. Fill in supabase-config.js (see README).'; }
function switchAdminTab(tabId){
  const map = {
    products: 'adminPanelProducts',
    orders: 'adminPanelOrders',
    payments: 'adminPanelPayments',
    account: 'adminPanelAccount',
    staff: 'adminPanelStaff'
  };
  document.querySelectorAll('.admin-tab').forEach(btn=>{
    btn.classList.toggle('active', btn.getAttribute('data-admin-tab') === tabId);
  });
  document.querySelectorAll('.admin-panel').forEach(panel=>{
    panel.classList.toggle('active', panel.id === map[tabId]);
  });
}

function openAdminDashboard(){
  const session=getSessionUser();
  if(!session){openAdmin();return}
  document.getElementById('adminPanel').classList.add('open');
  const badge=document.getElementById('adminUserBadge');
  if(badge) badge.textContent='Signed in as '+session.username+' · '+session.role;

  const isAdmin = session.role === 'admin';
  const staffTab = document.getElementById('adminTabStaff');
  const staffPanel = document.getElementById('adminPanelStaff');
  if(staffTab) staffTab.style.display = isAdmin ? '' : 'none';
  if(staffPanel && !isAdmin) staffPanel.classList.remove('active');

  // Staff can still view payments; only staff tab is admin-only
  renderAdminTable();renderOrderTable();renderUserTable();
  const sp=document.getElementById('statProducts');if(sp)sp.textContent=products.length;
  updateCartUI();updateMpesaConfigUI();
  switchAdminTab('products');
}
function closeAdmin(){document.getElementById('adminPanel').classList.remove('open')}
function logoutAdmin(){
  clearSessionUser();
  closeAdmin();
  toast('Logged out');
}
function isStrongPassword(pass){
  if(!pass || pass.length < 8) return {ok:false, msg:'Password must be at least 8 characters.'};
  if(!/[a-zA-Z]/.test(pass)) return {ok:false, msg:'Password must contain at least one letter.'};
  if(!/[0-9]/.test(pass)) return {ok:false, msg:'Password must contain at least one number.'};
  if(pass === 'password' || pass === '12345678'){
    return {ok:false, msg:'Please choose a stronger password (not a default or common one).'};
  }
  return {ok:true};
}


function changeAdminPin(){
  const session = getSessionUser();
  if(!session || session.role !== 'admin'){ toast('Only admins can change the PIN'); return; }
  const current = (document.getElementById('pinChangeCurrent')?.value || '').trim();
  const next = (document.getElementById('pinChangeNew')?.value || '').trim();
  const next2 = (document.getElementById('pinChangeNew2')?.value || '').trim();

  if(current !== getAdminPin()){ alert('Current PIN is incorrect.'); return; }
  if(!/^\d{4,6}$/.test(next)){ alert('New PIN must be 4–6 digits.'); return; }
  if(next !== next2){ alert('New PINs do not match.'); return; }
  if(next === current){ alert('New PIN must be different from the current one.'); return; }

  if(!setAdminPin(next)){ alert('Could not save new PIN.'); return; }
  document.getElementById('pinChangeCurrent').value = '';
  document.getElementById('pinChangeNew').value = '';
  document.getElementById('pinChangeNew2').value = '';
  toast('Access PIN updated');
}

async function changeMyAccount(){ toast('Sign in with Supabase to change your password'); }
function renderUserTable(){}

/* ---- Image compression + multi-upload + CDN ---- */
const IMG_MAX_DIM = 1000;          // long edge — sharp on phones, small files
const IMG_TARGET_BYTES = 160000;   // ~160 KB target per image
const IMG_MAX_FILES = 8;
const IMG_MAX_RAW_BYTES = 12 * 1024 * 1024;

function supportsWebP(){
  try{
    const c=document.createElement('canvas');
    c.width=c.height=1;
    return c.toDataURL('image/webp').indexOf('data:image/webp')===0;
  }catch(e){return false}
}

function canvasToBlob(canvas, type, quality){
  return new Promise(resolve=>{
    if(canvas.toBlob){
      canvas.toBlob(b=>resolve(b), type, quality);
    }else{
      const dataUrl=canvas.toDataURL(type, quality);
      const arr=dataUrl.split(','), mime=(arr[0].match(/:(.*?);/)||[])[1]||type;
      const bin=atob(arr[1]); const u8=new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++) u8[i]=bin.charCodeAt(i);
      resolve(new Blob([u8],{type:mime}));
    }
  });
}

/** Adaptive compress: WebP preferred, quality steps until under target size */
async function compressImageFile(file){
  if(!file || !file.type.startsWith('image/')) throw new Error('Not an image');
  if(file.size > IMG_MAX_RAW_BYTES) throw new Error('File too large (max 12 MB)');

  const url = URL.createObjectURL(file);
  try{
    const img = await new Promise((resolve, reject)=>{
      const im=new Image();
      im.onload=()=>resolve(im);
      im.onerror=()=>reject(new Error('Could not load image'));
      im.src=url;
    });
    let w=img.naturalWidth||img.width, h=img.naturalHeight||img.height;
    if(!w||!h) throw new Error('Invalid image');
    const scale=Math.min(1, IMG_MAX_DIM/Math.max(w,h));
    w=Math.max(1, Math.round(w*scale));
    h=Math.max(1, Math.round(h*scale));

    const canvas=document.createElement('canvas');
    canvas.width=w; canvas.height=h;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#ffffff';
    ctx.fillRect(0,0,w,h);
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(img,0,0,w,h);

    const preferWebP=supportsWebP();
    const type=preferWebP?'image/webp':'image/jpeg';
    const qualities=preferWebP?[0.82,0.72,0.62,0.52]:[0.78,0.68,0.58,0.48];

    let bestBlob=null, bestQ=qualities[0];
    for(const q of qualities){
      const blob=await canvasToBlob(canvas, type, q);
      if(!blob) continue;
      bestBlob=blob; bestQ=q;
      if(blob.size<=IMG_TARGET_BYTES) break;
    }
    if(!bestBlob){
      // last resort JPEG
      bestBlob=await canvasToBlob(canvas,'image/jpeg',0.55);
    }
    const dataUrl=await new Promise((resolve,reject)=>{
      const r=new FileReader();
      r.onload=()=>resolve(r.result);
      r.onerror=reject;
      r.readAsDataURL(bestBlob);
    });
    return {
      dataUrl,
      blob: bestBlob,
      mime: bestBlob.type||type,
      bytes: bestBlob.size,
      width: w,
      height: h,
      quality: bestQ
    };
  }finally{
    URL.revokeObjectURL(url);
  }
}

async function uploadToImgBB(blob, fileName){
  if(!isCdnConfigured()) throw new Error('imgBB not configured');
  // imgBB accepts base64 (without data-URL prefix) or binary via FormData
  const base64 = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const s = String(r.result || '');
      const i = s.indexOf(',');
      resolve(i >= 0 ? s.slice(i + 1) : s);
    };
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
  const form = new FormData();
  form.append('key', imgbbApiKey);
  form.append('image', base64);
  if(fileName) form.append('name', String(fileName).replace(/\.[^.]+$/, '').slice(0, 64));
  const res = await fetch('https://api.imgbb.com/1/upload', { method: 'POST', body: form });
  const data = await res.json().catch(() => ({}));
  if(!res.ok || !data.success || !data.data){
    const msg = (data.error && (data.error.message || data.error)) || data.status_txt || ('Upload failed (' + res.status + ')');
    throw new Error(typeof msg === 'string' ? msg : 'imgBB upload failed');
  }
  // Prefer direct image URL; fall back to display_url / url
  return data.data.image?.url || data.data.display_url || data.data.url;
}

/** Compress then optionally push to imgBB. Returns final URL or data URL string. */
async function processProductImage(file){
  const compressed = await compressImageFile(file);
  if(isCdnConfigured()){
    try{
      const name = (file.name || 'product').replace(/\.[^.]+$/, '') + (compressed.mime.includes('webp') ? '.webp' : '.jpg');
      const remote = await uploadToImgBB(compressed.blob, name);
      return { src: remote, via: 'cdn', bytes: compressed.bytes };
    }catch(err){
      console.warn('imgBB upload failed, using local compress', err);
      toast('imgBB upload failed — saved compressed copy locally');
      return { src: compressed.dataUrl, via: 'local', bytes: compressed.bytes };
    }
  }
  return { src: compressed.dataUrl, via: 'local', bytes: compressed.bytes };
}

function formatBytes(n){
  if(n<1024) return n+' B';
  if(n<1048576) return (n/1024).toFixed(0)+' KB';
  return (n/1048576).toFixed(1)+' MB';
}

function renderAdminImagePreviews(){
  const box=document.getElementById('adminImagePreview');
  if(!box) return;
  if(!pendingProductImages.length){
    box.innerHTML='';
    return;
  }
  const mode=isCdnConfigured()?'imgBB':'local';
  box.innerHTML=pendingProductImages.map((src,i)=>`
    <div class="admin-img-thumb">
      ${i===0?'<span class="img-badge">Main</span>':''}
      <img src="${src}" alt="Preview ${i+1}" loading="lazy">
      <button type="button" class="img-remove" onclick="removePendingImage(${i})" title="Remove" aria-label="Remove image">×</button>
    </div>
  `).join('')+`<div class="admin-img-status">${pendingProductImages.length} image${pendingProductImages.length>1?'s':''} ready · first is main · storage: <strong>${mode}</strong></div>`;
}

function removePendingImage(index){
  pendingProductImages=pendingProductImages.filter((_,i)=>i!==index);
  renderAdminImagePreviews();
  const inp=document.getElementById('adminImage');
  if(inp) inp.value='';
}

async function previewAdminImage(event){
  const input=event.target;
  const files=input.files?Array.from(input.files):[];
  if(!files.length) return;

  const remaining=IMG_MAX_FILES-pendingProductImages.length;
  if(remaining<=0){
    toast('Maximum '+IMG_MAX_FILES+' images per product');
    input.value='';
    return;
  }

  const toProcess=files.slice(0, remaining);
  const statusBox=document.getElementById('adminImagePreview');
  const label=isCdnConfigured()?'Compressing & uploading…':'Compressing images…';
  if(statusBox && !pendingProductImages.length){
    statusBox.innerHTML='<div class="admin-img-status">'+label+'</div>';
  }else{
    toast(label);
  }

  let ok=0, totalBytes=0;
  for(const file of toProcess){
    if(!file.type.startsWith('image/')){
      toast('Skipped non-image file');
      continue;
    }
    try{
      const result=await processProductImage(file);
      pendingProductImages.push(result.src);
      totalBytes+=result.bytes||0;
      ok++;
    }catch(err){
      console.warn(err);
      toast(err.message||'Could not process one image');
    }
  }
  renderAdminImagePreviews();
  input.value='';
  if(ok){
    toast(ok+' image'+(ok>1?'s':'')+' ready'+(totalBytes?' · ~'+formatBytes(totalBytes):''));
  }
}

function addImageFromUrl(){
  const raw=(document.getElementById('adminImageUrl')?.value||'').trim();
  if(!raw){toast('Paste an image URL first');return}
  try{
    const u=new URL(raw);
    if(u.protocol!=='https:' && u.protocol!=='http:') throw new Error('bad');
  }catch{
    toast('Enter a valid http(s) image URL');
    return;
  }
  if(pendingProductImages.length>=IMG_MAX_FILES){
    toast('Maximum '+IMG_MAX_FILES+' images per product');
    return;
  }
  pendingProductImages.push(raw);
  const inp=document.getElementById('adminImageUrl');
  if(inp) inp.value='';
  renderAdminImagePreviews();
  toast('Image URL added');
}

function saveAdminProduct(){
  const name=document.getElementById("adminName").value.trim(),cat=document.getElementById("adminCategory").value,price=Number(document.getElementById("adminPrice").value);
  const oldRaw=document.getElementById("adminOldPrice").value,stock=Math.max(0,Number(document.getElementById("adminStock").value||0));
  const tag=document.getElementById("adminTag").value.trim()||"Featured",desc=document.getElementById("adminDesc").value.trim();
  if(!name||!Number.isFinite(price)||price<=0){alert("Enter a product name and a valid selling price.");return}
  const existing=editingId===null?null:products.find(x=>x.id===editingId);

  let mainImage = '';
  let extraImages = [];
  if(pendingProductImages.length){
    mainImage = pendingProductImages[0];
    extraImages = pendingProductImages.slice(1);
  } else if(existing){
    mainImage = existing.image || '';
    extraImages = Array.isArray(existing.images) ? existing.images.filter(Boolean) : [];
  }

  const product={
    id:existing?existing.id:Math.max(0,...products.map(x=>Number(x.id)||0))+1,
    name,cat,price,
    old:oldRaw?Number(oldRaw):price,
    emoji:existing?.emoji||"📦",
    tag,
    desc:desc||"Contact us for product details.",
    stock,
    image:mainImage,
    rating:existing?.rating||4.0,
    images:extraImages
  };
  if(existing)products=products.map(x=>x.id===editingId?product:x);else products.unshift(product);
  if(!persistProducts())return;resetAdminForm();renderProducts();renderAdminTable();document.getElementById("statProducts").textContent=products.length;toast(existing?"Product updated":"Product added");
}

function editAdminProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;editingId=id;
  document.getElementById("adminName").value=p.name;document.getElementById("adminCategory").value=p.cat;document.getElementById("adminPrice").value=p.price;
  document.getElementById("adminOldPrice").value=p.old||"";document.getElementById("adminStock").value=p.stock??0;document.getElementById("adminTag").value=p.tag||"";document.getElementById("adminDesc").value=p.desc||"";
  // Load existing main + gallery into editable pending list
  pendingProductImages = [];
  if(p.image) pendingProductImages.push(p.image);
  if(Array.isArray(p.images)){
    p.images.forEach(src => { if(src && src !== p.image) pendingProductImages.push(src); });
  }
  renderAdminImagePreviews();
  const inp = document.getElementById('adminImage');
  if(inp) inp.value = '';
  document.getElementById("adminName").scrollIntoView({behavior:"smooth",block:"center"});
}

function deleteAdminProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;if(!confirm(`Delete "${p.name}"?`))return;
  products=products.filter(x=>x.id!==id);delete cart[id];delete wishlist[id];compareList=compareList.filter(x=>x!==id);
  if(!persistProducts())return;persistCart();persistWish();persistCompare();renderProducts();renderAdminTable();updateCartUI();updateCompareBar();document.getElementById("statProducts").textContent=products.length;toast("Product deleted");
}

function resetAdminForm(){
  editingId=null;
  pendingProductImages=[];
  ["adminName","adminPrice","adminOldPrice","adminTag","adminDesc"].forEach(id=>document.getElementById(id).value="");
  document.getElementById("adminCategory").value="Power Tools";
  document.getElementById("adminStock").value=5;
  document.getElementById("adminImage").value="";
  const urlInp=document.getElementById("adminImageUrl"); if(urlInp) urlInp.value="";
  document.getElementById("adminImagePreview").innerHTML="";
}
function renderAdminTable(){const tbody=document.getElementById("adminRows");if(!tbody)return;tbody.innerHTML=products.map(p=>`<tr><td>${p.image?`<img src="${p.image}" alt="">`:""}${escapeHtml(p.name)}</td><td>${escapeHtml(p.cat)}</td><td>${money(p.price)}</td><td>${p.stock??"—"}</td><td><button class="filter" onclick="editAdminProduct(${p.id})">Edit</button> <button class="filter" onclick="deleteAdminProduct(${p.id})">Delete</button></td></tr>`).join("")}
function renderOrderTable(){
  const tbody=document.getElementById("orderRows");if(!tbody)return;
  if(!orderHistory.length){tbody.innerHTML=`<tr><td colspan="5" style="text-align:center;color:var(--muted)">No orders recorded yet.</td></tr>`;return}
  tbody.innerHTML=orderHistory.map(o=>`<tr><td>${escapeHtml(o.date)}</td><td>${escapeHtml(o.name)}<br><small style="color:var(--muted)">${escapeHtml(o.phone)} · ${escapeHtml(o.location)}</small></td><td style="max-width:220px">${escapeHtml(o.items)}</td><td>${money(o.total)}${o.coupon?`<br><small>${escapeHtml(o.coupon)}</small>`:""}</td><td>${escapeHtml(o.payment)}<div style="margin-top:6px"><button class="filter" onclick="printOrder('${o.id}')">Print order</button></div></td></tr>`).join("");
}
function clearOrderHistory(){if(!confirm("Clear all recorded order history?"))return;orderHistory=[];persistOrders();renderOrderTable();updateCartUI();toast("Order history cleared")}
function exportProducts(){const data=JSON.stringify(products,null,2),blob=new Blob([data],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="shafra-products-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);toast("Products exported")}
function importProducts(event){
  const file=event.target.files&&event.target.files[0];if(!file)return;
  const reader=new FileReader();reader.onload=()=>{try{
    const data=JSON.parse(reader.result);if(!Array.isArray(data)||!data.length){alert("Invalid JSON");return}
    if(!confirm(`Import ${data.length} products? This will replace the current catalogue.`))return;
    products=data.map((p,i)=>({id:p.id||i+1,name:p.name||"Unnamed",cat:p.cat||"Accessories",price:Number(p.price)||0,old:Number(p.old)||Number(p.price)||0,emoji:p.emoji||"📦",tag:p.tag||"Imported",desc:p.desc||"",stock:Number(p.stock)||0,image:p.image||"",rating:Number(p.rating)||4.0,images:Array.isArray(p.images)?p.images:[]}));
    if(!persistProducts())return;renderProducts();renderAdminTable();document.getElementById("statProducts").textContent=products.length;toast("Products imported");
  }catch(e){alert("Could not parse JSON file.")}};reader.readAsText(file);event.target.value="";
}


/* ---- Lightbox ---- */
function openLightbox(src){
  if(!src) return;
  const lb=document.getElementById("lightbox");
  const img=document.getElementById("lightboxImg");
  if(!lb||!img) return;
  img.src=src;
  lb.classList.add("open");
  document.body.style.overflow="hidden";
}
function closeLightbox(){
  const lb=document.getElementById("lightbox");
  if(lb) lb.classList.remove("open");
  document.body.style.overflow="";
}

/* ---- PWA Install (engagement-aware) ---- */
let deferredPrompt=null;
const INSTALL_DISMISS_DAYS=14;
const INSTALL_MIN_VISITS=2;
const INSTALL_MIN_SECONDS=45;

function installStorageGet(key, fallback){
  try{const v=localStorage.getItem(key);return v==null?fallback:v}catch(e){return fallback}
}
function installStorageSet(key, value){
  try{localStorage.setItem(key,value)}catch(e){}
}

function isStandalone(){
  return window.matchMedia("(display-mode: standalone)").matches
    || window.navigator.standalone===true
    || document.referrer.includes("android-app://");
}

function canShowInstallPrompt(){
  if(isStandalone()) return false;
  if(installStorageGet("shafra_installed","")==="1") return false;
  const dismissedAt=Number(installStorageGet("shafra_install_dismissed_at","0"));
  if(dismissedAt){
    const days=(Date.now()-dismissedAt)/86400000;
    if(days<INSTALL_DISMISS_DAYS) return false;
  }
  const visits=Number(installStorageGet("shafra_visit_count","0"));
  const engaged=installStorageGet("shafra_engaged","")==="1";
  return visits>=INSTALL_MIN_VISITS || engaged;
}

function markEngaged(){
  installStorageSet("shafra_engaged","1");
  maybeShowInstallBanner();
}

function recordVisit(){
  const visits=Number(installStorageGet("shafra_visit_count","0"))+1;
  installStorageSet("shafra_visit_count",String(visits));
  // Time-on-site engagement
  setTimeout(()=>{
    installStorageSet("shafra_engaged","1");
    maybeShowInstallBanner();
  }, INSTALL_MIN_SECONDS*1000);
}

function maybeShowInstallBanner(){
  if(!deferredPrompt) return;
  if(!canShowInstallPrompt()) return;
  const ban=document.getElementById("installBanner");
  if(!ban || ban.classList.contains("show")) return;
  ban.classList.add("show");
}

window.addEventListener("beforeinstallprompt",(e)=>{
  e.preventDefault();
  deferredPrompt=e;
  maybeShowInstallBanner();
});

function triggerInstall(){
  if(!deferredPrompt){
    toast("Use your browser menu → Install app");
    return;
  }
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then((choice)=>{
    deferredPrompt=null;
    if(choice && choice.outcome==="accepted"){
      installStorageSet("shafra_installed","1");
    }
    dismissInstall(true);
  });
}

function dismissInstall(fromInstall){
  const ban=document.getElementById("installBanner");
  if(ban) ban.classList.remove("show");
  if(!fromInstall){
    installStorageSet("shafra_install_dismissed_at", String(Date.now()));
  }
}

window.addEventListener("appinstalled",()=>{
  installStorageSet("shafra_installed","1");
  dismissInstall(true);
  toast("Shafra app installed — thank you!");
});

// Track visit + light engagement signals
recordVisit();
document.addEventListener("click",(e)=>{
  const t=e.target.closest && e.target.closest("button, a, .add, .product, .cat, .view");
  if(t) markEngaged();
}, {passive:true, once:false});

function bindDetailLightbox(){
  const main=document.getElementById("mainGallery");
  if(!main) return;
  const img=main.querySelector("img");
  if(img && img.src){
    main.style.cursor="zoom-in";
    main.title="Tap to enlarge";
    main.onclick=function(){openLightbox(img.src)};
  }
}


function shareWishlistWhatsApp(){
  const entries=products.filter(p=>wishlist[p.id]);
  if(!entries.length){toast("Wishlist is empty");return}
  const lines=entries.map(p=>`• ${p.name} — ${money(p.price)}`).join("\n");
  const msg=`Hi, I'm interested in these items from Shafra Merchants Ltd:\n${lines}\nPlease confirm availability.`;
  sendWhatsAppMessage(msg);
}


/* ===== V6 Product Finder ===== */
const finderState = {material:null, size:null, job:null};
function openProductFinder(){
  finderRestart();
  document.getElementById('finderModal').classList.add('open');
}
function finderRestart(){
  finderState.material = finderState.size = finderState.job = null;
  document.querySelectorAll('#finderSteps .finder-step').forEach((el,i)=>{
    el.classList.toggle('active', i===0);
  });
  document.querySelectorAll('#finderSteps .finder-opt').forEach(b=>b.classList.remove('selected'));
  const res = document.getElementById('finderResults');
  if(res) res.innerHTML = '';
}
function finderGoStep(n){
  document.querySelectorAll('#finderSteps .finder-step').forEach(el=>{
    el.classList.toggle('active', el.getAttribute('data-step')===String(n));
  });
}
function finderPick(step, value, btn){
  const parent = btn.closest('.finder-opts');
  if(parent) parent.querySelectorAll('.finder-opt').forEach(b=>b.classList.remove('selected'));
  btn.classList.add('selected');
  if(step===1){ finderState.material = value; finderGoStep(2); }
  else if(step===2){ finderState.size = value; finderGoStep(3); }
  else if(step===3){ finderState.job = value; finderShowResults(); finderGoStep(4); }
}
function finderScore(p){
  const n = (p.name+' '+(p.desc||'')+' '+(p.cat||'')).toLowerCase();
  let s = 0;
  const {material, size, job} = finderState;
  // material
  if(material==='metal'){
    if(/metal|cutting disc|grinding wheel|hacksaw|tct|bi-metal|steel/.test(n)) s+=5;
    if(/diamond|concrete|masonry|glass|wood|curtain|lock|handle/.test(n) && !/metal/.test(n)) s-=2;
  } else if(material==='concrete'){
    if(/diamond|segment|rim|turbo|masonry|concrete/.test(n)) s+=5;
    if(/metal cutting|woodworking|curtain|lock/.test(n)) s-=2;
  } else if(material==='wood'){
    if(/wood|tct|hacksaw|flap|sandpaper|velcro|fiber/.test(n)) s+=5;
    if(/metal cutting disc|diamond glass/.test(n)) s-=1;
  } else if(material==='glass'){
    if(/glass|tile|rim diamond|diamond/.test(n)) s+=5;
  }
  // size
  if(size && size!=='any'){
    if(n.includes(size+'mm') || n.includes(size+' mm')) s+=4;
    else if(/\d+\s*mm/.test(n)) s-=1; // wrong size penalty if it has a size
  }
  // job
  if(job==='cut'){
    if(/cutting|saw blade|hacksaw|cut/.test(n)) s+=4;
    if(/grinding wheel|flap|fiber|sandpaper|brush/.test(n)) s-=1;
  } else if(job==='grind'){
    if(/grinding|grind|cup brush|wire brush/.test(n)) s+=4;
    if(/cutting disc|saw blade/.test(n)) s-=1;
  } else if(job==='finish'){
    if(/flap|fiber|velcro|sandpaper|sand/.test(n)) s+=5;
  } else if(job==='drill'){
    if(/drill|hole saw|hammer|rotary|bit/.test(n)) s+=5;
    if(/disc|blade|brush/.test(n)) s-=2;
  }
  if(Number(p.stock)<=0) s-=10;
  return s;
}
function finderShowResults(){
  const scored = products.map(p=>({p, s:finderScore(p)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
  // diversify families
  const seen = new Set();
  const top = [];
  for(const x of scored){
    const fk = familyKey(x.p);
    if(seen.has(fk)) continue;
    seen.add(fk);
    top.push(x.p);
    if(top.length>=5) break;
  }
  const box = document.getElementById('finderResults');
  if(!top.length){
    box.innerHTML = `<div class="empty" style="padding:20px"><b>No clear match</b><p style="margin-top:6px">Try different answers, or message us on WhatsApp with your job and grinder size.</p>
      <button class="primary" style="margin-top:10px" onclick="closeModal('finderModal');startWhatsApp()">Ask on WhatsApp</button></div>`;
    return;
  }
  box.innerHTML = top.map(p=>{
    const st = getStockStatus(p);
    return `<div class="finder-result">
      <div class="emoji">${p.image?`<img src="${p.image}" alt="" style="width:44px;height:44px;object-fit:contain">`: (p.emoji||'🔧')}</div>
      <div class="info">
        <b>${escapeHtml(displayName(p))}</b>
        <small>${escapeHtml(p.cat)} · ${money(p.price)} · <span class="${st.cls}">${st.text}</span></small>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="add" style="padding:6px 12px;font-size:12px" ${Number(p.stock)>0?'':'disabled'} onclick="addToCart(${p.id});toast('Added to cart')">Add</button>
        <button class="view" style="padding:6px 12px;font-size:12px" onclick="closeModal('finderModal');openDetail(${p.id})">View</button>
      </div>
    </div>`;
  }).join('');
}
// wire option clicks
document.addEventListener('click', function(e){
  const opt = e.target.closest && e.target.closest('#finderSteps .finder-opt');
  if(!opt) return;
  const stepEl = opt.closest('.finder-step');
  const step = Number(stepEl && stepEl.getAttribute('data-step'));
  const val = opt.getAttribute('data-v');
  if(step && val) finderPick(step, val, opt);
});

loadState();
document.getElementById("year").textContent=new Date().getFullYear();
payment=isMpesaConfigured()?"mpesa":"whatsapp";
renderProducts();renderFeatured();updateCartUI();updateCompareBar();
/* category chip scroll fade */
(function(){
  const wrap=document.querySelector('.cat-scroll-wrap');
  const sc=document.querySelector('.cat-scroll');
  if(!wrap||!sc) return;
  const sync=()=>{
    const end=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-8;
    wrap.classList.toggle('at-end', end);
  };
  sc.addEventListener('scroll', sync, {passive:true});
  window.addEventListener('resize', sync);
  sync();
})();

/* ========== SECRET ADMIN ACCESS ========== */
/* Desktop: Ctrl + Alt + A
   Mobile:  Long-press (hold ~0.8s) the brand logo / company name
   Also:    Visit page with #admin in the URL */
(function setupSecretAdminAccess(){
  // 1. Keyboard shortcut (desktop)
  document.addEventListener('keydown', function(e){
    if ((e.ctrlKey || e.metaKey) && e.altKey && (e.key === 'a' || e.key === 'A')) {
      e.preventDefault();
      openAdmin();
    }
  });

  // 2. URL hash support: yoursite.com/#admin
  if (location.hash === '#admin') {
    setTimeout(function(){ openAdmin(); }, 300);
  }
  window.addEventListener('hashchange', function(){
    if (location.hash === '#admin') openAdmin();
  });

  // 3. Long-press on brand logo (works great on mobile)
  const brand = document.querySelector('a.brand');
  if (!brand) return;

  let pressTimer = null;
  const LONG_PRESS_MS = 800;

  function startPress(e){
    // Don't block normal click for scroll-to-top
    pressTimer = setTimeout(function(){
      pressTimer = null;
      // Tiny vibration feedback if available
      if (navigator.vibrate) try { navigator.vibrate(40); } catch(_){}
      openAdmin();
    }, LONG_PRESS_MS);
  }
  function cancelPress(){
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  }

  brand.addEventListener('touchstart', startPress, {passive: true});
  brand.addEventListener('touchend', cancelPress);
  brand.addEventListener('touchmove', cancelPress);
  brand.addEventListener('touchcancel', cancelPress);

  // Also support mouse long-press (desktop testing)
  brand.addEventListener('mousedown', function(e){
    if (e.button === 0) startPress(e);
  });
  brand.addEventListener('mouseup', cancelPress);
  brand.addEventListener('mouseleave', cancelPress);
})();

