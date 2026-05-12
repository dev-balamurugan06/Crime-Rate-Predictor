import React, { useState } from "react";
import axios from "axios";

function CrimeGrowthCalculator() {

  const [city, setCity] = useState("Bangalore");
  const [crime, setCrime] = useState("Murder");

  const [growth, setGrowth] = useState(null);
  const [firstYearValue, setFirstYearValue] = useState(null);
  const [lastYearValue, setLastYearValue] = useState(null);

  const cities = [
    "Ahmedabad","Chennai","Bangalore","Mumbai","Delhi",
    "Hyderabad","Kolkata","Pune","Coimbatore","Madurai"
  ];

  const crimes = [
    "Murder","Theft","Robbery","Assault","Kidnapping",
    "Burglary","Cyber Crime","Domestic Violence","Fraud","Drug Trafficking"
  ];

  const calculateGrowth = (data) => {
    const first = data[0];
    const last = data[data.length - 1];

    setFirstYearValue(first);
    setLastYearValue(last);

    const growthPercent = ((last - first) / first) * 100;
    return growthPercent.toFixed(2);
  };

  const handleAnalyze = async () => {

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/trend",
        { city, crime }
      );

      const counts = response.data.crime_counts;

      const growthResult = calculateGrowth(counts);
      setGrowth(growthResult);

    } catch (error) {
      alert("Trend API error. Check backend.");
    }
  };

  const growthArrow =
    growth > 0 ? "↑" : growth < 0 ? "↓" : "-";

  const aiSummary =
    growth !== null
      ? `Between 2000 and 2025, ${city} experienced a ${Math.abs(growth)}% ${growth > 0 ? "increase" : "decrease"} in ${crime} cases.`
      : null;

  return (
    <div className="card" style={{ marginTop: "40px" }}>
      <h2 style={{ textAlign: "center" }}>
        📊 Crime Growth % Calculator
      </h2>

      <div className="field">
        <label>Select City</label>
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          {cities.map((c, i) => <option key={i}>{c}</option>)}
        </select>
      </div>

      <div className="field">
        <label>Select Crime Type</label>
        <select value={crime} onChange={(e) => setCrime(e.target.value)}>
          {crimes.map((c, i) => <option key={i}>{c}</option>)}
        </select>
      </div>

      <button className="predict-btn" onClick={handleAnalyze}>
        Analyze Growth
      </button>

      {growth && (
        <div style={{ marginTop: "30px", textAlign: "center" }}>

          <h3>2000 Value: {firstYearValue}</h3>
          <h3>2025 Value: {lastYearValue}</h3>

          <h2 style={{
            color: growth > 0 ? "#e74c3c" : "#2ecc71"
          }}>
            Growth: {growthArrow} {Math.abs(growth)}%
          </h2>

          <div style={{
            marginTop: "20px",
            padding: "15px",
            background: "#2c3e50",
            borderRadius: "10px"
          }}>
            <strong>🤖 AI Insight:</strong>
            <p style={{ marginTop: "8px" }}>
              {aiSummary}
            </p>
          </div>

        </div>
      )}
    </div>
  );
}

export default CrimeGrowthCalculator;

<br></br>
