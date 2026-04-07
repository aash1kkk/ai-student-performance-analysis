import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.metrics import mean_squared_error, accuracy_score
import joblib
import os

def train():
    print("Loading dataset...")
    try:
        df = pd.read_csv('data/student_data.csv')
    except FileNotFoundError:
        print("Dataset not found. Run generate_dataset.py first.")
        return

    X = df[['attendance', 'assignments', 'current_cgpa']]
    y_reg = df['target_cgpa']
    y_clf = df['risk_level']

    # Train/test split
    X_train, X_test, y_train_reg, y_test_reg = train_test_split(X, y_reg, test_size=0.2, random_state=42)
    _, _, y_train_clf, y_test_clf = train_test_split(X, y_clf, test_size=0.2, random_state=42)

    # Train CGPA Prediction Model (Regressor)
    print("Training CGPA Prediction model...")
    regressor = RandomForestRegressor(n_estimators=100, random_state=42)
    regressor.fit(X_train, y_train_reg)
    preds = regressor.predict(X_test)
    mse = mean_squared_error(y_test_reg, preds)
    print(f"CGPA Model MSE: {mse:.4f}")

    # Train Risk Classification Model (Classifier)
    print("Training Risk Classification model...")
    classifier = RandomForestClassifier(n_estimators=100, random_state=42)
    classifier.fit(X_train, y_train_clf)
    clf_preds = classifier.predict(X_test)
    acc = accuracy_score(y_test_clf, clf_preds)
    print(f"Risk Model Accuracy: {acc:.4f}")

    # Save models
    os.makedirs('models', exist_ok=True)
    joblib.dump(regressor, 'models/cgpa_model.pkl')
    joblib.dump(classifier, 'models/risk_model.pkl')
    print("Models saved in models/ directory.")

if __name__ == "__main__":
    train()
