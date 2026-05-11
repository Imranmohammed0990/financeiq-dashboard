import { Transaction, Account, MonthlyData } from './types'

export const MOCK_ACCOUNTS: Account[] = [
  { id: '1', type: 'checking', last4: '4821', balance: 24150 },
  { id: '2', type: 'savings', last4: '7203', balance: 47841, apy: 4.85 },
  { id: '3', type: 'investment', last4: '9914', balance: 12300, ytdReturn: 18.4 },
]

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', name: 'Netflix', date: 'May 11', amount: -15.99, category: 'entertainment', icon: '📺', iconBg: '#FCEBEB', iconColor: '#A32D2D', accountLast4: '4821' },
  { id: '2', name: 'Salary', date: 'May 10', amount: 6200, category: 'income', icon: '🏦', iconBg: '#EAF3DE', iconColor: '#27500A', accountLast4: '4821' },
  { id: '3', name: 'Whole Foods', date: 'May 9', amount: -84.32, category: 'food', icon: '🛒', iconBg: '#FAEEDA', iconColor: '#633806', accountLast4: '4821' },
  { id: '4', name: 'AWS', date: 'May 8', amount: -47.00, category: 'tech', icon: '☁️', iconBg: '#E6F1FB', iconColor: '#0C447C', accountLast4: '4821' },
  { id: '5', name: 'Dividend', date: 'May 7', amount: 193.41, category: 'investment', icon: '📈', iconBg: '#EEEDFE', iconColor: '#3C3489', accountLast4: '9914' },
  { id: '6', name: 'Spotify', date: 'May 6', amount: -9.99, category: 'entertainment', icon: '🎵', iconBg: '#FCEBEB', iconColor: '#A32D2D', accountLast4: '4821' },
  { id: '7', name: 'Freelance', date: 'May 5', amount: 2400, category: 'income', icon: '💻', iconBg: '#EAF3DE', iconColor: '#27500A', accountLast4: '4821' },
]

export const MONTHLY_DATA: MonthlyData[] = [
  { month: 'Nov', income: 9200, expenses: 4100 },
  { month: 'Dec', income: 10100, expenses: 4400 },
  { month: 'Jan', income: 9800, expenses: 3900 },
  { month: 'Feb', income: 11200, expenses: 4200 },
  { month: 'Mar', income: 11900, expenses: 4600 },
  { month: 'Apr', income: 12400, expenses: 4830 },
]

export const SYSTEM_PROMPT = `You are a helpful AI financial assistant built into FinanceIQ.
The user is Imran Mohammed, a software engineer.
Accounts: Checking $24,150 | Savings $47,841 (APY 4.85%) | Investments $12,300 (+18.4% YTD).
This month: Income $12,400, Expenses $4,830, Savings rate 61%.
Be concise, friendly, and financially insightful. Max 3 sentences.`
