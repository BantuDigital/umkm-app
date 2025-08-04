"use client"

import type React from "react"

import { useApp } from "../contexts/AppContext"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Home,
  Package,
  ShoppingCart,
  BarChart3,
  Users,
  Bell,
  LogOut,
  Menu,
  X,
  Calendar,
  MessageSquare,
  Gift,
  ImageIcon,
} from "lucide-react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { state, dispatch } = useApp()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!state.user) {
      router.push("/login")
    }
  }, [state.user, router])

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" })
    router.push("/login")
  }

  const clearNotification = (index: number) => {
    dispatch({ type: "REMOVE_NOTIFICATION", payload: index })
  }

  if (!state.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  const menuItems = [
    { href: "/admin", icon: Home, label: "Dashboard" },
    { href: "/admin/packages", icon: Package, label: "Paket Catering" },
    { href: "/admin/products", icon: Gift, label: "Menu Individual" },
    { href: "/admin/orders", icon: ShoppingCart, label: "Pesanan" },
    { href: "/admin/calendar", icon: Calendar, label: "Kalender" },
    { href: "/admin/testimonials", icon: MessageSquare, label: "Testimoni" },
    { href: "/admin/gallery", icon: ImageIcon, label: "Galeri" },
    { href: "/admin/reports", icon: BarChart3, label: "Laporan" },
    ...(state.user.role === "admin" ? [{ href: "/admin/users", icon: Users, label: "Pengguna" }] : []),
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:inset-0 lg:flex lg:flex-col
      `}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200 bg-white">
          <h1 className="text-xl font-bold text-gray-800">Catering Admin</h1>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md hover:bg-gray-100">
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200 group"
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="h-5 w-5 mr-3 text-gray-500 group-hover:text-orange-600" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-orange-600">{state.user.name.charAt(0).toUpperCase()}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{state.user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{state.user.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-6 lg:px-8">
          <div className="flex items-center">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-md hover:bg-gray-100">
              <Menu className="h-6 w-6 text-gray-600" />
            </button>
            <h2 className="ml-2 lg:ml-0 text-lg font-semibold text-gray-900">Dashboard</h2>
          </div>

          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative">
              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <Bell className="h-6 w-6" />
                {state.notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {state.notifications.length}
                  </span>
                )}
              </button>

              {state.notifications.length > 0 && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Notifikasi</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {state.notifications.map((notification, index) => (
                        <div key={index} className="flex justify-between items-start py-2 px-3 bg-gray-50 rounded-lg">
                          <span className="text-sm text-gray-700 flex-1">{notification}</span>
                          <button
                            onClick={() => clearNotification(index)}
                            className="ml-2 text-gray-400 hover:text-red-600"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}
