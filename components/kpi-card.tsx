import type React from "react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface KPICardProps {
  title: string
  value: string | number
  change: number
  trend: "up" | "down"
  icon?: React.ReactNode
}

export function KPICard({ title, value, change, trend, icon }: KPICardProps) {
  const isPositive = trend === "up"

  return (
    <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5 md:p-6 animate-slideInUp hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-gray-400 mb-2">{title}</p>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white truncate">{value}</p>
          <div
            className={`flex items-center gap-1 mt-2 sm:mt-3 text-xs sm:text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"}`}
          >
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span className="truncate">
              {Math.abs(change)}% {isPositive ? "More" : "Less"} This Month
            </span>
          </div>
        </div>
        {icon && <div className="text-blue-500 transition-all duration-300 hover:scale-110 flex-shrink-0 ml-2">{icon}</div>}
      </div>
    </div>
  )
}
