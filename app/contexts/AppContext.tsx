"use client"

import type React from "react"
import { createContext, useContext, useReducer, type ReactNode } from "react"

// Types
export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: string
  image: string
  images: string[]
  variants?: string[]
  labels: string[]
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "staff"
}

export interface CartItem {
  productId: string
  quantity: number
  variant?: string
}

export interface Order {
  id: string
  items: (CartItem & { product: Product })[]
  total: number
  status: "pending" | "processing" | "completed" | "cancelled"
  customerName: string
  customerPhone: string
  customerAddress: string
  createdAt: string
}

interface AppState {
  user: User | null
  products: Product[]
  cart: CartItem[]
  orders: Order[]
  notifications: string[]
}

type AppAction =
  | { type: "LOGIN"; payload: User }
  | { type: "LOGOUT" }
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: string }
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "UPDATE_CART_ITEM"; payload: { productId: string; quantity: number } }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "CLEAR_CART" }
  | { type: "ADD_ORDER"; payload: Order }
  | { type: "ADD_NOTIFICATION"; payload: string }
  | { type: "REMOVE_NOTIFICATION"; payload: number }

// Dummy data untuk catering
const dummyProducts: Product[] = [
  {
    id: "1",
    name: "Nasi Box Ayam Bakar",
    description: "Nasi putih dengan ayam bakar bumbu kecap, lalapan segar, dan sambal terasi",
    price: 25000,
    stock: 100,
    category: "Nasi Box",
    image: "/placeholder.svg?height=300&width=300&text=Nasi+Box+Ayam+Bakar",
    images: ["/placeholder.svg?height=300&width=300&text=Nasi+Box+Ayam+Bakar"],
    variants: ["Pedas", "Tidak Pedas"],
    labels: ["Terlaris", "Halal"],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Gudeg Jogja Komplit",
    description: "Gudeg khas Jogja dengan ayam, telur, krecek, dan sambal krecek",
    price: 30000,
    stock: 80,
    category: "Makanan Tradisional",
    image: "/placeholder.svg?height=300&width=300&text=Gudeg+Jogja",
    images: ["/placeholder.svg?height=300&width=300&text=Gudeg+Jogja"],
    variants: ["Manis", "Gurih"],
    labels: ["Produk Baru", "Tradisional"],
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
  },
  {
    id: "3",
    name: "Sate Ayam 10 Tusuk",
    description: "Sate ayam bakar dengan bumbu kacang khas, lontong, dan kerupuk",
    price: 35000,
    stock: 60,
    category: "Sate & Grill",
    image: "/placeholder.svg?height=300&width=300&text=Sate+Ayam",
    images: ["/placeholder.svg?height=300&width=300&text=Sate+Ayam"],
    variants: ["10 Tusuk", "15 Tusuk", "20 Tusuk"],
    labels: ["Promo", "Halal"],
    createdAt: "2024-01-05",
    updatedAt: "2024-01-05",
  },
  {
    id: "4",
    name: "Gado-Gado Jakarta",
    description: "Sayuran segar dengan bumbu kacang khas Jakarta, kerupuk, dan emping",
    price: 20000,
    stock: 120,
    category: "Makanan Sehat",
    image: "/placeholder.svg?height=300&width=300&text=Gado+Gado",
    images: ["/placeholder.svg?height=300&width=300&text=Gado+Gado"],
    variants: ["Tanpa Tahu", "Dengan Tahu"],
    labels: ["Sehat", "Vegetarian"],
    createdAt: "2024-01-12",
    updatedAt: "2024-01-12",
  },
  {
    id: "5",
    name: "Rendang Daging Sapi",
    description: "Rendang daging sapi empuk dengan bumbu rempah khas Padang",
    price: 45000,
    stock: 40,
    category: "Makanan Padang",
    image: "/placeholder.svg?height=300&width=300&text=Rendang+Sapi",
    images: ["/placeholder.svg?height=300&width=300&text=Rendang+Sapi"],
    variants: ["Pedas", "Sedang"],
    labels: ["Premium", "Halal"],
    createdAt: "2024-01-08",
    updatedAt: "2024-01-08",
  },
  {
    id: "6",
    name: "Ayam Geprek Sambal Matah",
    description: "Ayam crispy geprek dengan sambal matah khas Bali dan nasi hangat",
    price: 28000,
    stock: 90,
    category: "Ayam Geprek",
    image: "/placeholder.svg?height=300&width=300&text=Ayam+Geprek",
    images: ["/placeholder.svg?height=300&width=300&text=Ayam+Geprek"],
    variants: ["Level 1", "Level 2", "Level 3", "Level 5"],
    labels: ["Terlaris", "Pedas"],
    createdAt: "2024-01-14",
    updatedAt: "2024-01-14",
  },
]

const dummyOrders: Order[] = [
  {
    id: "1",
    items: [
      {
        productId: "1",
        quantity: 50,
        variant: "Tidak Pedas",
        product: dummyProducts[0],
      },
    ],
    total: 1250000,
    status: "pending",
    customerName: "PT. Maju Bersama",
    customerPhone: "081234567890",
    customerAddress: "Jl. Sudirman No. 123, Jakarta Pusat",
    createdAt: "2024-01-16",
  },
  {
    id: "2",
    items: [
      {
        productId: "3",
        quantity: 30,
        variant: "15 Tusuk",
        product: dummyProducts[2],
      },
    ],
    total: 1050000,
    status: "completed",
    customerName: "Ibu Sarah",
    customerPhone: "081234567891",
    customerAddress: "Jl. Kemang Raya No. 456, Jakarta Selatan",
    createdAt: "2024-01-14",
  },
]

const initialState: AppState = {
  user: null,
  products: dummyProducts,
  cart: [],
  orders: dummyOrders,
  notifications: [],
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload }
    case "LOGOUT":
      return { ...state, user: null }
    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.payload] }
    case "UPDATE_PRODUCT":
      return {
        ...state,
        products: state.products.map((p) => (p.id === action.payload.id ? action.payload : p)),
      }
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      }
    case "ADD_TO_CART":
      const existingItem = state.cart.find(
        (item) => item.productId === action.payload.productId && item.variant === action.payload.variant,
      )
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === action.payload.productId && item.variant === action.payload.variant
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item,
          ),
        }
      }
      return { ...state, cart: [...state.cart, action.payload] }
    case "UPDATE_CART_ITEM":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.payload.productId ? { ...item, quantity: action.payload.quantity } : item,
        ),
      }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.productId !== action.payload),
      }
    case "CLEAR_CART":
      return { ...state, cart: [] }
    case "ADD_ORDER":
      return {
        ...state,
        orders: [...state.orders, action.payload],
        notifications: [...state.notifications, `Pesanan baru dari ${action.payload.customerName}`],
      }
    case "ADD_NOTIFICATION":
      return { ...state, notifications: [...state.notifications, action.payload] }
    case "REMOVE_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.filter((_, index) => index !== action.payload),
      }
    default:
      return state
  }
}

const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
} | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within AppProvider")
  }
  return context
}
