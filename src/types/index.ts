export interface User {
  id: string
  name: string
  email: string
  company?: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface SignupData {
  name: string
  email: string
  password: string
  company?: string
}

export interface Product {
  id: string
  name: string
  description: string
  basePrice: number
  category: string
  supplier: string
  colors: string[]
  sizes: string[]
  imageUrl?: string
}

export type OrderStatus = 
  | 'QUOTE' 
  | 'APPROVED' 
  | 'IN_PRODUCTION' 
  | 'SHIPPED' 
  | 'COMPLETE' 
  | 'CANCELLED'

export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  total: number
  customization?: {
    colors?: string[]
    artwork?: string[]
    text?: string
    sizes?: Record<string, number>
  }
}

export interface Order {
  id: string
  orderNumber: string
  status: OrderStatus
  createdAt: string
  updatedAt: string
  items: OrderItem[]
  subtotal: number
  tax: number
  total: number
  paid: number
  outstanding: number
  trackingNumber?: string
  customer: {
    name: string
    email: string
    company?: string
  }
}

export interface Quote {
  id: string
  token: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED'
  service: string
  quantity: number
  description: string
  files?: string[]
  items: OrderItem[]
  subtotal: number
  tax: number
  total: number
  validUntil: string
  customer: {
    name: string
    email: string
    company?: string
  }
  terms?: string
}

export interface QuoteRequestData {
  service: string
  quantity: number
  description: string
  files?: File[]
  productId?: string
  customization?: {
    colors?: string[]
    text?: string
    sizes?: Record<string, number>
  }
}

export interface QuoteBuilderStep {
  id: number
  title: string
  description: string
}

export interface SizeBreakdown {
  XS?: number
  S?: number
  M?: number
  L?: number
  XL?: number
  XXL?: number
  XXXL?: number
}
