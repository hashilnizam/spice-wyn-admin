"use client"

import type React from "react"
import { Sidebar } from "./sidebar"
import { Navbar } from "./navbar"
import { ThemeProvider } from "@/app/context/theme-context"

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="bg-[#141625] min-h-screen">
        <Sidebar />
        <Navbar />
        <main className="md:ml-64 mt-16 p-3 sm:p-4 md:p-6 animate-fadeIn">{children}</main>
      </div>
    </ThemeProvider>
  )
}
