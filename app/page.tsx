"use client"

import { useEffect, useRef } from "react"
import { HeroSection } from "@/components/hero-section"
import { RoiCalculator } from "@/components/roi-calculator"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Zap, BarChart3, Users, Building2, Smartphone, Star, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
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

  const benefits = [
    {
      icon: Target,
      title: "High-Intent Targeting",
      description: "Reach prospects who are actively looking for your solution with AI-powered intent data.",
    },
    {
      icon: Zap,
      title: "Lightning Fast Setup",
      description: "Get up and running in minutes with our intuitive platform and automated workflows.",
    },
    {
      icon: BarChart3,
      title: "Measurable ROI",
      description: "Track every lead, conversion, and dollar generated with comprehensive analytics.",
    },
  ]

  const integrations = ["Salesforce", "HubSpot", "Zoho CRM", "Pipedrive", "Monday.com", "Airtable"]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "VP of Sales, TechCorp",
      content: "Increased our qualified leads by 300% in just 2 months. The targeting is incredibly precise.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Founder, GrowthLab",
      content: "Finally, a lead gen platform that actually delivers quality over quantity. Game changer.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, ScaleUp",
      content: "The ROI is undeniable. We've 4x'd our demo bookings since switching to Fozzbytechdata.",
      rating: 5,
    },
  ]

  const useCases = [
    {
      icon: Building2,
      title: "SaaS Companies",
      description: "Target decision-makers at companies using competitor tools or showing buying intent.",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Users,
      title: "Marketing Agencies",
      description: "Scale client acquisition with precise targeting and automated outreach campaigns.",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Smartphone,
      title: "Tech B2B",
      description: "Reach technical buyers and IT decision-makers with technographic data insights.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: BarChart3,
      title: "Fintech",
      description: "Connect with finance leaders and CFOs at high-growth companies.",
      color: "bg-orange-100 text-orange-600",
    },
  ]

  return (
    <div ref={sectionsRef} className="pt-16">
      <HeroSection />

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl sm:text-4xl font-heading font-bold mb-4">
              Why Choose Fozzbytechdata?
            </h2>
            <p className="scroll-trigger text-xl text-gray-600 max-w-3xl mx-auto">
              We don't just generate leads—we deliver qualified prospects that convert into revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="scroll-trigger text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                    <benefit.icon className="h-8 w-8 text-primary-400" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CRM Integrations */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Seamless CRM Integration</h2>
            <p className="scroll-trigger text-lg text-gray-600">Connect with your existing tools in one click</p>
          </div>

          <div className="scroll-trigger flex flex-wrap justify-center items-center gap-8">
            {integrations.map((integration, index) => (
              <Badge key={index} variant="outline" className="px-6 py-3 text-lg">
                {integration}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Trusted by Growing Companies</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="scroll-trigger hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Perfect for Every Industry</h2>
            <p className="scroll-trigger text-lg text-gray-600">Tailored solutions for your specific business needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <Card key={index} className="scroll-trigger hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${useCase.color}`}>
                    <useCase.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{useCase.description}</p>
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

      {/* Final CTA */}
      <section className="py-20 gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="scroll-trigger text-3xl sm:text-4xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Sales Pipeline?
            </h2>
            <p className="scroll-trigger text-xl text-white/90 mb-8">
              Join thousands of companies already scaling their outbound with precision targeting.
            </p>

            <div className="scroll-trigger flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary-400 hover:bg-gray-100">
                <a href="https://salescentri.com/get-started/free-trial" target="_blank" rel="noopener noreferrer">
                  Get Started – It's Free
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
                  Book a Demo
                </a>
              </Button>
            </div>

            <div className="scroll-trigger mt-8 flex items-center justify-center gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Setup in 5 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
