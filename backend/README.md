
# Esell Backend (Express + MongoDB)

## Quick Start
1. Install deps:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # edit .env if needed
   npm run dev
   ```

2. API Endpoints
- `POST /api/auth/register` { name, email, password, role: 'buyer'|'seller' }
- `POST /api/auth/login` { email, password }
- `GET /api/stores?search=brand`
- `GET /api/stores/:slug`
- `POST /api/stores` (seller) { name, description }
- `GET /api/products?store=<storeId>`
- `POST /api/products` (seller) { storeId, title, price, description, image, stock }
- `POST /api/orders` (buyer) { items: [{ productId, qty }] }
- `GET /api/orders/me` (buyer)

Use `Authorization: Bearer <token>` for protected routes.
