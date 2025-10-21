"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Search, Star, ChevronDown, Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const products = [
  { id: 1, name: "Product 1", sku: "04268006", qty: 20, price: 133.00, rating: 5, status: "Scheduled", image: "📱" },
  { id: 2, name: "Product 2", sku: "02908008", qty: 16, price: 219.00, rating: 3, status: "Published", image: "💻" },
  { id: 3, name: "Product 3", sku: "03892005", qty: 27, price: 58.00, rating: 4, status: "Inactive", image: "🎧" },
  { id: 4, name: "Product 4", sku: "03190009", qty: 11, price: 251.00, rating: 5, status: "Published", image: "⌚" },
  { id: 5, name: "Product 5", sku: "01341008", qty: 17, price: 210.00, rating: 4, status: "Inactive", image: "📷" },
  { id: 6, name: "Product 6", sku: "02770007", qty: 36, price: 99.00, rating: 5, status: "Scheduled", image: "🎮" },
  { id: 7, name: "Product 7", sku: "04109003", qty: 38, price: 208.00, rating: 4, status: "Published", image: "🖥️" },
  { id: 8, name: "Product 8", sku: "04150004", qty: 50, price: 128.00, rating: 5, status: "Inactive", image: "🖱️" },
  { id: 9, name: "Product 9", sku: "01797003", qty: 15, price: 291.00, rating: 4, status: "Scheduled", image: "⌨️" },
  { id: 10, name: "Product 10", sku: "04960002", qty: 25, price: 25.00, rating: 5, status: "Published", image: "🔌" },
]

export default function ProductsPage() {
  const [statusFilter, setStatusFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={star <= rating ? "fill-yellow-500 text-yellow-500" : "text-gray-600"}
          />
        ))}
      </div>
    )
  }

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Products</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Home</span>
              <span>›</span>
              <span>eCommerce</span>
              <span>›</span>
              <span className="text-blue-500">Catalog</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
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

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search Product"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-1">
                {["All", "Published", "Scheduled", "Inactive"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-1.5 rounded text-sm font-medium transition-all ${
                      statusFilter === status
                        ? "bg-blue-600 text-white"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
              <Link
                href="/products/add"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium whitespace-nowrap"
              >
                Add Product
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Product</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">SKU</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Qty</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Price</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Rating</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Status</th>
                  <th className="text-right py-3 px-2 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-all">
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-700 rounded flex items-center justify-center text-xl">
                          {product.image}
                        </div>
                        <span className="text-white font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-gray-400">{product.sku}</td>
                    <td className="py-4 px-2 text-white">{product.qty}</td>
                    <td className="py-4 px-2 text-white">${product.price.toFixed(2)}</td>
                    <td className="py-4 px-2">{renderStars(product.rating)}</td>
                    <td className="py-4 px-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          product.status === "Published"
                            ? "bg-green-500/10 text-green-500"
                            : product.status === "Scheduled"
                              ? "bg-blue-500/10 text-blue-500"
                              : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <button className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded text-xs font-medium inline-flex items-center gap-1">
                        Actions
                        <ChevronDown size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
            <p className="text-sm text-gray-400">Showing 1-10 of 255 results</p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`w-8 h-8 rounded ${
                    page === 1 ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
