"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { CheckSquare, Clock, AlertCircle, CheckCircle } from "lucide-react"

const tasks = [
  { title: "Update dashboard design", priority: "High", status: "In Progress", dueDate: "2024-01-25" },
  { title: "Review pull requests", priority: "Medium", status: "Pending", dueDate: "2024-01-26" },
  { title: "Write documentation", priority: "Low", status: "Pending", dueDate: "2024-01-28" },
  { title: "Fix login bug", priority: "High", status: "In Progress", dueDate: "2024-01-24" },
]

export default function TasksPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Tasks</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">Tasks</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">New Task</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <CheckSquare className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">24</p>
            <p className="text-sm text-gray-400 mt-1">Total Tasks</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Clock className="text-yellow-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-sm text-gray-400 mt-1">In Progress</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <CheckCircle className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">8</p>
            <p className="text-sm text-gray-400 mt-1">Completed</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <AlertCircle className="text-red-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">4</p>
            <p className="text-sm text-gray-400 mt-1">Overdue</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Task List</h2>
          <div className="space-y-3">
            {tasks.map((task, index) => (
              <div key={index} className="p-4 bg-gray-800/30 border border-gray-800 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-white">{task.title}</h3>
                  <span className={`px-2 py-1 rounded text-xs ${
                    task.priority === "High" ? "bg-red-500/20 text-red-400" :
                    task.priority === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                    "bg-green-500/20 text-green-400"
                  }`}>{task.priority}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{task.status}</span>
                  <span>Due: {task.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
