# ShopManager POS

Starter project for a phone-parts and repair-shop POS.

## Stack
- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Database: MongoDB (Mongoose)
- Barcode: camera scanning with `html5-qrcode`
- Currency: GDS and USD stored separately

## Important
This is a starter MVP foundation, not a finished production POS. It includes a working frontend shell, product/stock/sales API foundations, and a barcode scanner screen. Run it, test it, then build each module in small verified steps.

## Requirements
- Node.js 20+
- MongoDB connection string (local MongoDB or MongoDB Atlas)
- Git

## Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Edit `.env` and set `MONGODB_URI`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal.

The frontend expects the backend at `http://localhost:5000/api` by default. Set `VITE_API_URL` in `frontend/.env` if needed.

## Suggested next steps
1. Verify backend health and MongoDB connection.
2. Add authentication and role-based permissions.
3. Complete product variants and stock movement workflows.
4. Complete checkout, receipts, refunds, and cash sessions.
5. Add repair jobs, suppliers, expenses, and reports.
6. Add offline-first sync and backups before real shop deployment.

## Currency rule
Never add GDS and USD balances together. Each sale records its currency. Exchange rate is recorded only when a conversion is explicitly performed.
