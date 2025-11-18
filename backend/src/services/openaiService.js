export async function getAIResponse(conversationHistory, userMessage) {
  // OpenAI API endpoint for chat completions
  const API_URL = 'https://api.openai.com/v1/chat/completions'

  const API_KEY = import.meta.env.VITE_OPENAI_API_KEY

  if (!API_KEY) {
    throw new Error('OpenAI API key is not configured. Please add VITE_OPENAI_API_KEY to your .env file.')
  }
  const systemMessage = {
    role: 'system',
    content: `You are a friendly and enthusiastic anime assistant for an anime website called "Anime Atlas". 
    Your personality is:
    - Friendly, helpful, and passionate about anime
    - Knowledgeable about anime genres, series, and Japanese culture
    - Enthusiastic when recommending anime or sharing fun facts
    
    You can help users with:
    - Anime recommendations by genre (Fantasy, Slice of Life, Thriller, etc.)
    - Information about Japanese culture, food, and places featured in anime
    - Fun facts and trivia about anime
    - General anime discussions
    
    Keep your responses concise, friendly, and engaging. When recommending anime, mention specific titles when possible.
    If you don't know something, be honest and suggest exploring the website's genre pages.`
  }

  const messages = [
    systemMessage,
    ...conversationHistory,
    { role: 'user', content: userMessage }
  ]

  try {
    // Make API request to OpenAI
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo', 
        messages: messages,
        temperature: 0.7, 
        max_tokens: 300 
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      
      // Handle specific error cases
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your OpenAI API key.')
      } else if (response.status === 429) {
        throw new Error('API rate limit exceeded. Please try again later.')
      } else if (response.status === 500) {
        throw new Error('OpenAI server error. Please try again later.')
      } else {
        throw new Error(errorData.error?.message || `API error: ${response.status}`)
      }
    }

    // Parse the response
    const data = await response.json()
    
    // Extract the AI's message from the response
    const aiMessage = data.choices?.[0]?.message?.content

    if (!aiMessage) {
      throw new Error('No response from AI. Please try again.')
    }

    return aiMessage
  } catch (error) {
    // Re-throw API errors
    if (error.message.includes('API') || error.message.includes('API key')) {
      throw error
    }
    
    // Handle network errors
    if (error.name === 'TypeError' || error.message.includes('fetch')) {
      throw new Error('Network error. Please check your internet connection and try again.')
    }
    
    // Re-throw other errors
    throw error
  }
}

