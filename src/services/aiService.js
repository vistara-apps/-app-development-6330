import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateFlashcards(content) {
  if (!import.meta.env.VITE_OPENAI_API_KEY) {
    // Demo mode - return sample flashcards
    return [
      {
        cardId: Date.now() + 1,
        question: "What is the main concept discussed in this content?",
        answer: "This appears to be study material that would benefit from active recall practice.",
        lastReviewed: null,
        nextReview: new Date().toISOString()
      },
      {
        cardId: Date.now() + 2,
        question: "Why is spaced repetition effective for learning?",
        answer: "Spaced repetition helps move information from short-term to long-term memory by reviewing content at increasing intervals.",
        lastReviewed: null,
        nextReview: new Date().toISOString()
      }
    ]
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert study assistant. Create flashcards from the provided content. Return ONLY a JSON array of flashcard objects with this exact format:
[
  {
    "question": "Clear, specific question about the content",
    "answer": "Concise, accurate answer"
  }
]

Rules:
- Create 5-10 flashcards maximum
- Focus on key concepts, definitions, and important facts
- Make questions specific and testable
- Keep answers concise but complete
- Ensure questions test understanding, not just memorization
- Return only the JSON array, no other text`
        },
        {
          role: 'user',
          content: content
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    })

    const responseText = response.choices[0].message.content.trim()
    
    // Parse the JSON response
    let flashcardsData
    try {
      flashcardsData = JSON.parse(responseText)
    } catch (parseError) {
      // If JSON parsing fails, try to extract JSON from the response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        flashcardsData = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('Invalid response format')
      }
    }

    // Convert to our flashcard format
    return flashcardsData.map((card, index) => ({
      cardId: Date.now() + index,
      question: card.question,
      answer: card.answer,
      lastReviewed: null,
      nextReview: new Date().toISOString()
    }))

  } catch (error) {
    console.error('Error generating flashcards:', error)
    throw new Error('Failed to generate flashcards. Please check your API key and try again.')
  }
}