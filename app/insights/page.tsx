import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"

export default function Insights() {
  const articles = [
    {
      id: 1,
      title: "Navigating Recent Changes in Employment Law",
      date: "November 20, 2025",
      author: "Margaret Thompson",
      category: "Employment Law",
      image: "/placeholder.svg?height=300&width=400",
      excerpt: "Understand the latest employment law updates and how they may affect your organization.",
    },
    {
      id: 2,
      title: "The Evolution of Patent Protection in AI",
      date: "November 15, 2025",
      author: "Robert Chen",
      category: "Intellectual Property",
      image: "/placeholder.svg?height=300&width=400",
      excerpt: "Explore emerging challenges and opportunities in protecting AI-generated intellectual property.",
    },
    {
      id: 3,
      title: "Strategic Considerations for M&A in 2025",
      date: "November 10, 2025",
      author: "James Sterling",
      category: "Corporate Law",
      image: "/placeholder.svg?height=300&width=400",
      excerpt: "Key strategic insights for successful mergers and acquisitions in the current market.",
    },
    {
      id: 4,
      title: "Dispute Resolution: Mediation vs. Litigation",
      date: "November 5, 2025",
      author: "Victoria Associates",
      category: "Litigation",
      image: "/placeholder.svg?height=300&width=400",
      excerpt: "Compare mediation and litigation approaches to commercial disputes and when each is appropriate.",
    },
    {
      id: 5,
      title: "Corporate Governance Best Practices",
      date: "October 30, 2025",
      author: "James Sterling",
      category: "Corporate Law",
      image: "/placeholder.svg?height=300&width=400",
      excerpt: "Essential governance practices to strengthen your organization's compliance and operations.",
    },
    {
      id: 6,
      title: "Protecting Trade Secrets in a Digital Age",
      date: "October 25, 2025",
      author: "Robert Chen",
      category: "Intellectual Property",
      image: "/placeholder.svg?height=300&width=400",
      excerpt: "Modern strategies for safeguarding confidential business information and trade secrets.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Insights & News</h1>
          <p className="text-xl text-muted-foreground">Legal updates, industry trends, and expert commentary.</p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-background flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <div
                key={article.id}
                className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gradient-to-b from-primary/10 to-transparent overflow-hidden">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{article.date}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 leading-tight">{article.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">By {article.author}</span>
                    <Link href="#" className="text-sm font-semibold text-primary hover:underline">
                      Read More →
                    </Link>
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
          <h2 className="text-4xl font-bold mb-6">Stay Updated on Legal Matters</h2>
          <p className="text-lg opacity-90 mb-8">Subscribe to our newsletter for the latest insights and updates.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input type="email" placeholder="Enter your email" className="px-4 py-2 rounded text-foreground" />
            <button className="bg-primary-foreground text-primary px-6 py-2 rounded font-semibold hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
