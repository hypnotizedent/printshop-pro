import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { QuoteProvider } from './contexts/QuoteContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Landing } from './pages/Landing'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { Catalog } from './pages/Catalog'
import { Cart } from './pages/Cart'
import { QuoteBuilder } from './pages/QuoteBuilder'
import { Features } from './pages/Features'
import { Pricing } from './pages/Pricing'
import { About } from './pages/About'
import { ProductCustomizer } from './pages/ProductCustomizer'
import { Dashboard } from './pages/Dashboard'
import { OrderDetails } from './pages/OrderDetails'
import { OrderTracking } from './pages/OrderTracking'
import { QuoteApproval } from './pages/QuoteApproval'
import { NotFound } from './pages/NotFound'
import { Toaster } from 'sonner'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <QuoteProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/features" element={<Features />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/quote-builder" element={<QuoteBuilder />} />
              <Route path="/customize/:productId" element={<ProductCustomizer />} />
              <Route path="/quotes/:token" element={<QuoteApproval />} />
              <Route path="/track" element={<OrderTracking />} />
              <Route path="/track/:orderNumber" element={<OrderTracking />} />
              
              <Route
                path="/account"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/account/orders/:id"
                element={
                  <ProtectedRoute>
                    <OrderDetails />
                  </ProtectedRoute>
                }
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster position="top-right" richColors />
          </QuoteProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App