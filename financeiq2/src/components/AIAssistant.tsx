import { useState, useRef, useEffect } from 'react'
import { useClaudeChat } from '../hooks/useClaudeChat'

const QUICK_PROMPTS = [
  'Analyze my spending this month',
  'How can I improve my savings rate?',
  'What is my biggest expense category?',
]

export default function AIAssistant() {
  const { messages, loading, sendMessage } = useClaudeChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = () => {
    if (!input.trim()) return
    sendMessage(input)
    setInput('')
  }

  return (
    <div style={{ background: '#fff', border: '1px solid #e5e5e5', borderRadius: 12, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '.875rem 1rem', borderBottom: '1px solid #e5e5e5', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a' }} />
        <span style={{ fontSize: 13, fontWeight: 500 }}>AI Financial Assistant</span>
        <span style={{ fontSize: 11, color: '#888', marginLeft: 'auto' }}>Powered by Claude</span>
      </div>

      <div role="log" aria-live="polite" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: 8, minHeight: 160, maxHeight: 280, overflowY: 'auto' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            maxWidth: '85%', padding: '8px 10px', borderRadius: 10, fontSize: 13, lineHeight: 1.5,
            background: msg.role === 'user' ? '#185FA5' : '#f5f5f5',
            color: msg.role === 'user' ? '#fff' : '#333',
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
          }}>
            {msg.content}
          </div>
        ))}
        {loading && (
          <div style={{ background: '#f5f5f5', padding: '8px 12px', borderRadius: 10, alignSelf: 'flex-start', display: 'flex', gap: 4 }}>
            {[0, 150, 300].map(d => (
              <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: '#999', display: 'inline-block', animation: `bounce 0.8s ${d}ms infinite` }} />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', padding: '0 .875rem .625rem' }}>
        {QUICK_PROMPTS.map(q => (
          <button key={q} onClick={() => sendMessage(q)} style={{ fontSize: 11, padding: '4px 8px', border: '1px solid #e5e5e5', borderRadius: 20, background: '#fff', cursor: 'pointer', color: '#666' }}>
            {q}
          </button>
        ))}
      </div>

      <div style={{ padding: '.625rem .875rem', borderTop: '1px solid #e5e5e5', display: 'flex', gap: 6 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything about your finances..."
          aria-label="Message input"
          disabled={loading}
          style={{ flex: 1, padding: '7px 10px', border: '1px solid #e5e5e5', borderRadius: 8, fontSize: 13, fontFamily: 'inherit' }}
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          aria-label="Send message"
          style={{ padding: '7px 14px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, cursor: 'pointer', opacity: (loading || !input.trim()) ? 0.5 : 1 }}
        >
          Send
        </button>
      </div>
      <style>{`@keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}`}</style>
    </div>
  )
}
