"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function StickyCtaButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in-up">
      <Button
        asChild
        size="lg"
        className="bg-oceanic-200 hover:bg-oceanic-300 text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
      >
        <a href="https://salescentri.com/get-started/free-trial" target="_blank" rel="noopener noreferrer">
          Start Free Trial
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
        </a>
      </Button>
    </div>
  )
}
