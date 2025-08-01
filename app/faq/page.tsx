"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronDown, ChevronUp, Search, ArrowRight } from "lucide-react"

export default function FaqPage() {
  const [openItems, setOpenItems] = useState<number[]>([])
  const [searchTerm, setSearchTerm] = useState("")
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

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const faqCategories = [
    {
      category: "Getting Started",
      questions: [
        {
          question: "What's the source of your lead data?",
          answer:
            "Our lead data comes from multiple verified sources including public business directories, social media profiles, company websites, and proprietary data partnerships. All contacts are verified through multiple touchpoints to ensure accuracy and deliverability.",
        },
        {
          question: "How often is your database updated?",
          answer:
            "Our database is updated in real-time with new leads added daily. We also perform comprehensive data verification and cleansing processes weekly to maintain the highest quality standards and remove outdated information.",
        },
        {
          question: "Can I integrate with my CRM?",
          answer:
            "Yes! We offer seamless integrations with all major CRM platforms including Salesforce, HubSpot, Zoho, Pipedrive, and many others. You can sync leads directly or export them in various formats including CSV, Excel, and JSON.",
        },
        {
          question: "Is your platform GDPR compliant?",
          answer:
            "Absolutely. We are fully GDPR compliant and follow strict data protection protocols. All data is collected legally with proper consent mechanisms, and we provide easy opt-out options for all contacts. We also maintain SOC 2 compliance for enterprise security.",
        },
      ],
    },
    {
      category: "Pricing & Plans",
      questions: [
        {
          question: "What's included in the free trial?",
          answer:
            "Our 14-day free trial includes access to all Professional plan features: 500 free leads, AI-powered targeting, CRM integrations, data enrichment, and full platform access. No credit card required to start.",
        },
        {
          question: "Can I change plans anytime?",
          answer:
            "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments. There are no long-term contracts or cancellation fees.",
        },
        {
          question: "Do you offer refunds?",
          answer:
            "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied with our service within the first 30 days, we'll provide a full refund, no questions asked.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and can arrange invoicing for annual Enterprise plans. All payments are processed securely through Stripe.",
        },
      ],
    },
    {
      category: "Features & Functionality",
      questions: [
        {
          question: "How accurate is your lead targeting?",
          answer:
            "Our AI-powered targeting achieves 95%+ accuracy rates. We use machine learning algorithms that analyze over 200 data points including firmographic, technographic, and behavioral signals to identify your ideal prospects.",
        },
        {
          question: "Can I export leads to CSV?",
          answer:
            "Yes, you can export leads in multiple formats including CSV, Excel, and JSON. You can also set up automated exports and schedule regular data syncs with your CRM or marketing automation tools.",
        },
        {
          question: "Do you provide email addresses and phone numbers?",
          answer:
            "Yes, we provide verified email addresses and phone numbers when available. All contact information goes through our proprietary verification process to ensure deliverability and accuracy.",
        },
        {
          question: "How does the AI segmentation work?",
          answer:
            "Our AI analyzes your existing customer data to identify patterns and characteristics of your best customers. It then finds similar prospects in our database using lookalike modeling and predictive scoring algorithms.",
        },
      ],
    },
    {
      category: "Support & Technical",
      questions: [
        {
          question: "What kind of support do you offer?",
          answer:
            "We provide multiple support channels: live chat (24/7), email support, phone support for Enterprise customers, and a comprehensive knowledge base. Our average response time is under 2 hours.",
        },
        {
          question: "Do you offer training or onboarding?",
          answer:
            "Yes! All plans include access to our training resources and video tutorials. Professional and Enterprise plans include personalized onboarding sessions with our customer success team.",
        },
        {
          question: "Is there an API available?",
          answer:
            "Yes, we offer a comprehensive REST API for Enterprise customers. The API allows you to integrate our lead generation capabilities directly into your existing workflows and applications.",
        },
        {
          question: "What are your uptime guarantees?",
          answer:
            "We maintain 99.9% uptime with our enterprise-grade infrastructure. Enterprise customers receive SLA guarantees with compensation for any downtime that exceeds our commitments.",
        },
      ],
    },
  ]

  const allQuestions = faqCategories.flatMap((category) =>
    category.questions.map((q) => ({ ...q, category: category.category })),
  )

  const filteredQuestions = searchTerm
    ? allQuestions.filter(
        (q) =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : allQuestions

  return (
    <div ref={sectionsRef} className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="scroll-trigger text-4xl sm:text-5xl font-heading font-bold mb-6">
            Frequently Asked Questions
          </h1>
          <p className="scroll-trigger text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Find answers to common questions about our platform, features, and services.
          </p>

          {/* Search Bar */}
          <div className="scroll-trigger max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg"
            />
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {searchTerm ? (
              // Search Results
              <div className="space-y-4">
                <h2 className="text-2xl font-heading font-bold mb-6">Search Results ({filteredQuestions.length})</h2>
                {filteredQuestions.map((item, index) => (
                  <Card key={index} className="scroll-trigger">
                    <CardContent className="p-0">
                      <button
                        onClick={() => toggleItem(index)}
                        className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-semibold mb-1">{item.question}</h3>
                            <p className="text-sm text-primary-400">{item.category}</p>
                          </div>
                          {openItems.includes(index) ? (
                            <ChevronUp className="h-5 w-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-400" />
                          )}
                        </div>
                      </button>
                      {openItems.includes(index) && (
                        <div className="px-6 pb-6">
                          <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              // Categorized FAQs
              <div className="space-y-12">
                {faqCategories.map((category, categoryIndex) => (
                  <div key={categoryIndex} className="scroll-trigger">
                    <h2 className="text-2xl font-heading font-bold mb-6 text-primary-400">{category.category}</h2>
                    <div className="space-y-4">
                      {category.questions.map((item, questionIndex) => {
                        const globalIndex = categoryIndex * 10 + questionIndex
                        return (
                          <Card key={questionIndex}>
                            <CardContent className="p-0">
                              <button
                                onClick={() => toggleItem(globalIndex)}
                                className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                              >
                                <div className="flex items-center justify-between">
                                  <h3 className="text-lg font-semibold">{item.question}</h3>
                                  {openItems.includes(globalIndex) ? (
                                    <ChevronUp className="h-5 w-5 text-gray-400" />
                                  ) : (
                                    <ChevronDown className="h-5 w-5 text-gray-400" />
                                  )}
                                </div>
                              </button>
                              {openItems.includes(globalIndex) && (
                                <div className="px-6 pb-6">
                                  <p className="text-gray-600 leading-relaxed">{item.answer}</p>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="scroll-trigger text-3xl font-heading font-bold mb-6">Still Have Questions?</h2>
            <p className="scroll-trigger text-lg text-gray-600 mb-8">
              Can't find what you're looking for? Our support team is here to help you get the answers you need.
            </p>

            <div className="scroll-trigger flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary-400 hover:bg-primary-500">
                <a
                  href="https://salescentri.com/contact/support-request/live-chat"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start Live Chat
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="https://salescentri.com/contact" target="_blank" rel="noopener noreferrer">
                  Contact Support
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start CTA */}
      <section className="py-20 gradient-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="scroll-trigger text-3xl font-heading font-bold text-white mb-6">Ready to Get Started?</h2>
            <p className="scroll-trigger text-xl text-white/90 mb-8">
              Start your free trial today and experience the power of precision lead generation.
            </p>

            <div className="scroll-trigger">
              <Button asChild size="lg" className="bg-white text-primary-400 hover:bg-gray-100">
                <a href="https://salescentri.com/get-started/free-trial" target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
