import { useState, useCallback } from 'react'
import { ChatMessage } from '../types'
import { SYSTEM_PROMPT } from '../data'

export function useClaudeChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hi! I'm your AI financial assistant. I can analyze your spending, answer questions about your accounts, or help with financial planning. What can I help you with?",
    },
  ])
  const [loading, setLoading] = useState(false)

  const sendMessage = useCallback(async (userMessage: string) => {
    if (!userMessage.trim() || loading) return

    const userMsg: ChatMessage = { role: 'user', content: userMessage }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [...messages, userMsg].map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await response.json()
      const reply = data.content?.[0]?.text ?? 'Sorry, I had trouble with that. Please try again.'
      setMessages(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Connection issue — please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }, [messages, loading])

  return { messages, loading, sendMessage }
}
