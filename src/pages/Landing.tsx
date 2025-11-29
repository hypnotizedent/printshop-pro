import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowRight, 
  Sparkle, 
  Lightning, 
  CheckCircle,
  Palette,
  Package,
  Truck,
  ChartLineUp,
  Users,
  Clock,
  ShieldCheck,
  Quotes
} from '@phosphor-icons/react'
import { Navigation } from '@/components/Navigation'

export function Landing() {
  const [prompt, setPrompt] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim()) {
      navigate('/quote-builder', { state: { prompt } })
    }
  }

  const examples = [
    '100 black hoodies with my logo embroidered on the chest',
    '50 custom t-shirts for my company team building event next month',
    'I need branded merchandise for our startup launch - thinking hats and tote bags',
    'Custom athletic wear for my esports team with our logo and player names',
  ]

  const stats = [
    { value: '50K+', label: 'Orders Fulfilled', icon: Package },
    { value: '99.8%', label: 'Client Satisfaction', icon: CheckCircle },
    { value: '3-5 Days', label: 'Average Turnaround', icon: Clock },
    { value: '24/7', label: 'Support Available', icon: ShieldCheck },
  ]

  const features = [
    {
      icon: Lightning,
      title: 'Instant Quotes',
      description: 'Get accurate pricing in seconds, not days. Our AI understands your needs and provides transparent quotes immediately.',
    },
    {
      icon: Palette,
      title: 'Design Freedom',
      description: 'Upload your artwork or describe your vision. We support all file formats and provide design assistance.',
    },
    {
      icon: Package,
      title: 'Premium Quality',
      description: 'Work with trusted suppliers and high-quality materials. Every product is inspected before shipping.',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality. Track your order every step of the way.',
    },
    {
      icon: ChartLineUp,
      title: 'Volume Discounts',
      description: 'The more you order, the more you save. Automatic pricing that scales with your quantity.',
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Real people ready to help. Our team ensures your project succeeds from quote to delivery.',
    },
  ]

  const testimonials = [
    {
      quote: "PrintFlow made ordering custom merchandise incredibly easy. The AI understood exactly what we needed.",
      author: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechStart Inc.",
    },
    {
      quote: "Best pricing and turnaround time we've experienced. The quality exceeded our expectations.",
      author: "Michael Chen",
      role: "Event Coordinator",
      company: "Summit Events",
    },
    {
      quote: "From concept to delivery, everything was seamless. The platform is intuitive and the support is excellent.",
      author: "Emily Rodriguez",
      role: "Brand Manager",
      company: "Lifestyle Co.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation transparent />

      {/* Hero Section - GitHub Copilot Style */}
      <section className="relative overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 dark:from-primary/10 dark:via-background dark:to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(168,85,247,0.08),transparent_50%)]" />
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-32">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium">
              <Sparkle className="inline-block mr-2 h-4 w-4" weight="fill" />
              AI-Powered Custom Printing Platform
            </Badge>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-foreground mb-2">Tell us what you need.</span>
              <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                We'll bring it to life.
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              Custom apparel and merchandise made simple. Just describe your vision, and our platform handles the rest—from instant quotes to doorstep delivery.
            </p>
          </div>

          {/* GitHub Copilot-Style Chat Input */}
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="relative group">
              <div className="relative bg-card border-2 border-border rounded-2xl shadow-2xl transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative p-6">
                  <label className="block text-sm font-medium text-muted-foreground mb-3">
                    What would you like to create?
                  </label>
                  
                  <Textarea
                    placeholder="Example: I need 100 black hoodies with my logo embroidered on the chest for my startup's team..."
                    value={prompt}
                    onChange={(e) => {
                      setPrompt(e.target.value)
                      setIsTyping(true)
                    }}
                    onBlur={() => setIsTyping(false)}
                    className="min-h-[120px] text-lg resize-none border-0 focus-visible:ring-0 bg-transparent placeholder:text-muted-foreground/50"
                  />
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground">
                      {prompt.length > 0 && (
                        <span className="inline-flex items-center gap-2">
                          <CheckCircle weight="fill" className="h-4 w-4 text-green-500" />
                          Looking good!
                        </span>
                      )}
                    </div>
                    
                    <Button
                      type="submit"
                      size="lg"
                      disabled={!prompt.trim()}
                      className="gap-2 px-6"
                    >
                      Get Instant Quote
                      <ArrowRight className="h-5 w-5" weight="bold" />
                    </Button>
                  </div>
                </div>
              </div>
            </form>

            {/* Quick Examples */}
            <div className="mt-8">
              <p className="text-sm text-muted-foreground mb-4 text-center">Or try these examples:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {examples.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setPrompt(example)
                      navigate('/quote-builder', { state: { prompt: example } })
                    }}
                    className="text-sm px-4 py-2 rounded-lg border border-border bg-card hover:bg-accent hover:border-primary transition-all cursor-pointer text-left"
                  >
                    <Quotes className="inline-block mr-2 h-4 w-4 text-muted-foreground" />
                    {example}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="text-center">
                  <Icon className="h-8 w-8 text-primary mx-auto mb-3" weight="duotone" />
                  <div className="text-3xl sm:text-4xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Lightning weight="fill" className="inline-block mr-2 h-4 w-4" />
              Platform Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to Create Amazing Custom Products
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From concept to delivery, we've built tools to make custom printing effortless
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card key={i} className="p-6 hover:shadow-lg transition-all border-2 hover:border-primary/50 group">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-primary" weight="duotone" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" onClick={() => navigate('/features')}>
              Explore All Features
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Loved by Thousands of Businesses
            </h2>
            <p className="text-xl text-muted-foreground">
              See what our customers have to say
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <Card key={i} className="p-8 relative">
                <Quotes className="absolute top-6 right-6 h-8 w-8 text-primary/20" weight="fill" />
                <p className="text-lg mb-6 leading-relaxed relative z-10">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary opacity-90" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzAtMS4xLjktMiAyLTJoMTBjMS4xIDAgMiAuOSAyIDJ2MTBjMCAxLjEtLjkgMi0yIDJIMzhjLTEuMSAwLTItLjktMi0yVjE0ek0xNCAxNGMwLTEuMS45LTIgMi0yaDEwYzEuMSAwIDIgLjkgMiAydjEwYzAgMS4xLS45IDItMiAySDE2Yy0xLjEgMC0yLS45LTItMlYxNHpNMzYgMzZjMC0xLjEuOS0yIDItMmgxMGMxLjEgMCAyIC45IDIgMnYxMGMwIDEuMS0uOSAyLTIgMkgzOGMtMS4xIDAtMi0uOS0yLTJWMzZ6TTE0IDM2YzAtMS4xLjktMiAyLTJoMTBjMS4xIDAgMiAuOSAyIDJ2MTBjMCAxLjEtLjkgMi0yIDJIMTZjLTEuMSAwLTItLjktMi0yVjM2eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="relative max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Bring Your Ideas to Life?
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Join thousands of businesses who trust PrintFlow for their custom printing needs. Get started in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate('/quote-builder')}
              className="h-14 px-8 text-lg font-semibold"
            >
              Get Instant Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/catalog')}
              className="h-14 px-8 text-lg font-semibold bg-white/10 hover:bg-white/20 text-white border-white/30"
            >
              Browse Products
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Package className="h-8 w-8 text-primary" weight="duotone" />
                <span className="text-xl font-bold">PrintFlow</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Custom printing made simple with AI-powered quotes and premium quality.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => navigate('/features')} className="hover:text-primary">Features</button></li>
                <li><button onClick={() => navigate('/pricing')} className="hover:text-primary">Pricing</button></li>
                <li><button onClick={() => navigate('/catalog')} className="hover:text-primary">Catalog</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => navigate('/about')} className="hover:text-primary">About</button></li>
                <li><button onClick={() => navigate('/track')} className="hover:text-primary">Track Order</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Get Started</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => navigate('/signup')} className="hover:text-primary">Sign Up</button></li>
                <li><button onClick={() => navigate('/login')} className="hover:text-primary">Login</button></li>
                <li><button onClick={() => navigate('/quote-builder')} className="hover:text-primary">Get Quote</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 PrintFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
