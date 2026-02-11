import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"
import { ShreejiLogo } from "@/components/shreeji-logo"
import { Separator } from "@/components/ui/separator"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <ShreejiLogo className="h-8 w-8 text-accent" />
              <span className="font-heading text-xl font-bold tracking-tight">
                Shreeji Cars
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              Your trusted destination for premium pre-owned vehicles. Every car
              in our collection is thoroughly inspected and backed by our
              satisfaction guarantee.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2.5">
              <Link
                href="/"
                className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                Home
              </Link>
              <Link
                href="/inventory"
                className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                Inventory
              </Link>
              <Link
                href="/loan-services"
                className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                Loan Services
              </Link>
              <Link
                href="/contact"
                className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
              >
                Contact Us
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/70">
                  1234 Auto Boulevard
                  <br />
                  Suite 100, Dallas, TX 75201
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/70">
                  (555) 234-5678
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-primary-foreground/70">
                  hello@shreejicars.com
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider">
              Hours
            </h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span>9:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/10" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-primary-foreground/50">
            2026 Shreeji Cars. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-primary-foreground/50 transition-colors hover:text-primary-foreground/80"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-primary-foreground/50 transition-colors hover:text-primary-foreground/80"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
