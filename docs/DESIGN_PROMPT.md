Read REQUIREMENTS.md fully. Create a plan to design and build a premium, richly animated front end for the Sagar Digital Service website. Show me the plan first and build only after I approve it.

## Scope
- Design and front end for all public pages, customer account pages and admin screens.
- Use static demo data. No real backend, payments or authentication yet.
- Keep data access in one layer, so a real API can replace the demo data later.

## Existing components
- First check the project for existing components, styles and libraries. Reuse and extend them, and do not rebuild what already works.
- If something is missing, use well-maintained free libraries, for example shadcn/ui, Framer Motion, GSAP, Lenis and Lucide icons. Check each licence allows commercial client work, and list what you add.
- Build one shared component library and use it on every page: header, footer, buttons, cards, forms, filters, gallery, lightbox, modal, toast, stepper, tables, skeletons and empty states.
- If the project is empty, recommend a stack and set it up.

## Premium design
- The quality of an international printing and design brand, not a template.
- Glassmorphism on a smoky white background with soft animated clouds, plus a matching dark mode.
- Large confident headings, generous spacing, soft shadows and modern gradients.
- Readable fonts; cursive only for small highlights.
- Theme colours come from tokens that the admin can change, with presets, preview, reset and a contrast warning.
- Mobile first, then tablet, laptop and desktop.

## Full animation
- Animated smoke background, strongest in the hero.
- Page transitions, smooth scrolling and staggered scroll reveals.
- Hero headline reveal and a subtle parallax on images.
- Glass navigation bar that changes on scroll.
- Hover effects on buttons, images and cards, with a 3D tilt on featured products.
- Add-to-cart fly animation, cart drawer and quantity changes.
- Animated steps in the custom order form, with upload progress.
- Order tracking timeline, portfolio filter transitions and full-screen preview.
- Animated counters, testimonial slider, loading screen and skeletons.
- Smooth light and dark switching.
- One shared set of timings and easing curves, so the motion feels consistent.

## Animation limits
- Aim for 60 fps on a mid-range Android phone. Animate mainly transform and opacity.
- Lighten smoke, blur, 3D and parallax on phones and low-end devices.
- Respect the reduced-motion setting.
- Animation must never delay reading, clicking or checkout. Keep admin screens calm.

## Pages
Home, Shop, Product Details, Services, Custom Printing Order, Upload Design, Portfolio, About, Contact, Cart, Checkout, Login/Register, My Account, My Orders, Track Order, FAQ, Privacy Policy, Terms, Return and Refund Policy, 404, and the admin screens.

## Demo content
- No page or section may be empty or show "lorem ipsum".
- Where the client has given no content, write realistic static demo content for a printing and signage business in Nepal, with prices in NPR.
- Include all 12 product categories, with several products each, and portfolio items for every portfolio category.
- Use free-to-use or self-made placeholder images, and record their sources. Take nothing from baraprinthouse.com.np or other businesses.
- Label demo reviews, statistics and project examples as "Sample". Use obviously fake phone numbers, emails and bank or QR details.
- Mark legal pages as drafts for the client to review.
- Keep all demo content in one folder, and give me a list of what the client must replace before launch.

## Reference
Review https://baraprinthouse.com.np/ to see what to improve. Do not copy its design, text, images or branding.

## The plan must contain
1. What already exists and what you will reuse.
2. Stack and libraries to add.
3. Design system and colour tokens.
4. Page-by-page layout and animation list.
5. Build order in stages: design system, Home, then the other pages. I approve the Home page before you continue.
6. How you will check responsiveness, both colour modes, accessibility and performance.
