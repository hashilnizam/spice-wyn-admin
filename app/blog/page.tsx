"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

const posts = [
  { title: "Getting Started with React", date: "Jan 20, 2024", excerpt: "Learn the basics of React development..." },
  { title: "Advanced TypeScript Tips", date: "Jan 18, 2024", excerpt: "Improve your TypeScript skills with..." },
  { title: "Building Modern UIs", date: "Jan 15, 2024", excerpt: "Create beautiful user interfaces..." },
]

export default function BlogPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Blog</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Blog</span>
          </div>
        </div>
        <div className="space-y-4">
          {posts.map((post, i) => (
            <div key={i} className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">{post.title}</h3>
              <p className="text-xs text-gray-400 mb-3">{post.date}</p>
              <p className="text-sm text-gray-400">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </LayoutWrapper>
  )
}
