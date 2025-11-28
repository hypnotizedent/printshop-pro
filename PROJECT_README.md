# PrintFlow - Custom Print Shop Application

A modern customer-facing web application for a custom print shop, built with React 19, TypeScript, and Vite.

## Features

### 🎨 AI-Powered Landing Page
- Large centered AI prompt input for natural language order descriptions
- Hero section with examples and quick actions
- "How It Works" section with visual steps
- Popular products grid
- Fully responsive design

### 📝 Multi-Step Quote Builder
- 4-step wizard: Product Selection → Quantity → Customization → Review
- Real-time price calculation with volume discounts
- File upload with drag-and-drop for artwork
- Color picker and size breakdown table
- Live price estimation display

### 🎯 Product Customizer
- CustomInk-style split interface
- Product preview with color visualization
- Tabbed customization panel (Product, Design, Sizes, Review)
- Real-time price calculator
- Supplier information badges

### 👤 Customer Dashboard
- Sidebar navigation (responsive to mobile bottom nav)
- Overview with statistics and quick actions
- My Orders with search and filter
- Quotes & Estimates management
- Account settings

### 📦 Order Details & Tracking
- Detailed order view with line items
- Visual status progress tracker
- Payment summary breakdown
- Tracking number with copy functionality
- Invoice download and reorder buttons

### ✍️ Quote Approval System
- Public token-based access (no login required)
- Digital signature pad for approval
- Terms and conditions acceptance
- Quote details and line items display
- Approve/Reject functionality

### 🔐 Authentication
- JWT-based authentication
- Login and signup pages
- Protected routes with auto-redirect
- Persistent sessions with localStorage
- Auto token verification

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS + shadcn/ui components
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Icons**: Phosphor Icons
- **Notifications**: Sonner (toast notifications)

## Design System

### Color Palette (Triadic Scheme)
- **Primary**: Deep Blue (oklch(0.38 0.12 250)) - Trust and professionalism
- **Secondary**: Light Cyan (oklch(0.95 0.05 210)) - Modern tech-forward
- **Accent**: Magenta (oklch(0.55 0.24 350)) - Creative energy for CTAs

### Typography
- **Font Family**: Inter (Google Fonts)
- Clean, professional aesthetic
- Excellent legibility for data-heavy interfaces

## API Integration

The application integrates with a backend API at `http://localhost:1337/api` with the following endpoints:

### Authentication
- `POST /auth/customer/login` - User login
- `POST /auth/customer/signup` - User registration
- `GET /auth/verify` - Token verification

### Orders & Quotes
- `GET /customer/orders` - Fetch user orders (with pagination)
- `GET /customer/orders/:id` - Get order details
- `POST /quotes/request` - Submit quote request
- `GET /quotes/:token` - Get public quote details
- `POST /quotes/:token/approve` - Approve quote

### Products
- `GET /products` - List products (with filters)
- `GET /products/:id` - Get product details

## Setup & Installation

### Prerequisites
- Node.js 18+ and npm
- Backend API running on `http://localhost:1337`

### Environment Variables

The `.env` file has been created with default values:

```env
VITE_API_URL=http://localhost:1337
VITE_STRAPI_API_TOKEN=your-token-here
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Routes

- `/` - Landing page with AI prompt
- `/login` - Customer login
- `/signup` - Customer registration
- `/quote-builder` - Multi-step quote builder wizard
- `/customize/:productId` - Product customizer interface
- `/quotes/:token` - Public quote approval page
- `/account` - Customer dashboard (protected)
- `/account/orders/:id` - Order details (protected)

## Key Features Implementation

### JWT Token Management
- Tokens stored in localStorage
- Automatic token attachment to API requests via Axios interceptors
- 401 responses trigger automatic logout and redirect
- Token verification on app load

### Protected Routes
- HOC component wraps authenticated routes
- Auto-redirect to login with return URL preservation
- Loading state during token verification

### Real-time Price Calculator
- Volume discounts: 5% (100+), 10% (250+), 15% (500+)
- Live updates as user configures order
- Sticky price summary on scroll

### Responsive Design
- Desktop: Sidebar navigation
- Mobile: Bottom tab bar navigation
- Tables convert to cards on mobile
- Touch-friendly 44px minimum tap targets

## Sample Data

The application includes seed data stored in KV storage:
- `sample-orders`: 3 sample orders with different statuses
- `sample-products`: 4 sample products from different categories

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
