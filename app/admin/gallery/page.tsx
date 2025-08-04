"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Edit, Trash2, ImageIcon, Eye, Upload } from "lucide-react"
import Image from "next/image"
import toast from "react-hot-toast"

interface GalleryItem {
  id: string
  title: string
  description: string
  image: string
  category: string
  eventDate: string
  customerName: string
  isPublished: boolean
  createdAt: string
}

export default function GalleryPage() {
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Dummy gallery data
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([
    {
      id: "1",
      title: "Pernikahan Budi & Sari",
      description: "Paket buffet pernikahan dengan 300 tamu di Gedung Serbaguna",
      image: "/placeholder.svg?height=300&width=400&text=Wedding+Catering",
      category: "Pernikahan",
      eventDate: "2024-01-15",
      customerName: "Budi Santoso",
      isPublished: true,
      createdAt: "2024-01-16",
    },
    {
      id: "2",
      title: "Catering Kantor PT Maju Bersama",
      description: "Catering harian untuk 50 karyawan dengan menu nasi box premium",
      image: "/placeholder.svg?height=300&width=400&text=Office+Catering",
      category: "Kantor",
      eventDate: "2024-01-10",
      customerName: "PT Maju Bersama",
      isPublished: true,
      createdAt: "2024-01-11",
    },
    {
      id: "3",
      title: "Ulang Tahun Anak Maya",
      description: "Paket snack box untuk acara ulang tahun dengan 25 anak-anak",
      image: "/placeholder.svg?height=300&width=400&text=Birthday+Party",
      category: "Ulang Tahun",
      eventDate: "2024-01-08",
      customerName: "Maya Sari",
      isPublished: false,
      createdAt: "2024-01-09",
    },
    {
      id: "4",
      title: "Gathering Perusahaan",
      description: "Buffet outdoor untuk acara gathering perusahaan dengan 100 peserta",
      image: "/placeholder.svg?height=300&width=400&text=Corporate+Event",
      category: "Corporate",
      eventDate: "2024-01-05",
      customerName: "PT Sukses Mandiri",
      isPublished: true,
      createdAt: "2024-01-06",
    },
  ])

  const categories = [...new Set(galleryItems.map((item) => item.category))]

  const filteredItems = galleryItems.filter((item) => {
    return !selectedCategory || item.category === selectedCategory
  })

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    eventDate: "",
    customerName: "",
    isPublished: true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const galleryData: GalleryItem = {
      id: editingItem?.id || Date.now().toString(),
      title: formData.title,
      description: formData.description,
      image: formData.image || "/placeholder.svg?height=300&width=400",
      category: formData.category,
      eventDate: formData.eventDate,
      customerName: formData.customerName,
      isPublished: formData.isPublished,
      createdAt: editingItem?.createdAt || new Date().toISOString().split("T")[0],
    }

    if (editingItem) {
      setGalleryItems(galleryItems.map((item) => (item.id === editingItem.id ? galleryData : item)))
      toast.success("Item galeri berhasil diperbarui!")
    } else {
      setGalleryItems([...galleryItems, galleryData])
      toast.success("Item galeri berhasil ditambahkan!")
    }

    handleCloseForm()
  }

  const handleEdit = (item: GalleryItem) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      description: item.description,
      image: item.image,
      category: item.category,
      eventDate: item.eventDate,
      customerName: item.customerName,
      isPublished: item.isPublished,
    })
    setShowForm(true)
  }

  const handleDelete = (itemId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus item ini?")) {
      setGalleryItems(galleryItems.filter((item) => item.id !== itemId))
      toast.success("Item galeri berhasil dihapus!")
    }
  }

  const handleTogglePublish = (itemId: string) => {
    setGalleryItems(
      galleryItems.map((item) => (item.id === itemId ? { ...item, isPublished: !item.isPublished } : item)),
    )
    const item = galleryItems.find((item) => item.id === itemId)
    toast.success(`Item ${item?.isPublished ? "disembunyikan" : "dipublikasikan"}!`)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingItem(null)
    setFormData({
      title: "",
      description: "",
      image: "",
      category: "",
      eventDate: "",
      customerName: "",
      isPublished: true,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Galeri Acara</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Tambah Foto</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="bg-blue-500 p-3 rounded-lg">
              <ImageIcon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Foto</p>
              <p className="text-2xl font-bold text-gray-900">{galleryItems.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-green-500 p-3 rounded-lg">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Dipublikasi</p>
              <p className="text-2xl font-bold text-gray-900">
                {galleryItems.filter((item) => item.isPublished).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Upload className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Draft</p>
              <p className="text-2xl font-bold text-gray-900">
                {galleryItems.filter((item) => !item.isPublished).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-orange-500 p-3 rounded-lg">
              <ImageIcon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Kategori</p>
              <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and View Toggle */}
      <div className="card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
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
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${viewMode === "grid" ? "bg-orange-100 text-orange-600" : "text-gray-600"}`}
            >
              <ImageIcon className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded ${viewMode === "list" ? "bg-orange-100 text-orange-600" : "text-gray-600"}`}
            >
              <Eye className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Items */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="card">
              <div className="relative">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                {!item.isPublished && (
                  <div className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded-full">
                    Draft
                  </div>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>

              <div className="space-y-1 mb-4 text-sm text-gray-600">
                <div>Kategori: {item.category}</div>
                <div>Pelanggan: {item.customerName}</div>
                <div>Tanggal: {new Date(item.eventDate).toLocaleDateString("id-ID")}</div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="flex-1 btn-secondary flex items-center justify-center space-x-1"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleTogglePublish(item.id)}
                  className={`flex-1 px-3 py-2 rounded text-sm ${
                    item.isPublished
                      ? "bg-gray-600 hover:bg-gray-700 text-white"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  {item.isPublished ? "Sembunyikan" : "Publikasi"}
                </button>
                <button onClick={() => handleDelete(item.id)} className="btn-danger flex items-center justify-center">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="card">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-48 md:h-32">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={200}
                    height={130}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    {!item.isPublished && (
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded-full">Draft</span>
                    )}
                  </div>

                  <p className="text-gray-600 mb-3">{item.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                    <div>Kategori: {item.category}</div>
                    <div>Pelanggan: {item.customerName}</div>
                    <div>Tanggal: {new Date(item.eventDate).toLocaleDateString("id-ID")}</div>
                  </div>

                  <div className="flex space-x-2">
                    <button onClick={() => handleEdit(item)} className="btn-secondary flex items-center space-x-1">
                      <Edit className="h-4 w-4" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleTogglePublish(item.id)}
                      className={`px-3 py-2 rounded text-sm ${
                        item.isPublished
                          ? "bg-gray-600 hover:bg-gray-700 text-white"
                          : "bg-green-600 hover:bg-green-700 text-white"
                      }`}
                    >
                      {item.isPublished ? "Sembunyikan" : "Publikasi"}
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="btn-danger">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada item galeri yang ditemukan.</p>
        </div>
      )}

      {/* Gallery Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">{editingItem ? "Edit Item Galeri" : "Tambah Item Galeri"}</h2>
              <button onClick={handleCloseForm} className="text-gray-500 hover:text-gray-700">
                <Plus className="h-6 w-6 rotate-45" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  required
                  className="input-field"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar</label>
                <input
                  type="url"
                  required
                  className="input-field"
                  placeholder="https://example.com/image.jpg"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                  <select
                    required
                    className="input-field"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="">Pilih Kategori</option>
                    <option value="Pernikahan">Pernikahan</option>
                    <option value="Kantor">Kantor</option>
                    <option value="Ulang Tahun">Ulang Tahun</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Gathering">Gathering</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Acara</label>
                  <input
                    type="date"
                    required
                    className="input-field"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pelanggan</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="isPublished" className="text-sm font-medium text-gray-700">
                  Publikasikan
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={handleCloseForm} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  {editingItem ? "Perbarui" : "Tambah"} Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
