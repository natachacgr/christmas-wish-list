"use client"

import Link from "next/link"
import { Home, Heart } from "lucide-react"
import { usePathname } from "next/navigation"

export default function Navigation() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isWishlist = pathname === "/wishlist"

  return (
    <nav id="navigation" className="fixed top-6 left-6 z-50 flex gap-3">
      {!isHome && (
        <Link
          href="/"
          className="bg-white text-red-600 rounded-full shadow-lg p-3 hover:shadow-xl transition-all hover:scale-110 flex items-center gap-2"
          title="Voltar para Home"
          id="home-nav-btn"
        >
          <Home className="w-5 h-5" />
        </Link>
      )}
      {!isWishlist && (
        <Link
          href="/wishlist"
          className="bg-white text-red-600 rounded-full shadow-lg p-3 hover:shadow-xl transition-all hover:scale-110 flex items-center gap-2"
          title="Ir para Wishlist"
          id="wishlist-nav-btn"
        >
          <Heart className="w-5 h-5" />
        </Link>
      )}
    </nav>
  )
}
