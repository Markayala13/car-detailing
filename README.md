# Trujillo Detailing — Mobile Auto Spa (Toronto & GTA)

Complete multi-page static website for **Trujillo Detailing — Mobile Auto Spa**, built from scratch following the **White Details (`whitedetails.co.uk`)** architectural design language adapted to Trujillo Detailing's high-contrast warm off-white (`#FAF9F6`), charcoal-black (`#111111`), bright yellow (`#F6CC48`), and deep gold (`#C79A00`) visual identity.

## Design DNA & Visual System
- **Base & Contrast**: Warm off-white (`#FAF9F6`) with near-black (`#101010`) text alternating with hard-contrast charcoal-black (`#111111`) bands for the Hero, How It Works (process), Booking, Service Heroes, and Footer (`#0A0A0A`).
- **Accent Colours**: Bright yellow (`#F6CC48`) for graphic accents, diagonal slant edges, arrow boxes, underlines, italic accent words, and primary buttons; deeper gold (`#C79A00`) for large prices reading on white cards.
- **Typography**: `Archivo Black` for large display headlines with one italic accent word (`Archivo` 800 Italic), paired with `Inter` for clean, generous body copy and uppercase letter-spaced kickers.
- **Layout Signatures**:
  - Large alternating photo/text service blocks on the Home page with `"Service Name →"` arrow links landing on the 6 dedicated service pages.
  - Angled SVG diagonal slant dividers with `#F6CC48` stripe transitions between dark and light bands across Home and all 6 Service pages.
  - Squared corners (`border-radius: 0`), crisp `1px` structural borders, and calm photographic hover/scroll animations respecting `prefers-reduced-motion`.
- **Photography**: All 47 photographs across the site (17 on Home + 5 per Service page × 6 services = 30 Service images) generated exclusively with **Nano Banana 3 (`nano-banana-3`)**. Each Service page features a 16:9 hero photo and a 4-photo (3:2) **PROJECTS** gallery showcasing different vehicle types, models, and paint colours (SUV, sedan, pickup, sports car, hatchback, minivan in black, white, silver, grey, red, blue, tan) with men's hands in black nitrile gloves.

## Pages & Entry Paths
- `/` (`index.html`) — Home page (Hero, Trust Strip, About Strip, 6 Alternating Service Blocks, 5 Package Cards, 4-Step Process, 6-Photo Full-Bleed Gallery, 6-Item FAQ, WhatsApp Prefill Booking Form + Direct Tap Targets + Toronto/GTA Google Map, Black Footer, Floating WhatsApp Button, LocalBusiness/AutoWash JSON-LD Schema).
- `/packages/` (`packages/index.html`) — Packages & Pricing page with 5 pure white price cards, large `#C79A00` CAD pricing, WhatsApp & SMS Text CTAs, and `"All prices in CAD."` note.
- `/services/premium-hand-wash/` (`services/premium-hand-wash/index.html`) — Premium Hand Wash service detail page (Hero: foam-covered black SUV; Projects: white sedan, silver pickup, red sports car, grey SUV).
- `/services/interior-detailing/` (`services/interior-detailing/index.html`) — Interior Detailing service detail page (Hero: black leather SUV interior; Projects: sedan vacuum, pickup cloth seat extraction, sports car console, tan leather luxury SUV).
- `/services/exterior-detailing/` (`services/exterior-detailing/index.html`) — Exterior Detailing service detail page (Hero: black sedan at golden hour; Projects: white SUV machine polishing, blue coupe sealant, pickup tire dressing, silver sedan water beading).
- `/services/ceramic-coating/` (`services/ceramic-coating/index.html`) — Ceramic Coating service detail page (Hero: black coupe ceramic application; Projects: red sports car hood, white SUV water sheeting, silver sedan gloss reflection, grey pickup curing).
- `/services/salt-stain-removal/` (`services/salt-stain-removal/index.html`) — Salt Stain Removal service detail page (Hero: pickup salt-crusted carpet; Projects: sedan floor mat salt lines, SUV carpet scrubbing, hatchback mat extraction, minivan restored mats).
- `/services/engine-bay-steam/` (`services/engine-bay-steam/index.html`) — Engine Bay & Steam service detail page (Hero: pickup engine bay steam; Projects: sports car engine degreaser brush, SUV engine block steam, dressed sedan engine bay, steering wheel steam disinfection).

## Contact & Booking Channels
- **WhatsApp**: `(416) 820-2897` (`https://wa.me/14168202897`)
- **SMS Text**: `(905) 783-2084` (`sms:+19057832084`)
- **Cities Served**: Toronto · Vaughan · Mississauga · Brampton · Markham
