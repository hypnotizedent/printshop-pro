import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Package, CheckCircle, XCircle } from '@phosphor-icons/react'
import { api } from '@/lib/api'
import { Quote } from '@/types'
import { toast } from 'sonner'

export function QuoteApproval() {
  const { token } = useParams()
  const navigate = useNavigate()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  const [quote, setQuote] = useState<Quote | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasSignature, setHasSignature] = useState(false)

  useEffect(() => {
    fetchQuote()
  }, [token])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#000'
  }, [])

  const fetchQuote = async () => {
    try {
      const response = await api.get(`/quotes/${token}`)
      setQuote(response.data)
    } catch (error: any) {
      toast.error('Quote not found or expired')
      navigate('/')
    } finally {
      setIsLoading(false)
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    setHasSignature(true)
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return
    
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasSignature(false)
  }

  const handleApprove = async () => {
    if (!agreedToTerms) {
      toast.error('Please agree to the terms and conditions')
      return
    }

    if (!hasSignature) {
      toast.error('Please provide your signature')
      return
    }

    setIsSubmitting(true)

    try {
      const canvas = canvasRef.current
      const signatureData = canvas?.toDataURL()

      await api.post(`/quotes/${token}/approve`, {
        signature: signatureData,
      })

      toast.success('Quote approved successfully!')
      navigate(`/quotes/${token}/payment`)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to approve quote')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReject = async () => {
    if (!confirm('Are you sure you want to reject this quote?')) {
      return
    }

    setIsSubmitting(true)

    try {
      await api.post(`/quotes/${token}/reject`)
      toast.success('Quote rejected')
      navigate('/')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to reject quote')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!quote) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">Quote Approval</h1>
          <p className="text-muted-foreground">Please review and approve your quote</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Customer Information</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Name:</span>
                  <span className="font-medium">{quote.customer.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{quote.customer.email}</span>
                </div>
                {quote.customer.company && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Company:</span>
                    <span className="font-medium">{quote.customer.company}</span>
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Quote Details</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service:</span>
                  <span className="font-medium">{quote.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-medium">{quote.quantity} units</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Valid Until:</span>
                  <span className="font-medium">
                    {new Date(quote.validUntil).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {quote.description && (
                <>
                  <Separator className="my-4" />
                  <div>
                    <h3 className="font-medium mb-2">Description</h3>
                    <p className="text-sm text-muted-foreground">{quote.description}</p>
                  </div>
                </>
              )}
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Line Items</h2>
              <div className="space-y-4">
                {quote.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-start pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{item.productName}</h3>
                      <p className="text-sm text-muted-foreground">
                        Quantity: {item.quantity}
                      </p>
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

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Signature</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Please sign below to approve this quote
              </p>
              <div className="border-2 border-border rounded-lg overflow-hidden mb-3">
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={200}
                  className="w-full cursor-crosshair bg-white"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
              </div>
              <Button variant="outline" size="sm" onClick={clearSignature}>
                Clear Signature
              </Button>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="terms"
                  checked={agreedToTerms}
                  onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="terms" className="cursor-pointer">
                    I agree to the terms and conditions
                  </Label>
                  {quote.terms && (
                    <p className="text-sm text-muted-foreground mt-2">{quote.terms}</p>
                  )}
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleApprove}
                disabled={isSubmitting || !agreedToTerms || !hasSignature}
              >
                <CheckCircle className="mr-2" weight="fill" />
                {isSubmitting ? 'Processing...' : 'Approve Quote'}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleReject}
                disabled={isSubmitting}
              >
                <XCircle className="mr-2" />
                Reject
              </Button>
            </div>
          </div>

          <div>
            <Card className="p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4">Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">${quote.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">${quote.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">${quote.total.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
