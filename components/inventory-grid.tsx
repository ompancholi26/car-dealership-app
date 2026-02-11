"use client"

import { useState, useMemo } from "react"
import { cars, type Car } from "@/lib/cars-data"
import { CarCard } from "@/components/car-card"
import { InventoryFilters } from "@/components/inventory-filters"

export function InventoryGrid() {
  const [search, setSearch] = useState("")
  const [make, setMake] = useState("all")
  const [bodyType, setBodyType] = useState("all")
  const [fuelType, setFuelType] = useState("all")
  const [sortBy, setSortBy] = useState("price-asc")

  const filtered = useMemo(() => {
    let result = [...cars]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter(
        (car) =>
          car.make.toLowerCase().includes(q) ||
          car.model.toLowerCase().includes(q) ||
          car.year.toString().includes(q) ||
          `${car.make} ${car.model}`.toLowerCase().includes(q)
      )
    }

    if (make !== "all") {
      result = result.filter((car) => car.make === make)
    }

    if (bodyType !== "all") {
      result = result.filter((car) => car.bodyType === bodyType)
    }

    if (fuelType !== "all") {
      result = result.filter((car) => car.fuelType === fuelType)
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "year-desc":
        result.sort((a, b) => b.year - a.year)
        break
      case "year-asc":
        result.sort((a, b) => a.year - b.year)
        break
      case "mileage-asc":
        result.sort((a, b) => a.mileage - b.mileage)
        break
    }

    return result
  }, [search, make, bodyType, fuelType, sortBy])

  const handleReset = () => {
    setMake("all")
    setBodyType("all")
    setFuelType("all")
  }

  return (
    <div className="space-y-8">
      <InventoryFilters
        search={search}
        onSearchChange={setSearch}
        make={make}
        onMakeChange={setMake}
        bodyType={bodyType}
        onBodyTypeChange={setBodyType}
        fuelType={fuelType}
        onFuelTypeChange={setFuelType}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onReset={handleReset}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "vehicle" : "vehicles"}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border bg-card py-16 text-center">
          <p className="font-heading text-lg font-semibold text-foreground">
            No vehicles found
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  )
}
