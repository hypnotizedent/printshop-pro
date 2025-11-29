import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { 
  PaperPlaneRight, 
  Robot, 
  User, 
  Package,
  Sparkle,
  Check,
  Upload,
  ImageSquare
} from '@phosphor-icons/react'
import { Navigation } from '@/components/Navigation'
import { toast } from 'sonner'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  options?: QuickAction[]
}

interface QuickAction {
  label: string
  value: string
}

export function QuoteBuilder() {
  const location = useLocation()
  const navigate = useNavigate()
  const initialPrompt = (location.state as any)?.prompt || ''
  
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [currentStep, setCurrentStep] = useState<'initial' | 'product' | 'quantity' | 'customization' | 'review'>('initial')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Initial greeting
    if (messages.length === 0) {
      setTimeout(() => {
        addAssistantMessage(
          `Hi! I'm your PrintFlow AI assistant. I'll help you create the perfect custom product. ${
            initialPrompt 
              ? "I see you already have an idea - let's get started!" 
              : "What would you like to create today?"
          }`,
          [
            { label: 'Custom T-Shirts', value: 'I need custom t-shirts' },
            { label: 'Hoodies', value: 'I want to order hoodies' },
            { label: 'Hats & Caps', value: 'I need branded hats' },
            { label: 'Tote Bags', value: 'I want custom tote bags' },
          ]
        )
      }, 500)

      if (initialPrompt) {
        setTimeout(() => {
          handleUserMessage(initialPrompt)
        }, 1000)
      }
    }
  }, [])

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, message])
  }

  const addAssistantMessage = (content: string, options?: QuickAction[]) => {
    setIsTyping(true)
    setTimeout(() => {
      const message: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content,
        timestamp: new Date(),
        options,
      }
      setMessages(prev => [...prev, message])
      setIsTyping(false)
    }, 800)
  }

  const handleUserMessage = (text: string) => {
    addUserMessage(text)
    setInput('')

    // Simulate AI processing and response
    if (currentStep === 'initial') {
      setTimeout(() => {
        addAssistantMessage(
          "Great choice! Now, how many items are you looking to order? This helps me give you accurate pricing with volume discounts.",
          [
            { label: '25-50 items', value: '50' },
            { label: '50-100 items', value: '100' },
            { label: '100-250 items', value: '200' },
            { label: '250+ items', value: '500' },
          ]
        )
        setCurrentStep('quantity')
      }, 1000)
    } else if (currentStep === 'quantity') {
      setTimeout(() => {
        addAssistantMessage(
          "Perfect! Based on that quantity, you'll get a volume discount. Now, do you have artwork or a design ready to upload?",
          [
            { label: 'Yes, I have files', value: 'upload' },
            { label: 'I need design help', value: 'design-help' },
            { label: 'Just text/logo', value: 'text-only' },
          ]
        )
        setCurrentStep('customization')
      }, 1000)
    } else if (currentStep === 'customization') {
      setTimeout(() => {
        addAssistantMessage(
          "Excellent! Let me prepare a detailed quote for you. I'll include pricing breakdown, estimated delivery time, and next steps. You'll receive a comprehensive quote via email within a few minutes."
        )
        setCurrentStep('review')
        
        // Show success message and CTA
        setTimeout(() => {
          addAssistantMessage(
            "Your quote request has been submitted! What would you like to do next?",
            [
              { label: 'View my quotes', value: 'view-quotes' },
              { label: 'Start another project', value: 'new-project' },
              { label: 'Browse catalog', value: 'browse-catalog' },
            ]
          )
        }, 2000)
      }, 1000)
    } else if (currentStep === 'review') {
      // Handle post-submission actions
      if (text.includes('quotes')) {
        navigate('/account')
      } else if (text.includes('catalog')) {
        navigate('/catalog')
      } else if (text.includes('project')) {
        window.location.reload()
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isTyping) {
      handleUserMessage(input.trim())
    }
  }

  const handleQuickAction = (action: QuickAction) => {
    handleUserMessage(action.label)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto">
        {/* Header */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 z-10">
          <div className="px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Robot className="h-6 w-6 text-primary" weight="duotone" />
                </div>
                <div>
                  <h1 className="font-semibold">PrintFlow AI Assistant</h1>
                  <p className="text-sm text-muted-foreground">
                    {isTyping ? 'Typing...' : 'Online'}
                  </p>
                </div>
              </div>
              
              <Badge variant="outline" className="gap-2">
                <Sparkle className="h-3 w-3" weight="fill" />
                AI-Powered
              </Badge>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="space-y-6 pb-32">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <div className="flex-shrink-0">
                  {message.role === 'assistant' ? (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Robot className="h-5 w-5 text-primary" weight="duotone" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-accent" weight="duotone" />
                    </div>
                  )}
                </div>

                {/* Message Content */}
                <div className={`flex-1 ${message.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                  <div
                    className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  
                  {/* Quick Actions */}
                  {message.role === 'assistant' && message.options && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {message.options.map((option, idx) => (
                        <Button
                          key={idx}
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuickAction(option)}
                          className="text-sm"
                        >
                          {option.label}
                        </Button>
                      ))}
                    </div>
                  )}

                  <span className="text-xs text-muted-foreground mt-1">
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Robot className="h-5 w-5 text-primary" weight="duotone" />
                </div>
                <div className="bg-muted rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area - Fixed at Bottom */}
        <div className="border-t border-border bg-background/95 backdrop-blur-sm sticky bottom-0">
          <div className="px-4 sm:px-6 py-4">
            <form onSubmit={handleSubmit}>
              <div className="flex gap-3 items-end">
                <div className="flex-1 relative">
                  <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Describe what you need..."
                    className="min-h-[56px] max-h-[200px] resize-none pr-12"
                    disabled={isTyping}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 bottom-2"
                    onClick={() => {
                      // Handle file upload
                      toast.info('File upload coming soon!')
                    }}
                  >
                    <ImageSquare className="h-5 w-5" />
                  </Button>
                </div>
                
                <Button
                  type="submit"
                  size="icon"
                  className="h-14 w-14 rounded-full"
                  disabled={!input.trim() || isTyping}
                >
                  <PaperPlaneRight className="h-5 w-5" weight="fill" />
                </Button>
              </div>
            </form>

            <p className="text-xs text-muted-foreground text-center mt-3">
              Press <kbd className="px-1.5 py-0.5 text-xs rounded bg-muted border border-border">Enter</kbd> to send, 
              <kbd className="px-1.5 py-0.5 text-xs rounded bg-muted border border-border ml-1">Shift+Enter</kbd> for new line
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
