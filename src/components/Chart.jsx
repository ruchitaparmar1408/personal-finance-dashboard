import { Bar } from "react-chartjs-2";
import "chart.js/auto";

export default function Chart({ expenses }) {
  const data = {
    labels: expenses.map(e => e.title),
    datasets: [
      {
        label: "Expenses",
        data: expenses.map(e => e.amount),
      }
    ]
  };

  return <Bar data={data} />;
}
