export type Currency = "GDS" | "USD";
export type Product = {
  _id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  variant: string;
  costPrice: number;
  sellingPrice: number;
  currency: Currency;
  stock: number;
  lowStockAt: number;
};
