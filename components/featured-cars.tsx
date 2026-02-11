import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getFeaturedCars } from "@/lib/cars-data"
import { CarCard } from "@/components/car-card"

export function FeaturedCars() {
  const featured = getFeaturedCars()

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Our Selection
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground mt-1 md:text-4xl">
            Featured Vehicles
          </h2>
        </div>
        <Link
          href="/inventory"
          className="hidden items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

      <div className="mt-8 flex justify-center md:hidden">
        <Link
          href="/inventory"
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          View All Inventory
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
