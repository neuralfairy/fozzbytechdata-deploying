"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Target, Brain, Database, Download, BarChart3, Zap, Filter, Globe, Users, ArrowRight } from "lucide-react"

export default function FeaturesPage() {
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

  const features = [
    {
      icon: Target,
      title: "Industry-Specific Targeting",
      description: "Laser-focused targeting by industry, company size, technology stack, and buying signals.",
      benefits: ["50+ industry filters", "Company size ranges", "Technology detection", "Intent signals"],
    },
    {
      icon: Brain,
      title: "AI-Powered Segmentation",
      description: "Machine learning algorithms identify your ideal customer profile and find similar prospects.",
      benefits: ["Lookalike modeling", "Behavioral analysis", "Predictive scoring", "Auto-optimization"],
    },
    {
      icon: Database,
      title: "Data Enrichment",
      description: "Comprehensive firmographic and technographic data to power your outreach campaigns.",
      benefits: ["Contact verification", "Social profiles", "Company insights", "Real-time updates"],
    },
    {
      icon: Download,
      title: "Export & CRM Sync",
      description: "Seamlessly export leads to CSV or sync directly with your favorite CRM platform.",
      benefits: ["One-click export", "CRM integration", "Custom fields", "Bulk operations"],
    },
    {
      icon: BarChart3,
      title: "Multi-Channel Tracking",
      description: "Track lead engagement across email, social, and web channels for complete visibility.",
      benefits: ["Email tracking", "Website visits", "Social engagement", "Attribution modeling"],
    },
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Set up automated sequences to nurture leads and move them through your sales funnel.",
      benefits: ["Drip campaigns", "Trigger-based actions", "A/B testing", "Performance analytics"],
    },
  ]

  const demoFeatures = [
    {
      title: "Smart Filters",
      description: "Filter by industry, job title, company size, location, and technology stack",
      icon: Filter,
    },
    {
      title: "Global Reach",
      description: "Access prospects from 200+ countries with localized data",
      icon: Globe,
    },
    {
      title: "Team Collaboration",
      description: "Share lists, assign leads, and collaborate with your sales team",
      icon: Users,
    },
  ]

  return (
    <div ref={sectionsRef} className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-20 gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="scroll-trigger text-4xl sm:text-5xl font-heading font-bold text-white mb-6">
            Target. Engage. Convert.
          </h1>
          <p className="scroll-trigger text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Powerful features designed to transform your lead generation process and accelerate your sales pipeline.
          </p>
          <div className="scroll-trigger">
            <Button asChild size="lg" className="bg-white text-primary-400 hover:bg-gray-100">
              <a
                href="https://salescentri.com/solutions/use-case-navigator/demo"
                target="_blank"
                rel="noopener noreferrer"
              >
                Try Interactive Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Everything You Need to Scale</h2>
            <p className="scroll-trigger text-lg text-gray-600">Comprehensive tools for modern B2B lead generation</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="scroll-trigger hover:shadow-lg transition-all duration-300 group">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors duration-300">
                    <feature.icon className="h-8 w-8 text-primary-400" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="space-y-2">
                    {feature.benefits.map((benefit, i) => (
                      <Badge key={i} variant="outline" className="mr-2 mb-2">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">See It in Action</h2>
            <p className="scroll-trigger text-lg text-gray-600">
              Experience our platform with interactive demos and mockups
            </p>
          </div>

          <div className="scroll-trigger max-w-4xl mx-auto">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-primary-400 to-primary-300 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Dashboard Preview</h3>
                  <p className="text-white/90">Toggle filters and see results in real-time</p>
                </div>

                <div className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {demoFeatures.map((demo, index) => (
                      <div key={index} className="text-center">
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <demo.icon className="h-6 w-6 text-primary-400" />
                        </div>
                        <h4 className="font-semibold mb-2">{demo.title}</h4>
                        <p className="text-sm text-gray-600">{demo.description}</p>
                      </div>
                    ))}
                  </div>

                  {/* Mock Dashboard */}
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex flex-wrap gap-2 mb-6">
                      <Badge className="bg-primary-400 text-white">Technology</Badge>
                      <Badge variant="outline">SaaS</Badge>
                      <Badge variant="outline">50-200 employees</Badge>
                      <Badge variant="outline">North America</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-white p-4 rounded-lg shadow-sm">
                          <div className="h-3 bg-primary-200 rounded mb-2"></div>
                          <div className="h-2 bg-gray-200 rounded mb-1"></div>
                          <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-center mt-8">
                    <Button asChild size="lg" className="bg-primary-400 hover:bg-primary-500">
                      <a
                        href="https://salescentri.com/solutions/use-case-navigator/demo"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Launch Full Demo
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-6">Ready to Experience These Features?</h2>
            <p className="scroll-trigger text-lg text-gray-600 mb-8">
              Start your free trial today and see how our features can transform your lead generation process.
            </p>

            <div className="scroll-trigger flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary-400 hover:bg-primary-500">
                <a href="https://salescentri.com/get-started/free-trial" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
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
