import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import PredictorCard from "./components/PredictorCard";
import CityComparison from "./components/CityComparison";
import CrimeGrowthCalculator from "./components/CrimeGrowthCalculator";
import FuturePrediction from "./components/FuturePrediction";

import "./App.css";

/* ================= LOGIN PAGE ================= */

function Login({ setAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "1234") {
      localStorage.setItem("auth", "true");
      setAuth(true);
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🔐 Login</h2>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  );
}

/* ================= HOME PAGE ================= */

function Home() {
  return (
    <div className="page">
      <h1>🚔 Crime Rate Predictor</h1>
      <p className="subtitle">
        Unlock safety: Reduce crime rate together
      </p>
      <PredictorCard />
    </div>
  );
}

/* ================= DASHBOARD LAYOUT ================= */

function Dashboard({ handleLogout }) {
  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">CrimePredictor</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/heatmap">Heatmap</Link>
          <Link to="/growth">Crime Growth</Link>
          <Link to="/forecast">Future Prediction</Link>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* CENTER CONTENT */}
      <div className="main-content">
       <Routes>
  <Route path="/" element={<div className="page"><Home /></div>} />
  <Route path="/heatmap" element={<div className="page"><CityComparison /></div>} />
  <Route path="/growth" element={<div className="page"><CrimeGrowthCalculator /></div>} />
  <Route path="/forecast" element={<div className="page"><FuturePrediction /></div>} />
  <Route path="*" element={<Navigate to="/" />} />
</Routes>

      </div>

      <footer>Developed By: Balamurugan</footer>
    </>
  );
}

/* ================= MAIN APP ================= */

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth");
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="app">
        {!isAuthenticated ? (
          <Login setAuth={setIsAuthenticated} />
        ) : (
          <Dashboard handleLogout={handleLogout} />
        )}
      </div>
    </Router>
  );
}

export default App;
