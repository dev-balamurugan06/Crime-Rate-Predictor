import pandas as pd
import random

cities = [
    "Ahmedabad","Chennai","Bangalore","Mumbai","Delhi",
    "Hyderabad","Kolkata","Pune","Coimbatore","Madurai"
]

crimes = [
    "Murder","Theft","Robbery","Assault","Kidnapping",
    "Burglary","Cyber Crime","Domestic Violence","Fraud","Drug Trafficking"
]

years = list(range(2000, 2026))

rows = []

for city in cities:
    for crime in crimes:
        base = random.randint(100, 5000)

        for year in years:
            growth = random.uniform(0.95, 1.10)
            base = int(base * growth)

            rows.append({
                "city": city,
                "year": year,
                "crime_type": crime,
                "crime_count": max(base, 50)
            })

df = pd.DataFrame(rows)

df.to_csv("crime_data.csv", index=False)

print("✅ Expanded crime_data.csv generated successfully")
