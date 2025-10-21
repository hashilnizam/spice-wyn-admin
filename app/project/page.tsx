"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { FolderOpen, Users, Calendar, Activity } from "lucide-react"

const projects = [
  { name: "E-commerce Platform", status: "Active", progress: 75, team: 8, deadline: "2024-02-15" },
  { name: "Mobile App Development", status: "Active", progress: 60, team: 5, deadline: "2024-03-01" },
  { name: "Dashboard Redesign", status: "Completed", progress: 100, team: 4, deadline: "2024-01-10" },
  { name: "API Integration", status: "Active", progress: 45, team: 6, deadline: "2024-02-28" },
  { name: "Marketing Website", status: "Planning", progress: 20, team: 3, deadline: "2024-04-15" },
]

export default function ProjectPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Projects</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">Projects</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
            New Project
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <FolderOpen className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">24</p>
            <p className="text-sm text-gray-400 mt-1">Total Projects</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Activity className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">18</p>
            <p className="text-sm text-gray-400 mt-1">Active Projects</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Users className="text-purple-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">42</p>
            <p className="text-sm text-gray-400 mt-1">Team Members</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Calendar className="text-yellow-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">6</p>
            <p className="text-sm text-gray-400 mt-1">Due This Month</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Projects</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Project Name</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Status</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Progress</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Team</th>
                  <th className="text-left py-3 px-2 text-gray-400 font-medium">Deadline</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project, index) => (
                  <tr key={index} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                    <td className="py-3 px-2 text-white font-medium">{project.name}</td>
                    <td className="py-3 px-2">
                      <span
                        className={`px-3 py-1 rounded text-xs font-medium ${
                          project.status === "Active"
                            ? "bg-green-500/10 text-green-500"
                            : project.status === "Completed"
                              ? "bg-blue-500/10 text-blue-500"
                              : "bg-yellow-500/10 text-yellow-500"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-gray-400 text-xs">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-gray-400">{project.team} members</td>
                    <td className="py-3 px-2 text-gray-400">{project.deadline}</td>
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
