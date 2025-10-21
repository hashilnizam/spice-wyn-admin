"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Ticket, Clock, CheckCircle } from "lucide-react"

const tickets = [
  { id: "#1234", subject: "Login Issue", status: "Open", priority: "High", date: "2024-01-20" },
  { id: "#1233", subject: "Payment Failed", status: "In Progress", priority: "High", date: "2024-01-19" },
  { id: "#1232", subject: "Feature Request", status: "Closed", priority: "Low", date: "2024-01-18" },
]

export default function SupportTicketPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Support Tickets</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">Support Ticket</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">New Ticket</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Ticket className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">24</p>
            <p className="text-sm text-gray-400 mt-1">Open Tickets</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Clock className="text-yellow-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-sm text-gray-400 mt-1">In Progress</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <CheckCircle className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">156</p>
            <p className="text-sm text-gray-400 mt-1">Resolved</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Tickets</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 text-gray-400">ID</th>
                  <th className="text-left py-3 text-gray-400">Subject</th>
                  <th className="text-left py-3 text-gray-400">Status</th>
                  <th className="text-left py-3 text-gray-400">Priority</th>
                  <th className="text-left py-3 text-gray-400">Date</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                    <td className="py-3 text-white">{ticket.id}</td>
                    <td className="py-3 text-white">{ticket.subject}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        ticket.status === "Open" ? "bg-blue-500/20 text-blue-400" :
                        ticket.status === "In Progress" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-green-500/20 text-green-400"
                      }`}>{ticket.status}</span>
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        ticket.priority === "High" ? "bg-red-500/20 text-red-400" : "bg-gray-500/20 text-gray-400"
                      }`}>{ticket.priority}</span>
                    </td>
                    <td className="py-3 text-gray-400">{ticket.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
