import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { Globe } from "lucide-react"

export default function Immigration() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-96 flex items-center pt-20 pb-16 bg-gradient-to-b from-secondary/10 to-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="hero-text mb-6">Immigration Law</h1>
          <p className="text-2xl text-muted-foreground max-w-3xl">
            Expert guidance through visa applications, green cards, and citizenship. I help individuals and families
            navigate complex immigration law with clarity and confidence.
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
                Immigration law is complex, frequently changing, and the consequences of mistakes can be severe. From
                visa categories to green card applications and deportation defense, the process requires expert
                knowledge and attention to detail.
              </p>
              <p className="text-lg leading-relaxed">
                I've helped hundreds of individuals and families achieve their immigration goals. I stay current on the
                latest policy changes and work strategically to maximize your chances of success.
              </p>
              <p className="text-lg leading-relaxed">
                Whether you're seeking family reunification, employment authorization, or permanent residency, I provide
                clear guidance and skilled advocacy throughout the process.
              </p>
            </div>

            <div className="bg-muted/50 rounded-2xl p-8 border border-border">
              <h3 className="font-serif text-2xl font-bold mb-6">Services I Provide</h3>
              <ul className="space-y-4">
                {[
                  "Family-based green cards and sponsorship",
                  "Employment authorization (H-1B, L-1, O-1, EB visas)",
                  "Diversity Visa (Green Card Lottery)",
                  "Citizenship and naturalization",
                  "Removal and deportation defense",
                  "Visa applications and extensions",
                  "VAWA (Violence Against Women Act) cases",
                  "U-visa and T-visa applications",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Globe size={20} className="text-secondary flex-shrink-0 mt-0.5" />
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
                title: "Case Assessment",
                desc: "I evaluate your immigration situation and determine your best options based on your goals, eligibility, and circumstances.",
              },
              {
                step: 2,
                title: "Documentation Preparation",
                desc: "I guide you in gathering necessary documents—birth certificates, marriage licenses, police records—ensuring everything is properly authenticated.",
              },
              {
                step: 3,
                title: "Application Filing",
                desc: "I prepare and file all required forms with USCIS, embassy, or consulate. Accuracy and timing are critical.",
              },
              {
                step: 4,
                title: "Interview Preparation",
                desc: "For green card and citizenship interviews, I prepare you thoroughly, reviewing likely questions and ensuring you understand the process.",
              },
              {
                step: 5,
                title: "Follow-Up & Support",
                desc: "I track your case status and respond to any requests for additional evidence. Your case doesn't move forward without my attention.",
              },
              {
                step: 6,
                title: "Resolution",
                desc: "Once approved, I ensure proper filing of acceptance documents. You're on your way to your new immigration status.",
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
          <h2 className="section-heading text-center mb-12">Immigration FAQs</h2>

          <div className="space-y-4">
            {[
              {
                q: "How long does a green card application typically take?",
                a: "Family-based green cards often take 2-4 years depending on visa availability. Employment-based cases vary by category. I'll provide realistic timelines and help you understand current processing times.",
              },
              {
                q: "Can I work while my green card is pending?",
                a: "Yes, you can apply for a work permit (EAD) even while your green card application is pending. This allows you to work legally while your case is processed.",
              },
              {
                q: "What's the difference between a work visa and a green card?",
                a: "Work visas are temporary and category-specific. Green cards provide permanent residency. I help determine which path is best for your situation.",
              },
              {
                q: "Can I bring my family members with me?",
                a: "Yes. Family-based immigration allows spouses, children, and certain other relatives to immigrate together or follow later. I'll explain eligibility requirements.",
              },
              {
                q: "What happens if my visa is denied?",
                a: "Denials aren't necessarily final. Depending on the reason, we may be able to reapply, appeal, or pursue alternative options. I'll advise you on the best path forward.",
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

      {/* CTA */}
      <section className="py-20 bg-secondary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading mb-6">Let's Navigate Your Immigration Path</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Schedule your free consultation. I'm here to guide you through every step.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
