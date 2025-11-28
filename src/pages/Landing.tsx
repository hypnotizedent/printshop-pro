import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { ArrowRight, Package, Palette, Truck, Sparkle } from '@phosphor-icons/react'

export function Landing() {
  const [prompt, setPrompt] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (prompt.trim()) {
      navigate('/quote-builder', { state: { prompt } })
    }
  }

  const examples = [
    '100 black hoodies with my logo on the chest',
    '50 custom t-shirts for my team event',
    'Embroidered hats with our company name',
  ]

  const products = [
    { name: 'Custom T-Shirts', price: 'From $8.99', image: '👕' },
    { name: 'Hoodies', price: 'From $24.99', image: '🧥' },
    { name: 'Hats & Caps', price: 'From $12.99', image: '🧢' },
    { name: 'Tote Bags', price: 'From $6.99', image: '👜' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate('/catalog')}>
                Browse Products
              </Button>
              <Button variant="ghost" onClick={() => navigate('/track')}>
                Track Order
              </Button>
              <Button variant="ghost" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button onClick={() => navigate('/quote-builder')}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-cyan/5 to-accent/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkle weight="duotone" />
            AI-Powered Custom Printing
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Describe What You Want,
            <br />
            <span className="text-primary">We'll Make It Happen</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Custom apparel printing made simple. Just tell us what you need, and our AI will guide you through the rest.
          </p>

          <form onSubmit={handleSubmit} className="relative mb-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Describe what you want to create..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="h-14 text-lg pl-6 pr-32 shadow-lg border-2 focus:border-primary"
              />
              <Button
                type="submit"
                size="lg"
                className="absolute right-2 top-2 h-10"
              >
                Start Project <ArrowRight className="ml-2" />
              </Button>
            </div>
          </form>

          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {examples.map((example, i) => (
              <button
                key={i}
                onClick={() => {
                  setPrompt(example)
                  navigate('/quote-builder', { state: { prompt: example } })
                }}
                className="text-sm text-muted-foreground hover:text-primary bg-white px-4 py-2 rounded-full border border-border hover:border-primary transition-colors"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-muted-foreground mb-12">Three simple steps to your custom products</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-2 hover:border-primary transition-colors">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="h-8 w-8 text-primary" weight="duotone" />
              </div>
              <h3 className="text-xl font-semibold mb-3">1. Design</h3>
              <p className="text-muted-foreground">
                Tell us what you want or use our customizer to create your perfect design
              </p>
            </Card>

            <Card className="p-8 text-center border-2 hover:border-primary transition-colors">
              <div className="w-16 h-16 bg-cyan/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-cyan" weight="duotone" />
              </div>
              <h3 className="text-xl font-semibold mb-3">2. Quote</h3>
              <p className="text-muted-foreground">
                Receive instant pricing and approve your quote online
              </p>
            </Card>

            <Card className="p-8 text-center border-2 hover:border-primary transition-colors">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-accent" weight="duotone" />
              </div>
              <h3 className="text-xl font-semibold mb-3">3. Deliver</h3>
              <p className="text-muted-foreground">
                We print and ship your order right to your door
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Popular Products</h2>
          <p className="text-center text-muted-foreground mb-12">Start with our most-loved items</p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <Card
                key={i}
                className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => navigate('/quote-builder')}
              >
                <div className="text-6xl mb-4">{product.image}</div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground">{product.price}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" onClick={() => navigate('/catalog')}>
              Browse All Products
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of businesses who trust PrintFlow for their custom printing needs
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/quote-builder')}
            className="h-14 px-8 text-lg"
          >
            Get Your Free Quote <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 PrintFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
