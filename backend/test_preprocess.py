from utils.preprocess import load_and_preprocess_data

X, y, city_enc, crime_enc = load_and_preprocess_data(
    "data/crime_data.csv"
)

print("Features:")
print(X.head())

print("\nTarget:")
print(y.head())

print("\nCities:", city_enc.classes_)
print("Crimes:", crime_enc.classes_)
