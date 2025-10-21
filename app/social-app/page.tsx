"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react"

const posts = [
  { user: "John Doe", time: "2 hours ago", content: "Just finished an amazing project! #webdev #react", likes: 24, comments: 8 },
  { user: "Jane Smith", time: "5 hours ago", content: "Beautiful sunset today 🌅", likes: 156, comments: 23 },
  { user: "Mike Johnson", time: "1 day ago", content: "New blog post about TypeScript best practices", likes: 89, comments: 15 },
]

export default function SocialAppPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Social App</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Social App</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {posts.map((post, index) => (
              <div key={index} className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                    {post.user.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{post.user}</p>
                    <p className="text-xs text-gray-400">{post.time}</p>
                  </div>
                </div>
                <p className="text-sm text-white mb-4">{post.content}</p>
                <div className="flex items-center gap-6 pt-4 border-t border-gray-800">
                  <button className="flex items-center gap-2 text-gray-400 hover:text-red-500">
                    <Heart size={18} />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-400 hover:text-blue-500">
                    <MessageCircle size={18} />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-400 hover:text-green-500">
                    <Share2 size={18} />
                  </button>
                  <button className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 ml-auto">
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Suggested Users</h3>
              <div className="space-y-3">
                {["Alice Brown", "Bob Wilson", "Charlie Davis"].map((name, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                        {name.charAt(0)}
                      </div>
                      <span className="text-sm text-white">{name}</span>
                    </div>
                    <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs">Follow</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
