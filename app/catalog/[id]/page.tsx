"use client"

import { useState } from "react"
import { useApp } from "../../contexts/AppContext"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, ShoppingCart, Share2, Plus, Minus } from "lucide-react"
import Image from "next/image"
import toast from "react-hot-toast"

export default function ProductDetailPage() {
  const { state, dispatch } = useApp()
  const params = useParams()
  const router = useRouter()
  const [selectedVariant, setSelectedVariant] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const product = state.products.find((p) => p.id === params.id)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Produk tidak ditemukan</h1>
          <button onClick={() => router.push("/catalog")} className="btn-primary">
            Kembali ke Katalog
          </button>
        </div>
      </div>
    )
  }

  const addToCart = () => {
    if (product.variants && product.variants.length > 0 && !selectedVariant) {
      toast.error("Silakan pilih varian produk!")
      return
    }

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        productId: product.id,
        quantity,
        variant: selectedVariant,
      },
    })
    toast.success("Produk ditambahkan ke keranjang!")
  }

  const shareToWhatsApp = () => {
    const message = `Lihat produk ini: ${product.name} - Rp ${product.price.toLocaleString("id-ID")} \n${product.description}\n\nLink: ${window.location.href}`
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <button
              onClick={() => router.back()}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Kembali</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative">
                <Image
                  src={product.images[selectedImageIndex] || "/placeholder.svg"}
                  alt={product.name}
                  width={500}
                  height={500}
                  className="w-full h-96 object-cover rounded-lg"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {product.labels.map((label, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 text-sm font-semibold rounded-full ${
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

              {product.images.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                        selectedImageIndex === index ? "border-orange-500" : "border-gray-200"
                      }`}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${product.name} ${index + 1}`}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-gray-600">{product.description}</p>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-orange-600">Rp {product.price.toLocaleString("id-ID")}</span>
                <span className="text-sm text-gray-500">Kategori: {product.category}</span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Stok:</span>
                <span
                  className={`font-semibold ${product.stock > 10 ? "text-green-600" : product.stock > 0 ? "text-yellow-600" : "text-red-600"}`}
                >
                  {product.stock > 0 ? `${product.stock} tersedia` : "Stok habis"}
                </span>
              </div>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Varian:</label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-4 py-2 border rounded-lg transition-colors ${
                          selectedVariant === variant
                            ? "border-orange-500 bg-orange-50 text-orange-700"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah:</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 py-2 border border-gray-300 rounded-lg min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-4">
                <button
                  onClick={addToCart}
                  disabled={product.stock === 0}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>{product.stock === 0 ? "Stok Habis" : "Tambah ke Keranjang"}</span>
                </button>
                <button onClick={shareToWhatsApp} className="btn-secondary flex items-center space-x-2">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>

              {/* Additional Info */}
              <div className="border-t pt-6">
                <h3 className="font-semibold text-lg mb-3">Informasi Produk</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Kategori:</span>
                    <span>{product.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stok:</span>
                    <span>{product.stock}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ditambahkan:</span>
                    <span>{new Date(product.createdAt).toLocaleDateString("id-ID")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Terakhir diperbarui:</span>
                    <span>{new Date(product.updatedAt).toLocaleDateString("id-ID")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
