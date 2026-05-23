import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function SpendBarChart({ segments = [] }) {
  const data = {
    labels: segments.map((s) => s.name.split(" ")[0]),
    datasets: [{
      label: "Avg spend",
      data:  segments.map((s) => s.avg_spend),
      backgroundColor: segments.map((s) => `${s.color}aa`),
      borderColor:     segments.map((s) => s.color),
      borderWidth: 1,
      borderRadius: 4,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false },
      tooltip: {
        backgroundColor: "#0f1524",
        borderColor: "#1a2535",
        borderWidth: 1,
        titleColor: "#ccdae8",
        bodyColor: "#7a94ad",
        callbacks: { label: (ctx) => ` $${ctx.parsed.y.toLocaleString()}` },
      },
    },
    scales: {
      x: { ticks: { color: "#3d5068", font: { size: 9 } }, grid: { display: false } },
      y: {
        ticks: {
          color: "#3d5068", font: { size: 9 },
          callback: (v) => `$${(v / 1000).toFixed(0)}K`,
        },
        grid: { color: "rgba(26,37,53,0.8)" },
      },
    },
  };

  return (
    <div style={{ position: "relative", height: 200 }}>
      <Bar
        data={data}
        options={options}
        aria-label={`Bar chart: ${segments.map((s) => `${s.name} $${s.avg_spend.toLocaleString()}`).join(", ")}`}
      />
    </div>
  );
}
