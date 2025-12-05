"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface StatItem {
  number: number
  suffix: string
  label: string
  icon?: React.ReactNode
}

export default function StatsCounter({ stats }: { stats: StatItem[] }) {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0))
  const containerRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          animateCounters()
        }
      },
      { threshold: 0.5 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    stats.forEach((stat, index) => {
      let current = 0
      const increment = stat.number / 50
      const interval = setInterval(() => {
        current += increment
        if (current >= stat.number) {
          setCounts((prev) => {
            const newCounts = [...prev]
            newCounts[index] = stat.number
            return newCounts
          })
          clearInterval(interval)
        } else {
          setCounts((prev) => {
            const newCounts = [...prev]
            newCounts[index] = Math.floor(current)
            return newCounts
          })
        }
      }, 30)
    })
  }

  return (
    <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
      {stats.map((stat, i) => (
        <div key={i} className="text-center">
          <div className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-2">
            {counts[i]}
            {stat.suffix}
          </div>
          <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
