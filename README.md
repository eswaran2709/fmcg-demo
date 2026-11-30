# KAINOVEX — FMCG & Natural Products Store Management Demo
React + Vite + Tailwind + Framer Motion + GSAP + Recharts. Fully local (localStorage), no backend.
## Run
    npm install
    npm run dev     # open http://localhost:5173
Storefront: `/` · Admin dashboard: `/admin` (no login in this demo) · Order tracking: `/track` (try KX1000200).
Product images are generated SVGs in `public/images` (`npm run images` regenerates them).
## Features
Storefront: hero, categories, catalogue with search/sort/price/stock filters, product page with zoom + accordions, cart drawer, coupons, COD checkout with stock validation, animated order tracker.
Admin: overview charts with date filter, product CRUD/duplicate/publish/image upload, order status + tracking number, coupons CRUD, store & homepage settings, reset demo data. All changes reflect in the storefront instantly.
Coupons to try: WELCOME10, NATURAL100, FESTIVE20.
