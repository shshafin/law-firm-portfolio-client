import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react"
import Link from "next/link"

const blogPosts = {
  1: {
    title: "The Ultimate Guide to Divorce in New York",
    category: "Family Law",
    date: "December 2024",
    readTime: "12 min read",
    author: "Jonathan Rivera, Esq.",
    image: "/professional-lawyer-consulting-with-couple-in-offi.jpg",
    excerpt:
      "Understanding the divorce process, timeline, and what to expect. A comprehensive guide for anyone considering separation in New York.",
    content: `
      <h2>Understanding New York Divorce Law</h2>
      <p>Divorce is a significant life event that involves legal, financial, and emotional considerations. In New York, there are specific laws and procedures that govern how divorces are handled. Understanding these laws can help you navigate the process more effectively.</p>
      
      <h3>The Grounds for Divorce in New York</h3>
      <p>New York recognizes both fault-based and no-fault grounds for divorce. A no-fault divorce can be granted if the marriage has been irretrievably broken for at least six months. This is the most straightforward path in most cases.</p>
      
      <p>Fault-based grounds include adultery, abandonment, cruelty, and imprisonment. These grounds may be used if the other spouse does not consent to the divorce or if there are specific reasons you want to pursue a fault-based claim.</p>
      
      <h3>The Divorce Process Timeline</h3>
      <p>The divorce process typically takes 3-6 months in uncontested cases, but can take much longer in contested divorces. The process includes filing the summons and complaint, serving the other party, potential discovery, negotiations or trial, and final judgment.</p>
      
      <h3>Key Financial Considerations</h3>
      <p>Property division, spousal support, and child support are three major financial issues in any divorce. New York follows equitable distribution principles, meaning marital property is divided fairly but not necessarily equally.</p>
      
      <h3>Child Custody and Support</h3>
      <p>When children are involved, the court prioritizes the best interests of the child. Both parents typically have obligations regarding custody, visitation, and financial support. Understanding your rights and responsibilities is crucial.</p>
      
      <p>Every divorce is unique, and having a knowledgeable attorney by your side can make a significant difference in the outcome.</p>
    `,
    tags: ["Divorce", "Family Law", "Guide"],
    relatedArticles: [3, 4],
  },
  2: {
    title: "Family-Based Green Cards: A Step-by-Step Process",
    category: "Immigration",
    date: "November 2024",
    readTime: "15 min read",
    author: "Jonathan Rivera, Esq.",
    image: "/diverse-family-at-immigration-office-with-document.jpg",
    excerpt:
      "Everything you need to know about sponsoring family members for green cards. Including eligibility, timelines, and common mistakes to avoid.",
    content: `
      <h2>Family-Based Immigration Overview</h2>
      <p>The family-based immigration process allows U.S. citizens and permanent residents to sponsor family members for legal permanent residency. This is one of the most common ways individuals immigrate to the United States.</p>
      
      <h3>Who Can Sponsor Whom?</h3>
      <p>U.S. citizens can sponsor immediate relatives (spouse, unmarried children under 21, and parents if over 21) without numerical limitations. They can also sponsor more distant relatives like siblings, but these cases are subject to visa number availability.</p>
      
      <p>Permanent residents have more limited sponsoring ability and can typically sponsor only spouses and unmarried children.</p>
      
      <h3>The I-130 Petition Process</h3>
      <p>The first step is filing Form I-130, Petition for Alien Relative. This form establishes the family relationship and initiates the process. The USCIS will review the petition and determine if the relationship qualifies.</p>
      
      <h3>Processing Times and Fees</h3>
      <p>Processing times vary significantly depending on the type of relationship and current visa availability. Family-based cases can take anywhere from 6 months to several years. Current fees and processing times are available on the USCIS website.</p>
      
      <h3>Common Mistakes to Avoid</h3>
      <p>One of the most common mistakes is failing to provide complete documentation. Another is not understanding the difference between filing a petition and receiving approval. It's important to work with an experienced immigration attorney to avoid costly errors.</p>
    `,
    tags: ["Green Card", "Immigration", "Family"],
    relatedArticles: [5],
  },
  3: {
    title: "Why Every Parent Needs a Will",
    category: "Estate Planning",
    date: "November 2024",
    readTime: "8 min read",
    author: "Jonathan Rivera, Esq.",
    image: "/lawyer-reviewing-legal-documents-and-will-papers-a.jpg",
    excerpt:
      "Don't leave your children's future to chance. Learn why wills matter and what happens if you die without one in New York.",
    content: `
      <h2>The Importance of Estate Planning</h2>
      <p>Many parents put off creating a will, thinking they don't have enough assets or that it's too complicated. The truth is, a will is one of the most important documents you can create, especially if you have children.</p>
      
      <h3>What Happens Without a Will?</h3>
      <p>If you die without a will in New York, state law determines how your assets are distributed. More importantly, if you have minor children, the court will appoint a guardian without your input. This could result in your children being raised by someone you would not have chosen.</p>
      
      <h3>Key Elements of a Will</h3>
      <p>A will should designate a guardian for your minor children, specify how your assets should be distributed, name an executor to manage your estate, and make any specific bequests you desire.</p>
      
      <h3>Wills vs. Trusts</h3>
      <p>While a will goes through probate, a trust allows your assets to pass directly to beneficiaries without court involvement. Many families benefit from having both a will and a trust as part of their comprehensive estate plan.</p>
      
      <h3>Updating Your Will</h3>
      <p>Life changes such as marriage, divorce, birth of children, or significant changes in assets should trigger a review of your will. It's recommended to review your will every 3-5 years or after major life events.</p>
    `,
    tags: ["Estate Planning", "Wills", "Family"],
    relatedArticles: [6],
  },
  4: {
    title: "Custody Rights: What You Need to Know",
    category: "Family Law",
    date: "October 2024",
    readTime: "10 min read",
    author: "Jonathan Rivera, Esq.",
    image: "/father-with-young-child-in-courtroom-legal-setting.jpg",
    excerpt:
      "Unmarried parents, step-parents, and grandparents: understand your custody rights and options in New York.",
    content: `
      <h2>Understanding Custody Rights in New York</h2>
      <p>Custody rights in New York are governed by laws designed to protect the best interests of the child. Understanding your rights and options is essential for parents and other caregivers.</p>
      
      <h3>Types of Custody</h3>
      <p>Custody can be physical (where the child lives) or legal (who makes decisions about the child's upbringing). Joint custody is possible in both categories, where both parents share responsibilities.</p>
      
      <h3>Custody Rights for Unmarried Parents</h3>
      <p>In New York, unmarried mothers automatically have custody of children born outside of marriage. Unmarried fathers must establish paternity to have custody or visitation rights. This can be done voluntarily or through the court system.</p>
      
      <h3>Step-Parent and Grandparent Rights</h3>
      <p>Step-parents have limited custody and visitation rights unless they formally adopt the child. Grandparents can petition for custody or visitation if it serves the best interests of the child and there are extraordinary circumstances.</p>
      
      <h3>Modification of Custody Orders</h3>
      <p>Custody orders can be modified if there has been a substantial change in circumstances. This might include a parent's relocation, change in income, or concerns about a child's welfare.</p>
    `,
    tags: ["Custody", "Parental Rights", "Family Law"],
    relatedArticles: [1],
  },
  5: {
    title: "Visa Interview Preparation: What to Expect",
    category: "Immigration",
    date: "October 2024",
    readTime: "11 min read",
    author: "Jonathan Rivera, Esq.",
    image: "/professional-consulate-visa-interview-setting-with.jpg",
    excerpt:
      "Preparing for your consular interview? This guide covers common questions, documentation needed, and interview tips that actually work.",
    content: `
      <h2>Preparing for Your Visa Interview</h2>
      <p>The visa interview is a crucial step in the immigration process. How well you prepare can significantly impact the outcome of your application.</p>
      
      <h3>Before the Interview</h3>
      <p>Gather all required documents including your passport, visa application forms, medical examination results, and police certificates. Review your application thoroughly and be prepared to answer questions about information you provided.</p>
      
      <h3>Common Interview Questions</h3>
      <p>Consular officers typically ask about your background, employment history, family ties, financial situation, and intentions in the United States. Be honest and straightforward in your answers. Inconsistencies can raise red flags.</p>
      
      <h3>What to Bring</h3>
      <p>Bring all original documents and copies as requested in your visa interview appointment notice. Never bring prohibited items. If in doubt, check the embassy or consulate website for specific requirements.</p>
      
      <h3>During the Interview</h3>
      <p>Dress professionally, arrive early, and be respectful. Speak clearly and honestly. If you don't understand a question, ask for clarification. Don't volunteer information not asked for, but do provide complete answers to the questions posed.</p>
      
      <h3>After the Interview</h3>
      <p>Follow the instructions provided by the consular officer regarding visa issuance, passport submission, or next steps. If additional documents are requested, provide them promptly.</p>
    `,
    tags: ["Visas", "Immigration", "Interview"],
    relatedArticles: [2],
  },
  6: {
    title: "Trusts vs. Wills: Which is Right for You?",
    category: "Estate Planning",
    date: "September 2024",
    readTime: "9 min read",
    author: "Jonathan Rivera, Esq.",
    image: "/law-books-and-legal-documents-stacked-in-library.jpg",
    excerpt:
      "Understanding the differences between wills and trusts. When to use each, and why many families need both.",
    content: `
      <h2>Wills and Trusts: Key Differences</h2>
      <p>Both wills and trusts are important estate planning tools, but they serve different purposes and have different advantages. Understanding the differences can help you choose the right tools for your situation.</p>
      
      <h3>What is a Will?</h3>
      <p>A will is a legal document that specifies how your assets should be distributed after death. It also allows you to appoint a guardian for minor children and name an executor to manage your estate. Wills must go through probate in court.</p>
      
      <h3>What is a Trust?</h3>
      <p>A trust is a legal arrangement where someone holds assets for the benefit of another. Trusts can be created during your lifetime (living trusts) or through your will (testamentary trusts). Assets in a trust pass directly to beneficiaries without probate.</p>
      
      <h3>Advantages of Wills</h3>
      <p>Wills are simpler and less expensive to create than trusts. They're also easier to update and modify. Wills also allow you to name a guardian for minor children.</p>
      
      <h3>Advantages of Trusts</h3>
      <p>Trusts avoid probate, providing privacy and faster distribution of assets. They can be more cost-effective in the long run for larger estates. Trusts can also specify detailed instructions for how and when beneficiaries receive assets.</p>
      
      <h3>Do You Need Both?</h3>
      <p>Many families benefit from having both a will and a trust. The will serves as a safety net, and the trust provides the primary vehicle for asset distribution and management.</p>
    `,
    tags: ["Trusts", "Estate Planning", "Wills"],
    relatedArticles: [3],
  },
}

