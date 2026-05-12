def classify_risk(crime_rate):
    if crime_rate < 1000:
        return "low"
    elif crime_rate < 5000:
        return "medium"
    else:
        return "high"
