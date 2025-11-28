import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'
import { ArrowLeft, ArrowRight, Check, Upload, Package } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { api } from '@/lib/api'
import { SizeBreakdown } from '@/types'

const steps = [
  { id: 1, title: 'Product Selection', description: 'Choose your product type' },
  { id: 2, title: 'Quantity', description: 'Select quantity and pricing' },
  { id: 3, title: 'Customization', description: 'Upload artwork and choose colors' },
  { id: 4, title: 'Review', description: 'Review and submit your quote' },
]

const productTypes = [
  { id: 'tshirts', name: 'T-Shirts', basePrice: 8.99, emoji: '👕' },
  { id: 'hoodies', name: 'Hoodies', basePrice: 24.99, emoji: '🧥' },
  { id: 'hats', name: 'Hats & Caps', basePrice: 12.99, emoji: '🧢' },
  { id: 'bags', name: 'Tote Bags', basePrice: 6.99, emoji: '👜' },
]

export function QuoteBuilder() {
  const location = useLocation()
  const navigate = useNavigate()
  const initialPrompt = (location.state as any)?.prompt || ''

  const [currentStep, setCurrentStep] = useState(1)
  const [selectedProduct, setSelectedProduct] = useState('')
  const [quantity, setQuantity] = useState(100)
  const [description, setDescription] = useState(initialPrompt)
  const [files, setFiles] = useState<File[]>([])
  const [colors, setColors] = useState<string[]>([])
  const [customText, setCustomText] = useState('')
  const [sizes, setSizes] = useState<SizeBreakdown>({
    S: 20,
    M: 30,
    L: 30,
    XL: 20,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (initialPrompt) {
      setDescription(initialPrompt)
    }
  }, [initialPrompt])

  const basePrice = productTypes.find(p => p.id === selectedProduct)?.basePrice || 0
  const volumeDiscount = quantity >= 500 ? 0.15 : quantity >= 250 ? 0.10 : quantity >= 100 ? 0.05 : 0
  const pricePerUnit = basePrice * (1 - volumeDiscount)
  const estimatedTotal = quantity * pricePerUnit

  const handleNext = () => {
    if (currentStep === 1 && !selectedProduct) {
      toast.error('Please select a product')
      return
    }
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      if (newFiles.length + files.length > 5) {
        toast.error('Maximum 5 files allowed')
        return
      }
      setFiles([...files, ...newFiles])
    }
  }

  const handleSubmit = async () => {
    if (!description.trim()) {
      toast.error('Please provide a description')
      return
    }

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append('service', selectedProduct)
      formData.append('quantity', quantity.toString())
      formData.append('description', description)
      
      files.forEach((file, index) => {
        formData.append(`file${index}`, file)
      })

      if (colors.length > 0) {
        formData.append('colors', JSON.stringify(colors))
      }
      if (customText) {
        formData.append('text', customText)
      }
      formData.append('sizes', JSON.stringify(sizes))

      await api.post('/quotes/request', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      toast.success('Quote request submitted successfully!')
      navigate('/account', { state: { showQuotes: true } })
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit quote request')
    } finally {
      setIsSubmitting(false)
    }
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
            <Button variant="ghost" onClick={() => navigate('/')}>
              Exit
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                      currentStep > step.id
                        ? 'bg-primary text-primary-foreground'
                        : currentStep === step.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.id ? <Check weight="bold" /> : step.id}
                  </div>
                  <div className="text-sm font-medium mt-2 text-center hidden sm:block">
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${
                      currentStep > step.id ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="p-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Select Your Product</h2>
                <p className="text-muted-foreground">Choose the type of product you want to customize</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {productTypes.map((product) => (
                  <Card
                    key={product.id}
                    className={`p-6 cursor-pointer transition-all hover:shadow-md ${
                      selectedProduct === product.id
                        ? 'border-2 border-primary bg-primary/5'
                        : 'border-2 border-transparent'
                    }`}
                    onClick={() => setSelectedProduct(product.id)}
                  >
                    <div className="text-5xl mb-3">{product.emoji}</div>
                    <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                    <p className="text-muted-foreground">From ${product.basePrice}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Select Quantity</h2>
                <p className="text-muted-foreground">Choose how many items you need</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-lg font-semibold">Quantity: {quantity}</Label>
                  <Slider
                    value={[quantity]}
                    onValueChange={(value) => setQuantity(value[0])}
                    min={25}
                    max={5000}
                    step={25}
                    className="mt-4"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>25</span>
                    <span>5000+</span>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-6 space-y-2">
                  <div className="flex justify-between">
                    <span>Base price per unit:</span>
                    <span className="font-medium">${basePrice.toFixed(2)}</span>
                  </div>
                  {volumeDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Volume discount ({(volumeDiscount * 100).toFixed(0)}%):</span>
                      <span className="font-medium">-${(basePrice * volumeDiscount).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Price per unit:</span>
                    <span className="font-medium">${pricePerUnit.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span>Estimated Total:</span>
                    <span className="text-primary">${estimatedTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-cyan/10 border border-cyan rounded-lg p-4">
                  <p className="text-sm font-medium text-cyan">
                    💡 Tip: Order 250+ units to unlock a 10% discount!
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Customize Your Product</h2>
                <p className="text-muted-foreground">Upload artwork, add text, and choose colors</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your customization needs..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>Upload Artwork (Max 5 files)</Label>
                  <div className="mt-2 border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                    <Input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <Label htmlFor="file-upload" className="cursor-pointer">
                      <span className="text-primary font-medium hover:underline">Click to upload</span>
                      <span className="text-muted-foreground"> or drag and drop</span>
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">PNG, JPG, PDF up to 10MB</p>
                  </div>
                  {files.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {files.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-muted/50 rounded px-3 py-2"
                        >
                          <span className="text-sm truncate">{file.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setFiles(files.filter((_, i) => i !== index))}
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="customText">Custom Text (Optional)</Label>
                  <Input
                    id="customText"
                    placeholder="e.g., Company name, slogan..."
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>Size Breakdown</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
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
                    Total: {Object.values(sizes).reduce((a, b) => a + b, 0)} items
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Review Your Quote</h2>
                <p className="text-muted-foreground">Check everything before submitting</p>
              </div>

              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-6">
                  <h3 className="font-semibold mb-4">Quote Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Product:</span>
                      <span className="font-medium">
                        {productTypes.find(p => p.id === selectedProduct)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span className="font-medium">{quantity} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price per unit:</span>
                      <span className="font-medium">${pricePerUnit.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Artwork files:</span>
                      <span className="font-medium">{files.length} file(s)</span>
                    </div>
                    {customText && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Custom text:</span>
                        <span className="font-medium">{customText}</span>
                      </div>
                    )}
                    <div className="pt-3 border-t border-border">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Estimated Total:</span>
                        <span className="text-primary">${estimatedTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-accent/10 border border-accent rounded-lg p-4">
                  <p className="text-sm">
                    <strong>Note:</strong> This is an estimated quote. We'll review your request and send you a
                    detailed quote within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1 || isSubmitting}
            >
              <ArrowLeft className="mr-2" />
              Back
            </Button>

            {currentStep < 4 ? (
              <Button onClick={handleNext}>
                Next
                <ArrowRight className="ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
              </Button>
            )}
          </div>
        </Card>

        <div className="mt-6 sticky bottom-4 bg-white rounded-lg shadow-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Estimated Total</p>
              <p className="text-2xl font-bold text-primary">${estimatedTotal.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">
                {quantity} × ${pricePerUnit.toFixed(2)}
              </p>
              {volumeDiscount > 0 && (
                <p className="text-sm text-green-600 font-medium">
                  {(volumeDiscount * 100).toFixed(0)}% volume discount applied
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
