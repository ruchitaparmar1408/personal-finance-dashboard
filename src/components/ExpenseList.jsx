import { motion } from "framer-motion";

export default function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-green/40 p-6 rounded-xl text-center text-green-800">
        No expenses added today.
      </div>
    );
  }

  const categoryTotals = {};
  expenses.forEach(e => {
    categoryTotals[e.category] =
      (categoryTotals[e.category] || 0) + e.amount;
  });

  const sorted = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const mostSpent = sorted[0];
  const leastSpent = sorted[sorted.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-black/40 rounded-2xl shadow-lg p-6 mt-6 border border-white/20"
    >
      <h2 className="text-2xl font-bold mb-4 text-white-300">
        📋 Today's Expenses
      </h2>

      {expenses.map((e, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.02 }}
          className="flex justify-between py-2 border-b border-white/10"
        >
          <span>{e.title} <span className="text-sm text-gray-400">({e.category})</span></span>
          <span>₹{e.amount}</span>
        </motion.div>
      ))}

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-red-500/20 border-l-4 border-red-500 p-4 rounded-xl">
          🔥 Most spent on <b>{mostSpent[0]}</b> (₹{mostSpent[1]})
        </div>

        <div className="bg-green-500/20 border-l-4 border-green-500 p-4 rounded-xl">
          🌱 Least spent on <b>{leastSpent[0]}</b> (₹{leastSpent[1]})
        </div>
      </div>
    </motion.div>
  );
}
