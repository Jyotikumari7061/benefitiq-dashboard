import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale, PointElement,
  LineElement, Filler, Tooltip,
} from "chart.js";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

export default function NegotiationRadar({ values }) {
  const data = {
    labels: ["Duration", "Rev share", "Tier", "Coverage", "Balance"],
    datasets: [{
      label: "Deal profile",
      data: values,
      backgroundColor: "rgba(201,150,58,0.12)",
      borderColor: "#c9963a",
      pointBackgroundColor: "#c9963a",
      pointRadius: 3,
      borderWidth: 1.5,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { display: false },
        grid:  { color: "rgba(26,37,53,0.8)" },
        pointLabels: { color: "#7a94ad", font: { size: 9 } },
        angleLines: { color: "rgba(26,37,53,0.8)" },
      },
    },
  };

  return (
    <div style={{ position: "relative", height: 180 }}>
      <Radar data={data} options={options} aria-label="Radar chart showing deal dimensions" />
    </div>
  );
}
