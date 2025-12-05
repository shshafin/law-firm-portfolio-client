"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Resources() {
  const articles = [
    {
      id: 1,
      category: "Family Law",
      title: "The Ultimate Guide to Divorce in New York",
      excerpt:
        "Understanding the divorce process, timeline, and what to expect. A comprehensive guide for anyone considering separation in New York.",
      readTime: "12 min read",
      date: "December 2024",
      image: "/professional-lawyer-consulting-with-couple-in-offi.jpg",
      tags: ["Divorce", "Family Law", "Guide"],
    },
    {
      id: 2,
      category: "Immigration",
      title: "Family-Based Green Cards: A Step-by-Step Process",
      excerpt:
        "Everything you need to know about sponsoring family members for green cards. Including eligibility, timelines, and common mistakes to avoid.",
      readTime: "15 min read",
      date: "November 2024",
      image: "/diverse-family-at-immigration-office-with-document.jpg",
      tags: ["Green Card", "Immigration", "Family"],
    },
    {
      id: 3,
      category: "Estate Planning",
      title: "Why Every Parent Needs a Will",
      excerpt:
        "Don't leave your children's future to chance. Learn why wills matter and what happens if you die without one in New York.",
      readTime: "8 min read",
      date: "November 2024",
      image: "/lawyer-reviewing-legal-documents-and-will-papers-a.jpg",
      tags: ["Estate Planning", "Wills", "Family"],
    },
    {
      id: 4,
      category: "Family Law",
      title: "Custody Rights: What You Need to Know",
      excerpt:
        "Unmarried parents, step-parents, and grandparents: understand your custody rights and options in New York.",
      readTime: "10 min read",
      date: "October 2024",
      image: "/father-with-young-child-in-courtroom-legal-setting.jpg",
      tags: ["Custody", "Parental Rights", "Family Law"],
    },
    {
      id: 5,
      category: "Immigration",
      title: "Visa Interview Preparation: What to Expect",
      excerpt:
        "Preparing for your consular interview? This guide covers common questions, documentation needed, and interview tips that actually work.",
      readTime: "11 min read",
      date: "October 2024",
      image: "/professional-consulate-visa-interview-setting-with.jpg",
      tags: ["Visas", "Immigration", "Interview"],
    },
    {
      id: 6,
      category: "Estate Planning",
      title: "Trusts vs. Wills: Which is Right for You?",
      excerpt:
        "Understanding the differences between wills and trusts. When to use each, and why many families need both.",
      readTime: "9 min read",
      date: "September 2024",
      image: "/law-books-and-legal-documents-stacked-in-library.jpg",
      tags: ["Trusts", "Estate Planning", "Wills"],
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-96 flex items-center pt-20 pb-16 bg-gradient-to-b from-secondary/10 to-background">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="hero-text mb-6">Legal Insights & Resources</h1>
          <p className="text-2xl text-muted-foreground max-w-3xl">
            Free legal information, practical guides, and insights to help you understand your rights and make informed
            decisions.
          </p>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-12 bg-secondary/5 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-bold mb-2">Free Legal Tips Newsletter</h3>
              <p className="text-muted-foreground">Get practical legal insights delivered monthly.</p>
            </div>
            <form className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 border border-border rounded-lg text-foreground bg-background placeholder:text-muted-foreground focus:border-secondary focus:outline-none transition-colors"
                required
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-background flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.id}`}
                className="group border border-border rounded-xl overflow-hidden hover:border-secondary hover:shadow-lg transition-all"
              >
                <div className="h-48 overflow-hidden bg-muted">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold px-3 py-1 bg-secondary/10 text-secondary rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{article.readTime}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-secondary transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-muted text-muted-foreground rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">{article.date}</span>
                    <div className="text-secondary font-semibold flex items-center gap-1 group-hover:gap-2 transition-all text-sm">
                      Read More <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading mb-6">Have a Specific Question?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Schedule a free consultation to discuss your situation with me directly. These articles are helpful, but
            personalized advice is what you really need.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
