import { useState, useRef, useEffect } from 'react'

export default function AIChatBox() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your anime assistant. Ask me anything about anime!' }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Simple rule-based responses for anime questions
  const getAnimeResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase()
    
    if (lowerInput.includes('recommend') || lowerInput.includes('suggest')) {
      return 'I recommend checking out our genre pages! For action, try Fantasy. For heartwarming stories, try Slice of Life. For suspense, try Thriller!'
    }
    if (lowerInput.includes('fantasy') || lowerInput.includes('action')) {
      return 'Fantasy anime are great! Check out our Fantasy page for series like Jujutsu Kaisen, Attack on Titan, and Naruto.'
    }
    if (lowerInput.includes('slice of life') || lowerInput.includes('romance')) {
      return 'Slice of Life anime are wonderful! Visit our Slice of Life page for series like Horimiya, Your Lie in April, and Komi Can\'t Communicate.'
    }
    if (lowerInput.includes('thriller') || lowerInput.includes('suspense')) {
      return 'Thriller anime are intense! Check our Thriller page for Death Note, Demon Slayer, and Monster.'
    }
    if (lowerInput.includes('food') || lowerInput.includes('eating')) {
      return 'Anime food looks amazing! Visit our Famous Foods page to learn about ramen, takoyaki, bento boxes, and more!'
    }
    if (lowerInput.includes('place') || lowerInput.includes('location')) {
      return 'Many anime feature real Japanese locations! Check our Places page to see Tokyo Tower, Kyoto shrines, and more!'
    }
    if (lowerInput.includes('culture') || lowerInput.includes('tradition')) {
      return 'Japanese culture is rich! Visit our Culture page to learn about tea ceremonies, festivals, kimonos, and more!'
    }
    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
      return 'Hello! How can I help you with anime today?'
    }
    if (lowerInput.includes('help')) {
      return 'I can help you find anime recommendations, learn about genres, Japanese food, places, and culture! What would you like to know?'
    }
    
    // Default response
    return `That's interesting! I'd love to help you with "${userInput}". You can explore our genre pages, food, places, and culture sections to discover more about anime!`
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    const userInput = input
    setInput('')
    setIsLoading(true)

    // Simulate a small delay for better UX
    setTimeout(() => {
      const aiResponse = getAnimeResponse(userInput)
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
      setIsLoading(false)
    }, 500)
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
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-700 text-white rounded-lg p-3">
                  Thinking...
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
