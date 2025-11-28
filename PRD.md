# Planning Guide

A modern customer-facing web application for a custom print shop that enables customers to configure custom apparel orders, request quotes, manage orders, and approve quotes through an intuitive interface powered by AI-guided workflows.

**Experience Qualities**: 
1. **Professional** - Clean, trustworthy interface that instills confidence in the print shop's capabilities and builds credibility through clear pricing and detailed order tracking.
2. **Effortless** - Streamlined quote-to-order workflow with AI guidance that removes complexity from custom apparel ordering, making bulk printing accessible to non-experts.
3. **Transparent** - Real-time pricing visibility, clear order status tracking, and upfront communication about processes build trust and reduce customer anxiety.

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - Requires full authentication system with JWT tokens, protected routes, multiple user workflows (quote building, order management, quote approval), file uploads, real-time price calculations, and integration with backend API endpoints.

## Essential Features

### Supplier-Sync API Integration
- **Functionality**: Real-time connection to supplier product catalog with live inventory data, product images, pricing, color variants, and availability status
- **Purpose**: Ensures customers always see accurate, up-to-date product information from actual suppliers, eliminating manual catalog maintenance
- **Trigger**: On product catalog load, product detail view, or customizer access
- **Progression**: API call to /supplier-sync/products → Parse product data (colors with hex codes, multiple view images, sizes, pricing) → Render in UI → Cache for performance
- **Success criteria**: Products load from supplier API, color swatches render with actual hex values, multiple product views (front/back/side) available, supplier badges display correctly, API errors handled gracefully with fallbacks

### Live Artwork Preview with Positioning
- **Functionality**: Canvas-based product preview that overlays uploaded artwork on product mockups with interactive drag-to-reposition, scroll-to-scale, and click-to-rotate controls
- **Purpose**: Gives customers immediate visual feedback on how their artwork will appear on the final product, reducing uncertainty and support requests
- **Trigger**: Customer uploads artwork file in customizer
- **Progression**: Upload artwork → POST to /supplier-sync/artwork/upload → Receive artwork URL → Render on canvas over product image → Enable drag/scroll/rotate interactions → Update position state → Reflect changes in real-time
- **Success criteria**: Artwork uploads successfully to supplier API, appears on product preview within 1 second, can be dragged to reposition, scroll wheel zooms in/out, rotate button turns 90°, position coordinates display, preview can be downloaded, works across front/back/side views

### AI-Powered Landing & Quote Request
- **Functionality**: Large centered prompt input on hero section where customers describe their print needs in natural language
- **Purpose**: Lowers barrier to entry by letting non-technical users express needs conversationally before diving into detailed configuration
- **Trigger**: Customer types description like "100 black hoodies with logo" and clicks submit
- **Progression**: Landing page → AI prompt input → Parse intent → Navigate to /quote-builder with pre-filled data
- **Success criteria**: Prompt input captures text, navigates to quote builder, shows "How it works" section and popular products grid

### Multi-Step Quote Builder Wizard
- **Functionality**: Guided 4-step wizard (Product → Quantity → Customization → Review) with live price estimation, file upload, color pickers, and size breakdown, featuring supplier-sync API integration for real product data
- **Purpose**: Structures complex customization decisions into digestible steps while providing immediate pricing feedback with access to live supplier inventory
- **Trigger**: Customer navigates from landing or clicks "Request Quote"
- **Progression**: Step 1 product selection from supplier catalog with search/filter → Step 2 quantity with volume pricing → Step 3 artwork upload with live preview + colors + text → Step 4 review → Submit quote request
- **Success criteria**: Can browse supplier products with filters, complete all steps, upload files to supplier-sync API, see live product previews, see price updates, submit to POST /quotes/request, receive confirmation

### Product Customizer Interface
- **Functionality**: CustomInk-style split interface with live product preview (left) and tabbed customization panel (right) for detailed configuration, connected to supplier-sync API for real-time product data
- **Purpose**: Provides visual feedback while customizing, making the abstract process of bulk ordering tangible with interactive artwork positioning
- **Trigger**: Customer clicks product from supplier catalog or "Customize" button
- **Progression**: Select product from supplier catalog → View live mockup → Choose Product tab (supplier colors/sizes) → Add Design tab (upload artwork with drag-drop, position/scale/rotate on canvas) → Choose Sizes tab (breakdown) → Review & Price → Add to quote
- **Success criteria**: Product preview displays with canvas-based rendering, artwork uploads successfully to supplier-sync API, artwork can be repositioned/scaled/rotated on product, color changes update preview instantly, size breakdown calculates totals, "Add to Quote" works, shows supplier badges, view switcher toggles front/back/side views

