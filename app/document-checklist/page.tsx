"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import CTAButton from "@/components/cta-button"
import { Download } from "lucide-react"

interface ChecklistItem {
  category: string
  items: { id: string; name: string }[]
}

const checklists: Record<string, ChecklistItem[]> = {
  family: [
    {
      category: "Personal Documents",
      items: [
        { id: "1", name: "Photo ID or passport" },
        { id: "2", name: "Birth certificate" },
        { id: "3", name: "Social Security card" },
        { id: "4", name: "Driver's license" },
      ],
    },
    {
      category: "Marriage & Family",
      items: [
        { id: "5", name: "Marriage certificate" },
        { id: "6", name: "Divorce decree (if applicable)" },
        { id: "7", name: "Children's birth certificates" },
        { id: "8", name: "Custody agreements or orders" },
        { id: "9", name: "Child support records" },
      ],
    },
    {
      category: "Financial Documents",
      items: [
        { id: "10", name: "Bank statements (last 3 months)" },
        { id: "11", name: "Tax returns (last 3 years)" },
        { id: "12", name: "Paycheck stubs" },
        { id: "13", name: "Property deeds" },
        { id: "14", name: "Mortgage documents" },
        { id: "15", name: "Investment statements" },
      ],
    },
  ],
  immigration: [
    {
      category: "Personal Identity",
      items: [
        { id: "1", name: "Valid passport" },
        { id: "2", name: "Birth certificate" },
        { id: "3", name: "Travel history/visas" },
        { id: "4", name: "Police clearance certificate" },
        { id: "5", name: "Medical exam results" },
      ],
    },
    {
      category: "Employment & Sponsorship",
      items: [
        { id: "6", name: "Offer letter from employer" },
        { id: "7", name: "Labor certification approval" },
        { id: "8", name: "I-140 petition" },
        { id: "9", name: "Employment contracts" },
      ],
    },
    {
      category: "Financial Documentation",
      items: [
        { id: "10", name: "Tax returns (5 years)" },
        { id: "11", name: "Bank statements" },
        { id: "12", name: "Proof of funds" },
        { id: "13", name: "Asset documentation" },
      ],
    },
  ],
  estate: [
    {
      category: "Personal Information",
      items: [
        { id: "1", name: "Birth certificate" },
        { id: "2", name: "Marriage certificate" },
        { id: "3", name: "List of children and grandchildren" },
        { id: "4", name: "Social Security number" },
      ],
    },
    {
      category: "Asset Documentation",
      items: [
        { id: "5", name: "Property deeds" },
        { id: "6", name: "Bank account statements" },
        { id: "7", name: "Investment account statements" },
        { id: "8", name: "Retirement account statements (401k, IRA)" },
        { id: "9", name: "Life insurance policies" },
        { id: "10", name: "Vehicle titles" },
      ],
    },
    {
      category: "Legal Documents",
      items: [
        { id: "11", name: "Current will (if exists)" },
        { id: "12", name: "Trust documents (if exists)" },
        { id: "13", name: "Guardianship documents" },
        { id: "14", name: "Power of attorney documents" },
      ],
    },
  ],
}

