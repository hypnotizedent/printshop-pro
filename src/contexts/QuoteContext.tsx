import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { SizeBreakdown } from '@/types'

export interface ArtworkData {
  url: string
  fileId: string
  position: {
    x: number
    y: number
    scale: number
    rotation: number
  }
}

export interface QuoteItem {
  productId: string
  productName: string
  quantity: number
  colors: string[]
  sizes: SizeBreakdown
  artwork: ArtworkData[]
  text?: string
  estimatedPrice: number
}

interface QuoteContextType {
  items: QuoteItem[]
  addItem: (item: QuoteItem) => void
  removeItem: (index: number) => void
  clearItems: () => void
  currentStep: number
  setCurrentStep: (step: number) => void
  totalEstimate: number
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined)

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>(() => {
    const stored = localStorage.getItem('quoteItems')
    return stored ? JSON.parse(stored) : []
  })
  
  const [currentStep, setCurrentStep] = useState(1)

  useEffect(() => {
    localStorage.setItem('quoteItems', JSON.stringify(items))
  }, [items])

  const addItem = (item: QuoteItem) => {
    setItems(prev => [...prev, item])
  }

  const removeItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }

  const clearItems = () => {
    setItems([])
    localStorage.removeItem('quoteItems')
  }

  const totalEstimate = items.reduce((sum, item) => sum + item.estimatedPrice, 0)

  return (
    <QuoteContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearItems,
        currentStep,
        setCurrentStep,
        totalEstimate,
      }}
    >
      {children}
    </QuoteContext.Provider>
  )
}

export function useQuote() {
  const context = useContext(QuoteContext)
  if (context === undefined) {
    throw new Error('useQuote must be used within a QuoteProvider')
  }
  return context
}