### Customer Dashboard & Order Management
- **Functionality**: Protected dashboard with sidebar navigation showing overview, orders list, quotes list, and account settings with search/filter capabilities
- **Purpose**: Centralizes order tracking, quote management, and account controls in one authenticated space
- **Trigger**: Customer logs in, clicks "My Account" 
- **Progression**: Login → Dashboard overview (recent orders + pending quotes) → Navigate to Orders tab → Search/filter → Click order → View details page → Access tracking/invoice
- **Success criteria**: Authentication required, shows real order data from API, pagination works, status badges display correctly, responsive sidebar collapses on mobile

### Public Quote Approval Flow
- **Functionality**: Token-based public page (no login) where customers view quote details and digitally approve with signature pad
- **Purpose**: Removes friction from approval process - customers can approve from email link without account access
- **Trigger**: Customer receives email with quote token link, clicks to /quotes/:token
- **Progression**: Click email link → Load quote from GET /quotes/:token → Review items/pricing/terms → Sign signature pad → Click Approve → POST /quotes/:token/approve → Redirect to payment
- **Success criteria**: Loads without authentication, displays quote correctly, signature pad works, approve button POSTs successfully

### Authentication System
- **Functionality**: Complete auth flow with login/signup forms, JWT token management, protected routes, and auto-redirect logic
- **Purpose**: Secures customer data and order history while providing seamless access to authenticated features
- **Trigger**: Customer clicks "Login" or accesses protected route while unauthenticated
- **Progression**: Access protected page → Redirect to /login → Enter credentials → POST /auth/customer/login → Store JWT → Redirect to intended page or /account
- **Success criteria**: Tokens stored securely, protected routes enforce auth, 401 responses trigger logout, login/signup forms validate and submit correctly

### Order Details & Tracking
- **Functionality**: Detailed order view showing line items, payment summary, status progress tracker, artwork previews, and tracking numbers
- **Purpose**: Provides complete transparency into order status and reduces support inquiries by answering "where's my order?" questions
- **Trigger**: Customer clicks order from dashboard list
- **Progression**: Dashboard → Click order → Fetch GET /customer/orders/:id → Display order number/date → Show status progress → List line items → Show payment breakdown → Display tracking
- **Success criteria**: Fetches correct order data, displays all fields accurately, status tracker shows current stage, invoice download works, "Reorder" button functions

## Edge Case Handling
- **Session Expiration** - 401 responses trigger automatic logout, redirect to login with "Session expired" toast, preserve intended destination for post-login redirect
- **Network Failures** - API calls wrapped in try-catch with retry buttons, loading states prevent duplicate submissions, offline detection shows warning banner
- **Missing Data** - Empty states guide users to actions ("No orders yet - Request your first quote"), null-safe rendering prevents crashes
- **File Upload Errors** - Size limits enforced (10MB), file type validation (images only), upload progress indication, clear error messages on failure
- **Invalid Quote Tokens** - 404 on invalid token shows friendly "Quote not found" page with support contact, expired quotes show specific "Quote expired" message
- **Incomplete Forms** - Client-side validation with inline error messages, disabled submit until valid, preserve form state on page refresh
- **Mobile Responsiveness** - Sidebar collapses to bottom nav, tables convert to cards, touch-friendly targets (44px minimum), horizontal scroll for wide content

## Design Direction
The design should feel professional, trustworthy, and industrial with a modern SaaS aesthetic - similar to Printful or CustomInk. The interface should balance richness (detailed product visuals, comprehensive data displays) with clarity (clean layouts, generous whitespace, obvious CTAs) to serve both first-time customers exploring options and returning customers executing repeat orders efficiently.

## Color Selection
Triadic color scheme using three equally spaced colors on the color wheel for vibrant contrast while maintaining balance - creates energetic, professional feel appropriate for creative print industry.

- **Primary Color**: Deep Blue (oklch(0.38 0.12 250)) - Conveys trust, stability, professionalism; used for primary buttons, headers, and key navigation elements
- **Secondary Colors**: 
  - Cyan (oklch(0.75 0.15 210)) - Modern, tech-forward accent for secondary actions and highlights
  - Magenta (oklch(0.55 0.24 350)) - Creative energy for CTAs and attention-grabbing elements
- **Accent Color**: Magenta (oklch(0.55 0.24 350)) - High contrast for primary CTAs like "Request Quote", "Approve", "Place Order"
- **Foreground/Background Pairings**:
  - Background (White oklch(1 0 0)): Deep Blue text (oklch(0.25 0.12 250)) - Ratio 8.9:1 ✓
  - Card (Light Gray oklch(0.98 0 0)): Deep Blue text (oklch(0.25 0.12 250)) - Ratio 8.5:1 ✓
  - Primary (Deep Blue oklch(0.38 0.12 250)): White text (oklch(1 0 0)) - Ratio 7.2:1 ✓
  - Secondary (Light Cyan oklch(0.95 0.05 210)): Deep Blue text (oklch(0.25 0.12 250)) - Ratio 8.1:1 ✓
  - Accent (Magenta oklch(0.55 0.24 350)): White text (oklch(1 0 0)) - Ratio 5.3:1 ✓
  - Muted (Gray oklch(0.96 0 0)): Muted foreground (oklch(0.5 0.02 250)) - Ratio 6.8:1 ✓

