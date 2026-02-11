import Image from "next/image"
import Link from "next/link"
import { Fuel, Gauge, Settings2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type Car, formatPrice, formatMileage } from "@/lib/cars-data"

export function CarCard({ car }: { car: Car }) {
  return (
    <Link href={`/inventory/${car.id}`} className="group block">
      <Card className="overflow-hidden border-border transition-shadow duration-300 hover:shadow-lg">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={car.image || "/placeholder.svg"}
            alt={`${car.year} ${car.make} ${car.model}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {car.featured && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
        </div>
        <CardContent className="p-4 space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {car.year} &middot; {car.bodyType}
            </p>
            <h3 className="font-heading text-lg font-bold text-foreground">
              {car.make} {car.model}
            </h3>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Gauge className="h-3.5 w-3.5" />
              {formatMileage(car.mileage)} mi
            </span>
            <span className="flex items-center gap-1">
              <Fuel className="h-3.5 w-3.5" />
              {car.fuelType}
            </span>
            <span className="flex items-center gap-1">
              <Settings2 className="h-3.5 w-3.5" />
              {car.transmission}
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="font-heading text-xl font-bold text-foreground">
              {formatPrice(car.price)}
            </span>
            <span className="text-xs font-medium text-accent group-hover:underline">
              View Details
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
