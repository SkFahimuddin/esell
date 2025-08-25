
# Esell – Multi‑Vendor Marketplace Starter

This is a minimal starter to let sellers create a store (brand page), add products, and allow buyers to search for stores and place demo orders.

## Stack
- Backend: Node.js + Express + MongoDB (Mongoose), JWT auth
- Frontend: Simple HTML + JS using Fetch API (kept minimal so you can upgrade to React/Next later)

## How to Run
1. **Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Ensure MongoDB is running locally (or change MONGO_URI in .env)
   npm run dev
   ```

2. **Frontend**
   Just open `frontend/index.html` in your browser (it calls the API at `http://localhost:4000`).

## Notes
- Payments are not integrated yet; `POST /api/orders` simulates order creation.
- Each store has a unique `slug` like `esell.com/stores/<slug>` idea (here it's API-based; you can later add proper routing in a React/Next UI).
- Start here, then:
  - Move frontend to React/Next.
  - Add file uploads (Cloudinary/S3).
  - Add delivery addresses, shipping, and real payment (Razorpay/Stripe).
  - Add admin panel and commissions logic.
