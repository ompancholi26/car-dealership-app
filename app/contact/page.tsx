import type { Metadata } from "next"
import { Suspense } from "react"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact Us | Shreeji Cars",
  description:
    "Get in touch with Shreeji Cars. Visit our showroom, call us, or send us a message. We're here to help you find your perfect vehicle.",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["1234 Auto Boulevard", "Suite 100, Dallas, TX 75201"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["(555) 234-5678", "Mon-Fri 9AM-7PM, Sat 10AM-5PM"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@shreejicars.com", "We respond within 24 hours"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon-Fri: 9:00 AM - 7:00 PM", "Saturday: 10:00 AM - 5:00 PM"],
  },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Get in Touch
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground mt-1 md:text-4xl">
          Contact Us
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground leading-relaxed">
          Have a question about a vehicle or want to schedule a test drive? Fill
          out the form below and our team will get back to you promptly.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>

        <div className="space-y-6">
          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="rounded-xl border border-border bg-card p-5 space-y-2"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                  <info.icon className="h-4 w-4 text-accent" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground">
                  {info.title}
                </h3>
              </div>
              <div className="space-y-0.5 pl-[46px]">
                {info.lines.map((line) => (
                  <p key={line} className="text-sm text-muted-foreground">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
