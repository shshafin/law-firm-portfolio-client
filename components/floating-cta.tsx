"use client"

import { useState } from "react"
import { Phone } from "lucide-react"

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-40 bg-secondary text-foreground p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 animate-bounce"
      aria-label="Book Free Consultation"
      title="Call for Free Consultation: (718) 555-0147"
    >
      <Phone size={24} />
      <div className="absolute -top-10 right-0 bg-foreground text-secondary text-xs font-bold px-3 py-1 rounded-lg whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        (718) 555-0147
      </div>
    </button>
  )
}
