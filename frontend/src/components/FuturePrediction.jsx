import React, { useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

function FuturePrediction() {

  const [city, setCity] = useState("Bangalore");
  const [crime, setCrime] = useState("Murder");

  const [chartData, setChartData] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [aiText, setAiText] = useState("");

  const cities = [
    "Ahmedabad","Chennai","Bangalore","Mumbai","Delhi",
    "Hyderabad","Kolkata","Pune","Coimbatore","Madurai"
  ];

  const crimes = [
    "Murder","Theft","Robbery","Assault","Kidnapping",
    "Burglary","Cyber Crime","Domestic Violence","Fraud","Drug Trafficking"
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1200
    },
    plugins: {
      legend: {
        labels: {
          color: "white",
          font: {
            size: 14
          }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" }
      },
      y: {
        ticks: { color: "white" },
        grid: { color: "rgba(255,255,255,0.1)" }
      }
    }
  };

  const handleForecast = async () => {

    try {

      const res = await axios.post("http://127.0.0.1:5000/forecast", {
        city,
        crime
      });

      const predictions = res.data.predictions;

      setChartData({
        labels: res.data.years,
        datasets: [
          {
            label: `Forecasted ${crime}`,
            data: predictions,
            borderColor: "#4fc3f7",
            backgroundColor: "rgba(79,195,247,0.3)",
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: "#4fc3f7"
          }
        ]
      });

      const avgConfidence =
        res.data.confidence.reduce((a,b)=>a+b,0) /
        res.data.confidence.length;

      setConfidence(avgConfidence.toFixed(2));
      setAiText(res.data.ai_explanation);

    } catch (error) {
      alert("Forecast error. Check backend.");
    }
  };

  return (
    <div className="card" style={{ marginTop: "40px" }}>
      <h2 style={{ textAlign: "center" }}>
        🤖 Future Crime Prediction (Next 5 Years)
      </h2>

      <div className="field">
        <label>Select City</label>
        <select value={city} onChange={(e)=>setCity(e.target.value)}>
          {cities.map((c,i)=><option key={i}>{c}</option>)}
        </select>
      </div>

      <div className="field">
        <label>Select Crime</label>
        <select value={crime} onChange={(e)=>setCrime(e.target.value)}>
          {crimes.map((c,i)=><option key={i}>{c}</option>)}
        </select>
      </div>

      <button className="predict-btn" onClick={handleForecast}>
        Forecast
      </button>

      {/* Chart */}
      {chartData && (
        <div style={{ marginTop: "30px", height: "350px" }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      )}

      {/* Confidence */}
      {confidence && (
        <div style={{
          marginTop: "20px",
          padding: "15px",
          background: "#2e7d32",
          borderRadius: "12px",
          textAlign: "center",
          fontWeight: "bold",
          fontSize: "16px"
        }}>
          📊 Model Confidence: {confidence}%
        </div>
      )}

      {/* AI Insight */}
      {aiText && (
        <div style={{
          marginTop: "20px",
          padding: "18px",
          background: "#1e3a5f",
          borderRadius: "12px",
          textAlign: "center",
          fontSize: "15px",
          lineHeight: "1.6"
        }}>
          🧠 AI Insight: {aiText}
        </div>
      )}

    </div>
  );
}

export default FuturePrediction;
