
import { useEffect, useState } from 'react'
import {
  getTransactions,
  type Transaction
} from '../services/transactionService'

function Analytics() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactions()
        setTransactions(data)
      } catch (err) {
        console.error('Failed to load analytics:', err)
        setError('Unable to load your analytics. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchTransactions()
  }, [])

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  const currentMonthTransactions = transactions.filter((transaction) => {
    const date = new Date(transaction.date)

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    )
  })

  const monthlyIncome = currentMonthTransactions
    .filter((t) => t.type === 'INCOME')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const monthlyExpenses = currentMonthTransactions
    .filter((t) => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const monthlySavings = monthlyIncome - monthlyExpenses

  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString('en-IN', {
      maximumFractionDigits: 2
    })}`

  if (loading) {
    return <main className="main-content"><p>Loading analytics...</p></main>
  }

  if (error) {
    return <main className="main-content"><p>{error}</p></main>
  }

  return (
    <main className="main-content">
      <header className="topbar">
        <div>
          <h1>Analytics</h1>
          <p>Understand your financial activity.</p>
        </div>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <p>Monthly Income</p>
          <h2>{formatCurrency(monthlyIncome)}</h2>
          <span>Income received this month</span>
        </div>

        <div className="summary-card">
          <p>Monthly Expenses</p>
          <h2>{formatCurrency(monthlyExpenses)}</h2>
          <span>Expenses recorded this month</span>
        </div>

        <div className="summary-card">
          <p>Monthly Savings</p>
          <h2>{formatCurrency(monthlySavings)}</h2>
          <span>Income minus expenses</span>
        </div>
      </section>
    </main>
  )
}

export default Analytics
