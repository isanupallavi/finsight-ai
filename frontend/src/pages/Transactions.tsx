
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  predictTransactionCategory,
  type Transaction,
} from "../services/transactionService";

function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
const [isPredicting, setIsPredicting] = useState(false);
const [predictionStatus, setPredictionStatus] = useState("");
const [categoryManuallyEdited, setCategoryManuallyEdited] = useState(false);

 const fetchTransactions = async () => {
  try {
    const data = await getTransactions();
    setTransactions(data);
  } catch (err) {
    console.error(err);
    setError("Unable to load transactions.");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchTransactions();
  }, []);


useEffect(() => {
  const trimmedDescription = description.trim();

  if (
    editingId !== null ||
    categoryManuallyEdited ||
    trimmedDescription.length < 2
  ) {
    setPredictionStatus("");
    return;
  }

  let cancelled = false;

  const timer = setTimeout(async () => {
    try {
      setIsPredicting(true);
      setPredictionStatus("Predicting category...");

      const result = await predictTransactionCategory(trimmedDescription);

      if (!cancelled) {
        setCategory(result.predicted_category);
        setPredictionStatus("AI suggested a category");
      }
    } catch (error) {
      if (!cancelled) {
        console.error("Category prediction failed:", error);
        setPredictionStatus("AI prediction unavailable");
      }
    } finally {
      if (!cancelled) {
        setIsPredicting(false);
      }
    }
  }, 600);

  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [description, editingId, categoryManuallyEdited]);
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const numericAmount = Number(amount);

    if (!description.trim() || !category.trim() || !date) {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Enter a valid amount greater than zero.");
      return;
    }

try {
  setSaving(true);

  const transactionData = {
    description: description.trim(),
    amount: numericAmount,
    type,
    category: category.trim(),
    date: new Date(`${date}T12:00:00.000Z`).toISOString(),
  };

  if (editingId !== null) {
    await updateTransaction(editingId, transactionData);
  } else {
    await createTransaction(transactionData);
  }

  setEditingId(null);
  setDescription("");
  setAmount("");
  setType("EXPENSE");
  setCategory("");
  setCategoryManuallyEdited(false);
setPredictionStatus("");
  setDate(new Date().toISOString().slice(0, 10));

  await fetchTransactions();
} catch (err) {
  console.error(err);
  setError("Unable to save transaction. Please try again.");
} finally {
  setSaving(false);
}
  }
  const handleEdit = (transaction: Transaction) => {
  setEditingId(transaction.id);
  setDescription(transaction.description);
  setAmount(String(transaction.amount));
  setType(transaction.type);
  setCategory(transaction.category);
  setDate(transaction.date.slice(0, 10));
  setError("");
};
const handleDelete = async (id: number) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this transaction?"
  );

  if (!confirmed) return;

  try {
    await deleteTransaction(id);
    await fetchTransactions();
  } catch (err) {
    console.error(err);
    setError("Unable to delete transaction.");
  }
};
  
return (
  <main className="transactions-page">
    <div className="transactions-header">
      <div>
        <h1>Transactions</h1>
        <p>Track and manage your income and expenses.</p>
      </div>
    </div>

    <section className="transaction-form-card">
      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit} className="transaction-form">
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (₹)"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) =>
            setType(e.target.value as "INCOME" | "EXPENSE")
          }
        >
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>

      <input
  type="text"
  placeholder="Category"
  value={category}
  onChange={(e) => {
    setCategory(e.target.value);
    setCategoryManuallyEdited(true);
    setPredictionStatus("Category manually edited");
  }}
/>

        {predictionStatus && (
          <p className="prediction-status" aria-live="polite">
            {isPredicting ? "..." : predictionStatus}
          </p>
        )}

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

       <button type="submit" disabled={saving}>
  {saving
    ? "Saving..."
    : editingId !== null
      ? "Update Transaction"
      : "Add Transaction"}
</button>

{editingId !== null && (
  <button
    type="button"
    onClick={() => {
      setEditingId(null);
      setDescription("");
      setAmount("");
      setType("EXPENSE");
      setCategory("");
      setCategoryManuallyEdited(false);
setPredictionStatus("");
      setDate(new Date().toISOString().slice(0, 10));
      setError("");
    }}
  >
    Cancel Editing
  </button>
)}
      </form>

      {error && <p className="transaction-error">{error}</p>}
    </section>

    <section className="transaction-list-card">
      <h2>All Transactions</h2>

      {loading ? (
        <p>Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <p className="empty-state">
          No transactions yet. Add your first transaction!
        </p>
      ) : (
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Category</th>
              <th>Date</th>
                <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.description}</td>
                <td>₹{Number(transaction.amount).toLocaleString("en-IN")}</td>
                <td>{transaction.type}</td>
                <td>{transaction.category}</td>
                <td>{new Date(transaction.date).toLocaleDateString("en-IN")}</td>
                <td>
                  <button
  type="button"
  onClick={() => handleEdit(transaction)}
>
  Edit
</button>
  <button
    type="button"
    onClick={() => handleDelete(transaction.id)}
  >
    Delete
  </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  </main>
);
}

export default Transactions;
