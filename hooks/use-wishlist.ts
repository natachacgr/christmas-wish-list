"use client"

import { useState, useCallback } from "react"
import type { WishlistItem } from "@/domain/interfaces/product"

export function useWishlist() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])

  const addToWishlist = useCallback((productId: string) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.productId === productId)
      if (exists) return prev
      return [...prev, { productId, addedAt: new Date() }]
    })
  }, [])

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlistItems((prev) => prev.filter((item) => item.productId !== productId))
  }, [])

  const isInWishlist = useCallback(
    (productId: string): boolean => {
      return wishlistItems.some((item) => item.productId === productId)
    },
    [wishlistItems],
  )

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    wishlistCount: wishlistItems.length,
  }
}
