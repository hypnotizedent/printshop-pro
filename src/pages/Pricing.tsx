import { useState } from 'react'
import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { useNavigate } from 'react-router-dom'
import {
  CheckCircle,
  ArrowRight,
  Sparkle,
  Lightning,
  Star
} from '@phosphor-icons/react'

export function Pricing() {
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(100)

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small teams and events',
      price: 'From $8.99/item',
      features: [
        'Up to 100 items per order',
        'Standard products',
        'Basic design support',
        'Email support',
        '5-7 day turnaround',
        'Standard shipping',
      ],
      cta: 'Start Now',
      popular: false,
    },
    {
      name: 'Business',
      description: 'For growing companies and regular orders',
      price: 'From $6.99/item',
      features: [
        'Up to 500 items per order',
        'All products available',
        'Priority design support',
        'Phone & email support',
        '3-5 day turnaround',
        'Free rush available',
        'Volume discounts',
        'Dedicated account manager',
      ],
      cta: 'Get Started',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'Custom solutions for large organizations',
      price: 'Custom pricing',
      features: [
        'Unlimited order sizes',
        'All products + custom options',
        'Dedicated design team',
        '24/7 priority support',
        '2-4 day turnaround',
        'Free expedited shipping',
        'Maximum volume discounts',
        'API access',
        'Custom integrations',
        'SLA guarantees',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  const volumeDiscounts = [
    { min: 25, max: 49, discount: 0, price: 8.99 },
    { min: 50, max: 99, discount: 5, price: 8.54 },
    { min: 100, max: 249, discount: 10, price: 8.09 },
    { min: 250, max: 499, discount: 15, price: 7.64 },
    { min: 500, max: 999, discount: 20, price: 7.19 },
    { min: 1000, max: Infinity, discount: 25, price: 6.74 },
  ]

  const getCurrentDiscount = () => {
    return volumeDiscounts.find(d => quantity >= d.min && quantity <= d.max) || volumeDiscounts[0]
  }

  const currentDiscount = getCurrentDiscount()
  const totalPrice = quantity * currentDiscount.price

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <Sparkle className="inline-block mr-2 h-4 w-4" weight="fill" />
              Transparent Pricing
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Simple, Fair Pricing
              <span className="block text-primary mt-2">That Grows With You</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              No hidden fees. No surprises. Just honest pricing that rewards volume.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Calculate Your Price</h3>
              <p className="text-muted-foreground">
                See how much you can save with volume discounts
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-4">
                  <label className="text-lg font-semibold">Quantity</label>
                  <span className="text-2xl font-bold text-primary">{quantity} items</span>
                </div>
                <Slider
                  value={[quantity]}
                  onValueChange={(value) => setQuantity(value[0])}
                  min={25}
                  max={1000}
                  step={25}
                  className="mb-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>25</span>
                  <span>1000+</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border-2 border-primary/20">
                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Price Per Item</p>
                    <p className="text-3xl font-bold">${currentDiscount.price.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Volume Discount</p>
                    <p className="text-3xl font-bold text-green-600">{currentDiscount.discount}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Price</p>
                    <p className="text-3xl font-bold text-primary">${totalPrice.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <Button 
                size="lg" 
                className="w-full" 
                onClick={() => navigate('/quote-builder')}
              >
                Get Instant Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Volume Discount Table */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Volume Discount Tiers
            </h2>
            <p className="text-xl text-muted-foreground">
              The more you order, the more you save
            </p>
          </div>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Quantity</th>
                    <th className="px-6 py-4 text-left font-semibold">Discount</th>
                    <th className="px-6 py-4 text-left font-semibold">Price Per Item</th>
                    <th className="px-6 py-4 text-left font-semibold">Example Total (100 items)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {volumeDiscounts.map((tier, i) => (
                    <tr key={i} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 font-medium">
                        {tier.min} - {tier.max === Infinity ? '∞' : tier.max}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={tier.discount > 0 ? 'default' : 'secondary'}>
                          {tier.discount}% OFF
                        </Badge>
                      </td>
                      <td className="px-6 py-4 font-semibold text-primary">
                        ${tier.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        ${(Math.min(100, tier.max) * tier.price).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground">
              Select the plan that fits your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <Card
                key={i}
                className={`p-8 relative ${
                  plan.popular ? 'border-2 border-primary shadow-lg' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="px-4 py-1 gap-2">
                      <Star weight="fill" className="h-4 w-4" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <p className="text-3xl font-bold text-primary">{plan.price}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" weight="fill" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  variant={plan.popular ? 'default' : 'outline'}
                  className="w-full"
                  onClick={() => {
                    if (plan.name === 'Enterprise') {
                      // Contact sales flow
                      window.location.href = 'mailto:sales@printflow.com'
                    } else {
                      navigate('/quote-builder')
                    }
                  }}
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'Are there any hidden fees?',
                a: 'No. Our pricing is completely transparent. The price you see includes the product and printing. Shipping is calculated separately based on your location and speed preference.',
              },
              {
                q: 'Can I get a custom quote for large orders?',
                a: 'Absolutely! For orders over 1,000 items or custom requirements, contact our sales team for personalized pricing.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and offer net terms for established businesses.',
              },
              {
                q: 'Is there a minimum order quantity?',
                a: 'Our minimum order is 25 items, but we recommend ordering 100+ to take advantage of volume discounts.',
              },
            ].map((faq, i) => (
              <Card key={i} className="p-6">
                <h4 className="font-semibold text-lg mb-2">{faq.q}</h4>
                <p className="text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get an instant quote and see exactly what you'll pay—no surprises
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/quote-builder')}
            className="h-14 px-8 text-lg"
          >
            Calculate Your Price
            <Lightning className="ml-2 h-5 w-5" weight="fill" />
          </Button>
        </div>
      </section>
    </div>
  )
}
