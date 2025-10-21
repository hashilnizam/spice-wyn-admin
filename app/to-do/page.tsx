"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Plus, Trash2 } from "lucide-react"
import { useState } from "react"

export default function ToDoPage() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Complete dashboard design", completed: false },
    { id: 2, text: "Review code changes", completed: true },
    { id: 3, text: "Update documentation", completed: false },
  ])

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">To-Do List</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">To-Do</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <input
                type="text"
                placeholder="Add a new task..."
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2">
                <Plus size={18} />
                Add
              </button>
            </div>

            <div className="space-y-2">
              {todos.map((todo) => (
                <div key={todo.id} className="flex items-center gap-3 p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50">
                  <input type="checkbox" checked={todo.completed} className="w-4 h-4" readOnly />
                  <span className={`flex-1 text-sm ${todo.completed ? "text-gray-500 line-through" : "text-white"}`}>
                    {todo.text}
                  </span>
                  <button className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-red-500">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Statistics</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Tasks</p>
                <p className="text-2xl font-bold text-white">{todos.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Completed</p>
                <p className="text-2xl font-bold text-green-500">{todos.filter((t) => t.completed).length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Pending</p>
                <p className="text-2xl font-bold text-yellow-500">{todos.filter((t) => !t.completed).length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
