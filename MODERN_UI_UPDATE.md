# PrintFlow - Modern UI Update

## Overview
This update transforms PrintFlow into a modern, GitHub Copilot-inspired platform with comprehensive dark mode support and a fully redesigned user experience.

## New Features

### 🌓 Dark Mode Support
- **ThemeContext**: Complete theme management with light, dark, and system modes
- **Persistent Preferences**: Theme choice saved to localStorage
- **Comprehensive CSS Variables**: Full dark mode color tokens in theme.css
- **Smooth Transitions**: Beautiful theme switching experience

### 🎨 Modern Landing Page
- **GitHub Copilot-Inspired Hero**: Large textarea input with animated gradients
- **Enhanced Sections**: Stats, features, testimonials, and comprehensive footer
- **Responsive Design**: Perfect on all screen sizes
- **Interactive Elements**: Quick example buttons, hover effects, and smooth animations

### 💬 Chat-Style Quote Builder
- **Conversational Interface**: GitHub Copilot-like chat experience
- **AI Assistant**: Interactive messages with quick action buttons
- **Real-time Typing Indicators**: Visual feedback during processing
- **Smart Context**: Remembers initial prompts from landing page
- **File Upload Support**: Easy artwork upload within chat interface

### 📄 New Pages

#### Features Page (`/features`)
- Main feature showcase with detailed benefits
- Additional features grid
- Integration partners display
- Call-to-action sections

#### Pricing Page (`/pricing`)
- Interactive pricing calculator with slider
- Volume discount tiers table
- Three-tier plan comparison
- FAQ section
- Real-time price calculations

#### About Page (`/about`)
- Company mission and values
- Timeline of milestones
- Team member profiles
- Statistics showcase
- Brand story

### 🧭 Enhanced Navigation
- **Unified Navigation Component**: Consistent header across all pages
- **Dark Mode Toggle**: Easy theme switching from any page
- **Mobile-Friendly**: Responsive menu for mobile devices
- **Active State Indicators**: Visual feedback for current page
- **Quick Actions**: Cart, auth, and navigation all in one place

### 🎯 Updated Pages
- **Catalog**: Modernized with dark mode support and new navigation
- **All Pages**: Updated to use new Navigation component

## Component Structure

```
src/
├── contexts/
│   └── ThemeContext.tsx          # Theme management
├── components/
│   └── Navigation.tsx             # Unified navigation header
├── pages/
│   ├── Landing.tsx                # Modern hero with chat input
│   ├── QuoteBuilder.tsx           # Chat-style interface
│   ├── QuoteBuilderOld.tsx        # Backup of original
│   ├── Features.tsx               # Feature showcase
│   ├── Pricing.tsx                # Pricing & calculator
│   ├── About.tsx                  # Company information
│   └── Catalog.tsx                # Updated with dark mode
└── styles/
    └── theme.css                  # Enhanced CSS variables
```

## Theme System

### CSS Variables
The theme system uses Tailwind CSS v4 with custom CSS variables:

**Light Mode:**
- Background: `hsl(0 0% 100%)`
- Foreground: `hsl(222.2 84% 4.9%)`
- Primary: `hsl(221.2 83.2% 53.3%)`

**Dark Mode:**
- Background: `hsl(222.2 84% 4.9%)`
- Foreground: `hsl(210 40% 98%)`
- Primary: `hsl(217.2 91.2% 59.8%)`

### Using Theme in Components
```tsx
import { useTheme } from '@/contexts/ThemeContext'

function MyComponent() {
  const { theme, effectiveTheme, setTheme } = useTheme()
  
  return (
    <div>
      <button onClick={() => setTheme('dark')}>Dark Mode</button>
      <p>Current theme: {effectiveTheme}</p>
    </div>
  )
}
```

## Routes

New routes added to App.tsx:
- `/features` - Feature showcase
- `/pricing` - Pricing and calculator
- `/about` - Company information

All routes wrapped in ThemeProvider for consistent theming.

## Design Philosophy

### GitHub Copilot Inspiration
The new QuoteBuilder takes inspiration from GitHub Copilot's chat interface:
- Large, prominent input area
- Conversational message flow
- Quick action buttons for common responses
- Clean, minimal design with focus on content
- Smooth animations and transitions

### Modern Best Practices
- **Mobile-First**: Responsive design for all screen sizes
- **Accessibility**: Proper ARIA labels and semantic HTML
- **Performance**: Lazy loading and optimized assets
- **User Experience**: Clear CTAs and intuitive navigation
- **Consistency**: Unified design language across all pages

## Usage

### Starting the Development Server
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```

### Testing Dark Mode
1. Click the theme toggle in the navigation (sun/moon icon)
2. Select Light, Dark, or System preference
3. Theme persists across page reloads

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements
- [ ] Add animation libraries for enhanced transitions
- [ ] Implement actual AI backend for quote builder
- [ ] Add more customization options in theme
- [ ] Create admin dashboard with dark mode
- [ ] Add accessibility audit and improvements

## Credits
Design inspired by:
- GitHub Copilot Chat Interface
- Modern SaaS landing pages
- Shadcn/ui component library
- Radix UI color system
