import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import joblib

def generate_mock_data(n_samples=1000):
    np.random.seed(42)
    data = {
        'attendance_rate': np.random.uniform(0.3, 1.0, n_samples),
        'assignments_completed': np.random.uniform(0, 10, n_samples),
        'payment_delays': np.random.randint(0, 5, n_samples),
        'engagement_score': np.random.uniform(0, 100, n_samples)
    }
    df = pd.DataFrame(data)
    
    # Calculate a simple logic for dropout risk (1 if high risk, 0 otherwise)
    risk_prob = (
        (1 - df['attendance_rate']) * 0.4 +
        (df['payment_delays'] / 5) * 0.3 +
        (1 - df['engagement_score'] / 100) * 0.3
    )
    df['dropout_risk'] = (risk_prob > 0.5).astype(int)
    return df

def train_model():
    print("Generating mock data...")
    df = generate_mock_data()
    
    X = df.drop('dropout_risk', axis=1)
    y = df['dropout_risk']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    preds = model.predict(X_test)
    acc = accuracy_score(y_test, preds)
    print(f"Model trained. Validation Accuracy: {acc:.2f}")
    
    joblib.dump(model, 'dropout_model.pkl')
    print("Model saved to dropout_model.pkl")

if __name__ == "__main__":
    train_model()
