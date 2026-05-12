import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// 🔴🟠🟢 Icons
const riskIcons = {
  low: new L.Icon({
    iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
    iconSize: [32, 32]
  }),
  medium: new L.Icon({
    iconUrl: "https://maps.google.com/mapfiles/ms/icons/orange-dot.png",
    iconSize: [32, 32]
  }),
  high: new L.Icon({
    iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
    iconSize: [32, 32]
  })
};

// City coordinates
const cityCoords = {
  Ahmedabad: [23.0225, 72.5714],
  Chennai: [13.0827, 80.2707],
  Bangalore: [12.9716, 77.5946],
  Mumbai: [19.076, 72.8777],
  Delhi: [28.6139, 77.209],
  Hyderabad: [17.385, 78.4867],
  Kolkata: [22.5726, 88.3639],
  Pune: [18.5204, 73.8567],
  Coimbatore: [11.0168, 76.9558],
  Madurai: [9.9252, 78.1198]
};

// 🔥 Zoom controller component
function ZoomController({ position, risk }) {
  const map = useMap();

  useEffect(() => {
    let zoomLevel = 6;

    if (risk === "low") zoomLevel = 5;
    if (risk === "medium") zoomLevel = 6;
    if (risk === "high") zoomLevel = 7;

    map.setView(position, zoomLevel, {
      animate: true,
      duration: 1.2
    });
  }, [risk, position, map]);

  return null;
}

function CrimeMap({ city }) {
  const [risk, setRisk] = useState("high");
  const position = cityCoords[city] || [20.5937, 78.9629];

  return (
    <div style={{ width: "650px", marginTop: "30px" }}>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
        Crime Location Map
      </h3>

      {/* 🔴🟠🟢 Risk Buttons */}
      <div style={{ textAlign: "center", marginBottom: "15px" }}>
        <button
          onClick={() => setRisk("low")}
          style={{
            margin: "0 6px",
            padding: "8px 16px",
            borderRadius: "20px",
            border: "none",
            background: "#4CAF50",
            color: "white",
            opacity: risk === "low" ? 1 : 0.5,
            cursor: "pointer"
          }}
        >
          Low Risk
        </button>

        <button
          onClick={() => setRisk("medium")}
          style={{
            margin: "0 6px",
            padding: "8px 16px",
            borderRadius: "20px",
            border: "none",
            background: "#FF9800",
            color: "white",
            opacity: risk === "medium" ? 1 : 0.5,
            cursor: "pointer"
          }}
        >
          Medium Risk
        </button>

        <button
          onClick={() => setRisk("high")}
          style={{
            margin: "0 6px",
            padding: "8px 16px",
            borderRadius: "20px",
            border: "none",
            background: "#F44336",
            color: "white",
            opacity: risk === "high" ? 1 : 0.5,
            cursor: "pointer"
          }}
        >
          High Risk
        </button>
      </div>

      {/* 🗺️ Map */}
      <MapContainer
        center={position}
        zoom={6}
        style={{ height: "350px", borderRadius: "10px" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 🔥 Zoom animation handler */}
        <ZoomController position={position} risk={risk} />

        {/* 🔥 Marker refresh */}
        <Marker
          key={risk}
          position={position}
          icon={riskIcons[risk]}
        >
          <Popup>
            <b>{city}</b>
            <br />
            Risk Level: <b>{risk.toUpperCase()}</b>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default CrimeMap;
