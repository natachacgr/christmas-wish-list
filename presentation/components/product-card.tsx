"use client"

import { Heart, Sparkles } from "lucide-react"
import type { Product } from "@/domain/interfaces/product"
import { PRODUCT_CATEGORIES } from "@/domain/constants/products"

interface ProductCardProps {
  product: Product
  isInWishlist: boolean
  onToggleWishlist: (productId: string) => void
}

export default function ProductCard({ product, isInWishlist, onToggleWishlist }: ProductCardProps) {
  const categoryColor = PRODUCT_CATEGORIES[product.category as keyof typeof PRODUCT_CATEGORIES]?.color || "#ccc"

  return (
    <div
      id={`product-card-${product.id}`}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-64 bg-gray-200 overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
        <button
          onClick={() => onToggleWishlist(product.id)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors"
          id={`wishlist-btn-${product.id}`}
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className="w-5 h-5"
            fill={isInWishlist ? "#E85D7B" : "none"}
            color={isInWishlist ? "#E85D7B" : "#ccc"}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-grow">
        <div>
          <p
            className="text-xs font-bold px-2 py-1 rounded-full text-white inline-block"
            style={{ backgroundColor: categoryColor }}
            id={`category-badge-${product.id}`}
          >
            {PRODUCT_CATEGORIES[product.category as keyof typeof PRODUCT_CATEGORIES]?.label}
          </p>
        </div>

        <h3 className="font-bold text-lg text-gray-800 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-2 flex-grow">{product.description}</p>

        <div className="flex items-center gap-2 pt-4 border-t border-red-200">
          <Sparkles className="text-red-600" size={16} />
          <span className="text-red-800">Wish list item</span>
        </div>
      </div>
    </div>
  )
}
