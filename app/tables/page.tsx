"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function TablesPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Tables</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Tables</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 text-gray-400">ID</th>
                <th className="text-left py-3 text-gray-400">Name</th>
                <th className="text-left py-3 text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i} className="border-b border-gray-800/50">
                  <td className="py-3 text-white">{i}</td>
                  <td className="py-3 text-white">Item {i}</td>
                  <td className="py-3 text-green-500">Active</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </LayoutWrapper>
  )
}
