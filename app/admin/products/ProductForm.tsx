"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useApp } from "../../contexts/AppContext"
import { X } from "lucide-react"
import toast from "react-hot-toast"

interface ProductFormProps {
  product?: any
  onClose: () => void
}

export default function ProductForm({ product, onClose }: ProductFormProps) {
  const { dispatch } = useApp()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    variants: "",
    labels: [] as string[],
  })

  const availableLabels = ["Promo", "Terlaris", "Produk Baru", "Premium", "Organik"]

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        image: product.image,
        variants: product.variants?.join(", ") || "",
        labels: product.labels || [],
      })
    }
  }, [product])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const productData = {
      id: product?.id || Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: Number.parseFloat(formData.price),
      stock: Number.parseInt(formData.stock),
      category: formData.category,
      image: formData.image || "/placeholder.svg?height=300&width=300",
      images: [formData.image || "/placeholder.svg?height=300&width=300"],
      variants: formData.variants ? formData.variants.split(",").map((v) => v.trim()) : [],
      labels: formData.labels,
      createdAt: product?.createdAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }

    if (product) {
      dispatch({ type: "UPDATE_PRODUCT", payload: productData })
      toast.success("Produk berhasil diperbarui!")
    } else {
      dispatch({ type: "ADD_PRODUCT", payload: productData })
      toast.success("Produk berhasil ditambahkan!")
    }

    onClose()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLabelToggle = (label: string) => {
    setFormData({
      ...formData,
      labels: formData.labels.includes(label)
        ? formData.labels.filter((l) => l !== label)
        : [...formData.labels, label],
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold">{product ? "Edit Produk" : "Tambah Produk Baru"}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk</label>
            <input
              type="text"
              name="name"
              required
              className="input-field"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              name="description"
              rows={3}
              required
              className="input-field"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
              <input
                type="number"
                name="price"
                required
                min="0"
                className="input-field"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stok</label>
              <input
                type="number"
                name="stock"
                required
                min="0"
                className="input-field"
                value={formData.stock}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select name="category" required className="input-field" value={formData.category} onChange={handleChange}>
              <option value="">Pilih Kategori</option>
              <option value="Makanan">Makanan</option>
              <option value="Minuman">Minuman</option>
              <option value="Fashion">Fashion</option>
              <option value="Kesehatan">Kesehatan</option>
              <option value="Elektronik">Elektronik</option>
              <option value="Kerajinan">Kerajinan</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar</label>
            <input
              type="url"
              name="image"
              className="input-field"
              placeholder="https://example.com/image.jpg"
              value={formData.image}
              onChange={handleChange}
            />
            <p className="text-xs text-gray-500 mt-1">Kosongkan untuk menggunakan gambar placeholder</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Varian (pisahkan dengan koma)</label>
            <input
              type="text"
              name="variants"
              className="input-field"
              placeholder="S, M, L, XL"
              value={formData.variants}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Label Produk</label>
            <div className="flex flex-wrap gap-2">
              {availableLabels.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleLabelToggle(label)}
                  className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                    formData.labels.includes(label)
                      ? "bg-blue-100 text-blue-800 border-blue-300"
                      : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="btn-secondary">
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {product ? "Perbarui" : "Tambah"} Produk
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
