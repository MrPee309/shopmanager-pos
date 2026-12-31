import type { Product } from "./types";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API}/products`);
  if (!response.ok) throw new Error("Could not load products");
  return response.json();
}

export async function createProduct(payload: Omit<Product, "_id">): Promise<Product> {
  const response = await fetch(`${API}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not create product");
  return data;
}
