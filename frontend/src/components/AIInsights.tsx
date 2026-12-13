
import type { Transaction } from '../services/transactionService'

type AIInsightsProps = {
  transactions: Transaction[]
}

function AIInsights({ transactions }: AIInsightsProps) {
  const now = new Date()

  const thisMonthExpenses = transactions.filter((transaction) => {
    const date = new Date(transaction.date)

    return (
      transaction.type === 'EXPENSE' &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    )
  })

  const totalSpending = thisMonthExpenses.reduce(
    (sum, transaction) => sum + Number(transaction.amount),
    0
  )

  const categorySpending = thisMonthExpenses.reduce(
    (totals, transaction) => {
      totals[transaction.category] =
        (totals[transaction.category] || 0) +
        Number(transaction.amount)

      return totals
    },
    {} as Record<string, number>
  )

  const highestCategory = Object.entries(categorySpending).sort(
    (a, b) => b[1] - a[1]
  )[0]

  return (
  <div className="panel ai-panel">
    <div>
      <span className="insight-label">✦ FINANCIAL OVERVIEW</span>
      <h3>FinSight AI Insights</h3>
      <p className="insight-subtitle">
        Your spending analysis for this month
      </p>
    </div>

    <div className="insight-stat">
      <span>Total monthly spending</span>
      <strong>
        ₹{totalSpending.toLocaleString('en-IN')}
      </strong>
    </div>

    <div className="insight-stat">
      <span>Highest spending category</span>
      <strong>{highestCategory ? highestCategory[0] : 'None yet'}</strong>
      {highestCategory && (
        <small>
          ₹{highestCategory[1].toLocaleString('en-IN')}
        </small>
      )}
    </div>

    <p className="insight-note">
      {highestCategory
        ? `Your ${highestCategory[0]} spending is currently your largest expense this month.`
        : 'Add an expense to start receiving spending insights.'}
    </p>
  </div>
)
}

export default AIInsights
