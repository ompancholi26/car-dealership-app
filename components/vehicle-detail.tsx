"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  Fuel,
  Gauge,
  Settings2,
  Palette,
  Zap,
  Car,
  Check,
  Phone,
  Mail,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { type Car as CarType, formatPrice, formatMileage } from "@/lib/cars-data"

const specs = (car: CarType) => [
  { icon: Gauge, label: "Mileage", value: `${formatMileage(car.mileage)} mi` },
  { icon: Fuel, label: "Fuel Type", value: car.fuelType },
  { icon: Settings2, label: "Transmission", value: car.transmission },
  { icon: Palette, label: "Color", value: car.color },
  { icon: Zap, label: "Engine", value: car.engine },
  { icon: Car, label: "Body Type", value: car.bodyType },
]

export function VehicleDetail({ car }: { car: CarType }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Link
        href="/inventory"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Inventory
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={car.image || "/placeholder.svg"}
            alt={`${car.year} ${car.make} ${car.model}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {car.featured && (
            <Badge className="absolute left-4 top-4 bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-accent">
              {car.year} &middot; {car.bodyType}
            </p>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {car.make} {car.model}
            </h1>
            <p className="mt-2 font-heading text-3xl font-bold text-foreground">
              {formatPrice(car.price)}
            </p>
          </div>

          <Separator />

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground mb-3">
              Specifications
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {specs(car).map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-border bg-secondary p-3 space-y-1"
                >
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <spec.icon className="h-3.5 w-3.5" />
                    <span className="text-xs">{spec.label}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground mb-2">
              About This Vehicle
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {car.description}
            </p>
          </div>

          <Separator />

          <div>
            <h2 className="font-heading text-lg font-semibold text-foreground mb-3">
              Features & Equipment
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {car.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href={`/contact?vehicle=${car.id}`}>
                <Mail className="mr-2 h-4 w-4" />
                Inquire About This Vehicle
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="flex-1 bg-transparent">
              <Link href="tel:5552345678">
                <Phone className="mr-2 h-4 w-4" />
                Call (555) 234-5678
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
