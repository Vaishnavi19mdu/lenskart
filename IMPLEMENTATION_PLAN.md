# Implementation Plan — Lenskart High-Fidelity Reconstruction

## Reference Analysis Summary (`https://www.lenskart.com/`)
Observed via live browser inspection:
- **Modernized editorial aesthetic**: High-contrast serif display headings (`Playfair Display`) paired with clean geometric sans-serif (`Inter`), pure `#FFFFFF` canvas, `#F5F5F5` studio product backdrops, `#FBF9F7` warm cart canvas, `#000000` dark showcase/footer/CTAs, `#E5E5E5` hairline borders, sharp `0px` card/button corners, and circular color swatches.
- **Navigation**: Single horizontal bar (`~72px`) — transparent over homepage hero, solid white on scroll and inner pages. Infinity-glasses mark, primary links (`Eyeglasses`, `Sunglasses`, `Contact Lenses`, `Stores`, `Try @ Home`, plus `FrameFit` & `LensLab`), hover mega-dropdowns, `Search` overlay, Wishlist, Cart, and Account popover.
- **PLP**: Editorial H1 + count + breadcrumb, top toolbar (`FrameFit` / `Sort by` / `Filters`), slide-over Filters drawer with accordions (`APPLY` / `RESET`), 4-column desktop grid (3 tablet / 2 mobile), square studio photo, hover actions (`Wishlist`, `360°`), truncated title + circular swatches + `+N`, bold price + strikethrough MRP.
- **PDP**: 2-column layout (stacked image gallery + floating `Try on` / `360°` triggers on left; serif title, wishlist heart, color swatches, `S/M/L/XL` sizes, benefit strip, full-width black `SELECT LENSES` CTA opening a 3-step lens drawer on right), followed by delivery check, structured specifications, reviews, FAQs, and related products.
- **Cart / Wishlist / Auth**: Full-page Cart on warm off-white surface + slide-over CartDrawer; full-page Wishlist; centered Auth modal with editorial banner and WhatsApp updates toggle.

## Architecture & Modules
1. **Stack**: React + Vite (JavaScript), Tailwind CSS, React Router DOM, Lucide React, Context API + `localStorage`.
2. **Data (`src/data/`)**:
   - `products.js`: 30 eyewear products (22 eyeglasses, 8 sunglasses) with authentic specs (`lensWidth`, `bridgeWidth`, `templeLength`, `frameWidth`, `shape`, `material`, `variants`, `price`, `originalPrice`, `discount`, `rating`).
   - `editorial.js`: Homepage editorial collections, materials, brands, shapes, and contact lens items.
   - `lenses.js`: LensLab lens types, materials/indices, coatings, add-ons, and illustrative demo pricing.
3. **State (`src/context/StoreContext.jsx`)**: Cart (with lens config & variants), Wishlist, Demo Auth & Order History, FrameFit preferences & comparison list, Search/Auth/CartDrawer/LensLab UI modals, Toast notifications.
4. **Innovations**:
   - **FrameFit (`/framefit`)**: Interactive sizing matcher using the exact formula `100 - |Δlens|*3 - |Δbridge|*2 - |Δtemple|*1` (clamped 0–100), SVG frame measurement guide, compatibility ring, per-dimension delta explanations, ranked recommendations, and side-by-side comparison table (up to 3 frames).
   - **LensLab (`LensLabDrawer` & `/lenslab`)**: 3-step lens customization studio (`Power Type → Lens & Coatings → Prescription & Summary`) with live price breakdown and direct Add to Bag.
5. **Routes**: `/`, `/shop`, `/eyeglasses`, `/sunglasses`, `/contact-lenses`, `/product/:id`, `/framefit`, `/lenslab`, `/cart`, `/wishlist`, `/profile`, `/stores`.
6. **Transparency**: Clearly marked as a hackathon reconstruction demo with illustrative pricing, demo `localStorage` authentication, and approximate FrameFit sizing guidance.
