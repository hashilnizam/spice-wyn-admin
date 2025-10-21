"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Bookmark, Star, Folder, Link, Trash2 } from "lucide-react"

const bookmarks = [
  { title: "Design Resources", url: "https://example.com/design", category: "Design", starred: true },
  { title: "React Documentation", url: "https://react.dev", category: "Development", starred: true },
  { title: "Color Palette Generator", url: "https://example.com/colors", category: "Design", starred: false },
  { title: "API Testing Tools", url: "https://example.com/api", category: "Development", starred: false },
  { title: "Marketing Templates", url: "https://example.com/marketing", category: "Marketing", starred: true },
  { title: "Stock Photos", url: "https://example.com/photos", category: "Design", starred: false },
]

export default function BookmarksPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Bookmarks</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">Bookmarks</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
            Add Bookmark
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Bookmark className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">48</p>
            <p className="text-sm text-gray-400 mt-1">Total Bookmarks</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Star className="text-yellow-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">15</p>
            <p className="text-sm text-gray-400 mt-1">Starred</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Folder className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">8</p>
            <p className="text-sm text-gray-400 mt-1">Categories</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Link className="text-purple-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-sm text-gray-400 mt-1">Added This Week</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">All Bookmarks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarks.map((bookmark, index) => (
              <div key={index} className="p-4 bg-gray-800/30 border border-gray-800 rounded-lg hover:bg-gray-800/50 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Bookmark size={20} className="text-white" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-yellow-500">
                      <Star size={16} fill={bookmark.starred ? "currentColor" : "none"} />
                    </button>
                    <button className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-white mb-1">{bookmark.title}</h3>
                <p className="text-xs text-gray-400 truncate mb-2">{bookmark.url}</p>
                <span className="inline-block px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs">
                  {bookmark.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
