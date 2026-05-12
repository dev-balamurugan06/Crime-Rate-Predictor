import joblib
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score

from utils.preprocess import load_and_preprocess_data

# 1️⃣ Load & preprocess data
X, y, city_encoder, crime_encoder = load_and_preprocess_data(
    "data/crime_data.csv"
)

# 2️⃣ Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 3️⃣ Initialize Random Forest Regressor
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

# 4️⃣ Train model
model.fit(X_train, y_train)

# 5️⃣ Predict on test data
y_pred = model.predict(X_test)

# 6️⃣ Evaluate model (version-safe RMSE)
mse = mean_squared_error(y_test, y_pred)
rmse = mse ** 0.5
r2 = r2_score(y_test, y_pred)

print("✅ Model Training Completed")
print(f"📉 RMSE: {rmse:.2f}")
print(f"📊 R2 Score: {r2:.2f}")

# 7️⃣ Save trained model and encoders
joblib.dump(model, "model/crime_model.pkl")
joblib.dump(city_encoder, "model/city_encoder.pkl")
joblib.dump(crime_encoder, "model/crime_encoder.pkl")

print("💾 Model and encoders saved successfully")
