import { ShieldCheck, ThumbsUp, Wrench, BadgeDollarSign } from "lucide-react"

const reasons = [
  {
    icon: ShieldCheck,
    title: "150-Point Inspection",
    description:
      "Every vehicle undergoes a rigorous 150-point inspection by certified mechanics to ensure quality and safety.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    description:
      "We analyze market data to offer fair and transparent pricing on every vehicle in our collection.",
  },
  {
    icon: Wrench,
    title: "Warranty Included",
    description:
      "All our vehicles come with a complimentary limited warranty for your peace of mind.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guarantee",
    description:
      "Not happy with your purchase? Return it within 7 days for a full refund, no questions asked.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Why Shreeji Cars
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground mt-1 md:text-4xl text-balance">
            The Shreeji Cars Difference
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
            We go beyond simply selling cars. Our commitment to quality,
            transparency, and customer satisfaction sets us apart.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-lg border border-border bg-background p-6 text-center space-y-3"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <reason.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-heading text-base font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
