"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { KPICard } from "@/components/kpi-card"
import { ChartCard } from "@/components/chart-card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Package, TrendingUp, Users, ShoppingCart } from "lucide-react"

const dashboardData = [
  { month: "Jan", sales: 4000, revenue: 2400 },
  { month: "Feb", sales: 3000, revenue: 1398 },
  { month: "Mar", sales: 2000, revenue: 9800 },
  { month: "Apr", sales: 2780, revenue: 3908 },
  { month: "May", sales: 1890, revenue: 4800 },
  { month: "Jun", sales: 2390, revenue: 3800 },
]

const bestSellers = [
  { id: 1, name: "Cabernet Sauvignon", category: "Red Wine", sales: 1250, revenue: "$18,750" },
  { id: 2, name: "Pinot Grigio", category: "White Wine", sales: 980, revenue: "$14,700" },
  { id: 3, name: "Merlot", category: "Red Wine", sales: 875, revenue: "$13,125" },
  { id: 4, name: "Chardonnay", category: "White Wine", sales: 756, revenue: "$11,340" },
  { id: 5, name: "Riesling", category: "White Wine", sales: 642, revenue: "$9,630" },
]

const recentOrders = [
  { id: "#ORD001", customer: "John Smith", amount: "$450", status: "Completed", date: "2024-01-15" },
  { id: "#ORD002", customer: "Sarah Johnson", amount: "$320", status: "Processing", date: "2024-01-14" },
  { id: "#ORD003", customer: "Mike Davis", amount: "$580", status: "Pending", date: "2024-01-13" },
  { id: "#ORD004", customer: "Emma Wilson", amount: "$275", status: "Completed", date: "2024-01-12" },
]

const goalData = [
  { name: "Completed", value: 75 },
  { name: "Remaining", value: 25 },
]

const COLORS = ["#7366ff", "#2e3650"]

export default function Dashboard() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="animate-slideInDown">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Default</span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Total Profit" value="$8,55,462" change={79.21} trend="up" icon={<TrendingUp size={24} />} />
          <KPICard title="Total Visitor" value="813K" change={86.96} trend="up" icon={<Users size={24} />} />
          <KPICard title="Total Sales" value="2,41,658" change={94.4} trend="up" icon={<ShoppingCart size={24} />} />
          <KPICard title="Selling Product" value="1,234" change={45.23} trend="up" icon={<Package size={24} />} />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Chart */}
          <div className="lg:col-span-2 animate-slideInUp" style={{ animationDelay: "0.1s" }}>
            <ChartCard title="Sales Overview">
              <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
                <BarChart data={dashboardData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2e3650" />
                  <XAxis dataKey="month" stroke="#6c7293" />
                  <YAxis stroke="#6c7293" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(26, 29, 46, 0.85)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(115, 102, 255, 0.3)",
                      borderRadius: "12px",
                      color: "#fff",
                      boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="sales" fill="#7366ff" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="revenue" fill="#54ba4a" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Goal Overview */}
          <div className="animate-slideInUp" style={{ animationDelay: "0.2s" }}>
            <ChartCard title="Goal Overview">
              <div className="flex flex-col items-center justify-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={goalData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {goalData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <p className="text-2xl font-bold text-white mt-4">75%</p>
                <p className="text-sm text-gray-400">Completed</p>
              </div>
            </ChartCard>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Best Sellers */}
          <div
            className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5 md:p-6 animate-slideInUp hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out"
            style={{ animationDelay: "0.3s" }}
          >
            <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Best Sellers</h3>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle">
                <table className="w-full text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left py-3 px-2 text-gray-400 font-medium whitespace-nowrap">Product</th>
                      <th className="text-left py-3 px-2 text-gray-400 font-medium whitespace-nowrap">Category</th>
                      <th className="text-left py-3 px-2 text-gray-400 font-medium whitespace-nowrap">Sales</th>
                      <th className="text-left py-3 px-2 text-gray-400 font-medium whitespace-nowrap">Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bestSellers.map((item) => (
                      <tr key={item.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-all duration-300">
                        <td className="py-3 px-2 text-white font-medium whitespace-nowrap">{item.name}</td>
                        <td className="py-3 px-2 text-gray-400 whitespace-nowrap">{item.category}</td>
                        <td className="py-3 px-2 text-white whitespace-nowrap">{item.sales}</td>
                        <td className="py-3 px-2 text-blue-500 font-semibold whitespace-nowrap">{item.revenue}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div
            className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5 md:p-6 animate-slideInUp hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out"
            style={{ animationDelay: "0.4s" }}
          >
            <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Recent Orders</h3>
            <div className="space-y-2 sm:space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-2 sm:p-3 bg-gray-800/30 rounded-lg transition-all duration-300 hover:bg-gray-800/50 hover:translate-x-1"
                >
                  <div className="min-w-0 flex-1 mr-2">
                    <p className="text-sm font-medium text-white truncate">{order.id}</p>
                    <p className="text-xs sm:text-sm text-gray-400 truncate">{order.customer}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm sm:text-base font-semibold text-white">{order.amount}</p>
                    <p
                      className={`text-xs font-medium ${
                        order.status === "Completed"
                          ? "text-green-500"
                          : order.status === "Processing"
                            ? "text-blue-500"
                            : "text-yellow-500"
                      }`}
                    >
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="animate-slideInUp" style={{ animationDelay: "0.5s" }}>
          <ChartCard title="Revenue Trend">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dashboardData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2e3650" />
                <XAxis dataKey="month" stroke="#6c7293" />
                <YAxis stroke="#6c7293" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(26, 29, 46, 0.85)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(115, 102, 255, 0.3)",
                    borderRadius: "12px",
                    color: "#fff",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#7366ff"
                  strokeWidth={2}
                  dot={{ fill: "#7366ff" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </LayoutWrapper>
  )
}
