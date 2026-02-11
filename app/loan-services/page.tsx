import type { Metadata } from "next"
import {
  ShieldCheck,
  Clock,
  Percent,
  FileText,
  BadgeCheck,
  Handshake,
} from "lucide-react"
import { LoanCalculator } from "@/components/loan-calculator"

export const metadata: Metadata = {
  title: "Loan Services | Shreeji Cars",
  description:
    "Flexible car loan options with competitive interest rates. Use our EMI calculator and apply for pre-approved financing at Shreeji Cars.",
}

const benefits = [
  {
    icon: Percent,
    title: "Competitive Rates",
    description:
      "We partner with leading banks and NBFCs to offer you the best interest rates starting from 7.5% p.a.",
  },
  {
    icon: Clock,
    title: "Quick Approval",
    description:
      "Get your loan pre-approved within 24 hours with minimal documentation and hassle-free processing.",
  },
  {
    icon: FileText,
    title: "Minimal Paperwork",
    description:
      "Simple documentation process. We handle all the paperwork so you can focus on choosing your dream car.",
  },
  {
    icon: ShieldCheck,
    title: "100% Transparency",
    description:
      "No hidden charges, no surprises. Every fee and term is clearly communicated before you sign.",
  },
  {
    icon: BadgeCheck,
    title: "Flexible Tenure",
    description:
      "Choose a repayment tenure that suits your budget, from 12 months up to 84 months.",
  },
  {
    icon: Handshake,
    title: "Dedicated Support",
    description:
      "Our loan advisors guide you through every step from application to disbursement.",
  },
]

const steps = [
  {
    step: "01",
    title: "Choose Your Car",
    description:
      "Browse our inventory and pick the pre-owned vehicle that fits your needs and budget.",
  },
  {
    step: "02",
    title: "Get Pre-Approved",
    description:
      "Submit a simple loan application. We check eligibility and get you a pre-approved offer.",
  },
  {
    step: "03",
    title: "Submit Documents",
    description:
      "Provide basic KYC and income documents. Our team handles the bank coordination.",
  },
  {
    step: "04",
    title: "Drive Home",
    description:
      "Once approved, complete the formalities and drive away in your new car the same day.",
  },
]

export default function LoanServicesPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Financing Made Easy
            </p>
            <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl text-balance">
              Drive Today, Pay at Your Pace
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/70">
              We offer flexible car loan options with competitive interest rates,
              quick approvals, and a hassle-free process so you can get behind
              the wheel faster.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator + Benefits */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Calculator */}
            <div>
              <LoanCalculator />
            </div>

            {/* Benefits */}
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Why Finance with Shreeji Cars?
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                We make the loan process seamless and stress-free with benefits
                designed around you.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <benefit.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Simple Process
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
              From choosing your car to driving it home -- the entire financing
              process in four simple steps.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl bg-card p-6 border border-border"
              >
                <span className="font-heading text-4xl font-bold text-accent/20">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-accent-foreground md:text-4xl text-balance">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-accent-foreground/80 leading-relaxed">
            Contact our loan advisors today for a personalized quote and drive
            home your dream car.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contact"
              className="inline-flex h-11 items-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Apply Now
            </a>
            <a
              href="tel:5552345678"
              className="inline-flex h-11 items-center rounded-md border border-accent-foreground/20 bg-transparent px-8 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-foreground/10"
            >
              Call (555) 234-5678
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
