import { useState } from "react";
import { motion } from "framer-motion";

export default function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    addExpense({
      title,
      amount: +amount,
      category,
      date: new Date().toLocaleDateString(),
    });
    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-black/40 rounded-2xl shadow-lg p-6 mb-6 border border-white/20"
      onSubmit={submitHandler}
    >
      <h2 className="text-2xl font-semibold mb-5 text-indigo-300">
        ➕ Add Expense
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <input
          className="bg-black/60 border border-white/20 rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="bg-black/60 border border-white/20 rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <select
        className="bg-black/60 border border-white/20 rounded-xl p-3 w-full mb-4 outline-none focus:ring-2 focus:ring-indigo-400"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Other</option>
      </select>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold"
      >
        Add Expense
      </motion.button>
    </motion.form>
  );
}
