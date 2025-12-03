"use client"

import { useState, useEffect } from "react"
import Header from "@/presentation/components/header"
import CategoryFilter from "@/presentation/components/category-filter"
import ProductCard from "@/presentation/components/product-card"
import MusicPlayer from "@/presentation/components/music-player"
import Navigation from "@/presentation/components/navigation"
import Notes from "@/presentation/components/notes"
import { useWishlist } from "@/hooks/use-wishlist"
import { getAllProducts } from "@/data/repositories/product-repository"
import type { Product } from "@/domain/interfaces/product"

export default function WishlistPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const { wishlistItems, addToWishlist, removeFromWishlist, isInWishlist, wishlistCount } = useWishlist()

  useEffect(() => {
    const fetchProducts = async () => {
      const allProducts = await getAllProducts()
      setProducts(allProducts)
      setLoading(false)
    }
    fetchProducts()
  }, [])

  const filteredProducts = selectedCategory ? products.filter((p) => p.category === selectedCategory) : products

  const handleToggleWishlist = (productId: string) => {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId)
    } else {
      addToWishlist(productId)
    }
  }

  return (
    <main id="wishlist-page" className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800">
      <Navigation />
      <Notes />
      <Header wishlistCount={wishlistCount} />

      <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />

      <section id="products-grid" className="mx-2 2xl:mx-24 px-4 py-8">
        {loading ? ( 
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-gray-600">Loading gifts...</div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-8 text-balance">
              {selectedCategory
                ? `${selectedCategory.charAt(0).toUpperCase()}${selectedCategory.slice(1)} Gifts`
                : "Todas as Sugestões de Presentes"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isInWishlist={isInWishlist(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <MusicPlayer />

      <footer id="footer" className="bg-gradient-to-r from-green-700 to-green-950 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">Feliz Natal!</p>
          <p className="text-sm opacity-90">Apenas inspirações e pra eu treinar frontend!</p>
        </div>
      </footer>
    </main>
  )
}
