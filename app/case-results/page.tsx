"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { useState } from "react"
import { CheckCircle, Trophy, Users } from "lucide-react"

export default function CaseResults() {
  const [selectedFilter, setSelectedFilter] = useState("all")

  const cases = [
    {
      category: "family",
      title: "Successful Custody Modification",
      client: "Anonymous (M.S.)",
      year: 2024,
      challenge:
        "Mother was unable to maintain custody due to job relocation. She feared losing substantial parenting time with her two young children.",
      strategy:
        "I negotiated a revised custody arrangement that allowed the children to move with their mother while maintaining meaningful time with the father through scheduled visits and virtual contact.",
      outcome:
        "Mother successfully relocated for her career. Children maintained strong relationships with both parents. No costly litigation required.",
      impact: "Time saved: 18 months vs. contested court battle. Cost savings: $35,000+",
      icon: Users,
    },
    {
      category: "immigration",
      title: "Family Green Card Approved",
      client: "Anonymous (J.L.)",
      year: 2024,
      challenge:
        "Spouse's visa application had been pending for over 3 years. Previous attorney made procedural errors that delayed the process.",
      strategy:
        "Identified and corrected filing errors. Submitted comprehensive Request for Evidence response with compelling documentation of ongoing relationship.",
      outcome: "Green card approved within 6 months of corrected filing.",
      impact: "Family reunification achieved. Spouse now working and contributing to household.",
      icon: Trophy,
    },
    {
      category: "estate",
      title: "Comprehensive Estate Plan for Young Family",
      client: "Anonymous (R.K.)",
      year: 2023,
      challenge:
        "Young professional with two children had no will or guardianship designations. Concerned about family's future if something happened.",
      strategy:
        "Created comprehensive estate plan including will, revocable trust, guardianship designations, healthcare proxies, and power of attorney.",
      outcome:
        "Complete estate plan in place. Family knows exactly what will happen to children and assets. No probate delays.",
      impact: "Peace of mind: $4,200 investment for lifetime protection of family.",
      icon: CheckCircle,
    },
    {
      category: "family",
      title: "Mediated Divorce Settlement",
      client: "Anonymous (K.M.)",
      year: 2023,
      challenge:
        "Couple wanted to divorce amicably but disagreed on asset division and custody. Worried about cost and time of litigation.",
      strategy:
        "Facilitated mediation process. Helped both parties understand fair divisions. Negotiated agreement that addressed both parties' core interests.",
      outcome:
        "Divorce finalized in 4 months. Settlement agreement covered all issues. Both parties satisfied with fairness.",
      impact: "Avoided adversarial court battle. Preserved co-parenting relationship.",
      icon: Users,
    },
    {
      category: "immigration",
      title: "Removal Defense - Stay of Deportation",
      client: "Anonymous (P.G.)",
      year: 2023,
      challenge:
        "Client faced deportation due to prior criminal conviction. Family had deep community roots and two U.S. citizen children.",
      strategy:
        "Filed cancellation of removal application emphasizing family ties, community contributions, and rehabilitation. Presented compelling humanitarian arguments.",
      outcome: "Immigration Judge granted cancellation of removal. Client remains with family.",
      impact: "Family kept together. Children maintained stability and relationship with parent.",
      icon: Trophy,
    },
    {
      category: "estate",
      title: "Trust Modification & Probate Avoidance",
      client: "Anonymous (S.D.)",
      year: 2022,
      challenge:
        "Inherited outdated estate plan created 15 years prior. Plan didn't account for current family situation or tax law changes.",
      strategy:
        "Reviewed existing trust. Recommended and implemented modifications. Restructured assets to minimize estate taxes.",
      outcome: "Updated plan reduces estate taxes by estimated $45,000. Family will avoid probate.",
      impact: "Saved family from unnecessary taxes and probate delays.",
      icon: CheckCircle,
    },
  ]

  const filters = [
    { label: "All Cases", value: "all" },
    { label: "Family Law", value: "family" },
    { label: "Immigration", value: "immigration" },
    { label: "Estate Planning", value: "estate" },
  ]

  const filteredCases = selectedFilter === "all" ? cases : cases.filter((c) => c.category === selectedFilter)

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-96 flex items-center pt-20 pb-16 bg-gradient-to-b from-secondary/10 to-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="hero-text mb-6">Case Results & Success Stories</h1>
          <p className="text-2xl text-muted-foreground max-w-3xl">
            Real clients. Real outcomes. Anonymized to protect privacy, these cases demonstrate the results I achieve
            for my clients every day.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setSelectedFilter(filter.value)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedFilter === filter.value
                    ? "bg-secondary text-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted-foreground/20"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section className="py-20 bg-background flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {filteredCases.map((caseItem, i) => {
              const Icon = caseItem.icon
              return (
                <div
                  key={i}
                  className="border border-border rounded-xl p-8 hover:border-secondary transition-colors hover:shadow-lg"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="font-serif text-2xl font-bold mb-2">{caseItem.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>{caseItem.client}</span>
                        <span>•</span>
                        <span>{caseItem.year}</span>
                      </div>
                    </div>
                    <Icon size={32} className="text-secondary flex-shrink-0" />
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase mb-2">Challenge</h4>
                      <p className="leading-relaxed">{caseItem.challenge}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase mb-2">Strategy</h4>
                      <p className="leading-relaxed">{caseItem.strategy}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase mb-2">Outcome</h4>
                      <p className="leading-relaxed text-secondary font-medium">{caseItem.outcome}</p>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="text-sm">
                        <strong>Impact:</strong> {caseItem.impact}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No cases found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">500+</div>
              <p className="text-muted-foreground">Cases Successfully Resolved</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">98%</div>
              <p className="text-muted-foreground">Client Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">15+</div>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-secondary mb-2">$50M+</div>
              <p className="text-muted-foreground">In Favorable Outcomes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading mb-6">Your Success Story Starts Here</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Every case is unique, but my commitment to excellence and client success is consistent. Let's discuss how I
            can help achieve the best outcome for your situation.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
