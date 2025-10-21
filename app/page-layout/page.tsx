"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Grid, List, Columns } from "lucide-react"

export default function PageLayoutPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Page Layout</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Page Layout</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 text-center">
            <Grid className="mx-auto mb-4 text-blue-500" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">Grid Layout</h3>
            <p className="text-sm text-gray-400">Responsive grid system layout</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 text-center">
            <List className="mx-auto mb-4 text-blue-500" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">List Layout</h3>
            <p className="text-sm text-gray-400">Vertical list layout structure</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 text-center">
            <Columns className="mx-auto mb-4 text-blue-500" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">Column Layout</h3>
            <p className="text-sm text-gray-400">Multi-column layout system</p>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
