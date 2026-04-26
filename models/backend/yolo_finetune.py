"""
YOLOv11 Fine-tuning Script for Blood Cell Detection
Fine-tunes the previously trained YOLO model for improved performance
"""

import os
from pathlib import Path
from ultralytics import YOLO

# Configuration
print("\n" + "=" * 70)
print("YOLOv11 Fine-Tuning for Blood Cell Detection (BCCD Dataset)")
print("=" * 70)

# Paths
PRETRAINED_MODEL = "C:/ALL_Capstone/runs/train/bccd_yolo11_final2/weights/best.pt"
DATASET_YAML = "C:/ALL_Capstone/datasets/bccd/bccd.yaml"
OUTPUT_DIR = "C:/ALL_Capstone/backend/models"
FINETUNED_MODEL_PATH = os.path.join(OUTPUT_DIR, "yolo11_finetuned.pt")

# Ensure output directory exists
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Training parameters
EPOCHS = 15
IMG_SIZE = 640
BATCH_SIZE = 4
LEARNING_RATE = 0.001
DEVICE = 'cpu'
SAVE_PERIOD = 1

print(f"\n[INFO] Configuration:")
print(f"  Pretrained Model: {PRETRAINED_MODEL}")
print(f"  Dataset YAML: {DATASET_YAML}")
print(f"  Output Directory: {OUTPUT_DIR}")
print(f"  Epochs: {EPOCHS}")
print(f"  Image Size: {IMG_SIZE}")
print(f"  Batch Size: {BATCH_SIZE}")
print(f"  Learning Rate: {LEARNING_RATE}")
print(f"  Device: {DEVICE}")
print(f"  Save Period: {SAVE_PERIOD} epoch(s)")

# Load the pretrained model
print("\n" + "=" * 70)
print("[INFO] Loading pretrained YOLOv11 model...")
print("=" * 70)

try:
    model = YOLO(PRETRAINED_MODEL)
    print(f"[SUCCESS] Pretrained model loaded successfully!")
    print(f"[INFO] Model type: {model.model_name}")
except Exception as e:
    print(f"[ERROR] Failed to load pretrained model: {e}")
    exit(1)

# Fine-tune the model
print("\n" + "=" * 70)
print("[INFO] Starting fine-tuning...")
print("=" * 70)
print()

try:
    results = model.train(
        data=DATASET_YAML,
        epochs=EPOCHS,
        imgsz=IMG_SIZE,
        batch=BATCH_SIZE,
        lr0=LEARNING_RATE,
        device=DEVICE,
        save_period=SAVE_PERIOD,
        project="C:/ALL_Capstone/runs/finetune",
        name="yolo11_finetuned",
        exist_ok=True,
        verbose=True,
        patience=5,  # Early stopping patience
        save=True,
        plots=True,
        cache=False,
        workers=2
    )
    
    print("\n" + "=" * 70)
    print("[SUCCESS] Fine-tuning completed!")
    print("=" * 70)
    
except Exception as e:
    print(f"\n[ERROR] Fine-tuning failed: {e}")
    exit(1)

# Get the best model path from training
best_model_path = "C:/ALL_Capstone/runs/finetune/yolo11_finetuned/weights/best.pt"

# Load the best fine-tuned model for validation
print("\n" + "=" * 70)
print("[INFO] Loading best fine-tuned model for validation...")
print("=" * 70)

try:
    best_model = YOLO(best_model_path)
    print("[SUCCESS] Best fine-tuned model loaded!")
except Exception as e:
    print(f"[ERROR] Failed to load best model: {e}")
    exit(1)

# Validate the model
print("\n" + "=" * 70)
print("[INFO] Validating fine-tuned model on test set...")
print("=" * 70)

try:
    val_results = best_model.val(
        data=DATASET_YAML,
        split='test',
        imgsz=IMG_SIZE,
        batch=BATCH_SIZE,
        device=DEVICE,
        project="C:/ALL_Capstone/runs/val",
        name="yolo_finetuned_results",
        save_json=True,
        save_hybrid=True,
        plots=True,
        verbose=True
    )
    
    print("\n" + "=" * 70)
    print("FINAL VALIDATION METRICS")
    print("=" * 70)
    
    # Extract and display metrics
    if hasattr(val_results, 'results_dict'):
        metrics = val_results.results_dict
        print(f"Precision (P):        {metrics.get('metrics/precision(B)', 0):.4f}")
        print(f"Recall (R):           {metrics.get('metrics/recall(B)', 0):.4f}")
        print(f"mAP@50 (mAP50):       {metrics.get('metrics/mAP50(B)', 0):.4f}")
        print(f"mAP@50-95 (mAP50-95): {metrics.get('metrics/mAP50-95(B)', 0):.4f}")
    else:
        # Alternative way to get metrics
        print(f"Precision (P):        {val_results.box.p[0] if hasattr(val_results, 'box') else 'N/A'}")
        print(f"Recall (R):           {val_results.box.r[0] if hasattr(val_results, 'box') else 'N/A'}")
        print(f"mAP@50:               {val_results.box.map50 if hasattr(val_results, 'box') else 'N/A'}")
        print(f"mAP@50-95:            {val_results.box.map if hasattr(val_results, 'box') else 'N/A'}")
    
    print("=" * 70)
    
except Exception as e:
    print(f"[ERROR] Validation failed: {e}")

# Copy the best model to the specified output path
print("\n" + "=" * 70)
print("[INFO] Copying fine-tuned model to backend/models/...")
print("=" * 70)

try:
    import shutil
    shutil.copy2(best_model_path, FINETUNED_MODEL_PATH)
    print(f"[SUCCESS] Fine-tuned model saved to: {FINETUNED_MODEL_PATH}")
except Exception as e:
    print(f"[ERROR] Failed to copy model: {e}")

# Display training results summary
print("\n" + "=" * 70)
print("TRAINING SUMMARY")
print("=" * 70)
print(f"Training completed in {EPOCHS} epochs")
print(f"Best model weights: {best_model_path}")
print(f"Fine-tuned model saved to: {FINETUNED_MODEL_PATH}")
print(f"Validation results saved to: C:/ALL_Capstone/runs/val/yolo_finetuned_results")
print("=" * 70)

print("\n[INFO] Fine-tuning process complete!")
print("\nNext steps:")
print("1. Review training plots in: runs/finetune/yolo11_finetuned/")
print("2. Review validation results in: runs/val/yolo_finetuned_results/")
print("3. Update backend/main.py to use the fine-tuned model if metrics improved")
print()

