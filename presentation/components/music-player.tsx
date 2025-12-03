"use client"

import { useState, useRef, useEffect } from "react"
import { Music, Volume2, VolumeX } from "lucide-react"

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [volume, setVolume] = useState(0.3)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const savedIsPlaying = localStorage.getItem("musicPlaying")
    const savedVolume = localStorage.getItem("musicVolume")

    if (savedIsPlaying !== null) {
      setIsPlaying(JSON.parse(savedIsPlaying))
    } else {
      // Se não houver configuração salva, sempre inicie com música tocando
      setIsPlaying(true)
    }
    if (savedVolume !== null) {
      setVolume(Number.parseFloat(savedVolume))
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
      localStorage.setItem("musicVolume", volume.toString())

      if (isPlaying) {
        audioRef.current.play().catch(() => {
          setIsPlaying(false)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, volume])

  // Efeito para tentar reproduzir música automaticamente na primeira carga
  useEffect(() => {
    if (audioRef.current && isPlaying) {
      const tryPlay = () => {
        audioRef.current?.play().catch(() => {
          // Se falhar por política do navegador, tenta novamente após interação
          const handleFirstInteraction = () => {
            audioRef.current?.play().catch(() => {
              console.log("Autoplay não permitido pelo navegador")
            })
            document.removeEventListener('click', handleFirstInteraction)
            document.removeEventListener('keydown', handleFirstInteraction)
          }
          document.addEventListener('click', handleFirstInteraction)
          document.addEventListener('keydown', handleFirstInteraction)
        })
      }
      
      // Pequeno delay para garantir que o elemento de áudio esteja pronto
      const timer = setTimeout(tryPlay, 100)
      return () => clearTimeout(timer)
    }
  }, [])

  const toggleMusic = () => {
    const newState = !isPlaying
    setIsPlaying(newState)
    localStorage.setItem("musicPlaying", JSON.stringify(newState))
  }

  return (
    <div id="music-player" className="fixed bottom-6 right-6 z-50 cursor-pointer">
      <div className="flex items-center gap-2 bg-red-900 border border-white text-white px-4 py-3 rounded-full shadow-lg ">
        <button
          onClick={toggleMusic}
          className="p-2  rounded-full transition-colors"
          id="music-toggle"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>

        {isPlaying && (
          <div className="flex items-center gap-2">
            <VolumeX className="w-4 h-4" />
            <div className="relative w-20">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
                id="volume-control"
                style={{
                  background: `linear-gradient(to right, #ef4444 0%, #ef4444 ${volume * 100}%, rgba(255, 255, 255, 0.2) ${volume * 100}%, rgba(255, 255, 255, 0.2) 100%)`
                }}
              />
              <style jsx>{`
                .range-slider::-webkit-slider-thumb {
                  appearance: none;
                  width: 16px;
                  height: 16px;
                  border-radius: 50%;
                  background: #ef4444;
                  border: 2px solid white;
                  cursor: pointer;
                  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                }
                
                .range-slider::-moz-range-thumb {
                  width: 16px;
                  height: 16px;
                  border-radius: 50%;
                  background: #ef4444;
                  border: 2px solid white;
                  cursor: pointer;
                  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                }
                
                .range-slider::-webkit-slider-track {
                  height: 8px;
                  border-radius: 4px;
                }
                
                .range-slider::-moz-range-track {
                  height: 8px;
                  border-radius: 4px;
                  background: transparent;
                  border: none;
                }
              `}</style>
            </div>
            <Volume2 className="w-4 h-4" />
          </div>
        )}
      </div>

      <audio
        ref={audioRef}
        src="/jingle_bells.mp3"
        loop
        id="background-music"
        crossOrigin="anonymous"
      />
    </div>
  )
}
