"use client"

import { useState } from "react"
import { useApp } from "../contexts/AppContext"
import { Search, Grid, List, ChefHat, Share2, ShoppingCart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import toast from "react-hot-toast"

export default function CatalogPage() {
  const { state, dispatch } = useApp()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("name")

  const categories = [...new Set(state.products.map((p) => p.category))]

  const filteredProducts = state.products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const addToCart = (productId: string) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { productId, quantity: 1 },
    })
    toast.success("Produk ditambahkan ke keranjang!")
  }

  const shareToWhatsApp = (product: any) => {
    const message = `Lihat produk ini: ${product.name} - Rp ${product.price.toLocaleString("id-ID")} \n${product.description}`
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link className="flex gap-2 items-center" href="/">
                <ChefHat className="h-6 w-6 text-orange-500" />
                <span className="font-semibold text-xl">Delicious Catering</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="relative">
                <ShoppingCart className="h-6 w-6 text-gray-600" />
                {state.cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {state.cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50"
              >
                Login Admin
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Cari produk..."
                className="input-field pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <select
                className="input-field"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Semua Kategori</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select className="input-field" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="name">Urutkan: Nama</option>
                <option value="price-low">Harga: Rendah ke Tinggi</option>
                <option value="price-high">Harga: Tinggi ke Rendah</option>
              </select>

              <div className="flex border rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 ${viewMode === "grid" ? "bg-orange-100 text-orange-600" : "text-gray-600"}`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 ${viewMode === "list" ? "bg-orange-100 text-orange-600" : "text-gray-600"}`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <Link href={`/catalog/${product.id}`}>
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover"
                    />
                  </Link>
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    {product.labels.map((label, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          label === "Promo"
                            ? "bg-red-100 text-red-800"
                            : label === "Terlaris"
                              ? "bg-green-100 text-green-800"
                              : label === "Produk Baru"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4">
                  <Link href={`/catalog/${product.id}`}>
                    <h3 className="font-semibold text-lg mb-2 hover:text-orange-600">{product.name}</h3>
                  </Link>
                  <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                  <p className="text-xl font-bold text-orange-600 mb-3">Rp {product.price.toLocaleString("id-ID")}</p>
                  <p className="text-sm text-gray-500 mb-4">Stok: {product.stock}</p>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => addToCart(product.id)}
                      className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50 text-sm"
                      disabled={product.stock === 0}
                    >
                      {product.stock === 0 ? "Stok Habis" : "Tambah ke Keranjang"}
                    </button>
                    <button onClick={() => shareToWhatsApp(product)} className="btn-secondary p-2">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm p-6 flex flex-col md:flex-row gap-6">
                <div className="relative md:w-48 md:h-48">
                  <Link href={`/catalog/${product.id}`}>
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={200}
                      height={200}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </Link>
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    {product.labels.map((label, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          label === "Promo"
                            ? "bg-red-100 text-red-800"
                            : label === "Terlaris"
                              ? "bg-green-100 text-green-800"
                              : label === "Produk Baru"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <Link href={`/catalog/${product.id}`}>
                    <h3 className="font-semibold text-xl mb-2 hover:text-orange-600">{product.name}</h3>
                  </Link>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <p className="text-2xl font-bold text-orange-600 mb-2">Rp {product.price.toLocaleString("id-ID")}</p>
                  <p className="text-sm text-gray-500 mb-4">
                    Kategori: {product.category} | Stok: {product.stock}
                  </p>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => addToCart(product.id)}
                      className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50"
                      disabled={product.stock === 0}
                    >
                      {product.stock === 0 ? "Stok Habis" : "Tambah ke Keranjang"}
                    </button>
                    <button
                      onClick={() => shareToWhatsApp(product)}
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Tidak ada produk yang ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  )
}
