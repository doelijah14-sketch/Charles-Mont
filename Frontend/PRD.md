# Charles Mont — PRD

## Original problem statement
"I want u to make the absolute best website u can possibly can for my brand "Charles Mont", I want you to add animations, use all the clothes, display them wth different colors and categories.make sure when doin the colors they are the same clothes not different ensure that its the highest quality possible for the images of clothing, make it look professional and appealing for buyers and add buttons to go on to different pages."
Follow-up: user uploaded 2 logo sheets + 3 product collages; "make sure it says only in Sydney aus for the hat ensure that it isn't just the dog maybe just have it to have the words Charles mont only and the rest of it".

## Architecture
- React (CRA) + framer-motion + lenis + Tailwind; fonts self-hosted via @fontsource (Cormorant Garamond, Plus Jakarta Sans, IBM Plex Mono)
- Product data in `frontend/src/data/products.js`; images in `frontend/public/products/*.webp` (AI-generated from the user's collages: one base packshot per garment, colourways created by editing that same image)
- Bag in localStorage per browser (CartContext)
- FastAPI: POST /api/orders (server-side prices, NSW postcode check, no payment), POST /api/newsletter, POST /api/contact (MongoDB)

## Pages
Home (intro curtain, masked hero, 3D crest badge, parallax, marquee, 9-category bento, colour study, essentials, story, Sydney cap), Shop (category + colour filters, sort), Product (swatches swap same garment, sizes, add to bag), Lookbook, About, Contact, Bag/Checkout + confirmation.

## Implemented (2026-12-04)
- 9 products, 24 colourways, cap shows "CHARLES MONT / SYDNEY, AUS" (no dog-only)
- Logo crest cut from the user's logo sheet; favicon
- Delivery is "Sydney, AUS only" across the site

## Placeholders / mocked
- Prices (A$79–289), product names, descriptions are placeholders
- Contact email / Instagram shown as [placeholders]
- Checkout takes NO payment (order saved, confirmed by email manually)

## Backlog
- P1: Real payments (Stripe), admin order view, order email notifications
- P2: Size guide, wishlist, product zoom, Instagram feed
