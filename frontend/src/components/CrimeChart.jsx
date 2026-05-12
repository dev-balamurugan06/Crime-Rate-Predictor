import React, { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import RiskBadge from "./RiskBadge";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

function CrimeChart({ chartType }) {
  // 🔴🟠🟢 selected risk state
  const [risk, setRisk] = useState("high");

  // Risk based dummy data
  const riskData = {
    low: [60, 70, 80, 85, 90, 95, 100, 105],
    medium: [100, 115, 130, 140, 150, 155, 160, 165],
    high: [120, 135, 150, 165, 180, 170, 160, 175]
  };

  const data = {
    labels: ["2018","2019","2020","2021","2022","2023","2024","2025"],
    datasets: [
      {
        label: `${risk.toUpperCase()} Risk Crime Rate`,
        data: riskData[risk],
        backgroundColor: "rgba(79,195,247,0.7)",
        borderColor: "#29b6f6",
        borderWidth: 3,
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    animation: {
      duration: 1500,
      easing: "easeInOutQuart"
    },
    plugins: {
      legend: {
        labels: { color: "white" }
      }
    },
    scales: {
      x: { ticks: { color: "white" } },
      y: { ticks: { color: "white" } }
    }
  };

  return (
    <div className="chart-fade">
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
        Crime Rate Trend
      </h3>

      {/* 🔴🟠🟢 Risk selector buttons */}
      <RiskBadge selected={risk} onSelect={setRisk} />

      {chartType === "bar" && <Bar data={data} options={options} />}
      {chartType === "line" && <Line data={data} options={options} />}
    </div>
  );
}

export default CrimeChart;
