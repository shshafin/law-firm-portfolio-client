import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import FeesCalculator from "@/components/fees-calculator"

export const metadata = {
  title: "Fees Calculator | Jonathan Rivera, Esq.",
  description: "Get an estimated cost for your legal services",
}

export default function FeesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <section className="flex-1 py-16 sm:py-24 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-heading mb-4">Legal Services Fees Calculator</h1>
            <p className="text-lg text-muted-foreground">
              Get a preliminary estimate of costs based on your service type and case complexity.
            </p>
          </div>

          <div className="bg-card rounded-lg border border-border p-8">
            <FeesCalculator />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