export default function DocumentChecklistPage() {
  const [caseType, setCaseType] = useState<"family" | "immigration" | "estate" | null>(null)
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())

  const toggleItem = (id: string) => {
    const newChecked = new Set(checkedItems)
    if (newChecked.has(id)) {
      newChecked.delete(id)
    } else {
      newChecked.add(id)
    }
    setCheckedItems(newChecked)
  }

  const generatePDF = () => {
    if (!caseType || !currentChecklist) return

    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size (A4 at 96 DPI)
    canvas.width = 595
    canvas.height = 842
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Title
    ctx.fillStyle = "#1f2937"
    ctx.font = "bold 24px Arial"
    ctx.fillText("Document Checklist", 40, 50)

    // Case type and date
    ctx.font = "14px Arial"
    ctx.fillStyle = "#6b7280"
    ctx.fillText(`Case Type: ${caseType.charAt(0).toUpperCase() + caseType.slice(1)} Law`, 40, 80)
    ctx.fillText(`Generated: ${new Date().toLocaleDateString()}`, 40, 100)

    // Line separator
    ctx.strokeStyle = "#e5e7eb"
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(40, 115)
    ctx.lineTo(555, 115)
    ctx.stroke()

    // Content
    let yPosition = 140
    const lineHeight = 20
    const maxY = 800

    currentChecklist.forEach((category) => {
      if (yPosition > maxY - 40) return

      // Category title
      ctx.fillStyle = "#800020"
      ctx.font = "bold 14px Arial"
      ctx.fillText(category.category, 40, yPosition)
      yPosition += lineHeight + 5

      // Items
      ctx.fillStyle = "#1f2937"
      ctx.font = "12px Arial"
      category.items.forEach((item) => {
        if (yPosition > maxY - 20) return

        const isChecked = checkedItems.has(item.id)
        const checkbox = isChecked ? "☑" : "☐"
        ctx.fillText(`${checkbox} ${item.name}`, 60, yPosition)
        yPosition += lineHeight
      })

      yPosition += 10
    })

    // Footer
    ctx.fillStyle = "#6b7280"
    ctx.font = "12px Arial"
    ctx.fillText("Jonathan Rivera - Attorney at Law", 40, 820)
    ctx.fillText("Schedule a consultation: (555) 123-4567", 40, 835)

    // Convert canvas to blob and download
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `Document-Checklist-${caseType}-${new Date().getTime()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    })
  }

  const currentChecklist = caseType ? checklists[caseType] : null
  const progress = currentChecklist
    ? Math.round((checkedItems.size / currentChecklist.reduce((acc, cat) => acc + cat.items.length, 0)) * 100)
    : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <section className="flex-1 py-16 sm:py-24 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="section-heading mb-4">Document Checklist Generator</h1>
            <p className="text-lg text-muted-foreground">
              Select your case type and we'll provide a complete list of documents you'll need to prepare.
            </p>
          </div>

          {!caseType ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  type: "family" as const,
                  title: "Family Law",
                  description: "Divorce, custody, adoption preparation",
                },
                {
                  type: "immigration" as const,
                  title: "Immigration",
                  description: "Visa, green card, citizenship applications",
                },
                {
                  type: "estate" as const,
                  title: "Estate Planning",
                  description: "Will, trust, probate preparation",
                },
              ].map((option) => (
                <button
                  key={option.type}
                  onClick={() => setCaseType(option.type)}
                  className="p-6 border-2 border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-all duration-200"
                >
                  <h3 className="font-serif text-xl font-bold mb-2">{option.title}</h3>
                  <p className="text-muted-foreground text-sm">{option.description}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <button
                  onClick={() => {
                    setCaseType(null)
                    setCheckedItems(new Set())
                  }}
                  className="text-secondary font-semibold hover:underline"
                >
                  ← Change Case Type
                </button>
                <div className="text-right">
                  <div className="text-2xl font-serif font-bold text-secondary">{progress}%</div>
                  <div className="text-sm text-muted-foreground">Complete</div>
                </div>
              </div>

              <div className="w-full bg-muted rounded-full h-3">
                <div
                  className="bg-secondary h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="space-y-6">
                {currentChecklist?.map((category, idx) => (
                  <div key={idx} className="border border-border rounded-lg p-6">
                    <h3 className="font-serif text-lg font-bold mb-4">{category.category}</h3>
                    <div className="space-y-3">
                      {category.items.map((item) => (
                        <label key={item.id} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={checkedItems.has(item.id)}
                            onChange={() => toggleItem(item.id)}
                            className="w-5 h-5 rounded border-2 border-border checked:bg-secondary checked:border-secondary"
                          />
                          <span className="text-foreground group-hover:text-secondary transition-colors">
                            {item.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-muted/50 p-6 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  You've checked {checkedItems.size} of{" "}
                  {currentChecklist?.reduce((acc, cat) => acc + cat.items.length, 0)} items.
                </p>
                <p className="text-foreground">
                  Once you've gathered these documents, schedule a consultation to discuss your case strategy.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={generatePDF}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-secondary text-secondary rounded-lg font-semibold hover:bg-secondary/5 transition-colors"
                >
                  <Download size={20} />
                  Download Checklist
                </button>
                <div className="flex-1">
                  <CTAButton />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
