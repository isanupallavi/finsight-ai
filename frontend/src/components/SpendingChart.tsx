
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

import type { Transaction } from '../services/transactionService'

type SpendingChartProps = {
  transactions: Transaction[]
}

function SpendingChart({ transactions }: SpendingChartProps) {
  // Generate the most recent six months
  const spendingData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))

    const year = date.getFullYear()
    const month = date.getMonth()

    const monthlyTransactions = transactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date)

      return (
        transactionDate.getFullYear() === year &&
        transactionDate.getMonth() === month
      )
    })

    const income = monthlyTransactions
      .filter((t) => t.type === 'INCOME')
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const expenses = monthlyTransactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + Number(t.amount), 0)

    return {
      month: date.toLocaleDateString('en-IN', { month: 'short' }),
      income,
      expenses
    }
  })

  return (
    <div className="panel chart-panel">
      <h3>Income vs Expenses</h3>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={spendingData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

          <XAxis dataKey="month" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />

          <Tooltip />
          <Legend />

          <Area
            type="monotone"
            dataKey="income"
            stroke="#818cf8"
            fill="#818cf8"
            fillOpacity={0.15}
          />

          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#34d399"
            fill="#34d399"
            fillOpacity={0.15}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SpendingChart
