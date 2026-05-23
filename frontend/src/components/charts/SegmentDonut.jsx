import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";

ChartJS.register(ArcElement, Tooltip);

export default function SegmentDonut({ segments = [] }) {
  const data = {
    labels:   segments.map((s) => s.name),
    datasets: [{
      data:            segments.map((s) => s.percentage),
      backgroundColor: segments.map((s) => s.color),
      borderWidth:     1,
      borderColor:     "#0b0f1a",
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0f1524",
        borderColor: "#1a2535",
        borderWidth: 1,
        titleColor: "#ccdae8",
        bodyColor: "#7a94ad",
        callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` },
      },
    },
  };

  return (
    <div style={{ position: "relative", height: 140 }}>
      <Doughnut
        data={data}
        options={options}
        aria-label={`Doughnut chart showing segment distribution: ${segments.map((s) => `${s.name} ${s.percentage}%`).join(", ")}`}
      />
    </div>
  );
}
