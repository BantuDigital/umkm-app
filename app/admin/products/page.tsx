"use client"

import { useState } from "react"
import { useApp } from "../../contexts/AppContext"
import { Plus, Edit, Trash2, Search, Filter } from "lucide-react"
import Image from "next/image"
import ProductForm from "./ProductForm"
import toast from "react-hot-toast"

export default function ProductsPage() {
  const { state, dispatch } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  const categories = [...new Set(state.products.map((p) => p.category))]

  const filteredProducts = state.products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleDelete = (productId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      dispatch({ type: "DELETE_PRODUCT", payload: productId })
      toast.success("Produk berhasil dihapus!")
    }
  }

  const handleEdit = (product: any) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Produk</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Tambah Produk</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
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
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              className="input-field pl-10 pr-8"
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
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <div className="relative">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={300}
                height={200}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="absolute top-2 right-2 flex space-x-1">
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

            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
            <p className="text-xl font-bold text-blue-600 mb-2">Rp {product.price.toLocaleString("id-ID")}</p>
            <p className="text-sm text-gray-500 mb-4">
              Stok: {product.stock} | Kategori: {product.category}
            </p>

            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(product)}
                className="flex-1 btn-secondary flex items-center justify-center space-x-1"
              >
                <Edit className="h-4 w-4" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className="flex-1 btn-danger flex items-center justify-center space-x-1"
              >
                <Trash2 className="h-4 w-4" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Tidak ada produk yang ditemukan.</p>
        </div>
      )}

      {/* Product Form Modal */}
      {showForm && <ProductForm product={editingProduct} onClose={handleCloseForm} />}
    </div>
  )
}
