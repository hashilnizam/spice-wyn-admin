"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Mail, Inbox, Send, Archive, Trash2, Star } from "lucide-react"

const emails = [
  { from: "John Doe", subject: "Meeting Tomorrow", preview: "Hi, I wanted to confirm our meeting...", time: "10:30 AM", unread: true },
  { from: "Sarah Wilson", subject: "Project Update", preview: "The latest project milestone has been...", time: "9:15 AM", unread: true },
  { from: "Marketing Team", subject: "Campaign Results", preview: "Here are the results from last week's...", time: "Yesterday", unread: false },
  { from: "Mike Johnson", subject: "Invoice #1234", preview: "Please find attached the invoice for...", time: "Yesterday", unread: false },
  { from: "Support", subject: "Ticket Resolved", preview: "Your support ticket #5678 has been...", time: "2 days ago", unread: false },
]

export default function EmailPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Email</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Email</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4">
            <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium mb-4">
              Compose
            </button>
            <nav className="space-y-1">
              {[
                { icon: Inbox, label: "Inbox", count: 12 },
                { icon: Star, label: "Starred", count: 3 },
                { icon: Send, label: "Sent", count: 0 },
                { icon: Archive, label: "Archive", count: 45 },
                { icon: Trash2, label: "Trash", count: 2 },
              ].map((item, index) => (
                <button
                  key={index}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-white transition-all"
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {item.count > 0 && (
                    <span className="px-2 py-0.5 bg-blue-600 text-white rounded-full text-xs">{item.count}</span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Email List */}
          <div className="lg:col-span-3 bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Inbox</h2>
            <div className="space-y-2">
              {emails.map((email, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    email.unread
                      ? "bg-gray-800/50 border-gray-700 hover:bg-gray-800"
                      : "bg-transparent border-gray-800 hover:bg-gray-800/30"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Mail className={email.unread ? "text-blue-500" : "text-gray-500"} size={18} />
                      <span className={`text-sm font-medium ${email.unread ? "text-white" : "text-gray-400"}`}>
                        {email.from}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">{email.time}</span>
                  </div>
                  <h3 className={`text-sm mb-1 ${email.unread ? "text-white font-medium" : "text-gray-400"}`}>
                    {email.subject}
                  </h3>
                  <p className="text-xs text-gray-500 truncate">{email.preview}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
