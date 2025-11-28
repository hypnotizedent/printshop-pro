import axios from 'axios'

const SUPPLIER_API_URL = import.meta.env.VITE_SUPPLIER_API_URL || 'http://localhost:1337'

export const supplierApi = axios.create({
  baseURL: `${SUPPLIER_API_URL}/api/supplier-sync`,
  headers: {
    'Content-Type': 'application/json',
  },
})

supplierApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface SupplierProduct {
  id: string
  name: string
  description: string
  basePrice: number
  category: string
  supplier: string
  colors: Array<{
    name: string
    hex: string
    images?: {
      front?: string
      back?: string
      side?: string
    }
  }>
  sizes: string[]
  images: {
    front?: string
    back?: string
    side?: string
  }
  variants?: Array<{
    id: string
    color: string
    size: string
    sku: string
    available: boolean
  }>
}

export const getSupplierProducts = async (filters?: {
  category?: string
  supplier?: string
  search?: string
}) => {
  const response = await supplierApi.get<{ products: SupplierProduct[] }>('/products', {
    params: filters,
  })
  return response.data.products
}

export const getSupplierProduct = async (productId: string) => {
  const response = await supplierApi.get<{ product: SupplierProduct }>(`/products/${productId}`)
  return response.data.product
}

export const uploadArtwork = async (file: File) => {
  const formData = new FormData()
  formData.append('artwork', file)
  
  const response = await supplierApi.post<{ url: string; id: string }>('/artwork/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}
