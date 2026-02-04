import { useState, useEffect } from "react";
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

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Personal Finance Dashboard
      </h1>

      <ExpenseForm addExpense={addExpense} />
      <Chart expenses={expenses} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;
