import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Sparkle,
  Heart,
  Target,
  Leaf,
  Lightning,
  Users,
  Rocket
} from '@phosphor-icons/react'

export function About() {
  const navigate = useNavigate()

  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Every decision we make starts with our customers. Your success is our success.',
    },
    {
      icon: Lightning,
      title: 'Innovation',
      description: 'We leverage the latest AI and technology to make custom printing effortless.',
    },
    {
      icon: Target,
      title: 'Quality',
      description: 'We never compromise on quality. Every product is inspected before shipping.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: "We're committed to eco-friendly materials and sustainable practices.",
    },
  ]

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former tech lead at major e-commerce platforms. Passionate about making custom manufacturing accessible.',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CTO & Co-Founder',
      bio: 'AI/ML expert with 15+ years in enterprise software. Building the future of print-on-demand.',
    },
    {
      name: 'Emily Thompson',
      role: 'Head of Operations',
      bio: '20+ years in manufacturing and logistics. Ensuring every order exceeds expectations.',
    },
    {
      name: 'David Kim',
      role: 'Head of Design',
      bio: 'Award-winning designer helping customers bring their visions to life.',
    },
  ]

  const timeline = [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'Founded with a vision to revolutionize custom printing using AI technology.',
    },
    {
      year: '2021',
      title: 'First 1,000 Customers',
      description: 'Reached our first major milestone and expanded our product catalog.',
    },
    {
      year: '2022',
      title: 'AI Platform Launch',
      description: 'Introduced our AI-powered quote system, reducing quote times from days to seconds.',
    },
    {
      year: '2023',
      title: 'National Expansion',
      description: 'Opened fulfillment centers across the country for faster delivery.',
    },
    {
      year: '2024',
      title: 'Global Reach',
      description: 'Now serving customers worldwide with 50,000+ orders fulfilled.',
    },
  ]

  const stats = [
    { value: '50K+', label: 'Orders Fulfilled' },
    { value: '5K+', label: 'Happy Customers' },
    { value: '99.8%', label: 'Satisfaction Rate' },
    { value: '24/7', label: 'Support Available' },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2">
              <Sparkle className="inline-block mr-2 h-4 w-4" weight="fill" />
              About PrintFlow
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              We're Building the Future
              <span className="block text-primary mt-2">of Custom Printing</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              PrintFlow was founded on a simple idea: custom printing should be as easy as describing what you want. 
              We use AI and technology to make that vision a reality.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              To empower businesses and individuals to create high-quality custom products effortlessly. 
              We believe everyone should have access to professional-grade custom printing, 
              regardless of their technical expertise or order size.
            </p>
          </div>

          <Card className="p-8 sm:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-2">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Rocket className="h-8 w-8 text-primary" weight="duotone" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Why We Exist</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Traditional custom printing is complicated, slow, and expensive. You need to find a supplier, 
                  exchange countless emails, wait days for quotes, and hope the final product matches your expectations.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We built PrintFlow to change that. Using AI and modern technology, we've created a platform 
                  where you can describe what you want, get instant pricing, and receive professional-quality 
                  products—all without the hassle.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <Card key={i} className="p-6 text-center hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" weight="duotone" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              From a small startup to serving thousands of customers
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                    {item.year.slice(2)}
                  </div>
                  {i < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <Card className="p-6 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="outline">{item.year}</Badge>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Meet the Team</h2>
            <p className="text-xl text-muted-foreground">
              The people behind PrintFlow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <Card key={i} className="p-6 text-center hover:shadow-lg transition-all">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-white" weight="duotone" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Join Thousands of Happy Customers
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Experience the easiest way to create custom products
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate('/quote-builder')}
              className="h-14 px-8 text-lg"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/pricing')}
              className="h-14 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white/30"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
