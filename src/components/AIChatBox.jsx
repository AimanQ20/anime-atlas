import { useState, useRef, useEffect } from 'react'
import { getAIResponse } from '../services/openaiService'

export default function AIChatBox() {
  // State for chat visibility
  const [isOpen, setIsOpen] = useState(false)
  
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your anime assistant. Ask me anything about anime!' }
  ])
  
  const [input, setInput] = useState('')
  
  // true when waiting for AI response
  const [isLoading, setIsLoading] = useState(false)
  
  // sores error messages if API call fails
  const [error, setError] = useState(null)
  
  // Ref for auto-scrolling to bottom of messages
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSend = async () => {
    
    if (!input.trim() || isLoading) return

    const userMessage = { role: 'user', content: input.trim() }
    const userInput = input.trim()
    
    setMessages(prev => [...prev, userMessage])
  
    setInput('')
    setIsLoading(true)
    setError(null)

    try {
      const conversationHistory = [...messages, userMessage].slice(1) // Exclude initial greeting
      const aiResponse = await getAIResponse(conversationHistory, userInput)

      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
    } catch (error) {
      console.error('Error getting AI response:', error)
      setError(error.message || 'Failed to get response. Please try again.')
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message || 'Please try again later.'}`
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-red-500 hover:bg-red-600 text-white rounded-full w-16 h-16 shadow-lg flex items-center justify-center z-50 transition-all"
        aria-label="Open AI Chat"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-black border-2 border-red-500 rounded-lg shadow-2xl flex flex-col z-50">
          {/* Header */}
          <div className="bg-red-500 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-bold">Ask AI - Anime Assistant</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.role === 'user'
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-700 text-white'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {/* Loading indicator*/}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-700 text-white rounded-lg p-3">
                  Thinking...
                </div>
              </div>
            )}
            
            {/* Error message display */}
            {error && !isLoading && (
              <div className="flex justify-start">
                <div className="bg-red-600 text-white rounded-lg p-3 text-sm">
                  ⚠️ {error}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about anime..."
                className="flex-1 px-4 py-2 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
