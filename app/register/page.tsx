"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import toast from "react-hot-toast"
import { ChefHat } from "lucide-react"

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast.error("Password tidak cocok!")
      return
    }

    // Dummy registration
    toast.success("Registrasi berhasil! Silakan login.")
    router.push("/login")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-orange-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <ChefHat size={32} color="orange" />
        <nav>
          <Link href="/login" className="text-blue-600 hover:text-blue-500">
            Masuk
          </Link>
          <Link href="/catalog" className="ml-4 text-blue-600 hover:text-blue-500">
            Katalog
          </Link>
        </nav>
      </div>
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-orange-900">Daftar Akun Baru</h2>
          <p className="mt-2 text-center text-sm text-orange-600">
            Atau{" "}
            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              masuk ke akun yang sudah ada
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-orange-700">
                Nama Lengkap
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="input-field"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-orange-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="input-field"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-orange-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="input-field"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-orange-700">
                Konfirmasi Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                className="input-field"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="btn-primary w-full bg-orange-600 hover:bg-orange-500 text-white">
              Daftar
            </button>
          </div>

          <div className="text-center">
            <Link href="/catalog" className="text-blue-600 hover:text-blue-500">
              Lihat Katalog Produk
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
