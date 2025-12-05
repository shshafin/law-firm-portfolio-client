import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { ArrowRight, Heart, Users, FileText } from "lucide-react"
import Link from "next/link"

export default function FamilyLaw() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-96 flex items-center pt-20 pb-16 bg-gradient-to-b from-secondary/10 to-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="hero-text mb-6">Family Law</h1>
          <p className="text-2xl text-muted-foreground max-w-3xl">
            Compassionate legal guidance through life's most important transitions. Whether it's divorce, custody,
            adoption, or family conflicts, I'm here to protect what matters most.
          </p>
        </div>
      </section>

      {/* What You Need to Know */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading mb-12">What You Need to Know</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Family law matters are deeply personal. Divorce, custody disputes, and adoption decisions can feel
                overwhelming, and the legal process adds complexity to already difficult situations.
              </p>
              <p className="text-lg leading-relaxed">
                I understand the emotional toll these cases take. My approach combines legal expertise with genuine
                compassion, ensuring your voice is heard and your interests are protected.
              </p>
              <p className="text-lg leading-relaxed">
                Whether you're facing a contentious divorce or seeking to formalize custody arrangements, I'll guide you
                through every step with clarity and strategic thinking.
              </p>
            </div>

            <div className="bg-muted/50 rounded-2xl p-8 border border-border">
              <h3 className="font-serif text-2xl font-bold mb-6">Common Scenarios I Handle</h3>
              <ul className="space-y-4">
                {[
                  "Contested and uncontested divorces",
                  "Custody and visitation arrangements",
                  "Child support and alimony",
                  "Adoption proceedings",
                  "Prenuptial and postnuptial agreements",
                  "Domestic violence protection orders",
                  "Property division and asset protection",
                  "Guardianship matters",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Heart size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Process */}
          <h2 className="section-heading mb-12">How I Help You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                step: 1,
                title: "Initial Consultation",
                desc: "We meet to discuss your situation in complete confidentiality. I listen carefully to understand your goals and concerns without judgment.",
              },
              {
                step: 2,
                title: "Strategy Development",
                desc: "I analyze your case and develop a tailored strategy. I explain all options—negotiation, mediation, or litigation—with honest advice about likely outcomes.",
              },
              {
                step: 3,
                title: "Documentation & Preparation",
                desc: "I handle all paperwork, filings, and court preparations. You'll always know what's happening and why.",
              },
              {
                step: 4,
                title: "Negotiation or Court Representation",
                desc: "Whether settling out of court or fighting for your interests in the courtroom, I advocate fiercely for the best possible outcome.",
              },
              {
                step: 5,
                title: "Resolution & Support",
                desc: "Once your case concludes, I help with implementation and follow-up matters. My support doesn't end when the case does.",
              },
              {
                step: 6,
                title: "Moving Forward",
                desc: "You'll have a clear path forward with all legal documents in place. You can focus on rebuilding and moving to the next chapter.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative p-8 rounded-xl border border-border hover:border-secondary transition-colors"
              >
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-secondary text-foreground rounded-full flex items-center justify-center font-serif font-bold">
                  {item.step}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3 pt-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-12">Family Law FAQs</h2>

          <div className="space-y-4">
            {[
              {
                q: "How long does a divorce typically take?",
                a: "It depends on complexity and whether both parties agree. Uncontested divorces can be finalized in 3-6 months. Contested divorces may take 1-2 years or longer. I'll provide realistic timelines during our consultation.",
              },
              {
                q: "What happens to custody if parents aren't married?",
                a: "New York recognizes parental rights regardless of marital status. I can help establish custody and support arrangements through court proceedings or settlement negotiations.",
              },
              {
                q: "How is child support calculated?",
                a: "New York uses statutory guidelines based on both parents' incomes, custody arrangements, and specific expenses. I'll ensure accurate calculations that fairly address your child's needs.",
              },
              {
                q: "Can I modify an existing custody or support order?",
                a: "Yes, if there's been a significant change in circumstances (job loss, income increase, etc.), we can petition the court for modification. I've successfully obtained many modifications for clients.",
              },
              {
                q: "What's the difference between mediation and litigation?",
                a: "Mediation is a collaborative process where a neutral third party helps both sides reach agreement. Litigation involves court proceedings. Both have advantages depending on your situation. I'll recommend the best path.",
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

      {/* Related Practice Areas */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-12">Related Practice Areas</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/practice/immigration"
              className="group p-8 rounded-xl border border-border hover:border-secondary bg-muted/30 hover:bg-muted/60 transition-all"
            >
              <Users size={40} className="text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-2xl font-bold mb-3">Immigration Law</h3>
              <p className="text-muted-foreground mb-4">
                Family-based immigration and visa matters often connect to family law cases.
              </p>
              <div className="text-secondary font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={18} />
              </div>
            </Link>

            <Link
              href="/practice/estate-planning"
              className="group p-8 rounded-xl border border-border hover:border-secondary bg-muted/30 hover:bg-muted/60 transition-all"
            >
              <FileText size={40} className="text-secondary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-2xl font-bold mb-3">Estate Planning</h3>
              <p className="text-muted-foreground mb-4">
                Protect your children's future with comprehensive estate planning.
              </p>
              <div className="text-secondary font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading mb-6">Ready to Protect Your Family?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Schedule your free consultation today. I'm ready to listen and help.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
