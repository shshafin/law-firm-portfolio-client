"use client"

import { useEffect, useState } from "react"

interface SocialProofItem {
  id: string
  text: string
}

const items: SocialProofItem[] = [
  { id: "1", text: "John D. just booked a consultation" },
  { id: "2", text: "Sarah M. received case evaluation" },
  { id: "3", text: "New 5-star review received" },
  { id: "4", text: "David L. finalized estate plan" },
]

export default function SocialProofTicker() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-secondary text-foreground py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-sm sm:text-base font-semibold animate-fade-in-out">
          ✓ {items[currentIndex].text}
        </div>
      </div>
    </div>
  )
}
