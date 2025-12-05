import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CaseQuiz from "@/components/case-quiz"

export const metadata = {
  title: "Case Evaluation Quiz | Jonathan Rivera, Esq.",
  description: "Find out if you have a case with our interactive assessment quiz",
}

export default function CaseQuizPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <section className="flex-1 py-16 sm:py-24 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-heading mb-4">Find Out If You Have a Case</h1>
            <p className="text-lg text-muted-foreground">
              Answer a few quick questions to get a preliminary assessment of your legal situation.
            </p>
          </div>

          <CaseQuiz />
        </div>
      </section>

      <Footer />
    </div>
  )
}
