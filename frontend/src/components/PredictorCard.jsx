import { useState } from "react";
import "./PredictorCard.css";
import CrimeChart from "./CrimeChart";
import CrimeMap from "./CrimeMap";
import axios from "axios";

function PredictorCard() {
  // form state
  const [city, setCity] = useState("Ahmedabad");
  const [crime, setCrime] = useState("Murder");
  const [year, setYear] = useState(2000);

  // prediction state
  const [risk, setRisk] = useState(null);
  const [prediction, setPrediction] = useState(null);

  // UI state
  const [loading, setLoading] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [chartType, setChartType] = useState("");
  const [showMap, setShowMap] = useState(false);

  const cities = [
    "Ahmedabad","Chennai","Bangalore","Mumbai","Delhi",
    "Hyderabad","Kolkata","Pune","Coimbatore","Madurai"
  ];

  const crimes = [
    "Murder","Theft","Robbery","Assault","Kidnapping",
    "Burglary","Cyber Crime","Domestic Violence","Fraud","Drug Trafficking"
  ];

  const years = [];
  for (let y = 2000; y <= 2025; y++) years.push(y);

  // 🔥 BACKEND CALL
  const handlePredict = async () => {
    setLoading(true);
    setShowActions(false);
    setChartType("");
    setShowMap(false);
    setPrediction(null);
    setRisk(null);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          city,
          crime,
          year: parseInt(year) // ✅ IMPORTANT FIX
        }
      );

      setPrediction(response.data.predicted_crime_rate);
      setRisk(response.data.risk);
      setShowActions(true);

    } catch (error) {
      console.error(error);
      alert(
        error?.response?.data?.error ||
        "Backend error! Check Flask server."
      );
    }

    setLoading(false);
  };

  return (
    <>
      {/* Input Card */}
      <div className="card">
        <div className="field">
          <label>Select City Name</label>
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {cities.map((c, i) => (
              <option key={i}>{c}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Select Crime Type</label>
          <select value={crime} onChange={(e) => setCrime(e.target.value)}>
            {crimes.map((c, i) => (
              <option key={i}>{c}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Select Year</label>
          <select
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
          >
            {years.map((y, i) => (
              <option key={i} value={y}>{y}</option>
            ))}
          </select>
        </div>

        <button className="predict-btn" onClick={handlePredict}>
          {loading ? "Predicting..." : "Predict"}
        </button>
      </div>

      {/* Prediction Result */}
      {prediction !== null && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <h3>Predicted Crime Rate: {prediction}</h3>
          <h2 style={{ textTransform: "uppercase" }}>
            Risk Level: {risk}
          </h2>
        </div>
      )}

      {/* Action Buttons */}
      {showActions && (
        <div style={{ marginTop: "25px" }}>
          <button
            className="predict-btn"
            style={{ marginRight: "10px", width: "140px" }}
            onClick={() => {
              setShowMap(true);
              setChartType("");
            }}
          >
            Show Map
          </button>

          <button
            className="predict-btn"
            style={{ marginRight: "10px", width: "140px" }}
            onClick={() => {
              setChartType("bar");
              setShowMap(false);
            }}
          >
            Bar Chart
          </button>

          <button
            className="predict-btn"
            style={{ width: "140px" }}
            onClick={() => {
              setChartType("line");
              setShowMap(false);
            }}
          >
            Line Graph
          </button>
        </div>
      )}

      {/* Map */}
      {showMap && risk && (
        <CrimeMap city={city} risk={risk} />
      )}

      {/* Chart */}
      {chartType && risk && (
        <CrimeChart chartType={chartType} risk={risk} />
      )}
    </>
  );
}

export default PredictorCard;
