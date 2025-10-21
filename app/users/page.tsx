"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

const users = [
  { id: 1, name: "John Smith", email: "john@example.com", role: "Customer", joinDate: "2023-12-01", status: "Active" },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Customer",
    joinDate: "2023-11-15",
    status: "Active",
  },
  { id: 3, name: "Mike Davis", email: "mike@example.com", role: "Moderator", joinDate: "2023-10-20", status: "Active" },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma@example.com",
    role: "Customer",
    joinDate: "2023-09-10",
    status: "Inactive",
  },
  {
    id: 5,
    name: "James Brown",
    email: "james@example.com",
    role: "Customer",
    joinDate: "2023-08-05",
    status: "Active",
  },
]

export default function UsersPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground mt-1">Manage user accounts and permissions</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Name</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Email</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Role</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Join Date</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="py-4 px-4 text-foreground font-medium">{user.name}</td>
                    <td className="py-4 px-4 text-muted-foreground">{user.email}</td>
                    <td className="py-4 px-4 text-foreground">{user.role}</td>
                    <td className="py-4 px-4 text-muted-foreground">{user.joinDate}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status === "Active"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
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
