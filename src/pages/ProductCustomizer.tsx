import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Package, ShoppingCart } from '@phosphor-icons/react'
import { getSupplierProduct, SupplierProduct } from '@/lib/supplier-api'
import { SizeBreakdown } from '@/types'
import { ProductPreview } from '@/components/ProductPreview'
import { ArtworkUploader } from '@/components/ArtworkUploader'
import { useQuote } from '@/contexts/QuoteContext'
import { toast } from 'sonner'

export function ProductCustomizer() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { addItem } = useQuote()
  
  const [product, setProduct] = useState<SupplierProduct | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string; images?: any }>()
  const [selectedView, setSelectedView] = useState<'front' | 'back' | 'side'>('front')
  const [customText, setCustomText] = useState('')
  const [artworkUrl, setArtworkUrl] = useState('')
  const [artworkFileId, setArtworkFileId] = useState('')
  const [artworkPosition, setArtworkPosition] = useState({ x: 50, y: 40, scale: 1, rotation: 0 })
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
      if (!productId) {
        throw new Error('No product ID')
      }
      const data = await getSupplierProduct(productId)
      setProduct(data)
      if (data.colors.length > 0) {
        setSelectedColor(data.colors[0])
      }
    } catch (error) {
      toast.error('Failed to fetch product')
      navigate('/quote-builder')
    } finally {
      setIsLoading(false)
    }
  }

  const handleArtworkUploaded = (url: string, fileId: string) => {
    setArtworkUrl(url)
    setArtworkFileId(fileId)
    toast.success('Artwork uploaded and ready for preview')
  }

  const handleArtworkRemoved = () => {
    setArtworkUrl('')
    setArtworkFileId('')
  }

  const handleAddToQuote = () => {
    if (!product || !selectedColor) {
      toast.error('Please select a product color')
      return
    }

    const totalQuantity = Object.values(sizes).reduce((a, b) => a + b, 0)
    if (totalQuantity === 0) {
      toast.error('Please select at least one size')
      return
    }

    addItem({
      productId: product.id,
      productName: product.name,
      quantity: totalQuantity,
      colors: [selectedColor.name],
      sizes,
      artwork: artworkUrl ? [{
        url: artworkUrl,
        fileId: artworkFileId,
        position: artworkPosition
      }] : [],
      text: customText,
      estimatedPrice: product.basePrice * totalQuantity,
    })

    toast.success('Added to quote!')
    navigate('/cart')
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
            <ProductPreview
              productImage={
                selectedColor?.images?.[selectedView] || 
                product?.images[selectedView]
              }
              artworkUrl={artworkUrl}
              selectedColor={selectedColor?.hex}
              artworkPosition={artworkPosition}
              onPositionChange={setArtworkPosition}
              view={selectedView}
            />
            
            <div className="mt-4 flex gap-2 justify-center">
              <Button
                variant={selectedView === 'front' ? 'default' : 'outline'}
                onClick={() => setSelectedView('front')}
                size="sm"
              >
                Front
              </Button>
              <Button
                variant={selectedView === 'back' ? 'default' : 'outline'}
                onClick={() => setSelectedView('back')}
                size="sm"
              >
                Back
              </Button>
              <Button
                variant={selectedView === 'side' ? 'default' : 'outline'}
                onClick={() => setSelectedView('side')}
                size="sm"
              >
                Side
              </Button>
            </div>
          </div>

          <div>
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              <p className="text-muted-foreground mb-4">{product.description}</p>
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-2xl font-bold text-primary">
                  ${product.basePrice.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">per unit</span>
                <Badge variant="secondary">{product.supplier}</Badge>
                <Badge variant="outline">{product.category}</Badge>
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
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-full border-4 transition-all ${
                          selectedColor?.name === color.name
                            ? 'border-primary scale-110'
                            : 'border-border hover:border-primary/50'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                  {selectedColor && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Selected: {selectedColor.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label>Available Sizes</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.sizes.map((size) => (
                      <Badge key={size} variant="secondary">
                        {size}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="design" className="space-y-4 mt-6">
                <ArtworkUploader
                  onArtworkUploaded={handleArtworkUploaded}
                  onArtworkRemoved={handleArtworkRemoved}
                  maxFiles={3}
                  maxSizeMB={10}
                />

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
                      <span className="font-medium">{selectedColor?.name || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span className="font-medium">{totalQuantity} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Artwork:</span>
                      <span className="font-medium">{artworkUrl ? 'Uploaded' : 'None'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Custom Text:</span>
                      <span className="font-medium">{customText || 'None'}</span>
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
