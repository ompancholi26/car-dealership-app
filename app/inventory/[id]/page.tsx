import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getCarById, cars } from "@/lib/cars-data"
import { VehicleDetail } from "@/components/vehicle-detail"

export async function generateStaticParams() {
  return cars.map((car) => ({ id: car.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const car = getCarById(id)

  if (!car) {
    return { title: "Vehicle Not Found | Shreeji Cars" }
  }

  return {
    title: `${car.year} ${car.make} ${car.model} | Shreeji Cars`,
    description: car.description,
  }
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const car = getCarById(id)

  if (!car) {
    notFound()
  }

  return <VehicleDetail car={car} />
}
