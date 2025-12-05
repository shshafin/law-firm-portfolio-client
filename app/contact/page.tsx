"use client"

import type React from "react"
import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Mail, Phone, MapPin, Clock, CheckCircle } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    caseType: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", caseType: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-96 flex items-center pt-20 pb-16 bg-gradient-to-b from-secondary/10 to-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="hero-text mb-6">Get in Touch</h1>
          <p className="text-2xl text-muted-foreground max-w-3xl">
            Ready to discuss your legal matter? I'm here to help. Reach out today for your free consultation.
          </p>
        </div>
      </section>

      {/* Quick Contact Info */}
      <section className="py-12 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <Phone size={24} className="text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="text-muted-foreground">(718) 555-0147</p>
                <p className="text-xs text-muted-foreground mt-1">24/7 for emergencies</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail size={24} className="text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-muted-foreground">jonathan@rivera-law.com</p>
                <p className="text-xs text-muted-foreground mt-1">24-hour response</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin size={24} className="text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Office</h3>
                <p className="text-muted-foreground">123 Court Street</p>
                <p className="text-muted-foreground">Brooklyn, NY 11201</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock size={24} className="text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Hours</h3>
                <p className="text-muted-foreground">Mon-Fri: 9am-6pm</p>
                <p className="text-muted-foreground">By appointment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="section-heading mb-8">Send a Message</h2>

              {submitted ? (
                <div className="bg-secondary/10 border border-secondary rounded-xl p-8 text-center">
                  <CheckCircle size={48} className="text-secondary mx-auto mb-4" />
                  <h3 className="font-serif text-2xl font-bold mb-2">Thank You!</h3>
                  <p className="text-muted-foreground mb-2">Your message has been received.</p>
                  <p className="text-muted-foreground text-sm">
                    I'll review your information and contact you within 24 hours to confirm your consultation time.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Case Type *</label>
                    <select
                      name="caseType"
                      value={formData.caseType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors"
                    >
                      <option value="">Select your case type</option>
                      <option value="family">Family Law (Divorce, Custody, Adoption)</option>
                      <option value="immigration">Immigration Law (Visa, Green Card, Citizenship)</option>
                      <option value="estate">Estate Planning (Wills, Trusts, Probate)</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Tell Me About Your Situation *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:border-secondary focus:outline-none transition-colors resize-none"
                      placeholder="Briefly describe your legal matter and what you're hoping to achieve..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-secondary text-foreground py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    Your information is confidential and protected by attorney-client privilege.
                  </p>
                </form>
              )}
            </div>

            {/* Information */}
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-2xl font-bold mb-6">What Happens Next?</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-secondary text-foreground rounded-full flex items-center justify-center font-semibold">
                      1
                    </div>
                    <div>
                      <p className="font-semibold mb-1">I Review Your Intake</p>
                      <p className="text-muted-foreground text-sm">
                        Within 24 hours, I personally review your message and case details.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-secondary text-foreground rounded-full flex items-center justify-center font-semibold">
                      2
                    </div>
                    <div>
                      <p className="font-semibold mb-1">We Schedule Your Consultation</p>
                      <p className="text-muted-foreground text-sm">
                        I'll contact you to schedule your free initial consultation at a time that works for you.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-secondary text-foreground rounded-full flex items-center justify-center font-semibold">
                      3
                    </div>
                    <div>
                      <p className="font-semibold mb-1">We Meet & Discuss</p>
                      <p className="text-muted-foreground text-sm">
                        In our consultation, I'll listen carefully, answer your questions, and explain your options and
                        next steps.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-secondary text-foreground rounded-full flex items-center justify-center font-semibold">
                      4
                    </div>
                    <div>
                      <p className="font-semibold mb-1">We Develop Your Strategy</p>
                      <p className="text-muted-foreground text-sm">
                        If you decide to work together, I'll develop a tailored legal strategy for your case.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="font-serif text-xl font-bold mb-4">Emergency Situations?</h3>
                <p className="text-muted-foreground mb-4">
                  If you need immediate legal assistance—domestic violence, emergency custody, deportation
                  proceedings—call me directly at <strong>(718) 555-0147</strong>. I'm available 24/7 for emergencies.
                </p>
              </div>

              <div className="bg-muted/50 rounded-xl p-6 border border-border">
                <h3 className="font-semibold mb-3">Privacy & Confidentiality</h3>
                <p className="text-sm text-muted-foreground">
                  Everything you share with me is protected by attorney-client privilege and confidential. Your privacy
                  is my priority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
