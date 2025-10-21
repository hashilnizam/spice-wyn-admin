"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

const orders = [
  { id: "#ORD001", customer: "John Smith", date: "2024-01-15", amount: "$450", status: "Completed" },
  { id: "#ORD002", customer: "Sarah Johnson", date: "2024-01-14", amount: "$320", status: "Processing" },
  { id: "#ORD003", customer: "Mike Davis", date: "2024-01-13", amount: "$580", status: "Pending" },
  { id: "#ORD004", customer: "Emma Wilson", date: "2024-01-12", amount: "$275", status: "Completed" },
  { id: "#ORD005", customer: "James Brown", date: "2024-01-11", amount: "$420", status: "Completed" },
]

export default function OrdersPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Orders</h1>
          <p className="text-muted-foreground mt-1">View and manage customer orders</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Order ID</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Customer</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Date</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Amount</th>
                  <th className="text-left py-4 px-4 text-muted-foreground font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="py-4 px-4 text-foreground font-medium">{order.id}</td>
                    <td className="py-4 px-4 text-foreground">{order.customer}</td>
                    <td className="py-4 px-4 text-muted-foreground">{order.date}</td>
                    <td className="py-4 px-4 text-foreground font-semibold">{order.amount}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : order.status === "Processing"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                              : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        }`}
                      >
                        {order.status}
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
