import { useState } from "react";

export default function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    addExpense({
      title,
      amount: +amount,
      date: new Date().toISOString(),
    });
    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={submitHandler} className="bg-white p-4 rounded shadow mb-4">
      <input
        className="border p-2 mr-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        className="border p-2 mr-2"
        placeholder="Amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
}
