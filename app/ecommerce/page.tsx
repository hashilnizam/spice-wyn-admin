"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { TrendingUp, TrendingDown, MoreVertical, Edit } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

const kpiData = [
  { title: "Our Total Profit", value: "$8,55,462", change: 79.21, trend: "up" as const },
  { title: "Our Total Visitor", value: "813K", change: 86.96, trend: "up" as const },
  { title: "Our Total Sold", value: "2,41,658", change: 94.46, trend: "up" as const },
]

const products = [
  { name: "Nike Shoes", sales: "987 Item", price: "$49.00" },
  { name: "Headphone", sales: "654 Item", price: "$28.00" },
  { name: "Tree Pot", sales: "123 Item", price: "$30.00" },
  { name: "Gift More", sales: "654 Item", price: "$22.00" },
  { name: "CK Watch", sales: "542 Item", price: "$48.00" },
  { name: "New T-shirt", sales: "345 Item", price: "$69.00" },
  { name: "Jewellery", sales: "978 Item", price: "$78.00" },
  { name: "Smart Phone", sales: "765 Item", price: "$36.00" },
]

const bestSellers = [
  { id: 1, name: "Ossim Keter", date: "3456", product: "Clothes", total: "$40,320", status: "Success" },
  { id: 2, name: "Venter Loren", date: "3001", product: "Shoes", total: "$90,025", status: "Success" },
  { id: 3, name: "Fran Loain", date: "2022", product: "Electronics", total: "$90,105", status: "Success" },
  { id: 4, name: "Loften Horen", date: "3562", product: "Watch", total: "$80,658", status: "Success" },
  { id: 5, name: "Lote Fenter", date: "3401", product: "Jewellery", total: "$50,652", status: "Success" },
]

const goalData = [
  { name: "Completed", value: 75, color: "#7366ff" },
  { name: "Remaining", value: 25, color: "#2e3650" },
]

const activities = [
  { time: "20-04-2023", title: "Updated Product", tag: "Today", description: "I like to be real. I don't like things to be staged or fussy." },
  { time: "20-04-2023", title: "James just like your product", tag: "New", description: "Design and style should work toward making you look good and feel good." },
  { time: "20-04-2023", title: "Jihan Doe just like your product", description: "If you have any questions, feel free. You can reach us anytime." },
]

const orderStats = [
  { month: "Jan", orders: 30000 },
  { month: "Feb", orders: 50000 },
  { month: "Mar", orders: 35000 },
  { month: "Apr", orders: 55000 },
  { month: "May", orders: 40000 },
  { month: "Jun", orders: 65000 },
]

const orderList = [
  { id: "#456861", status: "Moving", operator: "Ossim Keter", address: "Green Bay, Wisconsin, London", price: "$450.00" },
  { id: "#866953", status: "Moving", operator: "Venter Loren", address: "Summerlin, Nevada, United Kingdom", price: "$136.00" },
  { id: "#197568", status: "Cancel", operator: "Fran Loain", address: "Atlantic City, New Jersey, UK", price: "$624.00" },
  { id: "#847953", status: "Pending", operator: "Loften Noren", address: "Fort Worth, Guns do, Texas, USA", price: "$64.00" },
  { id: "#847405", status: "Moving", operator: "Lote Fenter", address: "Green Bay, Wisconsin, London", price: "$328.00" },
]

