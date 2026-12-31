# ShopManager POS - Project Plan

## Goal
Build a POS and inventory management system for a phone parts and repair shop.

## Architecture
- React + TypeScript frontend
- Node.js + Express API
- MongoDB database
- Responsive phone scanner using device camera

## Modules
1. Dashboard
2. Products and variants
3. SKU and barcode labels
4. Inventory and stock movement ledger
5. Purchases and suppliers
6. Sales and receipts
7. Separate GDS and USD cash balances
8. Customers
9. Phone repairs
10. Expenses
11. Reports
12. User roles and audit log

## Core rules
- GDS and USD balances must never be added as if they were the same currency.
- Each product variant has a unique SKU and barcode.
- Stock changes must be recorded as movements with reason and timestamp.
- Sales must be validated by the backend before reducing stock.
- Do not deploy for real shop use until authentication, authorization, backups, and transaction safety are implemented.
