"use client"

import { useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  text: string
  timestamp: Date
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      text: "Hello! I'm Jonathan's AI Assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const suggestions = [
    "What are your practice areas?",
    "How much does a consultation cost?",
    "What documents do I need?",
    "How long does the process take?",
  ]

  const responses: Record<string, string> = {
    "practice areas": "I specialize in Family Law, Immigration Law, and Estate Planning with 15+ years of experience.",
    "consultation cost":
      "Initial consultations are free! We discuss fees and payment options after your first meeting.",
    documents:
      "For most cases, bring relevant ID, contracts, and any court documents. I'll provide a specific checklist.",
    process:
      "Timeline varies by case complexity. Family law usually takes 3-6 months, but I'll give you realistic estimates.",
  }

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return

    const newUserMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, newUserMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const lowerText = text.toLowerCase()
      let response =
        "Thank you for your question. For more specific information, please click 'Book Free Consultation' to speak with me directly."

      for (const [key, value] of Object.entries(responses)) {
        if (lowerText.includes(key)) {
          response = value
          break
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        text: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 800)
  }

  return (
    <>
      {/* Chat widget button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 bg-secondary text-foreground p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
        aria-label="Open chat"
      >
        <MessageCircle size={24} />
        {!isOpen && (
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-foreground text-secondary text-xs font-bold px-3 py-1 rounded-lg whitespace-nowrap">
            Ask me anything
          </div>
        )}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 z-40 w-80 max-h-96 bg-background border border-border rounded-xl shadow-2xl flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-secondary text-foreground p-4 rounded-t-xl flex justify-between items-center">
            <div>
              <h3 className="font-semibold">Jonathan's AI Assistant</h3>
              <p className="text-xs opacity-80">Typically replies instantly</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-foreground/10 rounded">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs p-3 rounded-lg text-sm ${
                    msg.type === "user" ? "bg-secondary text-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
              </div>
            )}
          </div>

          {/* Suggestions */}
          {messages.length === 1 && !isTyping && (
            <div className="px-4 py-3 border-t border-border space-y-2">
              <p className="text-xs font-semibold text-muted-foreground">Popular questions:</p>
              <div className="space-y-2">
                {suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(suggestion)}
                    className="w-full text-left text-xs p-2 hover:bg-muted rounded transition-colors text-foreground"
                  >
                    • {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSendMessage(input)
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:border-primary focus:outline-none bg-background text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="p-2 bg-secondary text-foreground rounded-lg hover:bg-secondary/90 transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
