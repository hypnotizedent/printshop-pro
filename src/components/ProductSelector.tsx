import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MagnifyingGlass, Funnel } from '@phosphor-icons/react'
import { getSupplierProducts, SupplierProduct } from '@/lib/supplier-api'
import { toast } from 'sonner'

export function ProductSelector() {
  const navigate = useNavigate()
  const [products, setProducts] = useState<SupplierProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [supplierFilter, setSupplierFilter] = useState<string>('all')

  useEffect(() => {
    fetchProducts()
  }, [categoryFilter, supplierFilter])

  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      const filters: any = {}
      if (categoryFilter !== 'all') filters.category = categoryFilter
      if (supplierFilter !== 'all') filters.supplier = supplierFilter
      if (search) filters.search = search

      const data = await getSupplierProducts(filters)
      setProducts(data)
    } catch (error) {
      toast.error('Failed to load products')
      setProducts([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = () => {
    fetchProducts()
  }

  const handleProductSelect = (productId: string) => {
    navigate(`/customize/${productId}`)
  }

  const categories = Array.from(new Set(products.map(p => p.category)))
  const suppliers = Array.from(new Set(products.map(p => p.supplier)))

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-10"
            />
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
        </div>

        <div className="flex gap-2">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px]">
              <Funnel className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={supplierFilter} onValueChange={setSupplierFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Supplier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Suppliers</SelectItem>
              {suppliers.map((sup) => (
                <SelectItem key={sup} value={sup}>
                  {sup}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button onClick={handleSearch}>
            Search
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="p-4">
              <Skeleton className="aspect-square w-full mb-4" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </Card>
          ))}
        </div>
      ) : products.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No products found. Try adjusting your filters.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="p-4 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleProductSelect(product.id)}
            >
              <div className="aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                {product.images.front ? (
                  <img
                    src={product.images.front}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl">👕</span>
                  </div>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-primary">
                  ${product.basePrice.toFixed(2)}
                </span>
                <span className="text-xs text-muted-foreground">per unit</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary" className="text-xs">
                  {product.supplier}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {product.category}
                </Badge>
              </div>

              <div className="flex items-center gap-1 mb-3">
                {product.colors.slice(0, 5).map((color, idx) => (
                  <div
                    key={idx}
                    className="w-6 h-6 rounded-full border-2 border-border"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
                {product.colors.length > 5 && (
                  <span className="text-xs text-muted-foreground ml-1">
                    +{product.colors.length - 5}
                  </span>
                )}
              </div>

              <Button className="w-full" size="sm">
                Customize
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
