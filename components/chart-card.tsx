import type React from "react"

interface ChartCardProps {
  title: string
  children: React.ReactNode
  action?: React.ReactNode
}

export function ChartCard({ title, children, action }: ChartCardProps) {
  return (
    <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5 md:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-white">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}
