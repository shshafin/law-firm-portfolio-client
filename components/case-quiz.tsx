"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import CTAButton from "./cta-button"

const questions = [
  {
    id: 1,
    question: "What type of legal matter are you dealing with?",
    options: ["Divorce/Separation", "Child Custody", "Immigration", "Estate Planning", "Other Family Matter"],
  },
  {
    id: 2,
    question: "How urgent is your situation?",
    options: ["Immediate (court date soon)", "Very Soon (1-2 weeks)", "Moderate (1-2 months)", "Not yet determined"],
  },
  {
    id: 3,
    question: "Have you already started the legal process?",
    options: ["Just starting", "Already have an attorney", "Mediating with other party", "Court proceedings ongoing"],
  },
  {
    id: 4,
    question: "What is your primary concern?",
    options: ["Cost/Affordability", "Timeline", "Protecting interests", "Understanding options"],
  },
  {
    id: 5,
    question: "Are you ready to schedule a consultation?",
    options: ["Yes, let's talk", "Just gathering information", "Need more time", "Maybe later"],
  },
]

export default function CaseQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!showResult ? (
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-secondary">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-secondary h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-serif font-bold mb-6">{questions[currentQuestion].question}</h2>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(option)}
                  className="w-full p-4 text-left border border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-all duration-200 group"
                >
                  <span className="font-medium text-foreground group-hover:text-secondary">{option}</span>
                  <ArrowRight size={18} className="float-right opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center space-y-6 py-8">
          <div className="text-5xl mb-4">✓</div>
          <h2 className="text-3xl font-serif font-bold">Assessment Complete</h2>
          <p className="text-muted-foreground text-lg">
            Based on your answers, I can provide you with personalized legal guidance. Schedule a free consultation to
            discuss your specific situation and next steps.
          </p>

          <div className="bg-muted/50 p-6 rounded-lg text-left">
            <h3 className="font-semibold mb-4">Your Responses:</h3>
            <ul className="space-y-2 text-sm">
              {questions.map((q, i) => (
                <li key={i} className="flex justify-between">
                  <span className="text-muted-foreground">{q.question}</span>
                  <span className="font-medium text-foreground">{answers[i]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-4">
            <CTAButton />
            <button
              onClick={handleRestart}
              className="w-full px-6 py-3 border-2 border-secondary text-secondary rounded-lg font-semibold hover:bg-secondary/5 transition-colors"
            >
              Take Quiz Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
