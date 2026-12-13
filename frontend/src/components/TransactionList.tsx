
import type { Transaction } from '../services/transactionService'

type TransactionListProps = {
  transactions: Transaction[]
}

function TransactionList({ transactions }: TransactionListProps) {
  const recentTransactions = [...transactions]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 5)

  return (
    <div className="panel">
      <h3>Recent Transactions</h3>

      {recentTransactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {recentTransactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.description}</td>
                <td>{transaction.category}</td>
                <td>{transaction.type}</td>
                <td>
                  {transaction.type === 'INCOME' ? '+' : '-'}
                  ₹{Number(transaction.amount).toLocaleString('en-IN')}
                </td>
                <td>
                  {new Date(transaction.date).toLocaleDateString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default TransactionList
