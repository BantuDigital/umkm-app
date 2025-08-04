"use client"

import { useState } from "react"
import { useApp } from "./contexts/AppContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ChefHat, Star, Clock, ArrowRight, Menu, X, Phone, Mail, MapPin, Heart, Award, Truck } from "lucide-react"

export default function LandingPage() {
  const { state } = useApp()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Featured products (food items)
  const featuredProducts = state.products.slice(0, 6)

  const features = [
    {
      icon: ChefHat,
      title: "Chef Berpengalaman",
      description: "Tim chef profesional dengan pengalaman puluhan tahun di industri kuliner",
    },
    {
      icon: Heart,
      title: "Bahan Berkualitas",
      description: "Menggunakan bahan-bahan segar dan berkualitas tinggi untuk setiap hidangan",
    },
    {
      icon: Truck,
      title: "Delivery Tepat Waktu",
      description: "Layanan antar yang cepat dan tepat waktu untuk acara Anda",
    },
    {
      icon: Award,
      title: "Terpercaya",
      description: "Telah melayani ribuan acara dengan kepuasan pelanggan 100%",
    },
  ]

  const services = [
    {
      title: "Catering Pernikahan",
      description: "Paket lengkap untuk hari bahagia Anda dengan menu istimewa",
      image: "/placeholder.svg?height=300&width=400&text=Wedding+Catering",
      price: "Mulai dari Rp 25.000/porsi",
    },
    {
      title: "Catering Kantor",
      description: "Solusi makan siang praktis untuk karyawan dengan menu sehat",
      image: "/placeholder.svg?height=300&width=400&text=Office+Catering",
      price: "Mulai dari Rp 15.000/porsi",
    },
    {
      title: "Catering Acara",
      description: "Layanan catering untuk berbagai acara formal dan informal",
      image: "/placeholder.svg?height=300&width=400&text=Event+Catering",
      price: "Mulai dari Rp 20.000/porsi",
    },
  ]

  const testimonials = [
    {
      name: "Ibu Sarah",
      event: "Pernikahan",
      rating: 5,
      comment:
        "Makanannya lezat sekali! Semua tamu memuji kelezatan hidangan yang disajikan. Pelayanan juga sangat memuaskan.",
      image: "/placeholder.svg?height=60&width=60&text=S",
    },
    {
      name: "PT. Maju Bersama",
      event: "Catering Kantor",
      rating: 5,
      comment:
        "Sudah 2 tahun berlangganan untuk catering harian kantor. Menu bervariasi dan selalu fresh. Highly recommended!",
      image: "/placeholder.svg?height=60&width=60&text=M",
    },
    {
      name: "Bapak Andi",
      event: "Ulang Tahun",
      rating: 5,
      comment:
        "Acara ulang tahun anak saya jadi meriah berkat catering yang lezat. Anak-anak sampai minta tambah terus!",
      image: "/placeholder.svg?height=60&width=60&text=A",
    },
  ]

  const stats = [
    { number: "5000+", label: "Acara Dilayani" },
    { number: "15+", label: "Tahun Pengalaman" },
    { number: "50+", label: "Menu Pilihan" },
    { number: "100%", label: "Kepuasan Pelanggan" },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <ChefHat className="h-8 w-8 text-orange-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Delicious Catering</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-600 hover:text-orange-600 transition-colors">
                Layanan
              </a>
              <a href="#menu" className="text-gray-600 hover:text-orange-600 transition-colors">
                Menu
              </a>
              <a href="#testimonials" className="text-gray-600 hover:text-orange-600 transition-colors">
                Testimoni
              </a>
              <a href="#contact" className="text-gray-600 hover:text-orange-600 transition-colors">
                Kontak
              </a>
              <Link href="/catalog" className="text-gray-600 hover:text-orange-600 transition-colors">
                Katalog
              </Link>
              <Link
                href="/login"
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Login Admin
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600 hover:text-gray-900">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                <a href="#services" className="block px-3 py-2 text-gray-600 hover:text-orange-600">
                  Layanan
                </a>
                <a href="#menu" className="block px-3 py-2 text-gray-600 hover:text-orange-600">
                  Menu
                </a>
                <a href="#testimonials" className="block px-3 py-2 text-gray-600 hover:text-orange-600">
                  Testimoni
                </a>
                <a href="#contact" className="block px-3 py-2 text-gray-600 hover:text-orange-600">
                  Kontak
                </a>
                <Link href="/catalog" className="block px-3 py-2 text-gray-600 hover:text-orange-600">
                  Katalog
                </Link>
                <Link href="/login" className="block px-3 py-2 text-orange-600 font-medium">
                  Login Admin
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-red-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Cita Rasa
                <span className="text-orange-600"> Istimewa</span>
                <br />
                untuk Acara Anda
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Layanan catering terpercaya dengan menu lezat, pelayanan profesional, dan harga terjangkau. Wujudkan
                acara impian Anda bersama kami!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/catalog"
                  className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-3 rounded-lg inline-flex items-center justify-center transition-colors"
                >
                  Lihat Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a
                  href="#contact"
                  className="border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white text-lg px-8 py-3 rounded-lg inline-flex items-center justify-center transition-colors"
                >
                  Konsultasi Gratis
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  {featuredProducts.slice(0, 4).map((product, index) => (
                    <div key={product.id} className={`${index === 0 ? "col-span-2" : ""}`}>
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={200}
                        height={150}
                        className="w-full h-32 object-cover rounded-lg mb-2"
                      />
                      <h3 className="font-semibold text-sm">{product.name}</h3>
                      <p className="text-orange-600 font-bold text-sm">Rp {product.price.toLocaleString("id-ID")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Komitmen kami adalah memberikan pengalaman kuliner terbaik untuk setiap acara Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-orange-50 transition-colors">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Layanan Catering Kami</h2>
            <p className="text-xl text-gray-600">Berbagai paket catering untuk kebutuhan acara Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-orange-600">{service.price}</span>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors">
                      Pesan Sekarang
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section id="menu" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Menu Pilihan</h2>
            <p className="text-xl text-gray-600">Hidangan lezat yang disiapkan khusus untuk Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border"
              >
                <div className="relative">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {product.labels.map((label, index) => (
                      <span
                        key={index}
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          label === "Promo"
                            ? "bg-red-100 text-red-800"
                            : label === "Terlaris"
                              ? "bg-green-100 text-green-800"
                              : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">
                      Rp {product.price.toLocaleString("id-ID")}
                    </span>
                    <Link
                      href={`/catalog/${product.id}`}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Detail
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/catalog"
              className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8 py-3 rounded-lg inline-flex items-center transition-colors"
            >
              Lihat Semua Menu
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Kata Pelanggan Kami</h2>
            <p className="text-xl text-gray-600">Kepuasan pelanggan adalah prioritas utama kami</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.comment}"</p>
                <div className="flex items-center">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Siap Membuat Acara Anda Berkesan?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik untuk acara Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-white text-orange-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors inline-flex items-center justify-center"
            >
              Hubungi Sekarang
              <Phone className="ml-2 h-5 w-5" />
            </a>
            <Link
              href="/catalog"
              className="border-2 border-white text-white hover:bg-white hover:text-orange-600 font-medium py-3 px-8 rounded-lg transition-colors inline-flex items-center justify-center"
            >
              Lihat Menu Lengkap
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
            <p className="text-xl text-gray-600">Kami siap membantu mewujudkan acara impian Anda</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-orange-600 mr-4" />
                  <div>
                    <p className="font-semibold">Telepon</p>
                    <p className="text-gray-600">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-orange-600 mr-4" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-gray-600">info@deliciouscatering.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-orange-600 mr-4" />
                  <div>
                    <p className="font-semibold">Alamat</p>
                    <p className="text-gray-600">Jl. Kuliner Raya No. 123, Jakarta Selatan</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="h-6 w-6 text-orange-600 mr-4" />
                  <div>
                    <p className="font-semibold">Jam Operasional</p>
                    <p className="text-gray-600">Senin - Minggu: 08:00 - 22:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Konsultasi Gratis</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Acara</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Pilih Jenis Acara</option>
                    <option>Pernikahan</option>
                    <option>Ulang Tahun</option>
                    <option>Acara Kantor</option>
                    <option>Gathering</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Tamu</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg transition-colors"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <ChefHat className="h-8 w-8 text-orange-400" />
                <span className="ml-2 text-xl font-bold">Delicious Catering</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Layanan catering terpercaya dengan cita rasa istimewa untuk berbagai acara. Kepuasan Anda adalah
                kebanggaan kami.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-gray-400">
                  <Phone className="h-5 w-5 mr-2" />
                  <span>+62 812-3456-7890</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                    Catering Pernikahan
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                    Catering Kantor
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                    Catering Acara
                  </a>
                </li>
                <li>
                  <Link href="/catalog" className="text-gray-400 hover:text-white transition-colors">
                    Menu Lengkap
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-gray-400">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>info@deliciouscatering.com</span>
                </li>
                <li className="flex items-center text-gray-400">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Jakarta Selatan</span>
                </li>
                <li className="flex items-center text-gray-400">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>08:00 - 22:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2024 Delicious Catering. Semua hak dilindungi undang-undang.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
