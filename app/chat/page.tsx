"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { MessageSquare, Send, Phone, Video, MoreVertical } from "lucide-react"
import { useState } from "react"

const contacts = [
  { name: "Alice Johnson", status: "online", lastMessage: "Hey, how are you?", time: "2m ago", unread: 2 },
  { name: "Bob Smith", status: "offline", lastMessage: "Thanks for the update", time: "1h ago", unread: 0 },
  { name: "Charlie Brown", status: "online", lastMessage: "See you tomorrow!", time: "3h ago", unread: 0 },
  { name: "Diana Prince", status: "online", lastMessage: "Project looks great", time: "5h ago", unread: 1 },
]

export default function ChatPage() {
  const [message, setMessage] = useState("")

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Chat</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Chat</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Contacts List */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4">
            <h2 className="text-lg font-semibold text-white mb-4">Messages</h2>
            <div className="space-y-2">
              {contacts.map((contact, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 cursor-pointer transition-all"
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                      {contact.name.charAt(0)}
                    </div>
                    {contact.status === "online" && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1a1d2e]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-white truncate">{contact.name}</span>
                      {contact.unread > 0 && (
                        <span className="px-2 py-0.5 bg-blue-600 text-white rounded-full text-xs">{contact.unread}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 truncate">{contact.lastMessage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="lg:col-span-3 bg-[#1a1d2e] border border-gray-800 rounded-lg flex flex-col h-[600px]">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div>
                  <h3 className="text-sm font-medium text-white">Alice Johnson</h3>
                  <span className="text-xs text-green-500">Online</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white">
                  <Phone size={18} />
                </button>
                <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white">
                  <Video size={18} />
                </button>
                <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <div className="flex justify-start">
                <div className="bg-gray-800 rounded-lg p-3 max-w-xs">
                  <p className="text-sm text-white">Hey, how are you?</p>
                  <span className="text-xs text-gray-500 mt-1">2m ago</span>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-blue-600 rounded-lg p-3 max-w-xs">
                  <p className="text-sm text-white">I'm doing great! How about you?</p>
                  <span className="text-xs text-blue-200 mt-1">1m ago</span>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-800">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
