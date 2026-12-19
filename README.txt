Shafra Merchants Ltd — website package
======================================

Contents
--------
index.html              Full storefront
netlify.toml            Netlify build + headers + redirects (single source of truth)
manifest.json           PWA manifest
sw.js                   Service worker
favicon.* / icon-*      Icons (light + dark mode)
README.txt              This file

--------------------------------------------------
Deploy on Netlify (recommended)
--------------------------------------------------

Option A — Drag & drop (fastest)
  1. Go to https://app.netlify.com/drop
  2. Drag the entire "shafra-website" folder onto the page
  3. Netlify gives you a live URL (e.g. random-name.netlify.app)
  4. Site settings → Domain management → Add custom domain (optional)

Option B — Netlify UI from Git
  1. Push this folder to GitHub/GitLab/Bitbucket
  2. https://app.netlify.com → Add new site → Import from Git
  3. Build settings:
       Base directory:   (leave empty, or path to this folder)
       Build command:    (leave empty — already set in netlify.toml)
       Publish directory: .   (or the folder name if repo root is parent)
  4. Deploy

Option C — Netlify CLI
  npm install -g netlify-cli
  cd shafra-website
  netlify login
  netlify init          # first time: create site
  netlify deploy --prod # publish

After deploy
  - Open the site URL and check the tab favicon (light/dark)
  - Test WhatsApp buttons and product search
  - Admin: Ctrl+Alt+A, or visit yoursite.netlify.app/#admin
  - Optional: Site settings → Domain → Add shaframerchants.co.ke
  - Optional: Enable HTTPS (on by default) and pretty URLs

Custom domain (Kenya / existing domain)
  1. Netlify → Domain management → Add domain
  2. At your DNS provider add:
       A     @     75.2.60.5          (Netlify load balancer)
       CNAME www   your-site.netlify.app
     or use Netlify DNS nameservers for automatic SSL

--------------------------------------------------
Local preview
--------------------------------------------------
  Open index.html in a browser, or:
  npx serve .
  python3 -m http.server 8080

Admin access
  Desktop: Ctrl + Alt + A
  Mobile:  long-press brand logo
  URL:     /#admin  or  /admin (redirects to /#admin on Netlify)

--------------------------------------------------
V6 high-impact features (implemented)
--------------------------------------------------
1. Variant picker
   Same product family (e.g. Metal Cutting Disc 115/180/230/355mm,
   Fiber Disc size + grit) is shown as one card with size/grit chips.
   Catalogue cards reduced from 70 individual items to ~43 groups.

2. Bulk pricing tiers
   Discs, blades, flap/fiber/sandpaper etc. show 10+ and 50+ unit prices.
   Cart and Quick View use the tier that matches quantity automatically.
   Detail page lists the tiers.

3. "What do I need?" finder
   Button on the Products section. 3-step quiz: material → grinder size
   → job type. Recommends matching products with Add / View.

4. Delivery cost estimator in cart
   Town dropdown in the cart shows fee + timing (same data as checkout).
   Selection syncs to checkout.

5. Printable quote / saved list
   From the cart: "Get quote / print list" opens a quote modal (print or
   copy). "Send list on WhatsApp" builds a structured order message with
   bulk rates and selected delivery area.
