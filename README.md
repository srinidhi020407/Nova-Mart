# NovaMart — Vibrant Full-Stack E-Commerce Storefront 🛍️

A modular, responsive e-commerce web application featuring dynamic product filtering, a slide-out shopping cart with GST and promo code calculations, user authentication, and persistent order history tracking.

## 🚀 Live Demo
🔗 **[View Live Storefront on Vercel](https://vercel.app)** *(Replace with your live Vercel URL after deploying)*

## ✨ Core Features
- **Interactive Product Catalog:** Filter by category (`Electronics`, `Fashion`, `Home & Desk`, `Fitness`), search in real time, and sort by price or top ratings.
- **Slide-Out Shopping Cart:** Add items, adjust quantities, apply promo code `NOVA20` (20% off), and view automatic 18% GST calculations.
- **User Authentication System:** Register or sign in to link carts and orders to a user profile.
- **Order History & Receipts:** Generates unique order IDs (`NM-XXXXXX`) with itemized receipts stored persistently via `localStorage`.
- **Responsive Colorful UI:** Gradient hero banners, category badges, and smooth drawer/modal transitions optimized for mobile and desktop.

## 🛠️ Tech Stack
- **HTML5** – Semantic multi-modal storefront structure
- **CSS3** – Custom CSS variables, CSS Grid, Flexbox, and vibrant gradient cards
- **JavaScript (ES6+)** – Modular client-side state management and `localStorage` persistence
- **Vercel** – Continuous deployment and hosting

## 📂 Modular Architecture
```text
Nova-Mart/
├── index.html      # Storefront layout, modals, and cart drawer
├── style.css       # Vibrant gradient UI and responsive grid styling
├── products.js     # Product catalog data layer
├── auth.js         # User login, registration, and session management
├── app.js          # Cart state, tax/discount logic, and order history engine
├── TESTING.md      # QA functional test matrix
├── plan.md         # Architecture blueprint and roadmap
└── README.md       # Project documentation
