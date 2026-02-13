'use client'

import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'

const questionText = "Will you be my Valentine? 💕"
const successMessage =
  "You said YES!!! 💖💍\nI am the happiest person alive right now!\nI can't wait to build beautiful memories with you forever! 💕✨"

const teasingMessages = [
  "Think again 😏",
  "You can't escape 😌",
  "Say yes already 💕",
  "My heart is fragile 😢",
  "Pleaseeeeee 🥺",
]

export default function ValentinePage() {
  const [typedText, setTypedText] = useState("")
  const [successTyped, setSuccessTyped] = useState("")
  const [answered, setAnswered] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const [noScale, setNoScale] = useState(1)
  const [messageDisplay, setMessageDisplay] = useState<
    { x: number; y: number; text: string }[]
  >([])
  const [loading, setLoading] = useState(false)

  /* =========================
     AI TYPEWRITER EFFECT
  ==========================*/
  useEffect(() => {
    if (!answered) {
      let i = 0
      const interval = setInterval(() => {
        setTypedText(questionText.slice(0, i + 1))
        i++
        if (i === questionText.length) clearInterval(interval)
      }, 60)
      return () => clearInterval(interval)
    }
  }, [answered])

  useEffect(() => {
    if (answered) {
      let i = 0
      const interval = setInterval(() => {
        setSuccessTyped(successMessage.slice(0, i + 1))
        i++
        if (i === successMessage.length) clearInterval(interval)
      }, 40)
      return () => clearInterval(interval)
    }
  }, [answered])

  /* =========================
     YES BUTTON + EMAIL SEND
  ==========================*/
  const handleYes = async () => {
    setLoading(true)

    try {
      await fetch('/api/send-yes', {
        method: 'POST',
      })
    } catch (error) {
      console.error("Email failed but UI continues.")
    }

    setAnswered(true)
    setLoading(false)
  }

  /* =========================
     MOBILE OPTIMIZED RUNAWAY
  ==========================*/
  const moveNoButton = () => {
    const width = window.innerWidth
    const height = window.innerHeight

    const newX = Math.random() * (width - 150) - width / 2 + 75
    const newY = Math.random() * (height - 150) - height / 2 + 75

    setNoPosition({ x: newX, y: newY })
    setNoScale((prev) => Math.max(0.5, prev - 0.05))

    const randomMessage =
      teasingMessages[Math.floor(Math.random() * teasingMessages.length)]

    setMessageDisplay((prev) => [
      ...prev,
      {
        x: Math.random() * 80 + 10,
        y: Math.random() * 70 + 10,
        text: randomMessage,
      },
    ])

    setTimeout(() => {
      setMessageDisplay((prev) => prev.slice(1))
    }, 2000)
  }

  const hearts = Array.from({ length: 40 })

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-rose-100 to-fuchsia-100 relative overflow-hidden">

      {/* HEART RAIN */}
      {answered &&
        hearts.map((_, i) => (
          <Heart
            key={i}
            className="absolute text-pink-500 fill-pink-500 opacity-70 animate-heartRain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 2}s`,
              animationDelay: `${Math.random() * 2}s`,
              width: `${20 + Math.random() * 20}px`,
              height: `${20 + Math.random() * 20}px`,
            }}
          />
        ))}

      {!answered ? (
        <div className="text-center space-y-10 relative z-10 px-4">

          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 min-h-[80px]">
            {typedText}
            <span className="animate-pulse">|</span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-10 relative">

            <button
              onClick={handleYes}
              disabled={loading}
              className="px-12 py-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-full text-lg transition-all duration-300 hover:scale-110 hover:shadow-[0_0_40px_rgba(255,0,128,0.6)] disabled:opacity-60"
            >
              {loading ? "Sending..." : "Yes 💕"}
            </button>

            <button
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px) scale(${noScale})`,
              }}
              className="px-12 py-4 bg-white/80 backdrop-blur-md border border-pink-200 rounded-full text-lg font-bold transition-all duration-500"
            >
              No 😢
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center space-y-8 relative z-10 px-6">
          <Heart className="w-24 h-24 text-pink-500 fill-pink-500 mx-auto animate-bounce" />
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 whitespace-pre-line min-h-[150px]">
            {successTyped}
            <span className="animate-pulse">|</span>
          </h2>
        </div>
      )}

      {messageDisplay.map((msg, idx) => (
        <div
          key={idx}
          className="absolute text-white bg-pink-500 px-4 py-2 rounded-full shadow-lg animate-fadeUp"
          style={{
            left: `${msg.x}%`,
            top: `${msg.y}%`,
          }}
        >
          {msg.text}
        </div>
      ))}

      <style>{`
        @keyframes heartRain {
          0% { transform: translateY(-100vh); opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }

        .animate-heartRain {
          animation: heartRain linear infinite;
        }

        @keyframes fadeUp {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-40px); }
        }

        .animate-fadeUp {
          animation: fadeUp 2s ease-out forwards;
        }
      `}</style>
    </div>
  )
}