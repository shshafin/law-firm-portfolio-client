"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import TestimonialCarousel from "@/components/testimonial-carousel"
import StatsCounterDisplay from "@/components/stats-counter-display"
import AIChat from "@/components/ai-chat"
import { ArrowRight, Shield, Users, FileText, Award, Heart, Scale } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-8 overflow-hidden">
              <div className="space-y-6">
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
                  Your Trusted Legal Advocate in Brooklyn
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg">
                  With 15+ years of experience and 500+ cases successfully resolved, I provide compassionate, strategic
                  legal representation in Family Law, Immigration, and Estate Planning.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
                <CTAButton />
                <Link
                  href="/case-results"
                  className="px-6 py-3 border-2 border-secondary text-secondary rounded-lg font-semibold hover:bg-secondary/5 transition-colors inline-flex items-center justify-center gap-2"
                >
                  View Success Stories <ArrowRight size={20} />
                </Link>
              </div>

              <div className="pt-4 flex gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-secondary rounded-full" />
                  <span className="text-sm font-medium">Licensed in New York</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-secondary rounded-full" />
                  <span className="text-sm font-medium">Available 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-secondary rounded-full" />
                  <span className="text-sm font-medium">Free Consultation</span>
                </div>
              </div>
            </div>

            <div className="relative mt-8 md:mt-0">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl w-full max-w-md mx-auto md:max-w-none">
                <img
                  src="/professional-attorney-portrait-jonathan-rivera-headshot.jpg"
                  alt="Jonathan Rivera, Esq."
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary/20 rounded-2xl blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      <StatsCounterDisplay />

      {/* Why Choose Me */}
      <section className="py-16 sm:py-20 bg-muted/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">Why Choose Me</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4">
              I combine legal expertise with genuine compassion to achieve the best outcomes for my clients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Heart,
                title: "Personalized Approach",
                desc: "Every case is unique. I take time to understand your specific situation and tailor strategies accordingly.",
              },
              {
                icon: Scale,
                title: "Strategic Advocacy",
                desc: "With 15 years in practice, I know how to navigate complex legal systems and negotiate favorable outcomes.",
              },
              {
                icon: Shield,
                title: "Client Confidentiality",
                desc: "Your privacy is paramount. All communications are protected by attorney-client privilege.",
              },
              {
                icon: Users,
                title: "Family-Focused",
                desc: "I understand family law cases involve emotions. I approach each matter with sensitivity and professionalism.",
              },
              {
                icon: FileText,
                title: "Comprehensive Planning",
                desc: "In estate planning, I ensure your wishes are clearly documented and legally sound.",
              },
              {
                icon: Award,
                title: "Results-Driven",
                desc: "My track record speaks for itself: 500+ successful cases and consistent client satisfaction.",
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="group p-6 rounded-xl border border-border hover:border-secondary hover:bg-background/50 transition-all duration-300 hover:shadow-lg"
                >
                  <Icon size={32} className="text-secondary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-serif text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="py-16 sm:py-20 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">Areas of Practice</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4">
              Specialized legal solutions across three core practice areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Family Law",
                desc: "Divorce, custody, adoption, and family conflict resolution with compassionate guidance.",
                icon: Heart,
                href: "/practice/family-law",
                tags: ["Divorce", "Custody", "Adoption"],
              },
              {
                title: "Immigration Law",
                desc: "Visa applications, green cards, citizenship, and deportation defense.",
                icon: Users,
                href: "/practice/immigration",
                tags: ["Visas", "Green Cards", "Citizenship"],
              },
              {
                title: "Estate Planning",
                desc: "Wills, trusts, probate, and comprehensive wealth planning for families.",
                icon: FileText,
                href: "/practice/estate-planning",
                tags: ["Wills", "Trusts", "Probate"],
              },
            ].map((area, i) => {
              const Icon = area.icon
              return (
                <Link
                  key={i}
                  href={area.href}
                  className="group p-8 rounded-xl border border-border hover:border-secondary bg-muted/30 hover:bg-muted/60 transition-all duration-300 cursor-pointer"
                >
                  <Icon size={48} className="text-secondary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-serif text-2xl font-bold mb-3">{area.title}</h3>
                  <p className="text-muted-foreground mb-6">{area.desc}</p>
                  <div className="flex gap-2 flex-wrap">
                    {area.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="text-xs font-medium px-3 py-1 bg-secondary/10 text-secondary rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 text-secondary font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Learn More <ArrowRight size={18} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-muted/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">What My Clients Say</h2>
            <p className="text-muted-foreground text-lg mt-4">
              Real stories from people whose lives have been positively impacted.
            </p>
          </div>

          <TestimonialCarousel
            testimonials={[
              {
                name: "Maria Santos",
                caseType: "Immigration - Green Card",
                location: "Brooklyn, NY",
                content:
                  "Jonathan's expertise in immigration law was invaluable. He guided me through a complex green card application and made the entire process stress-free. Highly recommend!",
                rating: 5,
              },
              {
                name: "Robert Thompson",
                caseType: "Family Law - Custody",
                location: "Manhattan, NY",
                content:
                  "During a difficult custody battle, Jonathan provided both legal excellence and emotional support. His strategic approach helped me maintain a good relationship with my kids.",
                rating: 5,
              },
              {
                name: "Patricia Chen",
                caseType: "Estate Planning",
                location: "Queens, NY",
                content:
                  "I felt completely lost with estate planning, but Jonathan made everything clear and comprehensive. My family's future is now secure because of his excellent work.",
                rating: 5,
              },
              {
                name: "David Martinez",
                caseType: "Family Law - Divorce",
                location: "Brooklyn, NY",
                content:
                  "Jonathan negotiated a settlement that was fair and protected my interests. His professionalism and empathy made a difficult time much more manageable.",
                rating: 5,
              },
            ]}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What should I bring to my first consultation?",
                a: "Bring any relevant documents: marriage certificates, contracts, court papers, or identification. The more information you provide, the better I can advise you.",
              },
              {
                q: "How much does legal representation cost?",
                a: "I offer flexible fee arrangements including hourly rates and flat fees depending on your case type. We'll discuss costs upfront during your consultation.",
              },
              {
                q: "Do you handle cases outside of Brooklyn?",
                a: "Yes, I can represent clients throughout New York State. For specific matters outside NY, I can provide referrals to trusted colleagues.",
              },
              {
                q: "What is your availability for emergencies?",
                a: "I'm available 24/7 for emergency matters. Call or email, and I'll respond as quickly as possible to urgent situations.",
              },
              {
                q: "Can I schedule a consultation?",
                a: "Use the 'Book Free Consultation' button or call me at (718) 555-0147. Initial consultations are free.",
              },
              {
                q: "How long does the legal process typically take?",
                a: "Timeline varies by case complexity. I'll provide realistic estimates during your consultation and keep you informed throughout the process.",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group border border-border rounded-lg p-6 hover:border-secondary transition-colors cursor-pointer"
              >
                <summary className="font-serif font-semibold text-lg flex justify-between items-center">
                  {item.q}
                  <span className="transition-transform group-open:rotate-180">▾</span>
                </summary>
                <p className="text-muted-foreground mt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 sm:py-16 bg-foreground text-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-2">Legal Tips Newsletter</h2>
          <p className="text-background/80 mb-8">
            Get free legal insights delivered monthly. No spam, just valuable information to protect your rights.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground bg-background/95 border border-background/30 placeholder:text-background/60 focus:outline-none focus:border-background/60 transition-colors"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-background relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="section-heading mb-6">Ready to Protect Your Future?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Whether you need legal counsel for a family matter, immigration issue, or estate planning, I'm here to help.
            Schedule your free consultation today.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />

      <AIChat />
    </div>
  )
}
