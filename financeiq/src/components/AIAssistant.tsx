import { useState, useRef, useEffect } from 'react'
import { useClaudeChat } from '../hooks/useClaudeChat'

const QUICK_PROMPTS = [
  'Analyze my spending this month',
  'How can I improve my savings rate?',
  'What is my biggest expense category?',
  'Create a monthly budget for me',
]

export default function AIAssistant() {
  const { messages, loading, sendMessage } = useClaudeChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = () => {
    sendMessage(input)
    setInput('')
  }

  return (
    <div className="ai-panel">
      <div className="ai-header">
        <span className="ai-status-dot" aria-hidden="true" />
        <span className="ai-title">Financial AI Assistant</span>
        <span className="ai-powered">Powered by Claude</span>
      </div>

      <div className="ai-messages" role="log" aria-live="polite" aria-label="Chat messages">
        {messages.map((msg, i) => (
          <div key={i} className={`msg msg-${msg.role}`}>
            {msg.content}
          </div>
        ))}
        {loading && (
          <div className="msg msg-assistant typing-indicator" aria-label="Assistant is typing">
            <span /><span /><span />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="quick-prompts" role="group" aria-label="Quick prompts">
        {QUICK_PROMPTS.map(q => (
          <button key={q} className="quick-btn" onClick={() => sendMessage(q)}>
            {q}
          </button>
        ))}
      </div>

      <div className="ai-input-row">
        <input
          className="ai-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything about your finances..."
          aria-label="Message input"
          disabled={loading}
        />
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={loading || !input.trim()}
          aria-label="Send message"
        >
          Send
        </button>
      </div>
    </div>
  )
}