export default function BlogPost({ params }: { params: { id: string } }) {
  const post = blogPosts[Number.parseInt(params.id) as keyof typeof blogPosts]

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-serif font-bold mb-4">Article Not Found</h1>
            <Link href="/resources" className="text-secondary hover:underline">
              Back to Resources
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const relatedPosts = post.relatedArticles
    .map((id) => ({ id, ...blogPosts[id as keyof typeof blogPosts] }))
    .slice(0, 2)

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Image */}
      <section className="relative h-96 overflow-hidden bg-muted">
        <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
      </section>

      {/* Article Content */}
      <section className="py-16 bg-background flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link href="/resources" className="inline-flex items-center gap-2 text-secondary hover:underline mb-8">
            <ArrowLeft size={20} />
            Back to Resources
          </Link>

          {/* Meta Info */}
          <div className="mb-8">
            <span className="text-xs font-semibold px-3 py-1 bg-secondary/10 text-secondary rounded-full mb-4 inline-block">
              {post.category}
            </span>
            <h1 className="section-heading mb-6">{post.title}</h1>
            <div className="flex flex-wrap gap-6 text-muted-foreground text-sm border-b border-border pb-6">
              <div className="flex items-center gap-2">
                <User size={16} />
                {post.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime}
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none mb-12">
            <div
              dangerouslySetInnerHTML={{
                __html: post.content
                  .split("\n")
                  .map((line) => {
                    if (line.startsWith("<h2>"))
                      return `<h2 class="text-3xl font-serif font-bold mt-8 mb-4">${line.slice(4)}`
                    if (line.startsWith("<h3>"))
                      return `<h3 class="text-2xl font-serif font-bold mt-6 mb-3">${line.slice(4)}`
                    if (line.startsWith("<p>"))
                      return `<p class="text-lg leading-relaxed mb-4 text-muted-foreground">${line.slice(3)}`
                    return line
                  })
                  .join("\n"),
              }}
            />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="text-sm px-3 py-1 bg-muted text-muted-foreground rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-sm font-semibold">Share:</span>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Share on Twitter">
              <Share2 size={20} className="text-muted-foreground hover:text-foreground" />
            </button>
          </div>

          {/* CTA */}
          <div className="bg-muted/50 rounded-xl p-8 border border-border text-center mb-12">
            <h3 className="font-serif text-2xl font-bold mb-3">Need Personalized Legal Advice?</h3>
            <p className="text-muted-foreground mb-6">
              This article provides general information. For advice specific to your situation, schedule a consultation.
            </p>
            <CTAButton />
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div>
              <h3 className="font-serif text-2xl font-bold mb-8">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((article) => (
                  <Link
                    key={article.id}
                    href={`/blog/${article.id}`}
                    className="group p-6 border border-border rounded-lg hover:border-secondary hover:bg-muted/30 transition-all"
                  >
                    <span className="text-xs font-semibold text-secondary">{article.category}</span>
                    <h4 className="font-serif text-lg font-bold mt-2 group-hover:text-secondary transition-colors">
                      {article.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{article.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>

      <Footer />
    </div>
  )
}
