"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import CTAButton from "./cta-button"

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded flex items-center justify-center">
              <span className="text-white font-serif font-bold text-sm">JR</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-serif text-sm font-bold text-foreground">Jonathan Rivera</div>
              <div className="text-xs text-muted-foreground">Legal Advocate</div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/case-results", label: "Case Results" },
              { href: "/resources", label: "Resources" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Tools Dropdown */}
            <div className="relative group">
              <button className="px-3 py-2 text-sm font-medium text-foreground hover:text-secondary transition-colors flex items-center gap-1">
                Tools
                <ChevronDown size={16} />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link href="/case-quiz" className="block px-4 py-2 text-sm hover:bg-muted rounded-t-lg">
                  Case Evaluation Quiz
                </Link>
                <Link href="/document-checklist" className="block px-4 py-2 text-sm hover:bg-muted">
                  Document Checklist
                </Link>
                <Link href="/tools/fees" className="block px-4 py-2 text-sm hover:bg-muted">
                  Fees Calculator
                </Link>
                <Link href="/tools/scheduler" className="block px-4 py-2 text-sm hover:bg-muted rounded-b-lg">
                  Book Appointment
                </Link>
              </div>
            </div>

            <Link
              href="/contact"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-secondary transition-colors"
            >
              Contact
            </Link>
            <div className="ml-4 pl-4 border-l border-border">
              <CTAButton />
            </div>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2">
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/case-results", label: "Case Results" },
              { href: "/resources", label: "Resources" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="space-y-2 border-t border-border pt-2">
              <div className="px-4 py-2 text-xs font-semibold text-muted-foreground">TOOLS</div>
              <Link
                href="/case-quiz"
                className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
                onClick={() => setMobileOpen(false)}
              >
                Case Evaluation Quiz
              </Link>
              <Link
                href="/document-checklist"
                className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
                onClick={() => setMobileOpen(false)}
              >
                Document Checklist
              </Link>
              <Link
                href="/tools/fees"
                className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
                onClick={() => setMobileOpen(false)}
              >
                Fees Calculator
              </Link>
              <Link
                href="/tools/scheduler"
                className="block px-4 py-2 text-sm text-foreground hover:bg-muted rounded"
                onClick={() => setMobileOpen(false)}
              >
                Book Appointment
              </Link>
            </div>

            <div className="px-4 py-2 border-t border-border pt-2">
              <CTAButton />
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
