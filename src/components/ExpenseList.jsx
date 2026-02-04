export default function ExpenseList({ expenses }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-2">Expenses</h2>
      {expenses.map((e, i) => (
        <div key={i} className="flex justify-between border-b py-2">
          <span>{e.title}</span>
          <span>₹{e.amount}</span>
        </div>
      ))}
    </div>
  );
}
