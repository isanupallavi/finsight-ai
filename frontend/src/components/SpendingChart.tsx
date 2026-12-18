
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
  // Calculate income and expenses for the latest six months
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
      month: date.toLocaleDateString('en-IN', {
        month: 'short',
        year: '2-digit'
      }),
      income,
      expenses
    }
  })

  const formatCurrency = (value: number) =>
    `₹${value.toLocaleString('en-IN')}`

  return (
    <div className="panel chart-panel">
      <h3>Income vs Expenses</h3>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={spendingData}
          margin={{ top: 10, right: 15, left: 10, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#D8DCE5"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            stroke="#687184"
            tick={{ fill: '#687184', fontSize: 12 }}
            axisLine={{ stroke: '#D8DCE5' }}
            tickLine={false}
          />

          <YAxis
            stroke="#687184"
            tick={{ fill: '#687184', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatCurrency}
          />

          <Tooltip
            formatter={(value) => formatCurrency(Number(value))}
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #D8DCE5',
              borderRadius: '10px',
              color: '#17213A'
            }}
          />

          <Legend />

          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="#11296B"
            fill="#11296B"
            fillOpacity={0.12}
            strokeWidth={2.5}
            activeDot={{ r: 5 }}
          />

          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke="#D4A900"
            fill="#FFDB57"
            fillOpacity={0.35}
            strokeWidth={2.5}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SpendingChart
