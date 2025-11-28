import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  House,
  Package,
  FileText,
  User,
  SignOut,
  MagnifyingGlass,
  Plus,
  Eye,
} from '@phosphor-icons/react'
import { api } from '@/lib/api'
import { Order, Quote } from '@/types'
import { toast } from 'sonner'
import { useIsMobile } from '@/hooks/use-mobile'

type Tab = 'overview' | 'orders' | 'quotes' | 'settings'

export function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const isMobile = useIsMobile()
  
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [orders, setOrders] = useState<Order[]>([])
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if ((location.state as any)?.showQuotes) {
      setActiveTab('quotes')
    }
  }, [location])

  useEffect(() => {
    fetchData()
  }, [activeTab])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      if (activeTab === 'orders' || activeTab === 'overview') {
        const response = await api.get('/customer/orders?page=1&limit=10')
        setOrders(response.data.orders || [])
      }
    } catch (error: any) {
      if (error.response?.status !== 401) {
        toast.error('Failed to fetch data')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
    toast.success('Logged out successfully')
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

  const navItems = [
    { id: 'overview' as Tab, label: 'Overview', icon: House },
    { id: 'orders' as Tab, label: 'My Orders', icon: Package },
    { id: 'quotes' as Tab, label: 'Quotes', icon: FileText },
    { id: 'settings' as Tab, label: 'Settings', icon: User },
  ]

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Package className="h-8 w-8 text-primary" weight="duotone" />
              <span className="text-2xl font-bold text-primary">PrintFlow</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                {user?.name}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <SignOut className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {!isMobile && (
            <aside className="w-64 flex-shrink-0">
              <Card className="p-4 sticky top-24">
                <nav className="space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          activeTab === item.id
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-muted'
                        }`}
                      >
                        <Icon className="h-5 w-5" weight={activeTab === item.id ? 'fill' : 'regular'} />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    )
                  })}
                </nav>

                <Separator className="my-4" />

                <Button
                  className="w-full"
                  onClick={() => navigate('/quote-builder')}
                >
                  <Plus className="mr-2" />
                  Request Quote
                </Button>
              </Card>
            </aside>
          )}

          <main className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
                  <p className="text-muted-foreground">Here's what's happening with your orders</p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold">Active Orders</h3>
                    </div>
                    <p className="text-3xl font-bold">{orders.length}</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-cyan/10 rounded-full flex items-center justify-center">
                        <FileText className="h-5 w-5 text-cyan" />
                      </div>
                      <h3 className="font-semibold">Pending Quotes</h3>
                    </div>
                    <p className="text-3xl font-bold">{quotes.length}</p>
                  </Card>

                  <Card className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                        <Plus className="h-5 w-5 text-accent" />
                      </div>
                      <h3 className="font-semibold">Quick Action</h3>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => navigate('/quote-builder')}
                      className="mt-2"
                    >
                      New Quote
                    </Button>
                  </Card>
                </div>

                <Card className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Recent Orders</h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setActiveTab('orders')}
                    >
                      View All
                    </Button>
                  </div>

                  {isLoading ? (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No orders yet</p>
                      <Button onClick={() => navigate('/quote-builder')}>
                        Request Your First Quote
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {orders.slice(0, 5).map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => navigate(`/account/orders/${order.id}`)}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-1">
                              <span className="font-medium">#{order.orderNumber}</span>
                              <Badge className={getStatusColor(order.status)}>
                                {order.status.replace('_', ' ')}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} item(s)
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${order.total.toFixed(2)}</p>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">My Orders</h1>
                    <p className="text-muted-foreground">View and track all your orders</p>
                  </div>
                  <Button onClick={() => navigate('/quote-builder')}>
                    <Plus className="mr-2" />
                    New Order
                  </Button>
                </div>

                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="Search orders..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Card>
                  {isLoading ? (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="text-center py-12">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No orders found</p>
                      <Button onClick={() => navigate('/quote-builder')}>
                        Create Your First Order
                      </Button>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="p-6 hover:bg-muted/50 cursor-pointer transition-colors"
                          onClick={() => navigate(`/account/orders/${order.id}`)}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-lg">#{order.orderNumber}</h3>
                                <Badge className={getStatusColor(order.status)}>
                                  {order.status.replace('_', ' ')}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Placed on {new Date(order.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold">${order.total.toFixed(2)}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                              {order.items.length} item(s)
                            </p>
                            <Button variant="ghost" size="sm">
                              View Details →
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            )}

            {activeTab === 'quotes' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Quotes & Estimates</h1>
                    <p className="text-muted-foreground">Review and approve your quotes</p>
                  </div>
                  <Button onClick={() => navigate('/quote-builder')}>
                    <Plus className="mr-2" />
                    Request Quote
                  </Button>
                </div>

                <Card>
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">No quotes yet</p>
                    <Button onClick={() => navigate('/quote-builder')}>
                      Request Your First Quote
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
                  <p className="text-muted-foreground">Manage your account information</p>
                </div>

                <Card className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Name</p>
                      <p className="font-medium">{user?.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-medium">{user?.email}</p>
                    </div>
                    {user?.company && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Company</p>
                        <p className="font-medium">{user.company}</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            )}
          </main>
        </div>
      </div>

      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border">
          <div className="flex justify-around items-center h-16 px-4">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === item.id ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <Icon className="h-6 w-6" weight={activeTab === item.id ? 'fill' : 'regular'} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
