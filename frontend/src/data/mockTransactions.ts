
export type Transaction = {
  id: number
  description: string
  amount: number
  type: 'INCOME' | 'EXPENSE'
  category: string
  date: string
}

export const mockTransactions: Transaction[] = [
  {
    id: 1,
    description: 'Swiggy',
    amount: 450,
    type: 'EXPENSE',
    category: 'Food',
    date: '2026-12-10'
  },
  {
    id: 2,
    description: 'Salary',
    amount: 65000,
    type: 'INCOME',
    category: 'Salary',
    date: '2026-12-01'
  },
  {
    id: 3,
    description: 'Amazon',
    amount: 2499,
    type: 'EXPENSE',
    category: 'Shopping',
    date: '2026-12-08'
  },
  {
    id: 4,
    description: 'Uber',
    amount: 320,
    type: 'EXPENSE',
    category: 'Transport',
    date: '2026-12-09'
  }
]
