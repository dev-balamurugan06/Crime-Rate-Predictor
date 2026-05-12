from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
import os

from utils.risk_classifier import classify_risk

# -----------------------------------
# Initialize Flask App
# -----------------------------------
app = Flask(__name__)
CORS(app)

# -----------------------------------
# Load ML Model & Encoders
# -----------------------------------
model = joblib.load("model/crime_model.pkl")
city_encoder = joblib.load("model/city_encoder.pkl")
crime_encoder = joblib.load("model/crime_encoder.pkl")

# -----------------------------------
# Helper → Load Dataset Safely
# -----------------------------------
def load_dataset():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    file_path = os.path.join(base_dir, "data", "crime_data.csv")

    if not os.path.exists(file_path):
        print("Dataset not found:", file_path)
        return None

    return pd.read_csv(file_path)

# -----------------------------------
# Home Route
# -----------------------------------
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Crime Rate Predictor API running 🚀"})


# -----------------------------------
# Prediction Route
# -----------------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json
        city = str(data.get("city")).strip()
        crime = str(data.get("crime")).strip()
        year = int(data.get("year"))

        if city not in city_encoder.classes_:
            return jsonify({"error": "City not supported"}), 400

        if crime not in crime_encoder.classes_:
            return jsonify({"error": "Crime not supported"}), 400

        if year < 2000 or year > 2035:
            return jsonify({"error": "Invalid year"}), 400

        city_encoded = city_encoder.transform([city])[0]
        crime_encoded = crime_encoder.transform([crime])[0]

        X = np.array([[city_encoded, crime_encoded, year]])

        prediction = int(model.predict(X)[0])
        risk = classify_risk(prediction)

        return jsonify({
            "city": city,
            "crime": crime,
            "year": year,
            "predicted_crime_rate": prediction,
            "risk": risk
        })

    except Exception as e:
        print("Predict Error:", e)
        return jsonify({"error": str(e)}), 400


# -----------------------------------
# Trend Route (Historical)
# -----------------------------------
@app.route("/trend", methods=["POST"])
def trend():
    try:
        data = request.json
        city = str(data.get("city")).strip()
        crime = str(data.get("crime")).strip()

        df = load_dataset()
        if df is None:
            return jsonify({"error": "Dataset not found"}), 500

        filtered = df[
            (df["city"] == city) &
            (df["crime_type"] == crime)
        ].sort_values("year")

        if filtered.empty:
            return jsonify({"error": "No historical data found"}), 404

        return jsonify({
            "years": filtered["year"].astype(int).tolist(),
            "crime_counts": filtered["crime_count"].astype(int).tolist()
        })

    except Exception as e:
        print("Trend Error:", e)
        return jsonify({"error": str(e)}), 400


# -----------------------------------
# 🔮 Forecast Route (Single Clean Version)
# -----------------------------------
@app.route("/forecast", methods=["POST"])
def forecast():
    try:
        data = request.json
        city = str(data.get("city")).strip()
        crime = str(data.get("crime")).strip()

        df = load_dataset()
        if df is None:
            return jsonify({"error": "Dataset not found"}), 500

        filtered = df[
            (df["city"] == city) &
            (df["crime_type"] == crime)
        ].sort_values("year")

        if len(filtered) < 2:
            return jsonify({"error": "Not enough historical data"}), 400

        last_year = int(filtered.iloc[-1]["year"])
        last_value = int(filtered.iloc[-1]["crime_count"])
        prev_value = int(filtered.iloc[-2]["crime_count"])

        # Growth rate
        if prev_value == 0:
            growth_rate = 0
        else:
            growth_rate = (last_value - prev_value) / prev_value

        future_years = []
        predictions = []
        confidences = []

        current_value = last_value

        for i in range(1, 6):
            future_year = last_year + i

            # Apply gradual growth
            next_value = int(current_value * (1 + growth_rate))
            current_value = next_value

            future_years.append(future_year)
            predictions.append(next_value)

            # Confidence decreases slightly over time
            confidence = 85 - (i * 3)
            confidences.append(max(65, confidence))

        # Growth %
        if predictions[0] != 0:
            total_growth = ((predictions[-1] - predictions[0]) / predictions[0]) * 100
        else:
            total_growth = 0

        if total_growth > 0:
            explanation = f"Crime is projected to increase by {round(total_growth,2)}% over the next 5 years in {city}."
        elif total_growth < 0:
            explanation = f"Crime is projected to decrease by {round(abs(total_growth),2)}% over the next 5 years in {city}."
        else:
            explanation = f"Crime levels are expected to remain stable in {city} over the next 5 years."

        return jsonify({
            "years": future_years,
            "predictions": predictions,
            "confidence": confidences,
            "ai_explanation": explanation
        })

    except Exception as e:
        print("Forecast Error:", e)
        return jsonify({"error": str(e)}), 400


# -----------------------------------
# Run Server
# -----------------------------------
if __name__ == "__main__":
    app.run(debug=True)