export default function EcommercePage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Ecommerce</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">Ecommerce</span>
            </div>
          </div>
        </div>

        {/* KPI Cards & Product List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* KPI Cards */}
          {kpiData.map((kpi, index) => (
            <div key={index} className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-400">{kpi.title}</p>
                <button className="text-gray-400 hover:text-white">
                  <MoreVertical size={18} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">{kpi.value}</h3>
                <div className={`flex items-center gap-1 ${kpi.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                  {kpi.trend === "up" ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                  <span className="text-sm font-medium">{kpi.change}%</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">More than last year</p>
            </div>
          ))}

          {/* Selling Product */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs sm:text-sm text-gray-400">Selling Product</p>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-1">Product</h3>
              </div>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto scrollbar-thin">
              {products.map((product, index) => (
                <div key={index} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.sales}</p>
                    </div>
                  </div>
                  <span className="text-sm text-white font-medium">{product.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Best Seller & Goal Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Best Seller */}
          <div className="lg:col-span-2 bg-[#1a1d2e] border border-gray-800 rounded-lg p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs sm:text-sm text-gray-400">Our Total Profit</p>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Best Seller</h2>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-2 font-medium text-gray-400 whitespace-nowrap">Product</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-400 whitespace-nowrap">Total</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-400 whitespace-nowrap">Status</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-400 whitespace-nowrap"></th>
                  </tr>
                </thead>
                <tbody>
                  {bestSellers.map((seller) => (
                    <tr key={seller.id} className="border-b border-gray-800/50">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-700 flex-shrink-0"></div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm text-white font-medium truncate">{seller.name}</p>
                            <p className="text-xs text-gray-500">{seller.date}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-xs sm:text-sm text-white whitespace-nowrap">{seller.total}</td>
                      <td className="py-3 px-2">
                        <span className="px-2 sm:px-3 py-1 bg-green-500/10 text-green-500 rounded text-xs font-medium whitespace-nowrap">
                          {seller.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <button className="px-3 sm:px-4 py-1 sm:py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium whitespace-nowrap">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Goal Overview */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">Our Goal Overview</p>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white mb-6">Goal Overview</h2>
            <div className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={goalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {goalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="text-center mt-4">
                <p className="text-4xl font-bold text-white">75%</p>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6 w-full">
                <div className="text-center">
                  <p className="text-xl font-bold text-white">$8,54,162</p>
                  <p className="text-xs text-gray-400 mt-1">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-white">$9,85,000</p>
                  <p className="text-xs text-gray-400 mt-1">Our Goal</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-white">$66,264</p>
                  <p className="text-xs text-gray-400 mt-1">In Progress</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* New Updates & Order Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* New & Update */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">Recent Activity</p>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white mb-6">New & Update</h2>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex gap-4 relative">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    {index < activities.length - 1 && <div className="w-px h-full bg-gray-700 mt-2"></div>}
                  </div>
                  <div className="flex-1 pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">{activity.time}</span>
                      <span className="text-xs text-gray-500">Today</span>
                      {activity.tag && (
                        <span className="px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded text-xs font-medium">
                          {activity.tag}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-medium text-white mb-1">{activity.title}</h4>
                    <p className="text-xs text-gray-400">{activity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Statistics */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">Order Statistics</p>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white">6,65,484 Order</h2>
              <p className="text-sm text-gray-400 mt-1">Last Year Earn $954.000 from past look</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={orderStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2e3650" />
                <XAxis dataKey="month" stroke="#6c7293" />
                <YAxis stroke="#6c7293" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1d2e",
                    border: "1px solid #2e3650",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="orders" stroke="#7366ff" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-8 mt-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm text-white font-medium">84,248 order</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Last two Month</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-white font-medium">01,801 order</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Last Five Days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Offer & Order List */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Offer Card */}
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">Latest Offer Product</p>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white mb-4">-60% Offer</h2>
            <div className="bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg p-6 mb-4 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl">🎧</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Black Apple Airpod</h3>
                <span className="inline-block mt-2 px-3 py-1 bg-blue-500/10 text-blue-500 rounded text-xs font-medium">
                  New
                </span>
              </div>
              <p className="text-lg font-bold text-white">$120.00</p>
            </div>
          </div>

          {/* Order List */}
          <div className="lg:col-span-3 bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-400">Our Total Sold</p>
              <button className="text-gray-400 hover:text-white">
                <MoreVertical size={18} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white mb-6">Order List</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 text-sm font-medium text-gray-400">#</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-400">Status</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-400">Operator</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-400">Delivery Address</th>
                    <th className="text-right py-3 text-sm font-medium text-gray-400"></th>
                  </tr>
                </thead>
                <tbody>
                  {orderList.map((order, index) => (
                    <tr key={index} className="border-b border-gray-800/50">
                      <td className="py-4 text-sm text-white font-medium">{index + 1}</td>
                      <td className="py-4">
                        <span
                          className={`px-3 py-1 rounded text-xs font-medium ${
                            order.status === "Moving"
                              ? "bg-blue-500/10 text-blue-500"
                              : order.status === "Cancel"
                                ? "bg-red-500/10 text-red-500"
                                : "bg-yellow-500/10 text-yellow-500"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-white">{order.operator}</td>
                      <td className="py-4 text-sm text-gray-400">{order.address}</td>
                      <td className="py-4 text-right text-sm text-white font-medium">{order.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
