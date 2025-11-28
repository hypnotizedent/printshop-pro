import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  ArrowLeft,
  Package,
  Download,
  Copy,
  CheckCircle,
  Clock,
  Truck,
} from '@phosphor-icons/react'
import { api } from '@/lib/api'
import { Order } from '@/types'
import { toast } from 'sonner'

export function OrderDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState<Order | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchOrder()
  }, [id])

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/customer/orders/${id}`)
      setOrder(response.data)
    } catch (error) {
      toast.error('Failed to fetch order details')
      navigate('/account')
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      QUOTE: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
      APPROVED: 'bg-green-500/10 text-green-700 border-green-500/20',
      IN_PRODUCTION: 'bg-blue-500/10 text-blue-700 border-blue-500/20',
      SHIPPED: 'bg-purple-500/10 text-purple-700 border-purple-500/20',
      COMPLETE: 'bg-green-600/10 text-green-800 border-green-600/20',
      CANCELLED: 'bg-red-500/10 text-red-700 border-red-500/20',
    }
    return colors[status] || 'bg-muted text-muted-foreground'
  }

  const statusSteps = [
    { key: 'QUOTE', label: 'Quote', icon: Clock },
    { key: 'APPROVED', label: 'Approved', icon: CheckCircle },
    { key: 'IN_PRODUCTION', label: 'Production', icon: Package },
    { key: 'SHIPPED', label: 'Shipped', icon: Truck },
    { key: 'COMPLETE', label: 'Complete', icon: CheckCircle },
  ]

  const getCurrentStepIndex = (status: string) => {
    return statusSteps.findIndex(step => step.key === status)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!order) {
    return null
  }

  const currentStepIndex = getCurrentStepIndex(order.status)

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
            <Button variant="ghost" onClick={() => navigate('/account')}>
              <ArrowLeft className="mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Order #{order.orderNumber}</h1>
              <p className="text-muted-foreground">
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            <Badge className={`${getStatusColor(order.status)} text-sm py-1 px-3`}>
              {order.status.replace('_', ' ')}
            </Badge>
          </div>

          <Card className="p-6 mb-6">
            <h2 className="font-semibold mb-4">Order Status</h2>
            <div className="relative">
              <div className="flex justify-between">
                {statusSteps.map((step, index) => {
                  const Icon = step.icon
                  const isActive = index <= currentStepIndex
                  const isCurrent = index === currentStepIndex
                  
                  return (
                    <div key={step.key} className="flex flex-col items-center flex-1">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors mb-2 ${
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}
                      >
                        <Icon className="h-6 w-6" weight={isActive ? 'fill' : 'regular'} />
                      </div>
                      <span className="text-xs font-medium text-center">{step.label}</span>
                    </div>
                  )
                })}
              </div>
              <div className="absolute top-6 left-0 right-0 h-0.5 bg-muted -z-10">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{item.productName}</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        Quantity: {item.quantity}
                      </p>
                      {item.customization && (
                        <div className="text-sm space-y-1">
                          {item.customization.text && (
                            <p className="text-muted-foreground">Text: {item.customization.text}</p>
                          )}
                          {item.customization.colors && item.customization.colors.length > 0 && (
                            <p className="text-muted-foreground">
                              Colors: {item.customization.colors.join(', ')}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${item.total.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">
                        ${item.unitPrice.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {order.trackingNumber && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Tracking Information</h2>
                <div className="flex items-center justify-between bg-muted/50 rounded-lg p-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                    <p className="font-mono font-medium">{order.trackingNumber}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(order.trackingNumber!)
                      toast.success('Tracking number copied')
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">${order.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">${order.total.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Paid</span>
                  <span className="font-medium text-green-600">${order.paid.toFixed(2)}</span>
                </div>
                {order.outstanding > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Outstanding</span>
                    <span className="font-medium text-red-600">${order.outstanding.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Customer</h2>
              <div className="space-y-2">
                <p className="font-medium">{order.customer.name}</p>
                <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                {order.customer.company && (
                  <p className="text-sm text-muted-foreground">{order.customer.company}</p>
                )}
              </div>
            </Card>

            <div className="space-y-3">
              <Button className="w-full">
                <Download className="mr-2" />
                Download Invoice
              </Button>
              <Button variant="outline" className="w-full" onClick={() => navigate('/quote-builder')}>
                <Copy className="mr-2" />
                Reorder
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
