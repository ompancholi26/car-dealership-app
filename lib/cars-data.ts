export interface Car {
  id: string
  make: string
  model: string
  year: number
  price: number
  mileage: number
  fuelType: string
  transmission: string
  bodyType: string
  color: string
  engine: string
  horsepower: number
  image: string
  featured: boolean
  description: string
  features: string[]
}

export const cars: Car[] = [
  {
    id: "1",
    make: "BMW",
    model: "3 Series",
    year: 2022,
    price: 34900,
    mileage: 18500,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Alpine White",
    engine: "2.0L Turbo I4",
    horsepower: 255,
    image: "/images/car-1.jpg",
    featured: true,
    description:
      "This meticulously maintained BMW 3 Series offers a perfect blend of luxury and performance. With its turbocharged engine and refined handling, every drive is an experience. The interior features premium leather seats, a 10.25-inch infotainment display, and advanced driver assistance systems.",
    features: [
      "Leather Seats",
      "Navigation System",
      "Sunroof",
      "Heated Seats",
      "Backup Camera",
      "Bluetooth",
      "Apple CarPlay",
      "Keyless Entry",
    ],
  },
  {
    id: "2",
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2021,
    price: 36500,
    mileage: 24200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Nautical Blue",
    engine: "2.0L Turbo I4",
    horsepower: 255,
    image: "/images/car-2.jpg",
    featured: true,
    description:
      "A stunning Mercedes-Benz C-Class that embodies elegance and sophistication. The premium interior is finished in fine leather with wood trim accents. Equipped with the latest MBUX infotainment system and a suite of safety features for peace of mind on every journey.",
    features: [
      "Premium Leather",
      "MBUX Infotainment",
      "Panoramic Roof",
      "Heated & Ventilated Seats",
      "360 Camera",
      "Wireless Charging",
      "Ambient Lighting",
      "Adaptive Cruise Control",
    ],
  },
  {
    id: "3",
    make: "Audi",
    model: "A4",
    year: 2023,
    price: 38200,
    mileage: 8700,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Tango Red",
    engine: "2.0L TFSI I4",
    horsepower: 261,
    image: "/images/car-3.jpg",
    featured: true,
    description:
      "Nearly new Audi A4 with extremely low mileage and all the technology you would expect. Quattro all-wheel drive delivers confident handling in all conditions. The virtual cockpit display and MMI touch response system provide a cutting-edge driving experience.",
    features: [
      "Quattro AWD",
      "Virtual Cockpit",
      "MMI Touch Response",
      "Bang & Olufsen Sound",
      "Sport Seats",
      "LED Matrix Headlights",
      "Park Assist",
      "Wireless Apple CarPlay",
    ],
  },
  {
    id: "4",
    make: "Toyota",
    model: "Camry",
    year: 2022,
    price: 24500,
    mileage: 31400,
    fuelType: "Hybrid",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Celestial Silver",
    engine: "2.5L Hybrid I4",
    horsepower: 208,
    image: "/images/car-4.jpg",
    featured: false,
    description:
      "The Toyota Camry Hybrid combines exceptional fuel economy with Toyota's legendary reliability. This well-equipped model features a comfortable interior with ample space for passengers and cargo. The hybrid powertrain delivers impressive mpg without compromising on performance.",
    features: [
      "Hybrid Powertrain",
      "Toyota Safety Sense",
      "Adaptive Cruise Control",
      "Lane Departure Alert",
      "Touchscreen Display",
      "Bluetooth",
      "USB Ports",
      "LED Headlights",
    ],
  },
  {
    id: "5",
    make: "Honda",
    model: "Accord",
    year: 2021,
    price: 22800,
    mileage: 38200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Crystal Black",
    engine: "1.5L Turbo I4",
    horsepower: 192,
    image: "/images/car-5.jpg",
    featured: false,
    description:
      "A well-maintained Honda Accord that delivers outstanding value. Known for its reliability and comfort, this Accord features a spacious cabin, intuitive technology, and Honda Sensing safety suite. The turbocharged engine provides a great balance of power and efficiency.",
    features: [
      "Honda Sensing Suite",
      "Apple CarPlay",
      "Android Auto",
      "Dual-Zone Climate",
      "Remote Start",
      "Backup Camera",
      "Blind Spot Monitor",
      "Push Button Start",
    ],
  },
  {
    id: "6",
    make: "Lexus",
    model: "ES 350",
    year: 2023,
    price: 41900,
    mileage: 5200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Atomic Silver",
    engine: "3.5L V6",
    horsepower: 302,
    image: "/images/car-6.jpg",
    featured: true,
    description:
      "An almost-new Lexus ES 350 that represents the pinnacle of refined luxury. With barely any miles on it, this vehicle features a whisper-quiet cabin, sumptuous leather seating, and Lexus's renowned build quality. The powerful V6 engine provides effortless acceleration.",
    features: [
      "Mark Levinson Audio",
      "Semi-Aniline Leather",
      "Head-Up Display",
      "Panoramic View Monitor",
      "Adaptive Suspension",
      "Memory Seats",
      "Hands-Free Trunk",
      "Lexus Safety System+",
    ],
  },
  {
    id: "7",
    make: "Volkswagen",
    model: "Passat",
    year: 2022,
    price: 21500,
    mileage: 27800,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Pure White",
    engine: "2.0L Turbo I4",
    horsepower: 174,
    image: "/images/car-7.jpg",
    featured: false,
    description:
      "A practical and stylish Volkswagen Passat that offers German engineering at an accessible price point. The spacious interior comfortably seats five with generous trunk space. Modern safety features and a user-friendly infotainment system make every drive enjoyable.",
    features: [
      "Fender Audio System",
      "Adaptive Cruise Control",
      "Rain-Sensing Wipers",
      "Heated Seats",
      "Touchscreen Infotainment",
      "Blind Spot Warning",
      "Rear Traffic Alert",
      "Keyless Entry",
    ],
  },
  {
    id: "8",
    make: "Subaru",
    model: "Outback",
    year: 2023,
    price: 29800,
    mileage: 12100,
    fuelType: "Gasoline",
    transmission: "CVT",
    bodyType: "Wagon",
    color: "Autumn Green",
    engine: "2.5L Boxer I4",
    horsepower: 182,
    image: "/images/car-8.jpg",
    featured: false,
    description:
      "The Subaru Outback is the ultimate adventure companion with standard symmetrical all-wheel drive. This low-mileage example features raised ground clearance, a rugged exterior, and a refined cabin with a massive 11.6-inch touchscreen. Perfect for those who love both city driving and weekend adventures.",
    features: [
      "Symmetrical AWD",
      "EyeSight Driver Assist",
      "11.6-inch Touchscreen",
      "X-MODE",
      "Roof Rails",
      "Heated Seats",
      "Apple CarPlay",
      "Starlink Safety",
    ],
  },
]

export function getCarById(id: string): Car | undefined {
  return cars.find((car) => car.id === id)
}

export function getFeaturedCars(): Car[] {
  return cars.filter((car) => car.featured)
}

export function getUniqueMakes(): string[] {
  return [...new Set(cars.map((car) => car.make))].sort()
}

export function getUniqueBodyTypes(): string[] {
  return [...new Set(cars.map((car) => car.bodyType))].sort()
}

export function getUniqueFuelTypes(): string[] {
  return [...new Set(cars.map((car) => car.fuelType))].sort()
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatMileage(mileage: number): string {
  return new Intl.NumberFormat("en-US").format(mileage)
}
