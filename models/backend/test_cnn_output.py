import os
import numpy as np
from PIL import Image
import tensorflow as tf


MODEL_PATH = "C:/ALL_Capstone/backend/models/leukemia_finetuned.h5"
BENIGN_SAMPLE = "C:/ALL_Capstone/datasets/all_idb_final/test/Benign/example1.jpg"
LYMPH_SAMPLE  = "C:/ALL_Capstone/datasets/all_idb_final/test/Lymphoblast/example1.jpg"

IMG_SIZE = (224, 224)
THRESHOLD = 0.6


def load_model(model_path: str):
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model not found at {model_path}")
    print(f"[INFO] Loading CNN model from: {model_path}")
    model = tf.keras.models.load_model(model_path)
    print("[SUCCESS] Model loaded.")
    return model


def preprocess_image(image_path: str) -> np.ndarray:
    if not os.path.exists(image_path):
        raise FileNotFoundError(f"Image not found at {image_path}")
    img = Image.open(image_path).convert('RGB').resize(IMG_SIZE)
    arr = np.array(img, dtype=np.float32) / 255.0
    arr = np.expand_dims(arr, axis=0)  # (1, 224, 224, 3)
    return arr


def predict_single(model: tf.keras.Model, image_path: str) -> float:
    x = preprocess_image(image_path)
    # Model outputs sigmoid in [0,1] for Lymphoblast class
    prob = float(model.predict(x, verbose=0)[0][0])
    return prob


def label_from_probability(prob: float, threshold: float = THRESHOLD) -> str:
    return "Lymphoblast" if prob > threshold else "Benign"


def main():
    model = load_model(MODEL_PATH)

    print("\n[TEST] Running predictions on sample images...")

    try:
        benign_prob = predict_single(model, BENIGN_SAMPLE)
        benign_label = label_from_probability(benign_prob)
        print(f"Benign/example1.jpg → probability: {benign_prob:.4f} → predicted: {benign_label} (threshold {THRESHOLD})")
    except Exception as e:
        print(f"[ERROR] Failed on BENIGN sample: {e}")

    try:
        lymph_prob = predict_single(model, LYMPH_SAMPLE)
        lymph_label = label_from_probability(lymph_prob)
        print(f"Lymphoblast/example1.jpg → probability: {lymph_prob:.4f} → predicted: {lymph_label} (threshold {THRESHOLD})")
    except Exception as e:
        print(f"[ERROR] Failed on LYMPH sample: {e}")

    print("\n[INFO] Test complete.")


if __name__ == "__main__":
    main()


