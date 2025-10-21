"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Theme = "Default" | "Minimalist" | "Dark" | "High Contrast"

interface ThemeColors {
  background: string
  cardBg: string
  cardBorder: string
  text: string
  textSecondary: string
  primary: string
  primaryHover: string
  accent: string
  success: string
  error: string
  chartPrimary: string
  chartSecondary: string
}

const themes: Record<Theme, ThemeColors> = {
  Default: {
    background: "#0f1117",
    cardBg: "#1a1d2e",
    cardBorder: "#2e3650",
    text: "#ffffff",
    textSecondary: "#6c7293",
    primary: "#7366ff",
    primaryHover: "#5e57cc",
    accent: "#54ba4a",
    success: "#54ba4a",
    error: "#ff4757",
    chartPrimary: "#7366ff",
    chartSecondary: "#54ba4a",
  },
  Minimalist: {
    background: "#f5f5f7",
    cardBg: "rgba(255, 255, 255, 0.72)",
    cardBorder: "rgba(0, 0, 0, 0.06)",
    text: "#1d1d1f",
    textSecondary: "#86868b",
    primary: "#007aff",
    primaryHover: "#0051d5",
    accent: "#5e5ce6",
    success: "#34c759",
    error: "#ff3b30",
    chartPrimary: "#007aff",
    chartSecondary: "#5e5ce6",
  },
  Dark: {
    background: "#000000",
    cardBg: "#0a0a0a",
    cardBorder: "#1a1a1a",
    text: "#ffffff",
    textSecondary: "#808080",
    primary: "#bb86fc",
    primaryHover: "#9965f4",
    accent: "#03dac6",
    success: "#03dac6",
    error: "#cf6679",
    chartPrimary: "#bb86fc",
    chartSecondary: "#03dac6",
  },
  "High Contrast": {
    background: "#000000",
    cardBg: "#1a1a1a",
    cardBorder: "#ffffff",
    text: "#ffffff",
    textSecondary: "#cccccc",
    primary: "#06402B",
    primaryHover: "#053320",
    accent: "#ffff00",
    success: "#00ff00",
    error: "#ff0000",
    chartPrimary: "#06402B",
    chartSecondary: "#ffff00",
  },
}

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  colors: ThemeColors
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("Default")

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("app-theme") as Theme
    if (savedTheme && themes[savedTheme]) {
      setThemeState(savedTheme)
    }
  }, [])

  // Apply theme styles to document
  useEffect(() => {
    const colors = themes[theme]
    const root = document.documentElement

    root.style.setProperty("--bg-primary", colors.background)
    root.style.setProperty("--bg-card", colors.cardBg)
    root.style.setProperty("--border-color", colors.cardBorder)
    root.style.setProperty("--text-primary", colors.text)
    root.style.setProperty("--text-secondary", colors.textSecondary)
    root.style.setProperty("--color-primary", colors.primary)
    root.style.setProperty("--color-primary-hover", colors.primaryHover)
    root.style.setProperty("--color-accent", colors.accent)
    root.style.setProperty("--color-success", colors.success)
    root.style.setProperty("--color-error", colors.error)

    // Set scrollbar colors based on theme
    if (theme === "Minimalist") {
      root.style.setProperty("--scrollbar-track", "rgba(255, 255, 255, 0.5)")
      root.style.setProperty("--scrollbar-thumb", "rgba(255, 255, 255, 0.9)")
      root.style.setProperty("--scrollbar-thumb-hover", "rgba(255, 255, 255, 1)")
    } else {
      root.style.setProperty("--scrollbar-track", "#1a1d2e")
      root.style.setProperty("--scrollbar-thumb", "#374151")
      root.style.setProperty("--scrollbar-thumb-hover", "#4b5563")
    }

    // Apply theme styling with !important to override hardcoded colors
    const styleId = "theme-override-styles"
    let styleTag = document.getElementById(styleId) as HTMLStyleElement
    
    if (!styleTag) {
      styleTag = document.createElement("style")
      styleTag.id = styleId
      document.head.appendChild(styleTag)
    }

    styleTag.textContent = `
      body {
        background-color: ${colors.background} !important;
        color: ${colors.text} !important;
      }
      .bg-\\[\\#1a1d2e\\], [class*="bg-[#1a1d2e]"] {
        background-color: ${colors.cardBg} !important;
        ${theme === "Minimalist" ? `
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
        ` : ""}
      }
      .border-gray-800 {
        border-color: ${colors.cardBorder} !important;
      }
      .text-white {
        color: ${colors.text} !important;
      }
      .text-gray-400 {
        color: ${colors.textSecondary} !important;
      }
      .bg-blue-600 {
        background-color: ${colors.primary} !important;
        ${theme === "Minimalist" ? "box-shadow: 0 2px 8px rgba(0, 122, 255, 0.3);" : ""}
      }
      .bg-blue-700 {
        background-color: ${colors.primaryHover} !important;
      }
      .text-blue-500, .text-blue-400 {
        color: ${colors.primary} !important;
      }
      .text-green-500 {
        color: ${colors.success} !important;
      }
      .bg-gray-800 {
        background-color: ${colors.cardBg} !important;
        ${theme === "Minimalist" ? `
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
        ` : ""}
      }
      .bg-gray-700 {
        background-color: ${colors.cardBorder} !important;
      }
      ${theme === "High Contrast" ? `
        /* Fix button text visibility in High Contrast */
        .bg-gray-700, .bg-gray-600 {
          background-color: #333333 !important;
          color: #ffffff !important;
          border: 2px solid #ffffff !important;
        }
        
        .bg-gray-700:hover, .bg-gray-600:hover {
          background-color: #444444 !important;
        }
        
        button {
          color: #ffffff !important;
        }
      ` : ""}
      ${theme === "Minimalist" ? `
        /* Background overrides */
        .bg-\\[\\#141625\\], .bg-\\[\\#0f1117\\] {
          background-color: ${colors.background} !important;
        }
        
        /* Input fields and search bars */
        input, textarea, select {
          background-color: rgba(255, 255, 255, 0.85) !important;
          border-color: ${colors.cardBorder} !important;
          color: ${colors.text} !important;
        }
        
        input::placeholder, textarea::placeholder {
          color: ${colors.textSecondary} !important;
          opacity: 0.6 !important;
        }
        
        /* Dropdowns and selects */
        select option {
          background-color: #ffffff !important;
          color: ${colors.text} !important;
        }
        
        /* Sidebar */
        aside, [class*="sidebar"] {
          background-color: rgba(255, 255, 255, 0.85) !important;
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border-right-color: ${colors.cardBorder} !important;
        }
        
        /* Sidebar scrollbar area - White style */
        aside::-webkit-scrollbar, 
        [class*="sidebar"]::-webkit-scrollbar,
        .overflow-y-auto::-webkit-scrollbar,
        [class*="overflow-y"]::-webkit-scrollbar {
          width: 10px !important;
          background: transparent !important;
        }
        
        aside::-webkit-scrollbar-track,
        [class*="sidebar"]::-webkit-scrollbar-track,
        .overflow-y-auto::-webkit-scrollbar-track,
        [class*="overflow-y"]::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.3) !important;
          border-radius: 10px !important;
        }
        
        aside::-webkit-scrollbar-thumb,
        [class*="sidebar"]::-webkit-scrollbar-thumb,
        .overflow-y-auto::-webkit-scrollbar-thumb,
        [class*="overflow-y"]::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.95) !important;
          border-radius: 10px !important;
          border: 2px solid rgba(0, 0, 0, 0.06) !important;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08) !important;
        }
        
        aside::-webkit-scrollbar-thumb:hover,
        [class*="sidebar"]::-webkit-scrollbar-thumb:hover,
        .overflow-y-auto::-webkit-scrollbar-thumb:hover,
        [class*="overflow-y"]::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 1) !important;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12) !important;
        }
        
        aside::-webkit-scrollbar-corner,
        [class*="sidebar"]::-webkit-scrollbar-corner {
          background: transparent !important;
        }
        
        /* Tables */
        table {
          background-color: transparent !important;
        }
        
        thead {
          border-bottom-color: ${colors.cardBorder} !important;
        }
        
        tr {
          border-bottom-color: ${colors.cardBorder} !important;
        }
        
        tr:hover {
          background-color: rgba(0, 122, 255, 0.05) !important;
        }
        
        /* Modals and popovers */
        [role="dialog"], .modal, .popover {
          background-color: rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
        }
        
        /* Scrollbar for light theme - White style */
        ::-webkit-scrollbar {
          width: 10px !important;
          height: 10px !important;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.5) !important;
          border-radius: 10px !important;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.9) !important;
          border-radius: 10px !important;
          border: 2px solid rgba(0, 0, 0, 0.08) !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 1) !important;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.15) !important;
        }
        
        /* Border radius */
        .rounded-lg {
          border-radius: 16px !important;
        }
        
        /* Buttons */
        button, .btn {
          border-radius: 12px !important;
          font-weight: 500 !important;
          transition: all 0.2s ease !important;
        }
        
        button:hover {
          transform: translateY(-1px) !important;
        }
        
        /* Cards hover effect */
        .bg-\\[\\#1a1d2e\\]:hover, .bg-gray-800:hover {
          box-shadow: 0 12px 40px 0 rgba(31, 38, 135, 0.12) !important;
        }
        
        /* Fix dark overlays */
        .bg-black\\/50 {
          background-color: rgba(0, 0, 0, 0.2) !important;
        }
        
        /* Chart tooltips */
        .recharts-tooltip-wrapper {
          backdrop-filter: blur(20px) !important;
        }
        
        /* Text colors for better contrast */
        h1, h2, h3, h4, h5, h6 {
          color: ${colors.text} !important;
        }
        
        /* Success/Error colors */
        .text-red-500 {
          color: ${colors.error} !important;
        }
        
        .text-yellow-500 {
          color: #ff9500 !important;
        }
        
        /* Active states */
        .bg-blue-600\\/20 {
          background-color: rgba(0, 122, 255, 0.12) !important;
        }
        
        .bg-gray-800\\/20, .bg-gray-800\\/30, .bg-gray-800\\/50 {
          background-color: rgba(0, 0, 0, 0.04) !important;
        }
        
        /* Hover states for sidebar */
        .hover\\:bg-gray-800\\/50:hover {
          background-color: rgba(0, 122, 255, 0.08) !important;
        }
      ` : ""}
    `
  }, [theme])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem("app-theme", newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, colors: themes[theme] }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return context
}
