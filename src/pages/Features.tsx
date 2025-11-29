import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useNavigate } from 'react-router-dom'
import {
  Lightning,
  Palette,
  Package,
  Truck,
  ChartLineUp,
  Users,
  Robot,
  CloudArrowUp,
  ShieldCheck,
  Clock,
  CreditCard,
  Globe,
  CheckCircle,
  ArrowRight,
  Sparkle
} from '@phosphor-icons/react'

export function Features() {
  const navigate = useNavigate()

  const mainFeatures = [
    {
      icon: Robot,
      title: 'AI-Powered Quotes',
      description: 'Our intelligent AI understands your requirements in natural language and provides instant, accurate quotes. No more waiting for sales reps.',
      benefits: ['Natural language processing', 'Instant price calculations', 'Smart product recommendations'],
    },
    {
      icon: Palette,
      title: 'Advanced Design Tools',
      description: 'Upload your artwork in any format, or use our design tools to create from scratch. We support all major file types and provide design assistance.',
      benefits: ['All file formats supported', 'Live design preview', 'Free design consultation'],
    },
    {
      icon: Package,
      title: 'Premium Quality Products',
      description: 'Work directly with trusted suppliers. Every product is quality-checked before shipping to ensure you receive exactly what you expect.',
      benefits: ['Direct supplier partnerships', 'Quality inspections', 'Material certifications'],
    },
    {
      icon: Truck,
      title: 'Fast, Reliable Delivery',
      description: 'Quick turnaround times without compromising quality. Real-time tracking keeps you updated every step of the way.',
      benefits: ['3-5 day average turnaround', 'Real-time tracking', 'Multiple shipping options'],
    },
    {
      icon: ChartLineUp,
      title: 'Smart Volume Pricing',
      description: 'Automatic volume discounts that scale with your order. The more you order, the more you save—no negotiation needed.',
      benefits: ['Automatic discounts', 'Transparent pricing', 'Bulk order optimization'],
    },
    {
      icon: Users,
      title: '24/7 Dedicated Support',
      description: 'Real humans ready to help. Our support team ensures your project succeeds from quote to delivery.',
      benefits: ['Live chat support', 'Expert guidance', 'Quick response times'],
    },
  ]

  const additionalFeatures = [
    {
      icon: CloudArrowUp,
      title: 'Cloud Storage',
      description: 'Your designs and order history stored securely in the cloud',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Payments',
      description: 'Industry-standard encryption for all transactions',
    },
    {
      icon: Clock,
      title: 'Order Tracking',
      description: 'Real-time updates on your order status and shipping',
    },
    {
      icon: CreditCard,
      title: 'Flexible Payment',
      description: 'Multiple payment options including net terms for businesses',
    },
    {
      icon: Globe,
      title: 'Worldwide Shipping',
      description: 'Ship to anywhere in the world with our logistics partners',
    },
    {
      icon: CheckCircle,
      title: 'Quality Guarantee',
      description: "100% satisfaction guarantee or we'll make it right",
    },
  ]

  const integrations = [
    'Shopify', 'WooCommerce', 'BigCommerce', 'Magento',
    'Salesforce', 'HubSpot', 'Zapier', 'Slack'
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <Sparkle className="inline-block mr-2 h-4 w-4" weight="fill" />
              Powerful Features
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Everything You Need to
              <span className="block text-primary mt-2">Create Amazing Products</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              From AI-powered quotes to real-time tracking, we've built the most comprehensive custom printing platform in the industry.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate('/quote-builder')}>
                Try It Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/pricing')}>
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainFeatures.map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card key={i} className="p-8 hover:shadow-lg transition-all border-2 hover:border-primary/50">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="h-7 w-7 text-primary" weight="duotone" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" weight="fill" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              And Much More
            </h2>
            <p className="text-xl text-muted-foreground">
              Additional features to make your experience seamless
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card key={i} className="p-6 hover:shadow-md transition-all">
                  <Icon className="h-8 w-8 text-primary mb-4" weight="duotone" />
                  <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">
              <Globe className="inline-block mr-2 h-4 w-4" />
              Integrations
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Works With Your Favorite Tools
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Seamlessly integrate with the platforms you already use
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((integration, i) => (
              <div
                key={i}
                className="px-6 py-3 bg-card border border-border rounded-lg font-medium hover:border-primary hover:shadow-md transition-all"
              >
                {integration}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Can't find what you're looking for?{' '}
              <button className="text-primary hover:underline font-medium">
                Request an integration
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of businesses using PrintFlow to create amazing custom products
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/quote-builder')}
            className="h-14 px-8 text-lg"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  )
}
