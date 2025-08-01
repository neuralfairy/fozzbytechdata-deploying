import Link from "next/link"

export function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "/features" },
        { name: "Pricing", href: "/pricing" },
        { name: "Interactive Demo", href: "https://salescentri.com/solutions/use-case-navigator/demo" },
        { name: "PSA Suite", href: "https://salescentri.com/solutions/psa-suite" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { name: "Lead Generation", href: "https://salescentri.com/platforms/lead-management/lead-generation" },
        { name: "Data Enrichment", href: "https://salescentri.com/services/data-enrichment" },
        { name: "SDR Service", href: "https://salescentri.com/services/sdr-service" },
        { name: "AI Aggregator", href: "https://salescentri.com/platforms/contact-intelligence/ai-aggregator" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "https://salescentri.com/company/about-us" },
        { name: "Careers", href: "https://salescentri.com/company/careers" },
        { name: "Partners", href: "https://salescentri.com/company/partners-affiliates" },
        { name: "Contact", href: "https://salescentri.com/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Case Studies", href: "https://salescentri.com/resources/case-studies" },
        { name: "Whitepapers", href: "https://salescentri.com/resources/whitepapers-ebooks" },
        { name: "API Reference", href: "https://salescentri.com/docs/api-reference" },
        { name: "User Guide", href: "https://salescentri.com/docs/user-guide" },
      ],
    },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-400 to-primary-200 rounded-lg"></div>
              <span className="font-heading font-bold text-xl">Fozzbytechdata</span>
            </div>
            <p className="text-gray-400 mb-4">Empowering B2B teams to scale outbound with precision.</p>
            <div className="text-sm text-gray-400">
              <p>Miami, FL</p>
              <p>United States</p>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </Link>
              <a
                href="https://salescentri.com/trust/security-privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Security & Privacy
              </a>
            </div>
            <div className="text-gray-400 text-sm">
              <p>&copy; 2024 Fozzbytechdata Solutions. All rights reserved.</p>
              <a
                href="https://salescentri.com?utm_source=fozzbytechdata.com&utm_medium=footer&utm_campaign=partner_network"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200"
              >
                Powered by Sales Intelligence Platform
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
