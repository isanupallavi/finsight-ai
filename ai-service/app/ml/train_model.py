
import pandas as pd

from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib


# Locate the training dataset
BASE_DIR = Path(__file__).resolve().parent
DATASET_PATH = BASE_DIR / "transactions.csv"
MODEL_PATH = BASE_DIR / "transaction_classifier.pkl"


# Load dataset
data = pd.read_csv(DATASET_PATH)

X = data["description"]
y = data["category"]


# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)


# Build the ML pipeline
model = Pipeline([
    (
        "tfidf",
        TfidfVectorizer(
            lowercase=True,
            ngram_range=(1, 2)
        )
    ),
    (
        "classifier",
        LogisticRegression(max_iter=1000)
    )
])


# Train model
model.fit(X_train, y_train)


# Evaluate model
predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print("Model training completed!")
print(f"Accuracy: {accuracy:.2%}")

print("\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))


# Save trained model
joblib.dump(model, MODEL_PATH)

print(f"\nModel saved at: {MODEL_PATH}")
