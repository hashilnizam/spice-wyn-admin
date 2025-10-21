"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useTheme } from "@/app/context/theme-context"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general")
  const { theme, setTheme } = useTheme()
  const [layout, setLayout] = useState("Default")

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Settings</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Home</span>
              <span>›</span>
              <span className="text-blue-500">eCommerce</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none">
              <option>Select Campaign</option>
              <option>Twitter Campaign</option>
              <option>Facebook Campaign</option>
              <option>Adword Campaign</option>
              <option>Carbon Campaign</option>
            </select>
            <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg">
              <Plus size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-800">
          <div className="flex gap-4 overflow-x-auto">
            <button
              onClick={() => setActiveTab("general")}
              className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === "general" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              General
            </button>
            <button
              onClick={() => setActiveTab("store")}
              className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === "store" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              Store
            </button>
            <button
              onClick={() => setActiveTab("localization")}
              className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === "localization" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              Localization
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === "products" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab("customers")}
              className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === "customers" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
              }`}
            >
              Customers
            </button>
          </div>
        </div>

        {/* General Tab */}
        {activeTab === "general" && (
          <div className="space-y-6">
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-4">General Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Meta Title</label>
                  <input
                    type="text"
                    placeholder="Enter meta title"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Meta Tag Description</label>
                  <div className="bg-gray-800 border border-gray-700 rounded-lg p-2">
                    <textarea
                      rows={3}
                      placeholder="Type your meta description here..."
                      className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none resize-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Meta Keywords</label>
                  <input
                    type="text"
                    placeholder="keyword1, keyword2, keyword3"
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-4">Theme</h3>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value as "Default" | "Minimalist" | "Dark" | "High Contrast")}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Default</option>
                <option>Minimalist</option>
                <option>Dark</option>
                <option>High Contrast</option>
              </select>
              <p className="text-xs text-gray-400 mt-2">Choose your preferred theme. Changes apply instantly and are saved automatically.</p>
            </div>

            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-base font-semibold text-white mb-4">Default Layout</h3>
              <select
                value={layout}
                onChange={(e) => setLayout(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Default</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Home</option>
                <option>Dining</option>
                <option>Interior</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Store Tab */}
        {activeTab === "store" && (
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <h3 className="text-base font-semibold text-white mb-4">Store Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Store Name</label>
                <input
                  type="text"
                  placeholder="Your Store Name"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Store Email</label>
                <input
                  type="email"
                  placeholder="store@example.com"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Store Phone</label>
                <input
                  type="tel"
                  placeholder="+1 234 567 8900"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Localization Tab */}
        {activeTab === "localization" && (
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <h3 className="text-base font-semibold text-white mb-4">Localization Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Currency</label>
                <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>USD - US Dollar</option>
                  <option>EUR - Euro</option>
                  <option>GBP - British Pound</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Timezone</label>
                <select className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>UTC</option>
                  <option>EST - Eastern Time</option>
                  <option>PST - Pacific Time</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <h3 className="text-base font-semibold text-white mb-4">Product Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-white">Enable product reviews</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-white">Show out of stock products</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-white">Enable wishlist</span>
              </label>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === "customers" && (
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <h3 className="text-base font-semibold text-white mb-4">Customer Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-white">Allow guest checkout</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-white">Send welcome email</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-white">Enable customer loyalty program</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </LayoutWrapper>
  )
}
