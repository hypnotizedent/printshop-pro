import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuote, QuoteItem } from '@/contexts/QuoteContext'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Package, 
  Trash, 
  ShoppingCart, 
  ArrowRight,
  PencilSimple 
} from '@phosphor-icons/react'
import { api } from '@/lib/api'
import { toast } from 'sonner'

export function Cart() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, removeItem, clearItems, totalEstimate } = useQuote()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [rushProduction, setRushProduction] = useState(false)
  const [discountCode, setDiscountCode] = useState('')

  const rushFee = rushProduction ? totalEstimate * 0.3 : 0
  const estimatedTax = totalEstimate * 0.08
  const grandTotal = totalEstimate + rushFee + estimatedTax

  const handleSubmitQuote = async () => {
    if (items.length === 0) {
      toast.error('Your cart is empty')
      return
    }

    if (!user) {
      navigate('/login', { state: { from: '/cart' } })
      toast.info('Please log in to submit your quote')
      return
    }

    setIsSubmitting(true)
    try {
      await api.post('/quotes/request', {
        items: items.map(item => ({
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          colors: item.colors,
          sizes: item.sizes,
          artwork: item.artwork.map(a => ({
            url: a.url,
            fileId: a.fileId,
            position: a.position
          })),
          text: item.text,
          estimatedPrice: item.estimatedPrice
        })),
        specialInstructions,
        rushProduction,
        discountCode: discountCode || undefined,
        totals: {
          subtotal: totalEstimate,
          rushFee,
          estimatedTax,
          grandTotal
        }
      })

      toast.success('Quote request submitted successfully!')
      clearItems()
      navigate('/account', { state: { showQuotes: true } })
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit quote request')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b border-border bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                <Package className="h-8 w-8 text-primary" weight="duotone" />
                <span className="text-2xl font-bold text-primary">PrintFlow</span>
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <ShoppingCart className="h-24 w-24 mx-auto text-muted-foreground mb-6" weight="duotone" />
          <h1 className="text-3xl font-bold mb-4">Your Quote Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">
            Start building your custom print order by browsing our product catalog
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/catalog')}>
              Browse Products
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/quote-builder')}>
              Quote Builder
            </Button>
          </div>
        </div>
      </div>
    )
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
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="px-3 py-1">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </Badge>
              <Button variant="ghost" onClick={() => navigate('/catalog')}>
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Review Your Quote</h1>
          <p className="text-muted-foreground">
            Review your items and submit your quote request
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                    {item.artwork.length > 0 ? (
                      <img 
                        src={item.artwork[0].url} 
                        alt="Artwork preview"
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <Package className="h-12 w-12 text-muted-foreground" weight="duotone" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{item.productName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {item.quantity} items
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">
                          ${item.estimatedPrice.toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          ${(item.estimatedPrice / item.quantity).toFixed(2)} each
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.colors.map(color => (
                        <Badge key={color} variant="secondary" className="text-xs">
                          {color}
                        </Badge>
                      ))}
                      {item.artwork.length > 0 && (
                        <Badge variant="outline" className="text-xs">
                          {item.artwork.length} {item.artwork.length === 1 ? 'artwork' : 'artworks'}
                        </Badge>
                      )}
                      {item.text && (
                        <Badge variant="outline" className="text-xs">
                          Custom text
                        </Badge>
                      )}
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">Sizes:</span>{' '}
                      {Object.entries(item.sizes)
                        .filter(([_, qty]) => qty > 0)
                        .map(([size, qty]) => `${size}: ${qty}`)
                        .join(', ')}
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => navigate(`/customize/${item.productId}`)}
                      >
                        <PencilSimple className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          removeItem(index)
                          toast.success('Item removed from quote')
                        }}
                      >
                        <Trash className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="space-y-4">
            <Card className="p-6 sticky top-24">
              <h3 className="font-semibold text-lg mb-4">Quote Summary</h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${totalEstimate.toFixed(2)}</span>
                </div>

                {rushProduction && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Rush Production (30%)</span>
                    <span className="font-medium">${rushFee.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Tax (8%)</span>
                  <span className="font-medium">${estimatedTax.toFixed(2)}</span>
                </div>

                <Separator />

                <div className="flex justify-between">
                  <span className="font-semibold text-lg">Estimated Total</span>
                  <span className="font-bold text-xl text-primary">
                    ${grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <Label htmlFor="discount-code" className="text-sm">
                    Discount Code (Optional)
                  </Label>
                  <Input
                    id="discount-code"
                    placeholder="Enter code"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="rush"
                    checked={rushProduction}
                    onChange={(e) => setRushProduction(e.target.checked)}
                    className="rounded border-border"
                  />
                  <Label htmlFor="rush" className="text-sm cursor-pointer">
                    Rush Production (+30%)
                  </Label>
                </div>

                <div>
                  <Label htmlFor="instructions" className="text-sm">
                    Special Instructions (Optional)
                  </Label>
                  <Textarea
                    id="instructions"
                    placeholder="Any special requirements or notes..."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="mt-1"
                    rows={4}
                  />
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full"
                onClick={handleSubmitQuote}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Quote Request
                    <ArrowRight className="ml-2" />
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                You'll receive a detailed quote via email within 24 hours
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
