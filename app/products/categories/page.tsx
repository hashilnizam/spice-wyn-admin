"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Package, Edit, Trash2, Plus } from "lucide-react"
import Link from "next/link"

const categories = [
  { id: 1, name: "Electronics", products: 234, status: "Active", image: "📱" },
  { id: 2, name: "Clothing", products: 456, status: "Active", image: "👕" },
  { id: 3, name: "Home & Garden", products: 123, status: "Active", image: "🏡" },
  { id: 4, name: "Sports & Outdoors", products: 89, status: "Active", image: "⚽" },
  { id: 5, name: "Books", products: 567, status: "Active", image: "📚" },
  { id: 6, name: "Toys", products: 178, status: "Inactive", image: "🧸" },
]

export default function ProductCategoriesPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Product Categories</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Ecommerce</span>
              <span>›</span>
              <span className="text-blue-500">Product Categories</span>
            </div>
          </div>
          <Link
            href="/products/categories/add"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium flex items-center gap-2"
          >
            <Plus size={18} />
            Add Category
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Package className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">{categories.length}</p>
            <p className="text-sm text-gray-400 mt-1">Total Categories</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Package className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">{categories.filter((c) => c.status === "Active").length}</p>
            <p className="text-sm text-gray-400 mt-1">Active</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Package className="text-gray-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">{categories.filter((c) => c.status === "Inactive").length}</p>
            <p className="text-sm text-gray-400 mt-1">Inactive</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Package className="text-purple-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">{categories.reduce((acc, c) => acc + c.products, 0)}</p>
            <p className="text-sm text-gray-400 mt-1">Total Products</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">All Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="p-5 bg-gray-800/30 border border-gray-800 rounded-lg hover:bg-gray-800/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{category.image}</div>
                  <span
                    className={`px-3 py-1 rounded text-xs font-medium ${
                      category.status === "Active" ? "bg-green-500/10 text-green-500" : "bg-gray-500/10 text-gray-500"
                    }`}
                  >
                    {category.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{category.products} products</p>
                <div className="flex items-center gap-2">
                  <button className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium flex items-center justify-center gap-1">
                    <Edit size={14} />
                    Edit
                  </button>
                  <button className="px-3 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded text-xs font-medium">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
