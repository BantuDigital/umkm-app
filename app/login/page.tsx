"use client"

import type React from "react"
import { ChefHat } from "lucide-react"
import { useState } from "react"
import { useApp } from "../contexts/AppContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import toast from "react-hot-toast"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { dispatch } = useApp()
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    // Dummy authentication
    if (email === "admin@umkm.com" && password === "admin123") {
      dispatch({
        type: "LOGIN",
        payload: {
          id: "1",
          name: "Admin UMKM",
          email: "admin@umkm.com",
          role: "admin",
        },
      })
      toast.success("Login berhasil!")
      router.push("/admin")
    } else if (email === "staff@umkm.com" && password === "staff123") {
      dispatch({
        type: "LOGIN",
        payload: {
          id: "2",
          name: "Staff UMKM",
          email: "staff@umkm.com",
          role: "staff",
        },
      })
      toast.success("Login berhasil!")
      router.push("/admin")
    } else {
      toast.error("Email atau password salah!")
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Navbar Section */}
        <div className="flex justify-between items-center w-full mb-8">
          <Link href="/" className="flex items-center space-x-2 text-orange-600 hover:text-orange-500">
            <ChefHat size={24} />
            <span>UMKM</span>
          </Link>
          <div className="flex space-x-4">
            <Link href="/login" className="text-orange-600 hover:text-orange-500">
              Masuk
            </Link>
            <Link href="/register" className="text-orange-600 hover:text-orange-500">
              Daftar
            </Link>
          </div>
        </div>

        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Masuk ke Akun Anda</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Atau{" "}
            <Link href="/register" className="font-medium text-orange-600 hover:text-orange-500">
              daftar akun baru
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Masuk
            </button>
          </div>

          <div className="text-sm text-gray-600">
            <p>Demo Akun:</p>
            <p>Admin: admin@umkm.com / admin123</p>
            <p>Staff: staff@umkm.com / staff123</p>
          </div>

          <div className="text-center">
            <Link href="/catalog" className="text-orange-600 hover:text-orange-500">
              Lihat Katalog Produk
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
