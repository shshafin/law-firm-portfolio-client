import Link from "next/link"
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center">
                <span className="text-foreground font-serif font-bold text-xs">JR</span>
              </div>
              <span className="font-serif font-bold">Jonathan Rivera, Esq.</span>
            </div>
            <p className="text-sm opacity-80">
              Your trusted legal advocate in Brooklyn, specializing in family law, immigration law, and estate planning.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-secondary transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold font-serif mb-4">Practice Areas</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/practice/family-law" className="hover:text-secondary transition-colors">
                  Family Law
                </Link>
              </li>
              <li>
                <Link href="/practice/immigration" className="hover:text-secondary transition-colors">
                  Immigration Law
                </Link>
              </li>
              <li>
                <Link href="/practice/estate-planning" className="hover:text-secondary transition-colors">
                  Estate Planning
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold font-serif mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link href="/" className="hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/case-results" className="hover:text-secondary transition-colors">
                  Case Results
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-secondary transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold font-serif mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>(718) 555-0147</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>jonathan@rivera-law.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>
                  123 Court Street
                  <br />
                  Brooklyn, NY 11201
                </span>
              </div>
            </div>
            <div className="mt-4 text-xs opacity-70">Available 24/7 for emergencies</div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-sm opacity-70 text-center">
          <p>
            &copy; 2025 Jonathan Rivera, Esq. All rights reserved. | Licensed in NY |{" "}
            <a href="#" className="hover:text-secondary">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
