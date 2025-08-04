"use client"

import type React from "react"

import { useState } from "react"
import { useApp } from "../../contexts/AppContext"
import { Plus, Edit, Trash2, Package, Users, Clock } from "lucide-react"
import Image from "next/image"
import toast from "react-hot-toast"

interface CateringPackage {
  id: string
  name: string
  description: string
  pricePerPerson: number
  minOrder: number
  maxOrder: number
  category: string
  image: string
  contents: string[]
  labels: string[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export default function PackagesPage() {
  const { state } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingPackage, setEditingPackage] = useState<CateringPackage | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")

  // Dummy packages data
  const [packages, setPackages] = useState<CateringPackage[]>([
    {
      id: "1",
      name: "Paket Nasi Box Premium",
      description: "Paket nasi box lengkap dengan lauk pilihan dan minuman",
      pricePerPerson: 25000,
      minOrder: 20,
      maxOrder: 500,
      category: "Nasi Box",
      image: "/placeholder.svg?height=300&width=300&text=Nasi+Box+Premium",
      contents: ["Nasi Putih", "Ayam Bakar/Goreng", "Sayur Asem", "Kerupuk", "Sambal", "Air Mineral"],
      labels: ["Terlaris", "Halal"],
      isActive: true,
      createdAt: "2024-01-15",
      updatedAt: "2024-01-15",
    },
    {
      id: "2",
      name: "Paket Buffet Pernikahan",
      description: "Paket buffet lengkap untuk acara pernikahan dengan menu tradisional",
      pricePerPerson: 45000,
      minOrder: 100,
      maxOrder: 1000,
      category: "Buffet",
      image: "/placeholder.svg?height=300&width=300&text=Buffet+Pernikahan",
      contents: ["Nasi Putih", "Rendang", "Ayam Gulai", "Sayur Lodeh", "Kerupuk", "Es Teh/Jeruk"],
      labels: ["Premium", "Tradisional"],
      isActive: true,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-10",
    },
    {
      id: "3",
      name: "Paket Diet Sehat",
      description: "Menu khusus untuk program diet dengan kalori terkontrol",
      pricePerPerson: 35000,
      minOrder: 10,
      maxOrder: 100,
      category: "Diet",
      image: "/placeholder.svg?height=300&width=300&text=Diet+Sehat",
      contents: ["Nasi Merah", "Ayam Rebus", "Sayur Kukus", "Buah Potong", "Air Putih"],
      labels: ["Sehat", "Low Calorie"],
      isActive: true,
      createdAt: "2024-01-12",
      updatedAt: "2024-01-12",
    },
  ])

  const categories = [...new Set(packages.map((p) => p.category))]

  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch =
      pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || pkg.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    pricePerPerson: "",
    minOrder: "",
    maxOrder: "",
    category: "",
    image: "",
    contents: "",
    labels: [] as string[],
    isActive: true,
  })

  const availableLabels = ["Terlaris", "Premium", "Sehat", "Halal", "Tradisional", "Low Calorie", "Vegetarian"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const packageData: CateringPackage = {
      id: editingPackage?.id || Date.now().toString(),
      name: formData.name,
      description: formData.description,
      pricePerPerson: Number.parseInt(formData.pricePerPerson),
      minOrder: Number.parseInt(formData.minOrder),
      maxOrder: Number.parseInt(formData.maxOrder),
      category: formData.category,
      image: formData.image || "/placeholder.svg?height=300&width=300",
      contents: formData.contents.split(",").map((c) => c.trim()),
      labels: formData.labels,
      isActive: formData.isActive,
      createdAt: editingPackage?.createdAt || new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }

    if (editingPackage) {
      setPackages(packages.map((p) => (p.id === editingPackage.id ? packageData : p)))
      toast.success("Paket berhasil diperbarui!")
    } else {
      setPackages([...packages, packageData])
      toast.success("Paket berhasil ditambahkan!")
    }

    handleCloseForm()
  }

  const handleEdit = (pkg: CateringPackage) => {
    setEditingPackage(pkg)
    setFormData({
      name: pkg.name,
      description: pkg.description,
      pricePerPerson: pkg.pricePerPerson.toString(),
      minOrder: pkg.minOrder.toString(),
      maxOrder: pkg.maxOrder.toString(),
      category: pkg.category,
      image: pkg.image,
      contents: pkg.contents.join(", "),
      labels: pkg.labels,
      isActive: pkg.isActive,
    })
    setShowForm(true)
  }

  const handleDelete = (packageId: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus paket ini?")) {
      setPackages(packages.filter((p) => p.id !== packageId))
      toast.success("Paket berhasil dihapus!")
    }
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingPackage(null)
    setFormData({
      name: "",
      description: "",
      pricePerPerson: "",
      minOrder: "",
      maxOrder: "",
      category: "",
      image: "",
      contents: "",
      labels: [],
      isActive: true,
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Paket Catering</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Tambah Paket</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Cari paket..."
              className="input-field pl-4"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="relative">
            <select
              className="input-field pr-8"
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

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPackages.map((pkg) => (
          <div key={pkg.id} className="card">
            <div className="relative">
              <Image
                src={pkg.image || "/placeholder.svg"}
                alt={pkg.name}
                width={300}
                height={200}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="absolute top-2 right-2 flex space-x-1">
                {pkg.labels.map((label, index) => (
                  <span
                    key={index}
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      label === "Premium"
                        ? "bg-purple-100 text-purple-800"
                        : label === "Terlaris"
                          ? "bg-green-100 text-green-800"
                          : label === "Sehat"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
              {!pkg.isActive && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                  <span className="text-white font-semibold">Tidak Aktif</span>
                </div>
              )}
            </div>

            <h3 className="font-semibold text-lg mb-2">{pkg.name}</h3>
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">{pkg.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Package className="h-4 w-4 mr-2" />
                <span>Rp {pkg.pricePerPerson.toLocaleString("id-ID")}/orang</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-4 w-4 mr-2" />
                <span>
                  Min: {pkg.minOrder} - Max: {pkg.maxOrder} orang
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                <span>Kategori: {pkg.category}</span>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">Isi Paket:</p>
              <div className="flex flex-wrap gap-1">
                {pkg.contents.slice(0, 3).map((content, index) => (
                  <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                    {content}
                  </span>
                ))}
                {pkg.contents.length > 3 && (
                  <span className="text-xs text-gray-500">+{pkg.contents.length - 3} lainnya</span>
                )}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleEdit(pkg)}
                className="flex-1 btn-secondary flex items-center justify-center space-x-1"
              >
                <Edit className="h-4 w-4" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => handleDelete(pkg.id)}
                className="flex-1 btn-danger flex items-center justify-center space-x-1"
              >
                <Trash2 className="h-4 w-4" />
                <span>Hapus</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPackages.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada paket yang ditemukan.</p>
        </div>
      )}

      {/* Package Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">{editingPackage ? "Edit Paket" : "Tambah Paket Baru"}</h2>
              <button onClick={handleCloseForm} className="text-gray-500 hover:text-gray-700">
                <Plus className="h-6 w-6 rotate-45" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Paket</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Harga per Orang (Rp)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    className="input-field"
                    value={formData.pricePerPerson}
                    onChange={(e) => setFormData({ ...formData, pricePerPerson: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Order</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="input-field"
                    value={formData.minOrder}
                    onChange={(e) => setFormData({ ...formData, minOrder: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Order</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="input-field"
                    value={formData.maxOrder}
                    onChange={(e) => setFormData({ ...formData, maxOrder: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <select
                  required
                  className="input-field"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="">Pilih Kategori</option>
                  <option value="Nasi Box">Nasi Box</option>
                  <option value="Buffet">Buffet</option>
                  <option value="Diet">Diet</option>
                  <option value="Snack Box">Snack Box</option>
                  <option value="Traditional">Traditional</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL Gambar</label>
                <input
                  type="url"
                  className="input-field"
                  placeholder="https://example.com/image.jpg"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Isi Paket (pisahkan dengan koma)</label>
                <textarea
                  rows={3}
                  required
                  className="input-field"
                  placeholder="Nasi Putih, Ayam Bakar, Sayur Asem, Kerupuk"
                  value={formData.contents}
                  onChange={(e) => setFormData({ ...formData, contents: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Label Paket</label>
                <div className="flex flex-wrap gap-2">
                  {availableLabels.map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => handleLabelToggle(label)}
                      className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                        formData.labels.includes(label)
                          ? "bg-orange-100 text-orange-800 border-orange-300"
                          : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                  Paket Aktif
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={handleCloseForm} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  {editingPackage ? "Perbarui" : "Tambah"} Paket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
