"use client"

import { useApp } from "../contexts/AppContext"
import { Package, ShoppingCart, TrendingUp, Users } from "lucide-react"

export default function AdminDashboard() {
  const { state } = useApp()

  const stats = [
    {
      title: "Total Produk",
      value: state.products.length,
      icon: Package,
      color: "bg-blue-500",
    },
    {
      title: "Pesanan Pending",
      value: state.orders.filter((order) => order.status === "pending").length,
      icon: ShoppingCart,
      color: "bg-yellow-500",
    },
    {
      title: "Pesanan Selesai",
      value: state.orders.filter((order) => order.status === "completed").length,
      icon: TrendingUp,
      color: "bg-green-500",
    },
    {
      title: "Stok Rendah",
      value: state.products.filter((product) => product.stock < 10).length,
      icon: Users,
      color: "bg-red-500",
    },
  ]

  const recentOrders = state.orders.slice(0, 5)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Selamat datang, {state.user?.name}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Pesanan Terbaru</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID Pesanan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pelanggan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Rp {order.total.toLocaleString("id-ID")}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        order.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : order.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : order.status === "processing"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-red-100 text-red-800"
                      }`}
                    >
                      {order.status === "completed"
                        ? "Selesai"
                        : order.status === "pending"
                          ? "Pending"
                          : order.status === "processing"
                            ? "Diproses"
                            : "Dibatalkan"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Alert */}
      {state.products.filter((product) => product.stock < 10).length > 0 && (
        <div className="card border-l-4 border-red-500">
          <h2 className="text-lg font-semibold mb-4 text-red-700">Peringatan Stok Rendah</h2>
          <div className="space-y-2">
            {state.products
              .filter((product) => product.stock < 10)
              .map((product) => (
                <div key={product.id} className="flex justify-between items-center">
                  <span className="text-sm">{product.name}</span>
                  <span className="text-sm font-semibold text-red-600">Stok: {product.stock}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
