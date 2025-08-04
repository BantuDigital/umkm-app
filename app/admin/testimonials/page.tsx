"use client"

import { useState } from "react"
import { Star, Eye, Trash2, MessageSquare } from "lucide-react"
import Image from "next/image"
import toast from "react-hot-toast"

interface Testimonial {
  id: string
  customerName: string
  customerEmail: string
  customerPhone: string
  eventType: string
  rating: number
  comment: string
  images?: string[]
  isApproved: boolean
  isPublished: boolean
  createdAt: string
  orderId: string
}

export default function TestimonialsPage() {
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)
  const [filter, setFilter] = useState<"all" | "approved" | "pending">("all")

  // Dummy testimonials data
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: "1",
      customerName: "Ibu Sarah",
      customerEmail: "sarah@email.com",
      customerPhone: "081234567890",
      eventType: "Pernikahan",
      rating: 5,
      comment:
        "Pelayanan catering yang luar biasa! Makanan sangat lezat dan presentasi yang menarik. Semua tamu memuji kelezatan hidangan yang disajikan. Tim juga sangat profesional dan tepat waktu. Highly recommended!",
      images: ["/placeholder.svg?height=200&width=300&text=Wedding+Photo+1"],
      isApproved: true,
      isPublished: true,
      createdAt: "2024-01-15",
      orderId: "ORD-001",
    },
    {
      id: "2",
      customerName: "PT. Maju Bersama",
      customerEmail: "hr@majubersama.com",
      customerPhone: "081234567891",
      eventType: "Catering Kantor",
      rating: 5,
      comment:
        "Sudah 2 tahun berlangganan untuk catering harian kantor. Menu bervariasi dan selalu fresh. Karyawan sangat puas dengan kualitas makanan. Pengiriman selalu tepat waktu.",
      isApproved: true,
      isPublished: true,
      createdAt: "2024-01-12",
      orderId: "ORD-002",
    },
    {
      id: "3",
      customerName: "Bapak Andi",
      customerEmail: "andi@email.com",
      customerPhone: "081234567892",
      eventType: "Ulang Tahun",
      rating: 4,
      comment:
        "Acara ulang tahun anak saya jadi meriah berkat catering yang lezat. Anak-anak sangat suka dengan menu yang disediakan. Hanya saja pengiriman sedikit terlambat.",
      isApproved: false,
      isPublished: false,
      createdAt: "2024-01-10",
      orderId: "ORD-003",
    },
    {
      id: "4",
      customerName: "Ibu Maya",
      customerEmail: "maya@email.com",
      customerPhone: "081234567893",
      eventType: "Gathering",
      rating: 5,
      comment: "Makanan enak, pelayanan ramah, harga terjangkau. Pasti akan pesan lagi untuk acara berikutnya!",
      isApproved: false,
      isPublished: false,
      createdAt: "2024-01-08",
      orderId: "ORD-004",
    },
  ])

  const filteredTestimonials = testimonials.filter((testimonial) => {
    if (filter === "approved") return testimonial.isApproved
    if (filter === "pending") return !testimonial.isApproved
    return true
  })

  const handleApprove = (id: string) => {
    setTestimonials(testimonials.map((t) => (t.id === id ? { ...t, isApproved: true, isPublished: true } : t)))
    toast.success("Testimoni berhasil disetujui!")
  }

  const handleReject = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menolak testimoni ini?")) {
      setTestimonials(testimonials.filter((t) => t.id !== id))
      toast.success("Testimoni berhasil ditolak!")
    }
  }

  const handleTogglePublish = (id: string) => {
    setTestimonials(testimonials.map((t) => (t.id === id ? { ...t, isPublished: !t.isPublished } : t)))
    const testimonial = testimonials.find((t) => t.id === id)
    toast.success(`Testimoni ${testimonial?.isPublished ? "disembunyikan" : "dipublikasikan"}!`)
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  const getAverageRating = () => {
    const approvedTestimonials = testimonials.filter((t) => t.isApproved)
    if (approvedTestimonials.length === 0) return 0
    const total = approvedTestimonials.reduce((sum, t) => sum + t.rating, 0)
    return (total / approvedTestimonials.length).toFixed(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Testimoni Pelanggan</h1>
          <p className="text-gray-600">Kelola ulasan dan testimoni dari pelanggan</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-orange-600">{getAverageRating()}</div>
          <div className="flex items-center">
            {renderStars(Math.round(Number.parseFloat(getAverageRating())))}
            <span className="ml-2 text-sm text-gray-600">
              ({testimonials.filter((t) => t.isApproved).length} ulasan)
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="bg-blue-500 p-3 rounded-lg">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Testimoni</p>
              <p className="text-2xl font-bold text-gray-900">{testimonials.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-green-500 p-3 rounded-lg">
              <Star className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Disetujui</p>
              <p className="text-2xl font-bold text-gray-900">{testimonials.filter((t) => t.isApproved).length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-yellow-500 p-3 rounded-lg">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Menunggu</p>
              <p className="text-2xl font-bold text-gray-900">{testimonials.filter((t) => !t.isApproved).length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Star className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Rating Rata-rata</p>
              <p className="text-2xl font-bold text-gray-900">{getAverageRating()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="card">
        <div className="flex space-x-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg ${
              filter === "all" ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Semua ({testimonials.length})
          </button>
          <button
            onClick={() => setFilter("approved")}
            className={`px-4 py-2 rounded-lg ${
              filter === "approved" ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Disetujui ({testimonials.filter((t) => t.isApproved).length})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-lg ${
              filter === "pending" ? "bg-orange-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Menunggu ({testimonials.filter((t) => !t.isApproved).length})
          </button>
        </div>
      </div>

      {/* Testimonials List */}
      <div className="space-y-4">
        {filteredTestimonials.map((testimonial) => (
          <div key={testimonial.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 font-semibold">
                    {testimonial.customerName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{testimonial.customerName}</h3>
                  <p className="text-sm text-gray-600">{testimonial.eventType}</p>
                  <p className="text-xs text-gray-500">Order ID: {testimonial.orderId}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center">{renderStars(testimonial.rating)}</div>
                <span className="text-sm text-gray-600">({testimonial.rating}/5)</span>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{testimonial.comment}</p>

            {testimonial.images && testimonial.images.length > 0 && (
              <div className="flex space-x-2 mb-4">
                {testimonial.images.map((image, index) => (
                  <Image
                    key={index}
                    src={image || "/placeholder.svg"}
                    alt={`Testimoni ${testimonial.customerName} ${index + 1}`}
                    width={100}
                    height={80}
                    className="rounded-lg object-cover"
                  />
                ))}
              </div>
            )}

            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">
                  {new Date(testimonial.createdAt).toLocaleDateString("id-ID")}
                </span>
                <div className="flex space-x-2">
                  {testimonial.isApproved && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Disetujui</span>
                  )}
                  {testimonial.isPublished && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Dipublikasi</span>
                  )}
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedTestimonial(testimonial)}
                  className="btn-secondary flex items-center space-x-1"
                >
                  <Eye className="h-4 w-4" />
                  <span>Detail</span>
                </button>

                {!testimonial.isApproved ? (
                  <>
                    <button
                      onClick={() => handleApprove(testimonial.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                    >
                      Setujui
                    </button>
                    <button
                      onClick={() => handleReject(testimonial.id)}
                      className="btn-danger flex items-center space-x-1"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Tolak</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleTogglePublish(testimonial.id)}
                    className={`px-3 py-1 rounded text-sm ${
                      testimonial.isPublished
                        ? "bg-gray-600 hover:bg-gray-700 text-white"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                    }`}
                  >
                    {testimonial.isPublished ? "Sembunyikan" : "Publikasikan"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTestimonials.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada testimoni yang ditemukan.</p>
        </div>
      )}

      {/* Testimonial Detail Modal */}
      {selectedTestimonial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Detail Testimoni</h2>
                <button onClick={() => setSelectedTestimonial(null)} className="text-gray-500 hover:text-gray-700">
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-semibold text-xl">
                      {selectedTestimonial.customerName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{selectedTestimonial.customerName}</h3>
                    <p className="text-gray-600">{selectedTestimonial.eventType}</p>
                    <div className="flex items-center mt-1">{renderStars(selectedTestimonial.rating)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Email:</span> {selectedTestimonial.customerEmail}
                  </div>
                  <div>
                    <span className="font-medium">Telepon:</span> {selectedTestimonial.customerPhone}
                  </div>
                  <div>
                    <span className="font-medium">Order ID:</span> {selectedTestimonial.orderId}
                  </div>
                  <div>
                    <span className="font-medium">Tanggal:</span>{" "}
                    {new Date(selectedTestimonial.createdAt).toLocaleDateString("id-ID")}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Komentar:</h4>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedTestimonial.comment}</p>
                </div>

                {selectedTestimonial.images && selectedTestimonial.images.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Foto:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedTestimonial.images.map((image, index) => (
                        <Image
                          key={index}
                          src={image || "/placeholder.svg"}
                          alt={`Testimoni ${selectedTestimonial.customerName} ${index + 1}`}
                          width={200}
                          height={150}
                          className="rounded-lg object-cover"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-end space-x-3 pt-4">
                  {!selectedTestimonial.isApproved ? (
                    <>
                      <button
                        onClick={() => {
                          handleApprove(selectedTestimonial.id)
                          setSelectedTestimonial(null)
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                      >
                        Setujui
                      </button>
                      <button
                        onClick={() => {
                          handleReject(selectedTestimonial.id)
                          setSelectedTestimonial(null)
                        }}
                        className="btn-danger"
                      >
                        Tolak
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        handleTogglePublish(selectedTestimonial.id)
                        setSelectedTestimonial(null)
                      }}
                      className={`px-4 py-2 rounded-lg ${
                        selectedTestimonial.isPublished
                          ? "bg-gray-600 hover:bg-gray-700 text-white"
                          : "bg-blue-600 hover:bg-blue-700 text-white"
                      }`}
                    >
                      {selectedTestimonial.isPublished ? "Sembunyikan" : "Publikasikan"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
