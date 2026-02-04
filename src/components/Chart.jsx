import { Bar } from "react-chartjs-2";
import { motion } from "framer-motion";
import "chart.js/auto";

export default function Chart({ expenses }) {
  const categoryTotals = {};
  expenses.forEach(e => {
    categoryTotals[e.category] =
      (categoryTotals[e.category] || 0) + e.amount;
  });

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: "Expense by Category",
        data: Object.values(categoryTotals),
      },
    ],
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/40 rounded-2xl shadow-lg p-6 mb-6 border border-black/20"
    >
      <h2 className="text-2xl font-semibold mb-4 text-black-300">
        📊 Analytics
      </h2>
      <Bar data={data} />
    </motion.div>
  );
}

