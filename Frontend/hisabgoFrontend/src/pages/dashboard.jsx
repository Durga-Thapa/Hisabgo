import { useEffect, useState } from "react";
import { api } from "../api/api";
import TransactionCard from "../components/TransactionCard";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("");

  const token = localStorage.getItem("token");

  const fetchTransactions = async () => {
    const res = await api.get("/transactions", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const addTransaction = async () => {
    await api.post(
      "/transactions",
      {
        amount,
        type,
        category,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    setAmount("");
    setCategory("");

    fetchTransactions();
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      <div className="bg-gray-900 p-6 rounded-2xl mb-8">
        <h2 className="text-2xl mb-4">Add Transaction</h2>

        <div className="grid md:grid-cols-4 gap-4">
          <input
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-gray-800 p-3 rounded-xl"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="bg-gray-800 p-3 rounded-xl"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-gray-800 p-3 rounded-xl"
          />

          <button
            onClick={addTransaction}
            className="bg-indigo-500 hover:bg-indigo-600 rounded-xl"
          >
            Add
          </button>
        </div>
      </div>
      <div className="space-y-4">
        {transactions.map((transaction) => (
          <TransactionCard key={transaction._id} transaction={transaction} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
