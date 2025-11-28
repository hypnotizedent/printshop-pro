import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Package, ShoppingCart, Upload } from '@phosphor-icons/react'
import { api } from '@/lib/api'
import { Product, SizeBreakdown } from '@/types'
import { toast } from 'sonner'

export function ProductCustomizer() {
  const { productId } = useParams()
  const navigate = useNavigate()
  
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('M')
  const [customText, setCustomText] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [sizes, setSizes] = useState<SizeBreakdown>({
    S: 20,
    M: 30,
    L: 30,
    XL: 20,
  })

  useEffect(() => {
    fetchProduct()
  }, [productId])

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${productId}`)
      setProduct(response.data)
      if (response.data.colors.length > 0) {
        setSelectedColor(response.data.colors[0])
      }
    } catch (error) {
      toast.error('Failed to fetch product')
      navigate('/quote-builder')
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const handleAddToQuote = () => {
    toast.success('Added to quote!')
    navigate('/quote-builder')
  }

  const totalQuantity = Object.values(sizes).reduce((a, b) => a + b, 0)
  const estimatedPrice = product ? product.basePrice * totalQuantity : 0

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!product) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
            <Button variant="ghost" onClick={() => navigate('/quote-builder')}>
              Back to Quote Builder
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <Card className="aspect-square flex items-center justify-center bg-muted">
              <div className="text-center">
                <div className="text-8xl mb-4">👕</div>
                <p className="text-muted-foreground">Product Preview</p>
                {selectedColor && (
                  <div className="mt-4">
                    <div
                      className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-lg"
                      style={{ backgroundColor: selectedColor }}
                    />
                  </div>
                )}
              </div>
            </Card>
          </div>

          <div>
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-muted-foreground mb-4">{product.description}</p>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">
                  ${product.basePrice.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">per unit</span>
              </div>
            </div>

            <Tabs defaultValue="product" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="product">Product</TabsTrigger>
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value="sizes">Sizes</TabsTrigger>
                <TabsTrigger value="review">Review</TabsTrigger>
              </TabsList>

              <TabsContent value="product" className="space-y-4 mt-6">
                <div>
                  <Label>Select Color</Label>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-full border-4 transition-all ${
                          selectedColor === color
                            ? 'border-primary scale-110'
                            : 'border-border hover:border-primary/50'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Supplier</Label>
                  <p className="text-sm text-muted-foreground mt-1">{product.supplier}</p>
                </div>

                <div>
                  <Label>Category</Label>
                  <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
                </div>
              </TabsContent>

              <TabsContent value="design" className="space-y-4 mt-6">
                <div>
                  <Label>Upload Artwork</Label>
                  <div className="mt-2 border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <Input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="artwork-upload"
                    />
                    <Label htmlFor="artwork-upload" className="cursor-pointer">
                      <span className="text-primary font-medium hover:underline">
                        Click to upload
                      </span>
                    </Label>
                  </div>
                  {files.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {files.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-muted/50 rounded px-3 py-2"
                        >
                          <span className="text-sm truncate">{file.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="customText">Custom Text</Label>
                  <Input
                    id="customText"
                    placeholder="Enter text to print..."
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="mt-2"
                  />
                </div>
              </TabsContent>

              <TabsContent value="sizes" className="space-y-4 mt-6">
                <div>
                  <Label>Size Breakdown</Label>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    {Object.entries(sizes).map(([size, qty]) => (
                      <div key={size}>
                        <Label htmlFor={size} className="text-sm">
                          {size}
                        </Label>
                        <Input
                          id={size}
                          type="number"
                          min="0"
                          value={qty}
                          onChange={(e) =>
                            setSizes({ ...sizes, [size]: parseInt(e.target.value) || 0 })
                          }
                          className="mt-1"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Total: {totalQuantity} items
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="review" className="space-y-4 mt-6">
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">Order Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Product:</span>
                      <span className="font-medium">{product.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Color:</span>
                      <span className="font-medium">{selectedColor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span className="font-medium">{totalQuantity} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Artwork:</span>
                      <span className="font-medium">{files.length} file(s)</span>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Estimated Price:</span>
                        <span className="text-primary">${estimatedPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="mt-8 space-y-4">
              <Button size="lg" className="w-full" onClick={handleAddToQuote}>
                <ShoppingCart className="mr-2" />
                Add to Quote
              </Button>

              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Estimated Total</p>
                    <p className="text-2xl font-bold text-primary">
                      ${estimatedPrice.toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    {totalQuantity} × ${product.basePrice.toFixed(2)}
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
