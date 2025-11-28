import { useState, useCallback } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Upload, X, Image as ImageIcon, CheckCircle } from '@phosphor-icons/react'
import { uploadArtwork } from '@/lib/supplier-api'
import { toast } from 'sonner'

interface ArtworkFile {
  id: string
  file: File
  preview: string
  url?: string
  uploading: boolean
  uploaded: boolean
  error?: string
}

interface ArtworkUploaderProps {
  onArtworkUploaded: (url: string, fileId: string) => void
  onArtworkRemoved: () => void
  maxFiles?: number
  maxSizeMB?: number
}

export function ArtworkUploader({
  onArtworkUploaded,
  onArtworkRemoved,
  maxFiles = 5,
  maxSizeMB = 10
}: ArtworkUploaderProps) {
  const [files, setFiles] = useState<ArtworkFile[]>([])
  const [isDragging, setIsDragging] = useState(false)

  const handleFileValidation = (file: File): string | null => {
    if (!file.type.startsWith('image/')) {
      return 'Only image files are allowed'
    }

    const sizeMB = file.size / (1024 * 1024)
    if (sizeMB > maxSizeMB) {
      return `File size must be less than ${maxSizeMB}MB`
    }

    return null
  }

  const handleFiles = useCallback(async (fileList: FileList) => {
    const newFiles: ArtworkFile[] = []

    for (let i = 0; i < fileList.length && files.length + newFiles.length < maxFiles; i++) {
      const file = fileList[i]
      const error = handleFileValidation(file)

      if (error) {
        toast.error(error)
        continue
      }

      const preview = URL.createObjectURL(file)
      const artworkFile: ArtworkFile = {
        id: `${Date.now()}-${i}`,
        file,
        preview,
        uploading: false,
        uploaded: false
      }

      newFiles.push(artworkFile)
    }

    if (newFiles.length > 0) {
      setFiles(prev => [...prev, ...newFiles])
      
      for (const artworkFile of newFiles) {
        await uploadFile(artworkFile)
      }
    }
  }, [files, maxFiles, maxSizeMB])

  const uploadFile = async (artworkFile: ArtworkFile) => {
    setFiles(prev =>
      prev.map(f => f.id === artworkFile.id ? { ...f, uploading: true } : f)
    )

    try {
      const result = await uploadArtwork(artworkFile.file)
      
      setFiles(prev =>
        prev.map(f =>
          f.id === artworkFile.id
            ? { ...f, url: result.url, uploading: false, uploaded: true }
            : f
        )
      )

      onArtworkUploaded(result.url, result.id)
      toast.success('Artwork uploaded successfully')
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed'
      
      setFiles(prev =>
        prev.map(f =>
          f.id === artworkFile.id
            ? { ...f, uploading: false, uploaded: false, error: errorMessage }
            : f
        )
      )
      
      toast.error(errorMessage)
    }
  }

  const handleRemoveFile = (id: string) => {
    setFiles(prev => {
      const updated = prev.filter(f => f.id !== id)
      if (updated.length === 0) {
        onArtworkRemoved()
      }
      return updated
    })
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files)
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Upload Artwork</Label>
        <p className="text-sm text-muted-foreground mt-1">
          Upload up to {maxFiles} images (max {maxSizeMB}MB each)
        </p>
      </div>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-primary bg-primary/5'
            : 'border-border hover:border-primary/50'
        }`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" weight="duotone" />
        
        <div className="space-y-2">
          <Label htmlFor="artwork-upload" className="cursor-pointer">
            <span className="text-primary font-medium hover:underline">
              Click to upload
            </span>
            {' or drag and drop'}
          </Label>
          <p className="text-xs text-muted-foreground">
            PNG, JPG, GIF up to {maxSizeMB}MB
          </p>
        </div>

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileInputChange}
          className="hidden"
          id="artwork-upload"
        />
      </div>

      {files.length > 0 && (
        <div className="space-y-3">
          {files.map((file) => (
            <Card key={file.id} className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-16 h-16 rounded overflow-hidden bg-muted">
                  <img
                    src={file.preview}
                    alt={file.file.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{file.file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(file.file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {file.uploading && (
                        <div className="text-xs text-muted-foreground">Uploading...</div>
                      )}
                      {file.uploaded && (
                        <CheckCircle className="h-5 w-5 text-green-500" weight="fill" />
                      )}
                      {file.error && (
                        <div className="text-xs text-destructive">{file.error}</div>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveFile(file.id)}
                        disabled={file.uploading}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {file.uploading && (
                    <Progress value={undefined} className="mt-2 h-1" />
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
