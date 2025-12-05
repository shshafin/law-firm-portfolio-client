import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"

export default function PracticeAreas() {
  const areas = [
    {
      title: "Corporate Law",
      image: "/corporate-contract-signature.jpg",
      description:
        "We handle complex corporate matters including mergers and acquisitions, corporate governance, securities law, and general corporate counsel.",
      services: [
        "Mergers & Acquisitions",
        "Securities Offerings",
        "Corporate Governance",
        "Contract Drafting & Negotiation",
        "Business Formation",
        "Regulatory Compliance",
      ],
    },
    {
      title: "Litigation & Disputes",
      image: "/courtroom-legal-proceedings.jpg",
      description:
        "Our experienced trial lawyers represent clients in commercial disputes, business litigation, regulatory matters, and appellate proceedings.",
      services: [
        "Commercial Litigation",
        "Contract Disputes",
        "Regulatory Investigations",
        "Arbitration & Mediation",
        "Appellate Practice",
        "White-Collar Defense",
      ],
    },
    {
      title: "Intellectual Property",
      image: "/patent-technology-innovation.jpg",
      description: "We protect and enforce intellectual property rights through strategic prosecution and litigation.",
      services: [
        "Patent Protection",
        "Trademark Registration",
        "Copyright Law",
        "Trade Secret Protection",
        "IP Litigation",
        "Licensing Agreements",
      ],
    },
    {
      title: "Employment Law",
      image: "/workplace-team-collaboration.jpg",
      description:
        "We advise employers on employment matters, compliance, and disputes while representing employees in workplace issues.",
      services: [
        "Employment Contracts",
        "Policy Development",
        "Compliance & Regulation",
        "Wrongful Termination",
        "Discrimination Claims",
        "EEOC Representation",
      ],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Practice Areas</h1>
          <p className="text-xl text-muted-foreground">Comprehensive legal expertise across multiple disciplines.</p>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-background flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {areas.map((area, i) => (
            <div
              key={i}
              className={`mb-20 ${i % 2 === 1 ? "flex flex-col-reverse md:flex-row-reverse" : "grid grid-cols-1 md:grid-cols-2"} gap-12 items-center`}
            >
              <div className="h-80 bg-gradient-to-b from-primary/10 to-transparent rounded-lg overflow-hidden">
                <img src={area.image || "/placeholder.svg"} alt={area.title} className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-4">{area.title}</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{area.description}</p>
                <h3 className="font-semibold mb-4">Key Services:</h3>
                <ul className="space-y-2 mb-6">
                  {area.services.map((service, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span className="text-primary font-bold">•</span>
                      <span className="text-muted-foreground">{service}</span>
                    </li>
                  ))}
                </ul>
                <CTAButton />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Need Legal Assistance?</h2>
          <p className="text-lg opacity-90 mb-8">
            Our specialized teams are ready to help with your specific legal challenges.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
