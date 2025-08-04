"use client"

import { useState } from "react"
import { useApp } from "../../contexts/AppContext"
import { Calendar, Clock, User, Package } from "lucide-react"

interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  customerName: string
  customerPhone: string
  address: string
  packageName: string
  guestCount: number
  status: "confirmed" | "pending" | "completed" | "cancelled"
  specialRequests?: string
}

export default function CalendarPage() {
  const { state } = useApp()
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month")

  // Dummy calendar events
  const [events] = useState<CalendarEvent[]>([
    {
      id: "1",
      title: "Catering Pernikahan - Budi & Sari",
      date: "2024-01-20",
      time: "10:00",
      customerName: "Budi Santoso",
      customerPhone: "081234567890",
      address: "Gedung Serbaguna, Jl. Merdeka No. 123",
      packageName: "Paket Buffet Pernikahan",
      guestCount: 300,
      status: "confirmed",
      specialRequests: "Vegetarian option untuk 20 orang",
    },
    {
      id: "2",
      title: "Catering Kantor - PT Maju Bersama",
      date: "2024-01-21",
      time: "12:00",
      customerName: "HR Manager",
      customerPhone: "081234567891",
      address: "PT Maju Bersama, Jl. Sudirman No. 456",
      packageName: "Paket Nasi Box Premium",
      guestCount: 50,
      status: "confirmed",
    },
    {
      id: "3",
      title: "Catering Ulang Tahun - Maya",
      date: "2024-01-22",
      time: "15:00",
      customerName: "Maya Sari",
      customerPhone: "081234567892",
      address: "Rumah Pribadi, Jl. Kemang No. 789",
      packageName: "Paket Snack Box",
      guestCount: 25,
      status: "pending",
      specialRequests: "Tanpa makanan pedas",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Dikonfirmasi"
      case "pending":
        return "Menunggu"
      case "completed":
        return "Selesai"
      case "cancelled":
        return "Dibatalkan"
      default:
        return status
    }
  }

  const filteredEvents = events.filter((event) => {
    if (viewMode === "day") {
      return event.date === selectedDate
    }
    // For month and week view, show all events for now
    return true
  })

  const generateCalendarDays = () => {
    const year = new Date(selectedDate).getFullYear()
    const month = new Date(selectedDate).getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      const dayEvents = events.filter((event) => event.date === dateStr)
      days.push({ day, date: dateStr, events: dayEvents })
    }

    return days
  }

  const calendarDays = generateCalendarDays()
  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Kalender Pesanan</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setViewMode("month")}
            className={`px-4 py-2 rounded-lg ${
              viewMode === "month" ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Bulan
          </button>
          <button
            onClick={() => setViewMode("week")}
            className={`px-4 py-2 rounded-lg ${
              viewMode === "week" ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Minggu
          </button>
          <button
            onClick={() => setViewMode("day")}
            className={`px-4 py-2 rounded-lg ${
              viewMode === "day" ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Hari
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">
                {monthNames[new Date(selectedDate).getMonth()]} {new Date(selectedDate).getFullYear()}
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    const date = new Date(selectedDate)
                    date.setMonth(date.getMonth() - 1)
                    setSelectedDate(date.toISOString().split("T")[0])
                  }}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  ←
                </button>
                <button
                  onClick={() => {
                    const date = new Date(selectedDate)
                    date.setMonth(date.getMonth() + 1)
                    setSelectedDate(date.toISOString().split("T")[0])
                  }}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  →
                </button>
              </div>
            </div>

            {viewMode === "month" && (
              <div className="grid grid-cols-7 gap-1">
                {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day) => (
                  <div key={day} className="p-2 text-center font-semibold text-gray-600 bg-gray-50">
                    {day}
                  </div>
                ))}
                {calendarDays.map((day, index) => (
                  <div
                    key={index}
                    className={`min-h-[100px] p-2 border border-gray-200 ${
                      day ? "bg-white hover:bg-gray-50 cursor-pointer" : "bg-gray-100"
                    }`}
                    onClick={() => day && setSelectedDate(day.date)}
                  >
                    {day && (
                      <>
                        <div className="font-semibold text-sm mb-1">{day.day}</div>
                        <div className="space-y-1">
                          {day.events.slice(0, 2).map((event) => (
                            <div key={event.id} className="text-xs p-1 bg-orange-100 text-orange-800 rounded truncate">
                              {event.time} - {event.title.split(" - ")[1] || event.title}
                            </div>
                          ))}
                          {day.events.length > 2 && (
                            <div className="text-xs text-gray-500">+{day.events.length - 2} lainnya</div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}

            {viewMode === "day" && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="h-5 w-5 text-orange-600" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="input-field"
                  />
                </div>
                {filteredEvents.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">Tidak ada pesanan pada tanggal ini</div>
                ) : (
                  <div className="space-y-3">
                    {filteredEvents.map((event) => (
                      <div key={event.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold">{event.title}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(event.status)}`}>
                            {getStatusText(event.status)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            {event.time}
                          </div>
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            {event.customerName}
                          </div>
                          <div className="flex items-center">
                            <Package className="h-4 w-4 mr-2" />
                            {event.packageName}
                          </div>
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-2" />
                            {event.guestCount} orang
                          </div>
                        </div>
                        {event.specialRequests && (
                          <div className="mt-2 text-sm text-gray-600">
                            <strong>Permintaan Khusus:</strong> {event.specialRequests}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Event Details Sidebar */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Pesanan Hari Ini</h3>
            <div className="space-y-3">
              {events
                .filter((event) => event.date === new Date().toISOString().split("T")[0])
                .map((event) => (
                  <div key={event.id} className="border-l-4 border-orange-500 pl-3 py-2">
                    <div className="font-medium text-sm">{event.title}</div>
                    <div className="text-xs text-gray-600">{event.time}</div>
                    <div className="text-xs text-gray-600">{event.guestCount} orang</div>
                  </div>
                ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-4">Statistik Bulan Ini</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Pesanan</span>
                <span className="font-semibold">{events.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Dikonfirmasi</span>
                <span className="font-semibold text-green-600">
                  {events.filter((e) => e.status === "confirmed").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Menunggu</span>
                <span className="font-semibold text-yellow-600">
                  {events.filter((e) => e.status === "pending").length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Tamu</span>
                <span className="font-semibold">{events.reduce((sum, e) => sum + e.guestCount, 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
