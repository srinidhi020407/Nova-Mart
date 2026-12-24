# NovaMart Architecture & Development Plan 📝

## 🎯 Objective
Deliver a colorful, multi-module e-commerce storefront with end-to-end shopping flows (discovery → cart → authentication → order history) deployable as a zero-config static build on Vercel.

## 🧱 Modular Separation of Concerns
1. **Data Layer (`products.js`):** Isolates product metadata, pricing (INR), and card gradient themes.
2. **Auth Layer (`auth.js`):** Handles sign-in/register modal toggles and `localStorage` session persistence.
3. **Application Engine (`app.js`):** Manages filtering, cart math, promo codes, and order receipt generation.
