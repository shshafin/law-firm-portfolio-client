"use client"

import { useState } from "react"
import CTAButton from "./cta-button"

const services = [
  { id: "divorce", name: "Divorce", basePrice: 2500, hourlyRate: 250 },
  { id: "custody", name: "Child Custody", basePrice: 1500, hourlyRate: 250 },
  { id: "adoption", name: "Adoption", basePrice: 3000, hourlyRate: 250 },
  { id: "visa", name: "Visa Application", basePrice: 1000, hourlyRate: 200 },
  { id: "greencard", name: "Green Card", basePrice: 2000, hourlyRate: 200 },
  { id: "estate", name: "Estate Planning", basePrice: 2000, hourlyRate: 225 },
]

export default function FeesCalculator() {
  const [selectedService, setSelectedService] = useState("")
  const [complexity, setComplexity] = useState("standard")

  const service = services.find((s) => s.id === selectedService)
  let estimatedCost = service?.basePrice || 0

  if (complexity === "complex") {
    estimatedCost *= 1.5
  } else if (complexity === "simple") {
    estimatedCost *= 0.75
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-3">Select Service Type</label>
        <select
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className="w-full px-4 py-3 border border-border rounded-lg focus:border-secondary focus:outline-none bg-background text-foreground"
        >
          <option value="">Choose a service...</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {selectedService && (
        <>
          <div>
            <label className="block text-sm font-medium mb-3">Case Complexity</label>
            <div className="grid grid-cols-3 gap-3">
              {["simple", "standard", "complex"].map((level) => (
                <button
                  key={level}
                  onClick={() => setComplexity(level)}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    complexity === level ? "bg-secondary text-foreground" : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-muted/50 p-6 rounded-lg border border-border">
            <div className="text-sm text-muted-foreground mb-2">Estimated Cost Range</div>
            <div className="text-4xl font-serif font-bold text-secondary mb-4">
              ${Math.round(estimatedCost).toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>• Hourly rate: ${service?.hourlyRate}/hour</p>
              <p>• Flat fee estimate based on case complexity</p>
              <p>• Final cost determined after initial consultation</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Get an exact quote by scheduling a free consultation.</p>
            <CTAButton />
          </div>
        </>
      )}
    </div>
  )
}
