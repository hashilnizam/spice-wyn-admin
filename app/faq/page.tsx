"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

const faqs = [
  { q: "How do I reset my password?", a: "You can reset your password from the settings page." },
  { q: "How do I contact support?", a: "Visit the support ticket page to submit a ticket." },
  { q: "What are the system requirements?", a: "Modern web browser with JavaScript enabled." },
]

export default function FAQPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">FAQ</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">FAQ</span>
          </div>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </LayoutWrapper>
  )
}
