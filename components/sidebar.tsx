"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Menu,
  X,
  LayoutDashboard,
  Box,
  FileText,
  Folder,
  Search,
  Layout,
  ShoppingCart,
  Mail,
  MessageSquare,
  Users,
  Bookmark,
  Contact,
  CheckSquare,
  Calendar,
  Share2,
  ListTodo,
  Table,
  Code,
  Gift,
  Zap,
  Image,
  Server,
  BarChart3,
  Globe,
  FileCode,
  MoreHorizontal,
  Images,
  BookOpen,
  HelpCircle,
  GraduationCap,
  Map,
  Edit3,
  Database,
  LifeBuoy,
  ChevronRight,
  Package,
  ShoppingBag,
  Plus,
  Grid,
} from "lucide-react"

type NestedItem = {
  href: string
  label: string
}

type SubItem =
  | {
      label: string
      icon: any
      isNested: true
      nestedItems: NestedItem[]
    }
  | {
      href: string
      label: string
      icon?: any
      isNested?: false
    }

type NavItem =
  | {
      label: string
      icon: any
      isExpandable: true
      subItems: SubItem[]
    }
  | {
      href: string
      label: string
      icon: any
      isExpandable?: false
    }

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const pathname = usePathname()
  const [expandedSections, setExpandedSections] = useState<string[]>(["Dashboards", "Ecommerce"])
  const [expandedSubSections, setExpandedSubSections] = useState<string[]>([])

  const toggleSubSection = (label: string) => {
    setExpandedSubSections((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }

  const toggleSection = (label: string) => {
    setExpandedSections((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }

  const navItems: NavItem[] = [
    {
      label: "Dashboards",
      icon: LayoutDashboard,
      isExpandable: true,
      subItems: [
        { href: "/", label: "Default" },
        { href: "/ecommerce", label: "Ecommerce" },
      ],
    },
    { href: "/widgets", label: "Widgets", icon: Box },
    { href: "/page-layout", label: "Page Layout", icon: FileText },
    { href: "/project", label: "Project", icon: Folder },
    { href: "/file-manager", label: "File Manager", icon: Folder },
    { href: "/search-board", label: "Search Board", icon: Search },
    {
      label: "Ecommerce",
      icon: ShoppingCart,
      isExpandable: true,
      subItems: [
        {
          label: "Catalog",
          icon: Package,
          isNested: true,
          nestedItems: [
            { href: "/products", label: "Products" },
            { href: "/products/categories", label: "Categories" },
            { href: "/products/add", label: "Add Product" },
            { href: "/products/edit", label: "Edit Product" },
            { href: "/products/categories/add", label: "Add Category" },
            { href: "/products/categories/edit", label: "Edit Category" },
          ],
        },
        {
          label: "Sales",
          icon: ShoppingBag,
          isNested: true,
          nestedItems: [
            { href: "/orders", label: "Order Listing" },
            { href: "/orders/detail", label: "Order Detail" },
            { href: "/orders/add", label: "Add Order" },
            { href: "/orders/edit", label: "Edit Order" },
          ],
        },
        {
          label: "Customers",
          icon: Users,
          isNested: true,
          nestedItems: [
            { href: "/customers", label: "Customer Listing" },
            { href: "/customers/details", label: "Customer Details" },
          ],
        },
        {
          label: "Reports",
          icon: BarChart3,
          isNested: true,
          nestedItems: [
            { href: "/reports/products-viewed", label: "Products Viewed" },
            { href: "/reports/sales", label: "Sales" },
            { href: "/reports/return", label: "Return" },
            { href: "/reports/customer-order", label: "Customer Order" },
            { href: "/reports/shipping", label: "Shipping" },
          ],
        },
        { href: "/settings", label: "Settings", icon: Grid },
      ],
    },
    { href: "/email", label: "Email", icon: Mail },
    { href: "/chat", label: "Chat", icon: MessageSquare },
    { href: "/users", label: "Users", icon: Users },
    { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
    { href: "/contacts", label: "Contacts", icon: Contact },
    { href: "/tasks", label: "Tasks", icon: CheckSquare },
    { href: "/calendar", label: "Calendar", icon: Calendar },
    { href: "/social-app", label: "Social App", icon: Share2 },
    { href: "/to-do", label: "To-Do", icon: ListTodo },
    { href: "/search-result", label: "Search Result", icon: Search },
    { href: "/forms", label: "Forms", icon: FileText },
    { href: "/tables", label: "Tables", icon: Table },
    { href: "/ui-kits", label: "UI Kits", icon: Code },
    { href: "/bonus-ui", label: "Bonus UI", icon: Gift },
    { href: "/animation", label: "Animation", icon: Zap },
    { href: "/icons", label: "Icons", icon: Image },
    { href: "/buttons", label: "Buttons", icon: Server },
    { href: "/charts", label: "Charts", icon: BarChart3 },
    { href: "/landing-page", label: "Landing Page", icon: Globe },
    { href: "/sample-page", label: "Sample Page", icon: FileCode },
    { href: "/internationalize", label: "Internationalize", icon: Globe },
    { href: "/starter-kit", label: "Starter Kit", icon: Gift },
    { href: "/others", label: "Others", icon: MoreHorizontal },
    { href: "/gallery", label: "Gallery", icon: Images },
    { href: "/blog", label: "Blog", icon: BookOpen },
    { href: "/faq", label: "FAQ", icon: HelpCircle },
    { href: "/learning", label: "Learning", icon: GraduationCap },
    { href: "/maps", label: "Maps", icon: Map },
    { href: "/editors", label: "Editors", icon: Edit3 },
    { href: "/knowledgebase", label: "Knowledgebase", icon: Database },
    { href: "/support-ticket", label: "Support Ticket", icon: LifeBuoy },
  ]

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-5 left-4 z-50 md:hidden p-2 rounded-lg bg-[#1a1d2e] border border-gray-700 transition-all duration-300 hover:bg-gray-800 text-white shadow-lg"
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-[#1a1d2e] border-r border-gray-800 transition-all duration-300 z-40 ${
          isOpen ? "w-64" : "w-0 md:w-64"
        } overflow-hidden md:w-64 overflow-y-auto`}
      >
        <div className="p-4 border-b border-gray-800 animate-slideInLeft flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">SW</span>
          </div>
          <h1 className="text-lg font-bold text-white tracking-wider">SPICEWYN</h1>
        </div>

        <nav className="p-2 space-y-1">
          {navItems.map((item, index) => {
            const Icon = item.icon
            if ("isExpandable" in item && item.isExpandable && item.subItems) {
              const isExpanded = expandedSections.includes(item.label)
              return (
                <div key={item.label}>
                  <button
                    onClick={() => toggleSection(item.label)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-400 hover:bg-gray-800/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <ChevronRight
                      size={16}
                      className={`transition-transform ${isExpanded ? "rotate-90" : ""}`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.subItems.map((subItem) => {
                        // Handle nested subitems (like Catalog, Sales, etc.)
                        if ("isNested" in subItem && subItem.isNested && subItem.nestedItems) {
                          const SubIcon = subItem.icon
                          const isAnyNestedActive = subItem.nestedItems.some(nested => pathname === nested.href)
                          const isSubExpanded = expandedSubSections.includes(subItem.label) || isAnyNestedActive
                          return (
                            <div key={subItem.label}>
                              <button
                                onClick={() => toggleSubSection(subItem.label)}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-300 ${
                                  isAnyNestedActive
                                    ? "bg-blue-600/20 text-blue-400"
                                    : "text-gray-400 hover:bg-gray-800/50 bg-gray-800/20"
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <SubIcon size={16} />
                                  <span className="text-sm">{subItem.label}</span>
                                </div>
                                <ChevronRight
                                  size={14}
                                  className={`transition-transform ${isSubExpanded ? "rotate-90" : ""}`}
                                />
                              </button>
                              {isSubExpanded && (
                                <div className="ml-6 mt-1 space-y-1">
                                  {subItem.nestedItems.map((nestedItem) => {
                                    const isActive = pathname === nestedItem.href
                                    return (
                                      <Link
                                        key={nestedItem.href}
                                        href={nestedItem.href}
                                        className={`flex items-center px-3 py-2 rounded-lg transition-all duration-300 text-xs ${
                                          isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                                        }`}
                                      >
                                        <span>{nestedItem.label}</span>
                                      </Link>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          )
                        }
                        // Handle regular subitems (like Settings)
                        if ("href" in subItem) {
                          const SubIcon = subItem.icon
                          const isActive = pathname === subItem.href
                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                                isActive
                                  ? "bg-blue-600 text-white"
                                  : "text-gray-400 hover:bg-gray-800/50 hover:text-white bg-gray-800/20"
                              }`}
                            >
                              {SubIcon && <SubIcon size={16} />}
                              <span>{subItem.label}</span>
                            </Link>
                          )
                        }
                        return null
                      })}
                    </div>
                  )}
                </div>
              )
            }
            if (!("href" in item)) return null
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden animate-fadeIn" onClick={() => setIsOpen(false)} />
      )}
    </>
  )
}
