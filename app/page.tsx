import Link from "next/link"
import Snowfall from "@/presentation/components/snowfall"
import MusicPlayer from "@/presentation/components/music-player"
import Navigation from "@/presentation/components/navigation"
import Notes from "@/presentation/components/notes"

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800">
      <Snowfall />
      <MusicPlayer />
      <Navigation />
      <Notes />

      <div className="relative z-20 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-2xl">
          {/* Decorative Christmas elements */}
          <div className="flex justify-center gap-4 mb-8 text-6xl">
            <span className="animate-bounce" style={{ animationDelay: "0s" }}>
              🎄
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
              ❄️
            </span>
            <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
              🎄
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 text-balance drop-shadow-lg">
            Lista de Desejos de Natal
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-red-100 mb-8 text-balance drop-shadow">
            Algumas ideias para te ajudar 
          </p>

          {/* Description */}
          <p className="text-lg text-red-50 mb-12 text-balance drop-shadow">
            Não se limite apenas isso. Te amo 
          </p>

          {/* CTA Button */}
          <Link
            href="/wishlist"
            className="inline-block px-8 py-4 bg-white text-red-700 font-bold text-lg rounded-full hover:bg-red-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            id="go-to-wishlist-btn"
          >
            Ver Lista
          </Link>

          {/* Decorative footer text */}
          <p className="mt-16 text-red-100 text-sm drop-shadow">Deixe a magia do Natal guiar suas escolhas</p>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-red-950 to-transparent pointer-events-none" />
    </div>
  )
}
