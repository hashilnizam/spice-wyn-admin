"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"

export default function CalendarPage() {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const dates = Array.from({ length: 35 }, (_, i) => i - 4)

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Calendar</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Calendar</span>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">January 2024</h2>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-800 rounded text-gray-400 hover:text-white">
                <ChevronLeft size={20} />
              </button>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded">Today</button>
              <button className="p-2 hover:bg-gray-800 rounded text-gray-400 hover:text-white">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-400 py-2">
                {day}
              </div>
            ))}
            {dates.map((date, index) => (
              <div
                key={index}
                className={`aspect-square flex items-center justify-center rounded-lg text-sm ${
                  date < 1 || date > 31
                    ? "text-gray-600"
                    : date === 15
                      ? "bg-blue-600 text-white font-bold"
                      : "text-white hover:bg-gray-800 cursor-pointer"
                }`}
              >
                {date > 0 && date <= 31 ? date : ""}
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
