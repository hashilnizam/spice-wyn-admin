"use client"
import { Search, Bell, MapPin, Calendar, MessageSquare, Maximize, User } from "lucide-react"

export function Navbar() {
  return (
    <nav className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-[#1a1d2e] border-b border-gray-800 flex items-center justify-between px-3 md:px-6 z-30">
      <div className="flex items-center gap-2 md:gap-4 flex-1">
        <div className="relative w-full max-w-xs md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search Here..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#242841] border border-gray-700 rounded-lg text-gray-300 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 md:gap-2">
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hidden sm:block">
          <MapPin size={18} />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 relative">
          <Bell size={18} />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hidden md:block">
          <Calendar size={18} />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hidden md:block">
          <MessageSquare size={18} />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hidden lg:block">
          <Maximize size={18} />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400">
          <User size={18} />
        </button>
      </div>
    </nav>
  )
}
