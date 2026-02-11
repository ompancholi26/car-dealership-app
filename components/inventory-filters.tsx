"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getUniqueMakes, getUniqueBodyTypes, getUniqueFuelTypes } from "@/lib/cars-data"
import { useState } from "react"

interface InventoryFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  make: string
  onMakeChange: (value: string) => void
  bodyType: string
  onBodyTypeChange: (value: string) => void
  fuelType: string
  onFuelTypeChange: (value: string) => void
  sortBy: string
  onSortByChange: (value: string) => void
  onReset: () => void
}

export function InventoryFilters({
  search,
  onSearchChange,
  make,
  onMakeChange,
  bodyType,
  onBodyTypeChange,
  fuelType,
  onFuelTypeChange,
  sortBy,
  onSortByChange,
  onReset,
}: InventoryFiltersProps) {
  const makes = getUniqueMakes()
  const bodyTypes = getUniqueBodyTypes()
  const fuelTypes = getUniqueFuelTypes()
  const [showFilters, setShowFilters] = useState(false)

  const hasActiveFilters = make !== "all" || bodyType !== "all" || fuelType !== "all"

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by make, model, or year..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="shrink-0 gap-2"
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span className="hidden sm:inline">Filters</span>
        </Button>
      </div>

      {showFilters && (
        <div className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-card p-4">
          <div className="w-full sm:w-auto sm:min-w-[160px] space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Make</label>
            <Select value={make} onValueChange={onMakeChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Makes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Makes</SelectItem>
                {makes.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[160px] space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Body Type</label>
            <Select value={bodyType} onValueChange={onBodyTypeChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Body Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Body Types</SelectItem>
                {bodyTypes.map((bt) => (
                  <SelectItem key={bt} value={bt}>
                    {bt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[160px] space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Fuel Type</label>
            <Select value={fuelType} onValueChange={onFuelTypeChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Fuel Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fuel Types</SelectItem>
                {fuelTypes.map((ft) => (
                  <SelectItem key={ft} value={ft}>
                    {ft}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[160px] space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Sort By</label>
            <Select value={sortBy} onValueChange={onSortByChange}>
              <SelectTrigger>
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="year-desc">Year: Newest First</SelectItem>
                <SelectItem value="year-asc">Year: Oldest First</SelectItem>
                <SelectItem value="mileage-asc">Mileage: Low to High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onReset} className="gap-1 text-muted-foreground">
              <X className="h-3.5 w-3.5" />
              Clear
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
