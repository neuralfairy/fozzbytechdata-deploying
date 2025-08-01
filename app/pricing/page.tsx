"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { RoiCalculator } from "@/components/roi-calculator"
import { Check, ArrowRight, Star, Zap, Building2, Crown } from "lucide-react"

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false)
  const sectionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionsRef.current?.querySelectorAll(".scroll-trigger")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: isAnnual ? 39 : 49,
      originalPrice: isAnnual ? 49 : null,
      period: "month",
      description: "Perfect for small teams getting started",
      leads: "1,000 leads/month",
      popular: false,
      features: [
        "Industry-specific targeting",
        "Basic data enrichment",
        "CSV export",
        "Email support",
        "Standard integrations",
        "Basic analytics",
      ],
      cta: "Start Free Trial",
      href: "https://salescentri.com/get-started/free-trial",
    },
    {
      name: "Professional",
      icon: Building2,
      price: isAnnual ? 119 : 149,
      originalPrice: isAnnual ? 149 : null,
      period: "month",
      description: "Ideal for growing sales teams",
      leads: "5,000 leads/month",
      popular: true,
      features: [
        "Everything in Starter",
        "AI-powered segmentation",
        "Advanced data enrichment",
        "CRM sync (Salesforce, HubSpot)",
        "Multi-channel tracking",
        "Priority support",
        "Custom fields",
        "A/B testing",
      ],
      cta: "Start Free Trial",
      href: "https://salescentri.com/get-started/free-trial",
    },
    {
      name: "Enterprise",
      icon: Crown,
      price: "Custom",
      period: "quote",
      description: "For large organizations with custom needs",
      leads: "Unlimited leads",
      popular: false,
      features: [
        "Everything in Professional",
        "API access",
        "Custom integrations",
        "Dedicated account manager",
        "White-label options",
        "Advanced security",
        "Custom onboarding",
        "SLA guarantee",
      ],
      cta: "Contact Sales",
      href: "https://salescentri.com/contact/sales-inquiry",
    },
  ]

  return (
    <div ref={sectionsRef} className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="scroll-trigger text-4xl sm:text-5xl font-heading font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="scroll-trigger text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your team. All plans include our core features with no hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="scroll-trigger flex items-center justify-center gap-4 mb-12">
            <span className={`text-lg ${!isAnnual ? "text-primary-400 font-semibold" : "text-gray-600"}`}>Monthly</span>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} className="data-[state=checked]:bg-primary-400" />
            <span className={`text-lg ${isAnnual ? "text-primary-400 font-semibold" : "text-gray-600"}`}>Annual</span>
            {isAnnual && <Badge className="bg-green-100 text-green-800 ml-2">Save 20%</Badge>}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`scroll-trigger relative hover:shadow-xl transition-all duration-300 ${
                  plan.popular ? "ring-2 ring-primary-400 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary-400 text-white px-4 py-1">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <plan.icon className="h-8 w-8 text-primary-400" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <p className="text-gray-600">{plan.description}</p>

                  <div className="mt-6">
                    <div className="flex items-center justify-center gap-2">
                      {plan.originalPrice && (
                        <span className="text-2xl text-gray-400 line-through">${plan.originalPrice}</span>
                      )}
                      <span className="text-4xl font-bold">
                        {typeof plan.price === "number" ? `$${plan.price}` : plan.price}
                      </span>
                      {plan.period !== "quote" && <span className="text-gray-600">/{plan.period}</span>}
                    </div>
                    <p className="text-sm text-gray-500 mt-2">{plan.leads}</p>
                  </div>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className={`w-full ${
                      plan.popular ? "bg-primary-400 hover:bg-primary-500" : "bg-gray-900 hover:bg-gray-800"
                    }`}
                  >
                    <a href={plan.href} target="_blank" rel="noopener noreferrer">
                      {plan.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Calculate Your ROI</h2>
            <p className="scroll-trigger text-lg text-gray-600">
              See how much revenue you could generate with our platform
            </p>
          </div>

          <div className="scroll-trigger">
            <RoiCalculator />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "What's included in the free trial?",
                answer:
                  "Our free trial includes access to all Professional plan features for 14 days, including 500 free leads, CRM integrations, and full platform access.",
              },
              {
                question: "Can I change plans anytime?",
                answer:
                  "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate any billing adjustments.",
              },
              {
                question: "Do you offer custom enterprise solutions?",
                answer:
                  "Our Enterprise plan includes custom integrations, dedicated support, and tailored solutions for large organizations.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept all major credit cards, PayPal, and can arrange invoicing for annual Enterprise plans.",
              },
            ].map((faq, index) => (
              <Card key={index} className="scroll-trigger">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="scroll-trigger text-3xl font-heading font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="scroll-trigger text-xl text-white/90 mb-8">
              Join thousands of companies already scaling their sales with our platform.
            </p>

            <div className="scroll-trigger flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary-400 hover:bg-gray-100">
                <a href="https://salescentri.com/get-started/free-trial" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary-400 bg-transparent"
              >
                <a href="https://salescentri.com/get-started/book-demo" target="_blank" rel="noopener noreferrer">
                  Schedule Demo
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
