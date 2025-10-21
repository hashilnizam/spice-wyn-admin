"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Image } from "lucide-react"

export default function GalleryPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Gallery</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Gallery</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square bg-[#1a1d2e] border border-gray-800 rounded-lg flex items-center justify-center">
              <Image className="text-gray-600" size={48} />
            </div>
          ))}
        </div>
      </div>
    </LayoutWrapper>
  )
}
