"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

export default function CTAButton() {
  const [showModal, setShowModal] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    caseType: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setShowModal(false)
      setSubmitted(false)
      setFormData({ name: "", email: "", phone: "", caseType: "", message: "" })
    }, 2000)
  }

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="bg-secondary text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
      >
        Book Free Consultation
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-background rounded-xl shadow-2xl max-w-md w-full animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <X size={20} />
            </button>

            <div className="p-8">
              {!submitted ? (
                <>
                  <h2 className="text-2xl font-serif font-bold mb-2 pr-6">Schedule Your Consultation</h2>
                  <p className="text-muted-foreground mb-6 text-sm">
                    Let's discuss your legal needs. I'll respond within 24 hours to confirm your appointment.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors bg-background text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your Email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors bg-background text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors bg-background text-foreground placeholder:text-muted-foreground"
                      />
                    </div>
                    <div>
                      <select
                        required
                        value={formData.caseType}
                        onChange={(e) => setFormData({ ...formData, caseType: e.target.value })}
                        className="w-full px-4 py-2.5 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors bg-background text-foreground"
                      >
                        <option value="">Select Your Case Type</option>
                        <option value="family">Family Law</option>
                        <option value="immigration">Immigration Law</option>
                        <option value="estate">Estate Planning</option>
                      </select>
                    </div>
                    <div>
                      <textarea
                        placeholder="Tell me about your situation..."
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors resize-none bg-background text-foreground placeholder:text-muted-foreground"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowModal(false)}
                        className="flex-1 px-4 py-2.5 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 px-4 py-2.5 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="text-4xl mb-4">✓</div>
                  <h3 className="text-xl font-serif font-bold mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">
                    I'll be in touch within 24 hours to confirm your consultation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
