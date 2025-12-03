"use client"

import { useEffect, useState } from "react"

interface Snowflake {
  id: number
  left: number
  delay: number
  duration: number
  size: number
}

export default function Snowfall() {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([])

  useEffect(() => {
    const flakes: Snowflake[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 8 + Math.random() * 4,
      size: 10 + Math.random() * 20,
    }))
    setSnowflakes(flakes)
  }, [])

  return (
    <>
      <style>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-10px) translateX(0);
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) translateX(100px);
            opacity: 0;
          }
        }
        
        .snowflake {
          position: fixed;
          top: -10px;
          pointer-events: none;
          user-select: none;
          z-index: 10;
          animation: snowfall linear infinite;
        }
      `}</style>

      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
          }}
          id={`snowflake-${flake.id}`}
        >
          <svg viewBox="0 0 100 100" fill="white" filter="drop-shadow(0 0 2px rgba(255,255,255,0.8))">
            <path d="M50,10 L61,40 L90,50 L61,60 L50,90 L39,60 L10,50 L39,40 Z" />
            <path
              d="M50,10 L70,35 L80,20 M50,10 L30,35 L20,20 M50,90 L70,65 L80,80 M50,90 L30,65 L20,80"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      ))}
    </>
  )
}
