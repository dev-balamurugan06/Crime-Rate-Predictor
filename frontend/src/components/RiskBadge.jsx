function RiskBadge({ selected, onSelect }) {
  const levels = [
    { label: "Low Risk", color: "#4CAF50", value: "low" },
    { label: "Medium Risk", color: "#FF9800", value: "medium" },
    { label: "High Risk", color: "#F44336", value: "high" }
  ];

  return (
    <div style={{ marginTop: "20px", textAlign: "center" }}>
      {levels.map((l) => (
        <button
          key={l.value}
          onClick={() => onSelect(l.value)}
          style={{
            margin: "0 8px",
            padding: "10px 18px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: l.color,
            opacity: selected === l.value ? 1 : 0.5,
            color: "white"
          }}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export default RiskBadge;
