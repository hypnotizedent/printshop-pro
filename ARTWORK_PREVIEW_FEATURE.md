# Artwork Preview & Supplier Integration Feature

## Overview
This feature adds live product preview with artwork upload capabilities and integrates with the supplier-sync API to provide real-time product data from your suppliers.

## Key Components

### 1. Supplier-Sync API Integration (`src/lib/supplier-api.ts`)
Connects to your backend supplier-sync API to fetch real product data:

```typescript
// Environment variable (add to .env)
VITE_SUPPLIER_API_URL=http://localhost:1337

// API Methods
- getSupplierProducts(filters?) - Fetch product catalog with search/filter
- getSupplierProduct(productId) - Get detailed product info
- uploadArtwork(file) - Upload artwork files to supplier system
```

**Product Data Structure:**
- Product images for multiple views (front, back, side)
- Color variants with hex codes and per-color images
- Sizes and availability
- Supplier information and pricing
- SKUs and variant data

### 2. Live Product Preview (`src/components/ProductPreview.tsx`)
Canvas-based product mockup with interactive artwork positioning:

**Features:**
- Renders product images with selected color
- Overlays uploaded artwork on product
- Drag to reposition artwork
- Scroll/mousewheel to scale (0.5x - 3x)
- Rotate button for 90° increments
- View switcher (front/back/side)
- Download preview as PNG
- Real-time position coordinates display

**Props:**
```typescript
{
  productImage?: string        // Product mockup image URL
  artworkUrl?: string          // Uploaded artwork URL
  selectedColor?: string       // Hex color for product tint
  artworkPosition?: {          // Artwork transform state
    x: number,                 // Horizontal position (0-100%)
    y: number,                 // Vertical position (0-100%)
    scale: number,             // Scale multiplier (0.5-3)
    rotation: number           // Rotation in degrees (0-360)
  }
  onPositionChange?: Function  // Callback when position changes
  view?: 'front' | 'back' | 'side'
}
```

### 3. Artwork Uploader (`src/components/ArtworkUploader.tsx`)
Drag-and-drop file upload with progress tracking:

**Features:**
- Multi-file upload (configurable max)
- Drag-and-drop support
- File size validation (configurable max MB)
- Image type validation
- Upload progress indicators
- File preview thumbnails
- Error handling with retry
- Remove uploaded files

**Props:**
```typescript
{
  onArtworkUploaded: (url: string, fileId: string) => void
  onArtworkRemoved: () => void
  maxFiles?: number           // Default: 5
  maxSizeMB?: number          // Default: 10
}
```

### 4. Product Selector (`src/components/ProductSelector.tsx`)
Supplier product catalog browser:

**Features:**
- Search products by name/description
- Filter by category
- Filter by supplier
- Product cards with images
- Color swatch previews
- Price and supplier badges
- Click to customize product

### 5. Enhanced Product Customizer (`src/pages/ProductCustomizer.tsx`)
Updated to integrate all new components:

**New Features:**
- Fetches products from supplier-sync API
- Shows ProductPreview with live artwork positioning
- Uses ArtworkUploader for file uploads
- Front/back/side view switcher
- Real-time color changes with supplier color data
- Displays supplier badges and categories

## Setup Instructions

### 1. Environment Configuration
Add to your `.env` file:
```bash
VITE_SUPPLIER_API_URL=http://localhost:1337
# or your production API URL
VITE_SUPPLIER_API_URL=https://api.yourcompany.com
```

### 2. Backend API Requirements
Your supplier-sync API should implement these endpoints:

```
GET  /api/supplier-sync/products
     Query params: ?category=X&supplier=Y&search=Z
     Returns: { products: SupplierProduct[] }

GET  /api/supplier-sync/products/:id
     Returns: { product: SupplierProduct }

POST /api/supplier-sync/artwork/upload
     Body: FormData with 'artwork' file
     Returns: { url: string, id: string }
```

### 3. Expected Product Data Format
```typescript
{
  id: string
  name: string
  description: string
  basePrice: number
  category: string
  supplier: string
  colors: [{
    name: string
    hex: string
    images?: {
      front?: string
      back?: string
      side?: string
    }
  }]
  sizes: string[]
  images: {
    front?: string
    back?: string
    side?: string
  }
  variants?: [{
    id: string
    color: string
    size: string
    sku: string
    available: boolean
  }]
}
```

## Usage Flow

### Customer Journey:
1. **Browse Products** - ProductSelector shows supplier catalog
2. **Select Product** - Click product card to customize
3. **Upload Artwork** - Drag-drop or click to upload files
4. **Position Artwork** - Interactive canvas preview
   - Drag to move
   - Scroll to zoom
   - Click rotate button
5. **Change Colors** - Select from supplier color swatches
6. **Switch Views** - Toggle front/back/side views
7. **Configure Sizes** - Set size breakdown
8. **Review & Add to Quote** - Submit customized product

## Technical Details

### Canvas Rendering
The ProductPreview uses HTML5 Canvas for compositing:
1. Fills background with selected color (hex)
2. Draws product mockup image (with transparency)
3. Applies transforms to artwork layer
4. Renders artwork at calculated position/scale/rotation

### State Management
Artwork position state structure:
```typescript
{
  x: 50,        // Center horizontally (0-100%)
  y: 40,        // Positioned near top (0-100%)
  scale: 1,     // Original size (0.5-3)
  rotation: 0   // No rotation (0-360 degrees)
}
```

### File Upload Flow
1. User selects/drops files
2. Client validates (size, type)
3. Creates local preview (URL.createObjectURL)
4. Uploads to supplier API (FormData)
5. Receives permanent URL
6. Updates preview with permanent URL
7. Stores file ID for order submission

## Customization Options

### Change Maximum File Size
```typescript
<ArtworkUploader
  maxSizeMB={20}  // Allow up to 20MB files
  maxFiles={10}   // Allow up to 10 files
  ...
/>
```

### Add New Product Views
In ProductPreview, add new view options:
```typescript
<Button
  variant={selectedView === 'detail' ? 'default' : 'outline'}
  onClick={() => setSelectedView('detail')}
>
  Detail View
</Button>
```

### Customize Canvas Size
In ProductPreview.tsx:
```typescript
<canvas
  width={800}   // Increase resolution
  height={800}
  ...
/>
```

## Troubleshooting

### Artwork Not Displaying
- Check that uploadArtwork returns valid URL
- Verify CORS settings on image URLs
- Check browser console for canvas errors

### Products Not Loading
- Verify VITE_SUPPLIER_API_URL is set
- Check API endpoint responses in Network tab
- Ensure API returns expected data format

### Canvas Interactions Not Working
- Verify artworkUrl is set
- Check onPositionChange callback is provided
- Ensure mouse event handlers are attached

## Future Enhancements

### Potential Features:
- [ ] Multiple artwork layers
- [ ] Text overlay editor
- [ ] Color picker for artwork
- [ ] Crop and transform tools
- [ ] Templates and design suggestions
- [ ] AI-powered artwork optimization
- [ ] Bulk product customization
- [ ] Save and share designs
- [ ] Mobile touch gestures
- [ ] 3D product visualization

## API Integration Notes

The supplier-sync API is designed to be vendor-agnostic. You can integrate with multiple print suppliers (Printful, CustomCat, etc.) by:

1. Creating adapters for each supplier's API
2. Normalizing data to SupplierProduct format
3. Caching responses for performance
4. Handling rate limits and retries
5. Syncing inventory updates in real-time

See `src/lib/supplier-api.ts` for the interface definition.
