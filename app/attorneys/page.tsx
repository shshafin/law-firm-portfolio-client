import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"

export default function Attorneys() {
  const attorneys = [
    {
      name: "James Sterling",
      title: "Founding Partner, Corporate Law",
      image: "/professional-male-lawyer-portrait-suit.jpg",
      bio: "With 28 years of experience, James specializes in complex M&A transactions and corporate governance.",
      expertise: ["Mergers & Acquisitions", "Securities Law", "Corporate Governance"],
    },
    {
      name: "Victoria Associates",
      title: "Partner, Litigation & Disputes",
      image: "/professional-female-lawyer-portrait.jpg",
      bio: "Victoria brings 22 years of trial experience with a proven track record of successful case outcomes.",
      expertise: ["Commercial Litigation", "Trial Practice", "Appellate Law"],
    },
    {
      name: "Robert Chen",
      title: "Senior Counsel, Intellectual Property",
      image: "/professional-asian-lawyer-portrait.jpg",
      bio: "Robert is recognized as a leading authority in patent prosecution and IP strategy.",
      expertise: ["Patent Protection", "Technology Law", "IP Litigation"],
    },
    {
      name: "Margaret Thompson",
      title: "Counsel, Employment Law",
      image: "/professional-female-attorney-portrait.jpg",
      bio: "Margaret helps employers navigate complex employment issues and compliance requirements.",
      expertise: ["Employment Contracts", "Regulatory Compliance", "Workplace Disputes"],
    },
    {
      name: "David Martinez",
      title: "Associate, Corporate Law",
      image: "/professional-lawyer-young-portrait-suit.jpg",
      bio: "David brings fresh perspectives and detailed expertise in contract drafting and negotiation.",
      expertise: ["Contract Law", "Business Formation", "Corporate Advisory"],
    },
    {
      name: "Lisa Park",
      title: "Associate, Litigation",
      image: "/professional-young-female-lawyer-portrait.jpg",
      bio: "Lisa is developing a strong reputation in commercial disputes and regulatory matters.",
      expertise: ["Commercial Litigation", "Legal Research", "Trial Support"],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Our Attorney Team</h1>
          <p className="text-xl text-muted-foreground">Accomplished legal professionals dedicated to your success.</p>
        </div>
      </section>

      {/* Attorneys Grid */}
      <section className="py-20 bg-background flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {attorneys.map((attorney, i) => (
              <div
                key={i}
                className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-80 bg-gradient-to-b from-primary/10 to-transparent overflow-hidden">
                  <img
                    src={attorney.image || "/placeholder.svg"}
                    alt={attorney.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{attorney.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-4">{attorney.title}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{attorney.bio}</p>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-foreground mb-2">Expertise:</p>
                    <div className="flex flex-wrap gap-2">
                      {attorney.expertise.map((exp, j) => (
                        <span key={j} className="text-xs bg-muted text-foreground px-2 py-1 rounded">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Work With Our Team</h2>
          <p className="text-lg opacity-90 mb-8">
            Schedule a consultation with an attorney who specializes in your legal needs.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
