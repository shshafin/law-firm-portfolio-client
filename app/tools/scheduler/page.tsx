import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AppointmentScheduler from "@/components/appointment-scheduler"

export const metadata = {
  title: "Schedule Consultation | Jonathan Rivera, Esq.",
  description: "Book your free legal consultation",
}

export default function SchedulerPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <section className="flex-1 py-16 sm:py-24 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-heading mb-4">Book Your Free Consultation</h1>
            <p className="text-lg text-muted-foreground">
              Choose a convenient date and time to meet with me and discuss your legal needs.
            </p>
          </div>

          <div className="bg-card rounded-lg border border-border p-8">
            <AppointmentScheduler />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
