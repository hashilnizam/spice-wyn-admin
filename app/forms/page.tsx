"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function FormsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Forms</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Forms</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Name</label>
              <input type="text" className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Email</label>
              <input type="email" className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white" />
            </div>
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Submit</button>
          </form>
        </div>
      </div>
    </LayoutWrapper>
  )
}
