import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Filler, Tooltip, Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function RevenueChart({ series = [] }) {
  const labels  = series.map((d) => d.month);
  const actual  = series.map((d) => d.actual);
  const target  = series.map((d) => d.target);

  const data = {
    labels,
    datasets: [
      {
        label: "Actual",
        data: actual,
        borderColor: "#c9963a",
        backgroundColor: "rgba(201,150,58,0.08)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#c9963a",
        borderWidth: 2,
      },
      {
        label: "Target",
        data: target,
        borderColor: "#3d5068",
        borderDash: [5, 4],
        fill: false,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 1.5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f1524",
        borderColor: "#1a2535",
        borderWidth: 1,
        titleColor: "#ccdae8",
        bodyColor: "#7a94ad",
        callbacks: { label: (ctx) => ` $${ctx.parsed.y}M` },
      },
    },
    scales: {
      x: {
        ticks: { color: "#3d5068", font: { size: 9 } },
        grid:  { color: "rgba(26,37,53,0.8)" },
      },
      y: {
        ticks: {
          color: "#3d5068",
          font: { size: 9 },
          callback: (v) => `$${v}M`,
        },
        grid: { color: "rgba(26,37,53,0.8)" },
      },
    },
  };

  return (
    <div style={{ position: "relative", height: 190 }}>
      <canvas
        id="revenue-chart"
        role="img"
        aria-label="Line chart showing monthly revenue vs target for FY 2026. Revenue exceeded target from October onward."
        style={{ display: "none" }}
      />
      <Line data={data} options={options} aria-label="Revenue vs target chart" />
    </div>
  );
}
