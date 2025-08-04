"use client"

import type React from "react"

import { useState } from "react"
import { useApp } from "../contexts/AppContext"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from "lucide-react"
import Image from "next/image"
import toast from "react-hot-toast"

export default function CartPage() {
  const { state, dispatch } = useApp()
  const router = useRouter()
  const [showCheckout, setShowCheckout] = useState(false)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
  })

  const cartItems = state.cart
    .map((item) => ({
      ...item,
      product: state.products.find((p) => p.id === item.productId)!,
    }))
    .filter((item) => item.product)

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      dispatch({ type: "REMOVE_FROM_CART", payload: productId })
      toast.success("Produk dihapus dari keranjang!")
    } else {
      dispatch({ type: "UPDATE_CART_ITEM", payload: { productId, quantity: newQuantity } })
    }
  }

  const removeFromCart = (productId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: productId })
    toast.success("Produk dihapus dari keranjang!")
  }

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()

    const order = {
      id: Date.now().toString(),
      items: cartItems,
      total,
      status: "pending" as const,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      customerAddress: customerInfo.address,
      createdAt: new Date().toISOString(),
    }

    dispatch({ type: "ADD_ORDER", payload: order })
    dispatch({ type: "CLEAR_CART" })

    toast.success("Pesanan berhasil dibuat!")
    router.push("/catalog")
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <button
                onClick={() => router.push("/catalog")}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Kembali ke Katalog</span>
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Keranjang Kosong</h1>
            <p className="text-gray-600 mb-8">Belum ada produk yang ditambahkan ke keranjang</p>
            <button onClick={() => router.push("/catalog")} className="btn-primary">
              Mulai Belanja
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => router.push("/catalog")}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Kembali ke Katalog</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900">Keranjang Belanja</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full sm:w-32 h-32 relative">
                    <Image
                      src={item.product.image || "/placeholder.svg"}
                      alt={item.product.name}
                      fill
                      style={{ objectFit: "cover" }}
                      className="rounded-lg"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{item.product.name}</h3>
                    {item.variant && <p className="text-sm text-gray-600 mb-1">Varian: {item.variant}</p>}
                    <p className="text-xl font-bold text-orange-600 mb-2">
                      Rp {item.product.price.toLocaleString("id-ID")}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-2 py-1 border border-gray-300 rounded min-w-[40px] text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="p-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-sm p-6 h-fit">
            <h2 className="text-lg font-semibold mb-4">Ringkasan Pesanan</h2>

            <div className="space-y-2 mb-4">
              {cartItems.map((item) => (
                <div key={`${item.productId}-${item.variant}`} className="flex justify-between text-sm">
                  <span>
                    {item.product.name} x{item.quantity}
                  </span>
                  <span>Rp {(item.product.price * item.quantity).toLocaleString("id-ID")}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-orange-600">Rp {total.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <button onClick={() => setShowCheckout(true)} className="btn-primary w-full">
              Lanjut ke Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Informasi Pengiriman</h2>

              <form onSubmit={handleCheckout} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon</label>
                  <input
                    type="tel"
                    required
                    className="input-field"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Lengkap</label>
                  <textarea
                    required
                    rows={3}
                    className="input-field"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  />
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between font-bold text-lg mb-4">
                    <span>Total Pembayaran:</span>
                    <span className="text-orange-600">Rp {total.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button type="button" onClick={() => setShowCheckout(false)} className="flex-1 btn-secondary">
                    Batal
                  </button>
                  <button type="submit" className="flex-1 btn-primary">
                    Buat Pesanan
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
