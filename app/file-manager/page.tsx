"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Folder, File, Image, FileText, Download, Trash2 } from "lucide-react"

const files = [
  { name: "Documents", type: "folder", size: "24 items", date: "2024-01-15" },
  { name: "Images", type: "folder", size: "156 items", date: "2024-01-14" },
  { name: "Videos", type: "folder", size: "8 items", date: "2024-01-12" },
  { name: "Project Proposal.pdf", type: "pdf", size: "2.4 MB", date: "2024-01-20" },
  { name: "Design Mockup.fig", type: "file", size: "8.1 MB", date: "2024-01-19" },
  { name: "Presentation.pptx", type: "file", size: "4.5 MB", date: "2024-01-18" },
]

export default function FileManagerPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">File Manager</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">File Manager</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
            Upload File
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <p className="text-sm text-gray-400 mb-2">Total Storage</p>
            <p className="text-2xl font-bold text-white">256 GB</p>
            <div className="mt-3 bg-gray-700 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: "65%" }} />
            </div>
            <p className="text-xs text-gray-400 mt-2">165 GB used</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Folder className="text-yellow-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">1,234</p>
            <p className="text-sm text-gray-400 mt-1">Total Folders</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <File className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">5,678</p>
            <p className="text-sm text-gray-400 mt-1">Total Files</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Image className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">2,341</p>
            <p className="text-sm text-gray-400 mt-1">Images</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Files</h2>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-all"
              >
                <div className="flex items-center gap-3">
                  {file.type === "folder" ? (
                    <Folder className="text-yellow-500" size={24} />
                  ) : (
                    <FileText className="text-blue-500" size={24} />
                  )}
                  <div>
                    <p className="text-sm font-medium text-white">{file.name}</p>
                    <p className="text-xs text-gray-400">
                      {file.size} • {file.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-white">
                    <Download size={18} />
                  </button>
                  <button className="p-2 hover:bg-gray-700 rounded text-gray-400 hover:text-red-500">
                    <Trash2 size={18} />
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
