"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Award, Shield, CheckCircle, ArrowRight, Linkedin } from "lucide-react"

export default function AboutPage() {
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

  const milestones = [
    {
      year: "2020",
      event: "Company Founded",
      description: "Started with a vision to revolutionize B2B lead generation",
    },
    {
      year: "2021",
      event: "10,000+ Leads Generated",
      description: "Reached our first major milestone in lead delivery",
    },
    { year: "2022", event: "AI Integration Launch", description: "Introduced machine learning for better targeting" },
    { year: "2023", event: "500+ Enterprise Clients", description: "Expanded to serve major corporations worldwide" },
    { year: "2024", event: "Global Expansion", description: "Opened offices in Miami and expanded internationally" },
  ]

  const leadership = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      bio: "Former VP of Sales at TechCorp with 15+ years in B2B sales and marketing.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      bio: "Ex-Google engineer specializing in AI and machine learning applications.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Emily Rodriguez",
      role: "VP of Operations",
      bio: "Operations expert with experience scaling SaaS companies from startup to IPO.",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  const certifications = [
    {
      title: "GDPR Compliance",
      description: "Fully compliant with European data protection regulations",
      icon: Shield,
    },
    {
      title: "SOC 2 Ready",
      description: "Enterprise-grade security and data handling practices",
      icon: Award,
    },
    {
      title: "Verified Contact Sourcing",
      description: "All contact data verified through multiple sources",
      icon: CheckCircle,
    },
  ]

  return (
    <div ref={sectionsRef} className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="scroll-trigger text-4xl sm:text-5xl font-heading font-bold mb-6">
              Empowering B2B Teams to Scale Outbound with Precision
            </h1>
            <p className="scroll-trigger text-xl text-gray-600 mb-8">
              We're on a mission to transform how businesses generate and convert leads through intelligent automation
              and data-driven insights.
            </p>
            <div className="scroll-trigger">
              <Button asChild size="lg" className="bg-primary-400 hover:bg-primary-500">
                <a href="https://salescentri.com/company/careers" target="_blank" rel="noopener noreferrer">
                  Join Our Team
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Our Mission</h2>
            </div>

            <Card className="scroll-trigger">
              <CardContent className="p-8">
                <blockquote className="text-2xl font-medium text-center text-gray-700 italic">
                  "To democratize access to high-quality B2B leads and empower every sales team with the tools they need
                  to build meaningful business relationships at scale."
                </blockquote>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Leadership Team</h2>
            <p className="scroll-trigger text-lg text-gray-600">
              Meet the experts driving innovation in B2B lead generation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {leadership.map((leader, index) => (
              <Card key={index} className="scroll-trigger text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                    <img
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{leader.name}</CardTitle>
                  <p className="text-primary-400 font-semibold">{leader.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{leader.bio}</p>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href="https://salescentri.com/company/about-us/leadership-team"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4 mr-2" />
                      Connect
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Our Journey</h2>
            <p className="scroll-trigger text-lg text-gray-600">
              Key milestones in our mission to transform B2B lead generation
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>

              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`scroll-trigger relative flex items-center mb-12 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <Badge className="mb-2 bg-primary-400 text-white">{milestone.year}</Badge>
                        <h3 className="text-xl font-bold mb-2">{milestone.event}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-400 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Miami Office */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-trigger">
              <h2 className="text-3xl font-heading font-bold mb-6">Based in Miami, Serving the World</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our headquarters in Miami puts us at the heart of the Americas' business hub, allowing us to serve
                clients across North and South America with local expertise and global reach.
              </p>

              <div className="flex items-center gap-2 text-gray-700 mb-4">
                <MapPin className="h-5 w-5 text-primary-400" />
                <span>1234 Biscayne Boulevard, Miami, FL 33132</span>
              </div>

              <Button asChild variant="outline">
                <a href="https://salescentri.com/contact" target="_blank" rel="noopener noreferrer">
                  Visit Our Office
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="scroll-trigger">
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <MapPin className="h-16 w-16 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-4">Trust & Compliance</h2>
            <p className="scroll-trigger text-lg text-gray-600">
              We maintain the highest standards of security and compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <Card key={index} className="scroll-trigger text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <cert.icon className="h-8 w-8 text-primary-400" />
                  </div>
                  <CardTitle className="text-xl">{cert.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="scroll-trigger text-center mt-12">
            <Button asChild variant="outline">
              <a
                href="https://salescentri.com/trust/compliance-certifications"
                target="_blank"
                rel="noopener noreferrer"
              >
                View All Certifications
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-20 gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="scroll-trigger text-3xl font-heading font-bold text-white mb-6">Join Our Growing Team</h2>
            <p className="scroll-trigger text-xl text-white/90 mb-8">
              Help us build the future of B2B lead generation. We're always looking for talented individuals who share
              our passion for innovation.
            </p>

            <div className="scroll-trigger flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary-400 hover:bg-gray-100">
                <a href="https://salescentri.com/company/careers" target="_blank" rel="noopener noreferrer">
                  <Users className="mr-2 h-5 w-5" />
                  View Open Positions
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary-400 bg-transparent"
              >
                <a href="https://salescentri.com/contact" target="_blank" rel="noopener noreferrer">
                  Contact Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
