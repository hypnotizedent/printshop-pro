import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Package, 
  MagnifyingGlass, 
  Funnel, 
  ShoppingCart,
  PaintBrush 
} from '@phosphor-icons/react'
import { getSupplierProducts, SupplierProduct } from '@/lib/supplier-api'
import { useQuote } from '@/contexts/QuoteContext'
import { toast } from 'sonner'

export function Catalog() {
  const navigate = useNavigate()
  const { items } = useQuote()
  const [products, setProducts] = useState<SupplierProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedSupplier, setSelectedSupplier] = useState<string>('')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, selectedSupplier])

  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      const filters: any = {}
      if (selectedCategory) filters.category = selectedCategory
      if (selectedSupplier) filters.supplier = selectedSupplier
      if (searchQuery) filters.search = searchQuery

      const data = await getSupplierProducts(filters)
      setProducts(data)
    } catch (error) {
      toast.error('Failed to load products')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchProducts()
  }

  const categories = Array.from(new Set(products.map(p => p.category)))
  const suppliers = Array.from(new Set(products.map(p => p.supplier)))

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                className="relative"
                onClick={() => navigate('/cart')}
              >
                <ShoppingCart className="h-5 w-5" />
                {items.length > 0 && (
                  <Badge 
                    className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center"
                    variant="destructive"
                  >
                    {items.length}
                  </Badge>
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Product Catalog</h1>
          <p className="text-xl opacity-90 mb-6">
            Browse our supplier products and customize them with your artwork
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <MagnifyingGlass className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 opacity-60" />
              <Input
                type="search"
                placeholder="Search products by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-foreground"
              />
              <Button 
                type="submit"
                className="absolute right-1 top-1/2 transform -translate-y-1/2"
                size="sm"
              >
                Search
              </Button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Funnel className="h-4 w-4 mr-2" />
              Filters
            </Button>
            {(selectedCategory || selectedSupplier) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedCategory('')
                  setSelectedSupplier('')
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        {showFilters && (
          <Card className="p-6 mb-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={!selectedCategory}
                      onChange={() => setSelectedCategory('')}
                      className="rounded-full border-border"
                    />
                    <span className="text-sm">All Categories</span>
                  </label>
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="rounded-full border-border"
                      />
                      <span className="text-sm">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Suppliers</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="supplier"
                      checked={!selectedSupplier}
                      onChange={() => setSelectedSupplier('')}
                      className="rounded-full border-border"
                    />
                    <span className="text-sm">All Suppliers</span>
                  </label>
                  {suppliers.map(sup => (
                    <label key={sup} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="supplier"
                        checked={selectedSupplier === sup}
                        onChange={() => setSelectedSupplier(sup)}
                        className="rounded-full border-border"
                      />
                      <span className="text-sm">{sup}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <Card key={i} className="p-0 overflow-hidden">
                <div className="aspect-square bg-muted animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-muted animate-pulse rounded" />
                  <div className="h-3 bg-muted animate-pulse rounded w-2/3" />
                </div>
              </Card>
            ))}
          </div>
        ) : products.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" weight="duotone" />
            <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or search query
            </p>
            <Button onClick={() => {
              setSearchQuery('')
              setSelectedCategory('')
              setSelectedSupplier('')
            }}>
              Clear All Filters
            </Button>
          </Card>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <Card 
                key={product.id} 
                className="p-0 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div 
                  className="aspect-square bg-muted relative overflow-hidden"
                  onClick={() => navigate(`/customize/${product.id}`)}
                >
                  {product.images.front ? (
                    <img
                      src={product.images.front}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package className="h-16 w-16 text-muted-foreground" weight="duotone" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2 flex gap-2">
                    <Badge variant="secondary" className="bg-white/90 backdrop-blur">
                      {product.supplier}
                    </Badge>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold line-clamp-1">{product.name}</h3>
                    <span className="text-sm font-bold text-primary whitespace-nowrap ml-2">
                      ${product.basePrice.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.colors.slice(0, 6).map(color => (
                      <div
                        key={color.name}
                        className="w-6 h-6 rounded-full border-2 border-border"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                    {product.colors.length > 6 && (
                      <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                        +{product.colors.length - 6}
                      </div>
                    )}
                  </div>

                  <Separator className="mb-3" />

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/customize/${product.id}`)}
                    >
                      <PaintBrush className="h-4 w-4 mr-1" />
                      Customize
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
