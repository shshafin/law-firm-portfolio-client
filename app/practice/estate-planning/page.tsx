import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { FileText } from "lucide-react"

export default function EstatePlanning() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-96 flex items-center pt-20 pb-16 bg-gradient-to-b from-secondary/10 to-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="hero-text mb-6">Estate Planning</h1>
          <p className="text-2xl text-muted-foreground max-w-3xl">
            Protect your loved ones and preserve your legacy with comprehensive estate planning. I help you create a
            clear roadmap for your family's financial future.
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
                Estate planning isn't just for the wealthy. Everyone with assets, children, or strong values should have
                a plan in place. Without one, your family faces uncertainty, delays, and potential conflicts.
              </p>
              <p className="text-lg leading-relaxed">
                I help families create comprehensive estate plans that ensure their wishes are honored and their loved
                ones are protected. From simple wills to complex trusts, I tailor solutions to your family's unique
                situation.
              </p>
              <p className="text-lg leading-relaxed">
                Whether you're just starting out or revisiting an outdated plan, I'll guide you through the process with
                clarity and expertise.
              </p>
            </div>

            <div className="bg-muted/50 rounded-2xl p-8 border border-border">
              <h3 className="font-serif text-2xl font-bold mb-6">What's Included</h3>
              <ul className="space-y-4">
                {[
                  "Wills and testamentary trusts",
                  "Living trusts and revocable trusts",
                  "Durable powers of attorney",
                  "Healthcare proxies and living wills",
                  "Probate and estate administration",
                  "Guardianship designations",
                  "Asset protection strategies",
                  "Tax minimization planning",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FileText size={20} className="text-secondary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Process */}
          <h2 className="section-heading mb-12">My Estate Planning Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                step: 1,
                title: "Initial Planning Session",
                desc: "We discuss your family, assets, wishes, and concerns. I ask detailed questions to understand what matters most to you.",
              },
              {
                step: 2,
                title: "Strategy Development",
                desc: "I develop a comprehensive estate plan addressing your goals—wealth transfer, tax minimization, family harmony—with clear recommendations.",
              },
              {
                step: 3,
                title: "Document Preparation",
                desc: "I draft all necessary documents: wills, trusts, powers of attorney, healthcare directives. Everything is legally sound and coordinated.",
              },
              {
                step: 4,
                title: "Review & Refinement",
                desc: "We review everything together. You'll understand every document and feel confident in your plan.",
              },
              {
                step: 5,
                title: "Execution & Proper Witnessing",
                desc: "I ensure proper execution with correct witnesses and notarization. Legal formalities matter.",
              },
              {
                step: 6,
                title: "Implementation & Updates",
                desc: "I help implement your plan and advise on necessary updates as your life circumstances change.",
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
          <h2 className="section-heading text-center mb-12">Estate Planning FAQs</h2>

          <div className="space-y-4">
            {[
              {
                q: "Do I really need an estate plan?",
                a: "Yes. Without one, your state's intestacy laws determine how your assets are distributed—which might not align with your wishes. An estate plan ensures your family knows exactly what you wanted.",
              },
              {
                q: "What's the difference between a will and a trust?",
                a: "A will is a legal document expressing your wishes. A trust is a more comprehensive vehicle that holds assets and can avoid probate. Often you need both. I'll explain which makes sense for you.",
              },
              {
                q: "Do I need a lawyer for estate planning?",
                a: "Online templates and DIY documents create problems. I ensure everything is legally valid, properly coordinated, and tailored to your family's situation. Mistakes can cost your family thousands.",
              },
              {
                q: "How often should I update my estate plan?",
                a: "After major life events: marriage, divorce, children, significant wealth changes. I recommend reviewing your plan every 3-5 years. I'll advise you on what needs updating.",
              },
              {
                q: "What happens after I pass away?",
                a: "Your executor uses your will to settle your estate through probate. If you have a trust, assets transfer directly to beneficiaries without probate. I ensure your family has all necessary guidance.",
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
          <h2 className="section-heading mb-6">Protect Your Family's Future</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Schedule your estate planning consultation today. Let's create a plan that protects what matters most.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
