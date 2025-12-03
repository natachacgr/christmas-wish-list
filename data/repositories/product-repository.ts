import type { Product } from "@/domain/interfaces/product"
import { MOCK_PRODUCTS } from "@/domain/constants/products"

export async function getAllProducts(): Promise<Product[]> {
  // Mock API call - in a real app, this would fetch from a database
  return Promise.resolve(MOCK_PRODUCTS)
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  return Promise.resolve(MOCK_PRODUCTS.filter((p) => p.category === category))
}

export async function getProductById(id: string): Promise<Product | null> {
  return Promise.resolve(MOCK_PRODUCTS.find((p) => p.id === id) || null)
}
