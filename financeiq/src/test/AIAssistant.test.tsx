import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import AIAssistant from '../components/AIAssistant'

describe('AIAssistant', () => {
  it('renders the chat interface', () => {
    render(<AIAssistant />)
    expect(screen.getByText(/Financial AI Assistant/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Ask anything/i)).toBeInTheDocument()
  })

  it('renders quick prompt buttons', () => {
    render(<AIAssistant />)
    expect(screen.getByText(/Analyze my spending/i)).toBeInTheDocument()
  })

  it('shows welcome message', () => {
    render(<AIAssistant />)
    expect(screen.getByText(/AI financial assistant/i)).toBeInTheDocument()
  })

  it('send button is disabled when input is empty', () => {
    render(<AIAssistant />)
    const btn = screen.getByRole('button', { name: /send message/i })
    expect(btn).toBeDisabled()
  })
})
