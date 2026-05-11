export interface Transaction {
  id: string
  name: string
  date: string
  amount: number
  category: 'income' | 'food' | 'entertainment' | 'tech' | 'investment' | 'utilities'
  accountLast4: string
}

export interface Account {
  id: string
  type: 'checking' | 'savings' | 'investment'
  last4: string
  balance: number
  apy?: number
  ytdReturn?: number
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export type NavPage = 'dashboard' | 'accounts' | 'transactions' | 'ai' | 'settings'

export interface MonthlyData {
  month: string
  income: number
  expenses: number
}
