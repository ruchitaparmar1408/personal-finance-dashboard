import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Chart from "./components/Chart";

function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("expenses"));
    if (data) setExpenses(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const today = new Date().toLocaleDateString();
  const todayExpenses = expenses.filter(e => e.date === today);
  const totalToday = todayExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
     <div className="min-h-screen flex items-center justify-center p-6 text-gray-100">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20"
      >
        <h1 className="text-4xl font-extrabold text-center mb-8 text-indigo-300">
          🌙 Personal Finance Dashboard
        </h1>

        <ExpenseForm addExpense={addExpense} />

        <motion.div
          whileHover={{ scale: 1.03 }}
          className="my-6 bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-2xl shadow-lg text-center"
        >
          <h2 className="uppercase tracking-wider text-sm text-indigo-200">
            Total Expense Today
          </h2>
          <p className="text-3xl font-bold mt-2">₹ {totalToday}</p>
        </motion.div>

        <Chart expenses={todayExpenses} />
        <ExpenseList expenses={todayExpenses} />
      </motion.div>
    </div>
  );
}

export default App;
