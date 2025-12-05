import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { Award, Briefcase, Heart, Users } from "lucide-react"

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary/10 via-background to-background pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="hero-text mb-4">About Jonathan Rivera</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A dedicated legal advocate committed to protecting families and individuals through compassionate,
              strategic representation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                I became a lawyer because I believe everyone deserves access to excellent legal representation. Growing
                up in Brooklyn, I witnessed too many families struggle with legal issues they didn't understand, facing
                decisions that would change their lives forever.
              </p>
              <p className="text-lg leading-relaxed">
                Today, with over 15 years of practice, I've helped over 1,000 clients navigate family crises,
                immigration challenges, and estate planning. Each case reminds me why I do this work: to provide clarity
                when things feel overwhelming.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/professional-attorney-portrait-jonathan-rivera-headshot.jpg"
                  alt="Jonathan Rivera"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Journey Timeline */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-16">My Journey</h2>

          <div className="space-y-12 max-w-3xl mx-auto">
            {[
              {
                year: "2008",
                title: "Licensed to Practice",
                desc: "Admitted to the New York Bar after completing law school at Columbia University. Started practicing immigration law at a nonprofit organization serving low-income families.",
              },
              {
                year: "2011",
                title: "Expanded Into Family Law",
                desc: "Recognized the deep need for compassionate family law representation in Brooklyn. Began specializing in divorce, custody, and adoption cases.",
              },
              {
                year: "2013",
                title: "Founded Solo Practice",
                desc: "Opened my own office in downtown Brooklyn to provide personalized, accessible legal services. Committed to keeping fees reasonable while maintaining excellence.",
              },
              {
                year: "2017",
                title: "Added Estate Planning",
                desc: "Expanded practice to include comprehensive estate planning. Helped families create lasting legacies and protect their loved ones' futures.",
              },
              {
                year: "2020",
                title: "500+ Cases Successfully Resolved",
                desc: "Reached milestone of helping 500+ clients achieve favorable outcomes. Maintained 98% client satisfaction rating throughout pandemic and beyond.",
              },
              {
                year: "2024",
                title: "Today",
                desc: "Continuing to serve Brooklyn families with the same passion and commitment. Recognized as a trusted legal advocate with deep roots in the community.",
              },
            ].map((item, i) => (
              <div key={i} className="flex gap-8">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary text-foreground font-serif font-bold text-lg">
                    {item.year}
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="text-2xl font-serif font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Credentials */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-16">Education & Credentials</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-background rounded-xl p-8 border border-border">
              <h3 className="font-serif text-xl font-bold mb-2">Juris Doctor (J.D.)</h3>
              <p className="text-secondary font-semibold mb-2">Columbia University Law School</p>
              <p className="text-muted-foreground">2008 | Graduated with Honors</p>
              <p className="text-muted-foreground text-sm mt-3">Specialized in family law and immigration law</p>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border">
              <h3 className="font-serif text-xl font-bold mb-2">Bachelor of Arts</h3>
              <p className="text-secondary font-semibold mb-2">New York University</p>
              <p className="text-muted-foreground">2005 | Political Science & English Literature</p>
              <p className="text-muted-foreground text-sm mt-3">Focused on social justice and legal systems</p>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border">
              <h3 className="font-serif text-xl font-bold mb-2">Bar Admissions</h3>
              <p className="text-muted-foreground">
                <span className="block mb-1">New York (2008)</span>
                <span className="block">United States District Court (E.D.N.Y.)</span>
              </p>
            </div>
          </div>

          <div className="bg-background rounded-xl p-8 border border-border">
            <h3 className="font-serif text-2xl font-bold mb-6">Affiliations & Recognition</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <Award size={24} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">American Bar Association</p>
                  <p className="text-sm text-muted-foreground">Member since 2008</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Award size={24} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">New York State Bar Association</p>
                  <p className="text-sm text-muted-foreground">Member in Good Standing</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Award size={24} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Brooklyn Bar Association</p>
                  <p className="text-sm text-muted-foreground">Active Member</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Award size={24} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Avvo - 10/10 Superb Rating</p>
                  <p className="text-sm text-muted-foreground">Highly Rated Attorney</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Approach */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-16">My Values & Approach</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl border border-border hover:border-secondary hover:bg-muted/30 transition-all">
              <Heart size={32} className="text-secondary mb-4" />
              <h3 className="font-serif text-2xl font-bold mb-3">Compassion First</h3>
              <p className="text-muted-foreground">
                Legal matters involve real people going through difficult times. I approach every case with genuine
                empathy and understanding, treating your situation as if it were my own family's.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-border hover:border-secondary hover:bg-muted/30 transition-all">
              <Briefcase size={32} className="text-secondary mb-4" />
              <h3 className="font-serif text-2xl font-bold mb-3">Strategic Excellence</h3>
              <p className="text-muted-foreground">
                With 15+ years of experience, I combine deep legal knowledge with strategic thinking. I anticipate
                challenges and develop comprehensive solutions tailored to your unique situation.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-border hover:border-secondary hover:bg-muted/30 transition-all">
              <Users size={32} className="text-secondary mb-4" />
              <h3 className="font-serif text-2xl font-bold mb-3">Clear Communication</h3>
              <p className="text-muted-foreground">
                Legal jargon shouldn't be a barrier. I explain complex concepts in plain language, ensuring you fully
                understand your options and the implications of every decision.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-border hover:border-secondary hover:bg-muted/30 transition-all">
              <Award size={32} className="text-secondary mb-4" />
              <h3 className="font-serif text-2xl font-bold mb-3">Results Oriented</h3>
              <p className="text-muted-foreground">
                My goal is to achieve the best possible outcome for you. Whether through negotiation, mediation, or
                litigation, I'm committed to protecting your interests and your future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community & Personal Life */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading text-center mb-16">Beyond the Courtroom</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-4">Community Involvement</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                I'm deeply committed to giving back to the Brooklyn community that's shaped my career. I volunteer pro
                bono legal services to families in need and mentor young lawyers interested in family law.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                I've served on the board of the Brooklyn Immigration Legal Services, helping immigrant families navigate
                the legal system. I also regularly volunteer at local community centers providing free legal workshops.
              </p>
              <div className="space-y-2">
                <p className="text-sm font-semibold text-secondary">Pro Bono Hours (2024): 200+ hours</p>
                <p className="text-sm font-semibold text-secondary">Legal Workshops Conducted: 15+</p>
                <p className="text-sm font-semibold text-secondary">Families Served Pro Bono: 50+</p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold mb-4">Personal Interests</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                When I'm not in the office, I'm an avid reader—especially history, biography, and legal thrillers. I
                believe understanding human stories makes me a better lawyer.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                I'm passionate about hiking and exploring New York's outdoors. There's nothing like a weekend hike in
                the Catskills to clear the mind and gain perspective on life's challenges.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm married to Sarah, a high school history teacher, and together we're raising two amazing kids in Park
                Slope. Family is everything to me, which is why I fight so hard for my clients' families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading mb-6">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            I'd love to discuss your legal needs and how I can help protect your future. Schedule your free consultation
            today.
          </p>
          <CTAButton />
        </div>
      </section>

      <Footer />
    </div>
  )
}
