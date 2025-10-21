"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Upload, Edit, Plus } from "lucide-react"
import { useState } from "react"

export default function EditProductPage() {
  const [activeTab, setActiveTab] = useState("general")
  const [status, setStatus] = useState("Published")

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Edit Product</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Home</span>
              <span>›</span>
              <span>eCommerce</span>
              <span>›</span>
              <span className="text-blue-500">Catalog</span>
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Thumbnail</h3>
              <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer mb-3 bg-gray-800/30">
                <div className="w-32 h-32 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-6xl">👟</span>
                </div>
                <Edit className="mx-auto text-gray-500" size={16} />
              </div>
              <p className="text-xs text-gray-400">Set the product thumbnail image. Only *.png, *.jpg and *.jpeg image files are accepted</p>
            </div>

            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-sm font-semibold text-white mb-3">Status</h3>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Published</option>
                  <option>Scheduled</option>
                  <option>Unpublished</option>
                </select>
              </div>
              <p className="text-xs text-gray-400">Set the product status.</p>
            </div>
          </div>

          {/* Main Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Tabs */}
            <div className="border-b border-gray-800">
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "general" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  General
                </button>
                <button
                  onClick={() => setActiveTab("advanced")}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "advanced" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  Advanced
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === "reviews" ? "border-blue-500 text-blue-500" : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  Reviews
                </button>
              </div>
            </div>

            {/* General Tab */}
            {activeTab === "general" && (
              <div className="space-y-6">
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">General</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Product Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        defaultValue="Sample product"
                        className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-xs text-gray-400 mt-1">A product name is required and recommended to be unique.</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">Description</label>
                      <div className="bg-gray-800 border border-gray-700 rounded-lg p-2 mb-2">
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-700">
                          <select className="px-2 py-1 bg-gray-700 rounded text-xs text-white">
                            <option>Normal</option>
                            <option>Heading 1</option>
                            <option>Heading 2</option>
                          </select>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400">B</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 italic">I</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400 underline">U</button>
                          <button className="p-1 hover:bg-gray-700 rounded text-gray-400">&lt;/&gt;</button>
                        </div>
                        <textarea
                          rows={4}
                          placeholder="Type your text here..."
                          className="w-full bg-transparent text-white placeholder:text-gray-500 focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Advanced Tab */}
            {activeTab === "advanced" && (
              <div className="space-y-6">
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Advanced Options</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">SKU</label>
                        <input
                          type="text"
                          defaultValue="04268006"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">Barcode</label>
                        <input
                          type="text"
                          placeholder="Barcode"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">Price</label>
                        <input
                          type="number"
                          defaultValue="133.00"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">Quantity</label>
                        <input
                          type="number"
                          defaultValue="20"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div className="space-y-6">
                <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                  <h3 className="text-base font-semibold text-white mb-4">Product Reviews</h3>
                  <p className="text-sm text-gray-400">No reviews yet for this product.</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3">
              <button className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
