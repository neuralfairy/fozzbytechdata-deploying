"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calculator, TrendingUp } from "lucide-react"

export function RoiCalculator() {
  const [dealSize, setDealSize] = useState(5000)
  const [conversionRate, setConversionRate] = useState(2.5)
  const [leadsPerMonth, setLeadsPerMonth] = useState(1000)

  const monthlyRevenue = leadsPerMonth * (conversionRate / 100) * dealSize
  const annualRevenue = monthlyRevenue * 12
  const roi = ((monthlyRevenue - 149) / 149) * 100 // Assuming Professional plan

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Calculator className="h-6 w-6 text-oceanic-200" />
          ROI Calculator
        </CardTitle>
        <p className="text-gray-600">Calculate your potential return on investment</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dealSize">Average Deal Size ($)</Label>
            <Input
              id="dealSize"
              type="number"
              value={dealSize}
              onChange={(e) => setDealSize(Number(e.target.value))}
              className="text-center"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="conversionRate">Conversion Rate (%)</Label>
            <Input
              id="conversionRate"
              type="number"
              step="0.1"
              value={conversionRate}
              onChange={(e) => setConversionRate(Number(e.target.value))}
              className="text-center"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="leadsPerMonth">Leads per Month</Label>
            <Input
              id="leadsPerMonth"
              type="number"
              value={leadsPerMonth}
              onChange={(e) => setLeadsPerMonth(Number(e.target.value))}
              className="text-center"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-oceanic-50 to-oceanic-100 p-6 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-600 mb-1">Monthly Revenue</p>
              <p className="text-2xl font-bold text-oceanic-300">${monthlyRevenue.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Annual Revenue</p>
              <p className="text-2xl font-bold text-oceanic-300">${annualRevenue.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">ROI</p>
              <p className="text-2xl font-bold text-green-600 flex items-center justify-center gap-1">
                <TrendingUp className="h-5 w-5" />
                {roi.toFixed(0)}%
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-oceanic-200 hover:bg-oceanic-300 text-white">
            <a href="https://salescentri.com/get-started/free-trial" target="_blank" rel="noopener noreferrer">
              Start Your Free Trial
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
