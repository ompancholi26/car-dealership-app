import type { Metadata } from "next"
import { InventoryGrid } from "@/components/inventory-grid"

export const metadata: Metadata = {
  title: "Inventory | Shreeji Cars",
  description:
    "Browse our full selection of premium pre-owned vehicles. Search, filter, and find the perfect car for you.",
}

export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Our Collection
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground mt-1 md:text-4xl">
          Browse Inventory
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground leading-relaxed">
          Explore our hand-picked selection of quality pre-owned vehicles. Use the
          search and filters to find exactly what you are looking for.
        </p>
      </div>

      <InventoryGrid />
    </div>
  )
}
