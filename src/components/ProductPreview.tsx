import { useState, useRef, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowsClockwise, DownloadSimple } from '@phosphor-icons/react'

interface ProductPreviewProps {
  productImage?: string
  artworkUrl?: string
  selectedColor?: string
  artworkPosition?: { x: number; y: number; scale: number; rotation: number }
  onPositionChange?: (position: { x: number; y: number; scale: number; rotation: number }) => void
  view?: 'front' | 'back' | 'side'
}

export function ProductPreview({
  productImage,
  artworkUrl,
  selectedColor,
  artworkPosition = { x: 50, y: 40, scale: 1, rotation: 0 },
  onPositionChange,
  view = 'front'
}: ProductPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [productImg, setProductImg] = useState<HTMLImageElement | null>(null)
  const [artworkImg, setArtworkImg] = useState<HTMLImageElement | null>(null)

  useEffect(() => {
    if (productImage) {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.src = productImage
      img.onload = () => setProductImg(img)
    }
  }, [productImage])

  useEffect(() => {
    if (artworkUrl) {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.src = artworkUrl
      img.onload = () => setArtworkImg(img)
    } else {
      setArtworkImg(null)
    }
  }, [artworkUrl])

  useEffect(() => {
    drawCanvas()
  }, [productImg, artworkImg, selectedColor, artworkPosition, view])

  const drawCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (selectedColor) {
      ctx.fillStyle = selectedColor
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    if (productImg) {
      ctx.save()
      ctx.globalAlpha = 0.8
      ctx.drawImage(productImg, 0, 0, canvas.width, canvas.height)
      ctx.restore()
    }

    if (artworkImg) {
      ctx.save()
      
      const artworkWidth = 200 * artworkPosition.scale
      const artworkHeight = (artworkImg.height / artworkImg.width) * artworkWidth
      const x = (canvas.width * artworkPosition.x) / 100
      const y = (canvas.height * artworkPosition.y) / 100

      ctx.translate(x, y)
      ctx.rotate((artworkPosition.rotation * Math.PI) / 180)
      
      ctx.drawImage(
        artworkImg,
        -artworkWidth / 2,
        -artworkHeight / 2,
        artworkWidth,
        artworkHeight
      )
      
      ctx.restore()
    }
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!artworkUrl) return
    setIsDragging(true)
    setDragStart({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !onPositionChange) return
    
    const canvas = canvasRef.current
    if (!canvas) return

    const deltaX = e.nativeEvent.offsetX - dragStart.x
    const deltaY = e.nativeEvent.offsetY - dragStart.y

    const newX = artworkPosition.x + (deltaX / canvas.width) * 100
    const newY = artworkPosition.y + (deltaY / canvas.height) * 100

    onPositionChange({
      ...artworkPosition,
      x: Math.max(0, Math.min(100, newX)),
      y: Math.max(0, Math.min(100, newY))
    })

    setDragStart({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!artworkUrl || !onPositionChange) return
    e.preventDefault()

    const scaleDelta = e.deltaY > 0 ? -0.1 : 0.1
    const newScale = Math.max(0.5, Math.min(3, artworkPosition.scale + scaleDelta))

    onPositionChange({
      ...artworkPosition,
      scale: newScale
    })
  }

  const handleRotate = () => {
    if (!onPositionChange) return
    onPositionChange({
      ...artworkPosition,
      rotation: (artworkPosition.rotation + 90) % 360
    })
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `product-preview-${view}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Live Preview - {view.charAt(0).toUpperCase() + view.slice(1)}</h3>
          <div className="flex gap-2">
            {artworkUrl && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRotate}
              >
                <ArrowsClockwise className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownload}
            >
              <DownloadSimple className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
          <canvas
            ref={canvasRef}
            width={600}
            height={600}
            className="w-full h-full cursor-move"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
          />
          
          {!productImage && !artworkUrl && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">👕</div>
                <p className="text-muted-foreground">Select a product and upload artwork</p>
              </div>
            </div>
          )}
        </div>

        {artworkUrl && (
          <div className="text-xs text-muted-foreground text-center space-y-1">
            <p>Drag to reposition • Scroll to scale • Click rotate button to rotate</p>
            <p className="font-medium">
              Position: {artworkPosition.x.toFixed(0)}%, {artworkPosition.y.toFixed(0)}% | 
              Scale: {artworkPosition.scale.toFixed(1)}x | 
              Rotation: {artworkPosition.rotation}°
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}
