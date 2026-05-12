import React, { useState } from "react";
import axios from "axios";

function CityComparison() {

  const [city1, setCity1] = useState("Bangalore");
  const [city2, setCity2] = useState("Chennai");
  const [crime, setCrime] = useState("Murder");
  const [year, setYear] = useState(2016);

  const [result1, setResult1] = useState(null);
  const [result2, setResult2] = useState(null);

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

  const handleCompare = async () => {

    if (city1 === city2) {
      alert("Select two different cities");
      return;
    }

    try {

      const [res1, res2] = await Promise.all([
        axios.post("http://127.0.0.1:5000/predict", {
          city: city1,
          crime,
          year
        }),
        axios.post("http://127.0.0.1:5000/predict", {
          city: city2,
          crime,
          year
        })
      ]);

      setResult1(res1.data);
      setResult2(res2.data);

    } catch (error) {
      alert("Prediction error. Check backend.");
    }
  };

  // -------------------------
  // 🔥 Smart Calculations
  // -------------------------

  const difference =
    result1 && result2
      ? result2.predicted_crime_rate - result1.predicted_crime_rate
      : null;

  const differencePercent =
    result1 && result2
      ? ((difference / result1.predicted_crime_rate) * 100).toFixed(2)
      : null;

  const saferCity =
    result1 && result2
      ? result1.predicted_crime_rate < result2.predicted_crime_rate
        ? city1
        : city2
      : null;

  const aiSummary =
    result1 && result2
      ? `In ${year}, ${saferCity} is safer than ${
          saferCity === city1 ? city2 : city1
        } with ${Math.abs(differencePercent)}% lower predicted ${crime} rate.`
      : null;

  // -------------------------
  // 🔥 Heatmap Color Logic
  // -------------------------

  const getHeatColor = (value) => {

    if (!value) return "#555";

    if (value < 1000) return "#2ecc71";       // Green
    if (value < 2500) return "#f39c12";       // Orange
    return "#e74c3c";                         // Red
  };

  return (
    <div className="card" style={{ marginTop: "40px" }}>
      <center>
      <h2 style={{ textAlign: "center" }}>
         Heatmap City Comparison
      </h2>
      </center>

      {/* Inputs */}
      <div className="field">
        <label>Select City 1</label>
        <select value={city1} onChange={(e) => setCity1(e.target.value)}>
          {cities.map((c, i) => <option key={i}>{c}</option>)}
        </select>
      </div>

      <div className="field">
        <label>Select City 2</label>
        <select value={city2} onChange={(e) => setCity2(e.target.value)}>
          {cities.map((c, i) => <option key={i}>{c}</option>)}
        </select>
      </div>

      <div className="field">
        <label>Select Crime Type</label>
        <select value={crime} onChange={(e) => setCrime(e.target.value)}>
          {crimes.map((c, i) => <option key={i}>{c}</option>)}
        </select>
      </div>

      <div className="field">
        <label>Select Year</label>
        <select value={year} onChange={(e) => setYear(parseInt(e.target.value))}>
          {years.map((y, i) => <option key={i} value={y}>{y}</option>)}
        </select>
      </div>

      <button className="predict-btn" onClick={handleCompare}>
        Compare Cities
      </button>

      {/* 🔥 HEATMAP VIEW */}
      {result1 && result2 && (
        <div style={{ marginTop: "35px" }}>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            marginBottom: "25px"
          }}>

            <div style={{
              padding: "25px",
              borderRadius: "12px",
              backgroundColor: getHeatColor(result1.predicted_crime_rate),
              width: "200px",
              textAlign: "center",
              color: "white",
              fontWeight: "bold"
            }}>
              <h3>{city1}</h3>
              <p>{result1.predicted_crime_rate}</p>
              <p>{result1.risk}</p>
            </div>

            <div style={{
              padding: "25px",
              borderRadius: "12px",
              backgroundColor: getHeatColor(result2.predicted_crime_rate),
              width: "200px",
              textAlign: "center",
              color: "white",
              fontWeight: "bold"
            }}>
              <h3>{city2}</h3>
              <p>{result2.predicted_crime_rate}</p>
              <p>{result2.risk}</p>
            </div>

          </div>

          <div style={{ textAlign: "center" }}>
            <h4>Difference: {difference}</h4>
            <h4>Difference %: {Math.abs(differencePercent)}%</h4>
            <h2>🏆 Safer City: {saferCity}</h2>
          </div>

          <div style={{
            marginTop: "20px",
            padding: "15px",
            background: "#2c3e50",
            borderRadius: "10px",
            textAlign: "center"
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

export default CityComparison;


<br></br>
