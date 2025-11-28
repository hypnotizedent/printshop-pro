import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  Package, 
  MagnifyingGlass,
  CheckCircle,
  Clock,
  Truck,
  XCircle 
} from '@phosphor-icons/react'
import { api } from '@/lib/api'
import { Order } from '@/types'
import { toast } from 'sonner'

export function OrderTracking() {
  const navigate = useNavigate()
  const { orderNumber: urlOrderNumber } = useParams()
  const [orderNumber, setOrderNumber] = useState(urlOrderNumber || '')
  const [email, setEmail] = useState('')
  const [order, setOrder] = useState<Order | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!orderNumber || !email) {
      toast.error('Please enter both order number and email')
      return
    }

    setIsLoading(true)
    setHasSearched(true)
    
    try {
      const response = await api.get(`/orders/track/${orderNumber}`, {
        params: { email }
      })
      setOrder(response.data.order)
    } catch (error: any) {
      if (error.response?.status === 404) {
        toast.error('Order not found. Please check your order number and email.')
      } else {
        toast.error('Failed to track order')
      }
      setOrder(null)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETE':
        return <CheckCircle className="h-8 w-8 text-green-600" weight="fill" />
      case 'SHIPPED':
        return <Truck className="h-8 w-8 text-purple-600" weight="fill" />
      case 'IN_PRODUCTION':
        return <Package className="h-8 w-8 text-blue-600" weight="fill" />
      case 'CANCELLED':
        return <XCircle className="h-8 w-8 text-red-600" weight="fill" />
      default:
        return <Clock className="h-8 w-8 text-yellow-600" weight="fill" />
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'QUOTE':
        return 'Quote Pending'
      case 'APPROVED':
        return 'Approved - Processing'
      case 'IN_PRODUCTION':
        return 'In Production'
      case 'SHIPPED':
        return 'Shipped'
      case 'COMPLETE':
        return 'Complete'
      case 'CANCELLED':
        return 'Cancelled'
      default:
        return status
    }
  }

  const statusSteps = [
    { status: 'QUOTE', label: 'Quote Received' },
    { status: 'APPROVED', label: 'Approved' },
    { status: 'IN_PRODUCTION', label: 'Production' },
    { status: 'SHIPPED', label: 'Shipped' },
    { status: 'COMPLETE', label: 'Delivered' },
  ]

  const getCurrentStepIndex = (status: string) => {
    const index = statusSteps.findIndex(s => s.status === status)
    return index === -1 ? 0 : index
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
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </div>
        </div>
      </nav>

      <div className="bg-primary text-primary-foreground py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Track Your Order</h1>
          <p className="text-xl opacity-90">
            Enter your order number and email to see your order status
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-8 mb-8">
          <form onSubmit={handleTrackOrder} className="space-y-6">
            <div>
              <Label htmlFor="order-number">Order Number</Label>
              <div className="relative mt-2">
                <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="order-number"
                  type="text"
                  placeholder="e.g., ORD-12345"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2"
                required
              />
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Tracking...
                </>
              ) : (
                <>
                  <MagnifyingGlass className="mr-2" />
                  Track Order
                </>
              )}
            </Button>
          </form>
        </Card>

        {order && (
          <div className="space-y-6">
            <Card className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Order {order.orderNumber}</h2>
                  <p className="text-muted-foreground">
                    Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  {getStatusIcon(order.status)}
                  <p className="font-semibold mt-2">{getStatusText(order.status)}</p>
                </div>
              </div>

              <div className="mb-8">
                <div className="relative">
                  <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
                  <div 
                    className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500"
                    style={{ width: `${(getCurrentStepIndex(order.status) / (statusSteps.length - 1)) * 100}%` }}
                  />
                  
                  <div className="relative flex justify-between">
                    {statusSteps.map((step, index) => {
                      const isComplete = index <= getCurrentStepIndex(order.status)
                      const isCurrent = index === getCurrentStepIndex(order.status)
                      
                      return (
                        <div key={step.status} className="flex flex-col items-center">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                              isComplete
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground'
                            } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}
                          >
                            {isComplete ? (
                              <CheckCircle className="h-6 w-6" weight="fill" />
                            ) : (
                              <div className="w-2 h-2 rounded-full bg-current" />
                            )}
                          </div>
                          <span
                            className={`text-xs mt-2 text-center ${
                              isComplete ? 'text-foreground font-medium' : 'text-muted-foreground'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {order.trackingNumber && (
                <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                      <p className="font-mono font-semibold">{order.trackingNumber}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Track Package
                    </Button>
                  </div>
                </div>
              )}
            </Card>

            <Card className="p-8">
              <h3 className="font-semibold text-lg mb-4">Order Items</h3>
              <div className="space-y-4">
                {order.items.map(item => (
                  <div key={item.id} className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-medium">{item.productName}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-medium">${item.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">${order.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-muted/30">
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Have questions about your order? Our support team is here to help.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Contact Support
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigate('/login')}>
                  Create Account to Manage Order
                </Button>
              </div>
            </Card>
          </div>
        )}

        {!order && hasSearched && !isLoading && (
          <Card className="p-12 text-center">
            <XCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground" weight="duotone" />
            <h3 className="text-xl font-semibold mb-2">Order Not Found</h3>
            <p className="text-muted-foreground mb-6">
              Please check your order number and email address and try again.
            </p>
            <p className="text-sm text-muted-foreground">
              If you continue to have issues,{' '}
              <Button variant="link" className="p-0 h-auto">
                contact our support team
              </Button>
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
