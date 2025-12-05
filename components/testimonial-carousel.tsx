"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

interface Testimonial {
  name: string
  caseType: string
  location: string
  content: string
  rating: number
}

export default function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [current, setCurrent] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlay, testimonials.length])

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  return (
    <div className="relative">
      <div className="bg-muted/50 backdrop-blur rounded-2xl p-8 md:p-12">
        <div className="flex justify-center gap-1 mb-6">
          {[...Array(testimonials[current].rating)].map((_, i) => (
            <Star key={i} size={20} className="fill-secondary text-secondary" />
          ))}
        </div>

        <blockquote className="text-xl md:text-2xl font-serif italic text-center mb-8 min-h-24">
          "{testimonials[current].content}"
        </blockquote>

        <div className="text-center mb-4">
          <p className="font-semibold text-lg">{testimonials[current].name}</p>
          <p className="text-muted-foreground text-sm">{testimonials[current].caseType}</p>
          <p className="text-muted-foreground text-xs">{testimonials[current].location}</p>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button onClick={prev} className="p-2 hover:bg-muted rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>

        <div className="flex gap-2 items-center">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrent(i)
                setIsAutoPlay(false)
              }}
              className={`h-2 rounded-full transition-all ${i === current ? "bg-secondary w-8" : "bg-border w-2"}`}
            />
          ))}
        </div>

        <button onClick={next} className="p-2 hover:bg-muted rounded-full transition-colors">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}
