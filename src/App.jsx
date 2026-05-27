import { useState, useEffect } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [transactions, setTransactions] = useState([]);
  const [editId, setEditId] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  const categories = ["Food", "Rent", "Travel", "Shopping", "Other"];

  // Load data
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("tx"));
    if (data) setTransactions(data);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("tx", JSON.stringify(transactions));
  }, [transactions]);

  // Add / Update Transaction
  const handleAdd = () => {
    if (!text || !amount) return;

    if (editId) {
      setTransactions(
        transactions.map((t) =>
          t.id === editId
            ? { ...t, text, amount: +amount, category }
            : t
        )
      );
      setEditId(null);
    } else {
      setTransactions([
        {
          id: Date.now(),
          text,
          amount: +amount,
          category,
        },
        ...transactions,
      ]);
    }

    setText("");
    setAmount("");
  };

  // Delete
  const handleDelete = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Edit
  const handleEdit = (t) => {
    setText(t.text);
    setAmount(t.amount);
    setCategory(t.category);
    setEditId(t.id);
  };

  // Calculations
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((a, b) => a + b.amount, 0);

  const balance = income + expense;

  return (
    <div
      className={`min-h-screen flex justify-center p-6 transition-all duration-300 ${
        darkMode
          ? "bg-linear-to-br from-black via-gray-900 to-black text-white"
          : "bg-linear-to-br from-gray-100 via-gray-50 to-gray-200 text-black"
      }`}
    >
      <div className="w-full max-w-3xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight">
            💰 Expense Tracker
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-xl font-semibold shadow-md transition ${
              darkMode
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-black text-white hover:bg-gray-800"
            }`}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Balance Card */}
        <div
          className={`p-6 rounded-3xl shadow-xl mb-6 ${
            darkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white"
          }`}
        >
          <h2 className="text-lg mb-2 text-gray-400">
            Current Balance
          </h2>

          <p className="text-5xl font-extrabold text-green-400">
            ₹{balance}
          </p>
        </div>

        {/* Income & Expense */}
        <div className="grid grid-cols-2 gap-5 mb-6">

          <div
            className={`p-5 rounded-3xl shadow-lg ${
              darkMode
                ? "bg-green-900/40 border border-green-700"
                : "bg-green-200"
            }`}
          >
            <p className="text-lg font-medium">
              Income
            </p>

            <p className="text-3xl font-bold text-green-400 mt-2">
              ₹{income}
            </p>
          </div>

          <div
            className={`p-5 rounded-3xl shadow-lg ${
              darkMode
                ? "bg-red-900/40 border border-red-700"
                : "bg-red-200"
            }`}
          >
            <p className="text-lg font-medium">
              Expense
            </p>

            <p className="text-3xl font-bold text-red-400 mt-2">
              ₹{Math.abs(expense)}
            </p>
          </div>

        </div>

        {/* Form */}
        <div
          className={`p-6 rounded-3xl shadow-xl mb-6 space-y-4 ${
            darkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white"
          }`}
        >

          <input
            className={`w-full p-4 rounded-xl outline-none border transition ${
              darkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-gray-100 border-gray-300"
            }`}
            placeholder="Enter description"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <input
            className={`w-full p-4 rounded-xl outline-none border transition ${
              darkMode
                ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                : "bg-gray-100 border-gray-300"
            }`}
            type="number"
            placeholder="Enter amount (+/-)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            className={`w-full p-4 rounded-xl outline-none border transition ${
              darkMode
                ? "bg-gray-700 border-gray-600 text-white"
                : "bg-gray-100 border-gray-300"
            }`}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <button
            onClick={handleAdd}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-semibold transition"
          >
            {editId ? "Update Transaction" : "Add Transaction"}
          </button>

        </div>

        {/* Transactions */}
        <div
          className={`p-6 rounded-3xl shadow-xl ${
            darkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white"
          }`}
        >

          <h2 className="text-2xl font-bold mb-5">
            Transactions
          </h2>

          {transactions.length === 0 ? (
            <p className="text-center text-gray-400">
              No transactions yet 😴
            </p>
          ) : (
            transactions.map((t) => (
              <div
                key={t.id}
                className={`flex justify-between items-center p-4 rounded-2xl mb-4 transition ${
                  darkMode
                    ? "bg-gray-700"
                    : "bg-gray-100"
                }`}
              >

                <div>
                  <p className="font-semibold text-lg">
                    {t.text}
                  </p>

                  <p className="text-sm text-gray-400">
                    {t.category}
                  </p>
                </div>

                <div className="flex items-center gap-4">

                  <span
                    className={`font-bold text-lg ${
                      t.amount < 0
                        ? "text-red-400"
                        : "text-green-400"
                    }`}
                  >
                    ₹{t.amount}
                  </span>

                  <button
                    onClick={() => handleEdit(t)}
                    className="hover:scale-110 transition"
                  >
                    ✏️
                  </button>

                  <button
                    onClick={() => handleDelete(t.id)}
                    className="hover:scale-110 transition"
                  >
                    ❌
                  </button>

                </div>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}