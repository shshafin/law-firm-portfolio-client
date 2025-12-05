"use client"

import { useEffect, useRef, useState } from "react"

export default function StatsCounterDisplay() {
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [counts, setCounts] = useState({ years: 0, cases: 0, rate: 0, clients: 0 })
  const hasAnimated = useRef(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current && mounted) {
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
  }, [mounted])

  const animateCounters = () => {
    const targets = { years: 15, cases: 500, rate: 98, clients: 1000 }
    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      setCounts({
        years: Math.floor(targets.years * progress),
        cases: Math.floor(targets.cases * progress),
        rate: Math.floor(targets.rate * progress),
        clients: Math.floor(targets.clients * progress),
      })

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCounts(targets)
      }
    }

    animate()
  }

  if (!mounted) return null

  return (
    <section ref={containerRef} className="py-12 bg-background sticky-cta px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 items-center">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-secondary">{counts.years}+</div>
            <div className="text-sm text-muted-foreground">Years Experience</div>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-secondary">{counts.cases}+</div>
            <div className="text-sm text-muted-foreground">Cases Won</div>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-secondary">{counts.rate}%</div>
            <div className="text-sm text-muted-foreground">Success Rate</div>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-secondary">{counts.clients}+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
        </div>
      </div>
    </section>
  )
}
