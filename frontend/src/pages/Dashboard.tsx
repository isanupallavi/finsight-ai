
import SummaryCard from '../components/SummaryCard'
import SpendingChart from '../components/SpendingChart'
import TransactionList from '../components/TransactionList'
import { useEffect, useState } from "react";
import { getTransactions, type Transaction } from "../services/transactionService";
import AIInsights from '../components/AIInsights'

function Dashboard() {
const [transactions, setTransactions] = useState<Transaction[]>([]);
const [loading, setLoading] = useState(true);
const totalIncome = transactions
  .filter((t) => t.type === "INCOME")
  .reduce((sum, t) => sum + Number(t.amount), 0);

const totalExpenses = transactions
  .filter((t) => t.type === "EXPENSE")
  .reduce((sum, t) => sum + Number(t.amount), 0);

const totalBalance = totalIncome - totalExpenses;

const formatCurrency = (amount: number) =>
  `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
useEffect(() => {
  const fetchData = async () => {
    try {
      const data = await getTransactions();
      setTransactions(data);
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);
  return (
    <main className="main-content">

      <header className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your financial overview.</p>
        </div>
        <button className="profile-button">My Profile</button>
      </header>

      <section className="summary-grid">
        <SummaryCard
          title="Total Balance"
          amount={formatCurrency(totalBalance)}
          description="Across all accounts"
        />

        <SummaryCard
          title="Total Income"
          amount={formatCurrency(totalIncome)}
          description="This month"
        />

        <SummaryCard
          title="Total Expenses"
          amount={formatCurrency(totalExpenses)}
          description="This month"
        />
      </section>

      <SpendingChart transactions={transactions} />

      <section className="content-grid">

        <TransactionList transactions={transactions} />

        <AIInsights transactions={transactions} />

      </section>

    </main>
  )
}

export default Dashboard
