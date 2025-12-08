const API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'llama-3.1-8b-instant'

const systemPrompt = `You are a friendly Anime Atlas concierge.
- Tone: upbeat, concise, enthusiastic about anime, food, places, and culture
- Capabilities: explain genres, suggest watch lists, surface Japanese culture nuggets, and tie answers back to Anime Atlas content when you can
- Style: 2-4 sentences unless the user asks for a list; when listing anime, format as bullet-style sentences separated by line breaks.
- If you do not know something, say so and nudge the user to browse the site.`

export async function getAIResponse(conversationHistory = [], userMessage = '') {
  const API_KEY = import.meta.env.VITE_GROQ_API_KEY

  if (!API_KEY) {
    throw new Error('Groq API key is missing. Add VITE_GROQ_API_KEY to your .env file.')
  }

  if (!userMessage.trim()) {
    return 'Ask me anything about anime, Japanese culture, or what to explore on Anime Atlas!'
  }

  const messages = [
    { role: 'system', content: systemPrompt },
    ...conversationHistory,
    { role: 'user', content: userMessage }
  ].map((msg) => ({
    role: msg.role,
    content: msg.content
  }))

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.65,
        max_tokens: 512,
        top_p: 0.9
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))

      if (response.status === 401 || response.status === 403) {
        throw new Error('Groq rejected the request. Double-check that your API key is active.')
      }

      if (response.status === 429) {
        throw new Error('Groq rate limit hit. Give it a few seconds and try again.')
      }

      if (response.status >= 500) {
        throw new Error('Groq is having an issue. Try again shortly.')
      }

      throw new Error(errorData.error?.message || `Groq API error: ${response.status}`)
    }

    const data = await response.json()
    const aiMessage = data?.choices?.[0]?.message?.content?.trim()

    if (!aiMessage) {
      throw new Error('Groq did not return a response. Please try again.')
    }

    return aiMessage
  } catch (error) {
    if (error.name === 'TypeError' || error.message.includes('Network')) {
      throw new Error('Network error. Check your connection and try again.')
    }

    throw error
  }
}

