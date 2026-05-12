import pandas as pd
from sklearn.preprocessing import LabelEncoder

def load_and_preprocess_data(csv_path):
    # Load dataset
    df = pd.read_csv(csv_path)

    # 🔹 Handle missing values
    df.dropna(inplace=True)

    # 🔹 Encode categorical columns
    city_encoder = LabelEncoder()
    crime_encoder = LabelEncoder()

    df["city_encoded"] = city_encoder.fit_transform(df["city"])
    df["crime_encoded"] = crime_encoder.fit_transform(df["crime_type"])

    # 🔹 Feature selection
    X = df[["city_encoded", "crime_encoded", "year"]]
    y = df["crime_count"]

    return X, y, city_encoder, crime_encoder