## Font Selection
Inter font family provides excellent legibility at all sizes with professional, neutral aesthetic perfect for data-heavy interfaces - its extensive weights and OpenType features support clear typographic hierarchy from large hero text to small table data.

- **Typographic Hierarchy**:
  - H1 (Hero Headline): Inter Bold/48px/tight (-0.02em) - Landing page hero
  - H2 (Page Title): Inter SemiBold/36px/tight (-0.01em) - Dashboard section headers
  - H3 (Section Header): Inter SemiBold/24px/normal - Card titles, step headers
  - H4 (Subsection): Inter Medium/18px/normal - Form section labels
  - Body (Primary): Inter Regular/16px/relaxed (1.6) - Main content, form fields
  - Small (Secondary): Inter Regular/14px/normal - Helper text, table data
  - Tiny (Tertiary): Inter Medium/12px/wide (0.05em) - Labels, badges, caps

## Animations
Animations should be subtle and functional, prioritizing smooth transitions between multi-step flows and providing feedback on interactive elements rather than decorative motion - the goal is to guide attention and reinforce state changes without delaying task completion.

- **Purposeful Meaning**: Page transitions slide horizontally to reinforce forward/backward progression through quote builder steps; success states use gentle scale + fade to celebrate completion; loading states use purposeful skeleton screens that match final content layout
- **Hierarchy of Movement**: Primary CTAs have subtle hover lift (2px) with shadow depth change; form inputs gently highlight on focus; status badges pulse only when newly updated; step progress indicators animate fill on completion

## Component Selection
- **Components**: 
  - Navigation: Sidebar component for dashboard with collapsible mobile variant
  - Forms: Input, Label, Textarea for all form fields; Select for dropdowns; Checkbox/RadioGroup for options; Button for all actions
  - Data Display: Card for content containers; Table for order lists (responsive conversion to cards on mobile); Badge for status indicators; Separator for content division
  - Feedback: Toast (sonner) for notifications; Progress for multi-step wizard; Skeleton for loading states; Alert for important messages
  - Overlays: Dialog for confirmations; Popover for quick info; Sheet for mobile navigation; Tooltip for helper text
  - Interactive: Tabs for customizer panels; Accordion for FAQs; Slider for quantity selection; ScrollArea for long content
- **Customizations**: 
  - Product preview component (custom) - shows mockup with overlay controls
  - Signature pad component (custom) - canvas-based signature capture for quote approval
  - File upload dropzone (custom) - drag-drop area with preview thumbnails
  - Price calculator display (custom) - sticky real-time price breakdown
  - Status progress tracker (custom) - visual order status stepper
  - Size breakdown table (custom) - editable quantity inputs per size
- **States**: 
  - Buttons: default (solid with subtle shadow), hover (lift 2px + deeper shadow), active (press inward), disabled (50% opacity + no pointer), loading (spinner + disabled)
  - Inputs: default (border-input), focus (ring-2 ring-primary), error (border-destructive + error message), success (border-green-500 + checkmark), disabled (bg-muted)
  - Status badges: Quote (yellow), In Production (blue), Shipped (purple), Complete (green), Cancelled (red) with subtle background + bold text
- **Icon Selection**: 
  - Navigation: House (home), ShoppingCart (orders), FileText (quotes), User (account), SignOut (logout)
  - Actions: Plus (add), Upload (file), Check (approve), X (reject/cancel), ArrowRight (next), ArrowLeft (back), Download (invoice)
  - Status: Clock (pending), Package (shipping), CheckCircle (complete), XCircle (cancelled), Truck (in transit)
  - Tools: MagnifyingGlass (search), Funnel (filter), PencilSimple (edit), Copy (duplicate/reorder), ChatCircle (support)
- **Spacing**: 
  - Container padding: px-4 (mobile), px-6 (tablet), px-8 (desktop)
  - Card padding: p-6
  - Section gaps: gap-8 (between major sections), gap-4 (between related elements), gap-2 (between labels and inputs)
  - Button spacing: px-6 py-2.5 for standard, px-4 py-2 for small, px-8 py-3 for large
- **Mobile**: 
  - Sidebar converts to bottom tab bar with 4-5 primary nav items
  - Tables convert to stacked cards showing key info with expandable details
  - Multi-column grids collapse to single column
  - Product customizer switches to tabbed vertical layout with preview at top
  - Forms maintain full width with stacked labels above inputs
  - Touch targets minimum 44x44px for all interactive elements
  - Horizontal scroll for wide content (tables) with scroll indicators
