"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { IndianRupee } from "lucide-react"

export function LoanCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState(500000)
  const [downPayment, setDownPayment] = useState(100000)
  const [interestRate, setInterestRate] = useState(8.5)
  const [loanTerm, setLoanTerm] = useState(48)

  const { monthlyPayment, totalPayment, totalInterest } = useMemo(() => {
    const principal = vehiclePrice - downPayment
    if (principal <= 0) return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0 }

    const monthlyRate = interestRate / 100 / 12
    const numPayments = loanTerm

    if (monthlyRate === 0) {
      const mp = principal / numPayments
      return { monthlyPayment: mp, totalPayment: principal, totalInterest: 0 }
    }

    const mp =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1)

    const tp = mp * numPayments
    const ti = tp - principal

    return { monthlyPayment: mp, totalPayment: tp, totalInterest: ti }
  }, [vehiclePrice, downPayment, interestRate, loanTerm])

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value)

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="font-heading text-xl">EMI Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="price" className="text-sm font-medium">Vehicle Price</Label>
            <span className="text-sm font-semibold text-foreground">{formatCurrency(vehiclePrice)}</span>
          </div>
          <Slider
            id="price"
            min={100000}
            max={5000000}
            step={50000}
            value={[vehiclePrice]}
            onValueChange={([val]) => setVehiclePrice(val)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatCurrency(100000)}</span>
            <span>{formatCurrency(5000000)}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="down" className="text-sm font-medium">Down Payment</Label>
            <span className="text-sm font-semibold text-foreground">{formatCurrency(downPayment)}</span>
          </div>
          <Slider
            id="down"
            min={0}
            max={vehiclePrice * 0.8}
            step={10000}
            value={[downPayment]}
            onValueChange={([val]) => setDownPayment(val)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatCurrency(0)}</span>
            <span>{formatCurrency(vehiclePrice * 0.8)}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="rate" className="text-sm font-medium">Interest Rate (% p.a.)</Label>
            <span className="text-sm font-semibold text-foreground">{interestRate}%</span>
          </div>
          <Slider
            id="rate"
            min={5}
            max={20}
            step={0.5}
            value={[interestRate]}
            onValueChange={([val]) => setInterestRate(val)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>5%</span>
            <span>20%</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="term" className="text-sm font-medium">Loan Term</Label>
            <span className="text-sm font-semibold text-foreground">{loanTerm} months</span>
          </div>
          <Slider
            id="term"
            min={12}
            max={84}
            step={6}
            value={[loanTerm]}
            onValueChange={([val]) => setLoanTerm(val)}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>12 mo</span>
            <span>84 mo</span>
          </div>
        </div>

        <div className="rounded-lg bg-primary p-6 text-primary-foreground">
          <p className="mb-1 text-sm font-medium text-primary-foreground/70">Estimated Monthly EMI</p>
          <p className="flex items-center gap-1 text-3xl font-bold">
            <IndianRupee className="h-7 w-7" />
            {monthlyPayment > 0 ? Math.round(monthlyPayment).toLocaleString("en-IN") : "0"}
          </p>
          <div className="mt-4 flex gap-6 text-sm">
            <div>
              <p className="text-primary-foreground/60">Total Payment</p>
              <p className="font-semibold">{formatCurrency(totalPayment)}</p>
            </div>
            <div>
              <p className="text-primary-foreground/60">Total Interest</p>
              <p className="font-semibold">{formatCurrency(totalInterest)}</p>
            </div>
          </div>
        </div>

        <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          <a href="/contact">Apply for Loan</a>
        </Button>
      </CardContent>
    </Card>
  )
}
