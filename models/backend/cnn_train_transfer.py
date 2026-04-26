\import os
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import VGG16
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint

# Set random seeds for reproducibility
np.random.seed(42)
tf.random.set_seed(42)

# Dataset configuration
DATASET_PATH = "C:/ALL_Capstone/datasets/all_idb_final/"
MODEL_SAVE_PATH = "C:/ALL_Capstone/backend/models/leukemia_finetuned.h5"
IMG_SIZE = 224
BATCH_SIZE = 16
EPOCHS = 10
NUM_CLASSES = 2  # Benign and Lymphoblast

print("=" * 70)
print("Fine-Tuning for Leukemia Classification (ALL-IDB Dataset)")
print("Using VGG16 Pre-trained Model (First 15 layers frozen)")
print("=" * 70)

# Create models directory if it doesn't exist
os.makedirs(os.path.dirname(MODEL_SAVE_PATH), exist_ok=True)

# Data generators with augmentation
print("\n[INFO] Setting up data generators with augmentation...")

train_datagen = ImageDataGenerator(
    rescale=1.0/255.0,
    rotation_range=30,
    width_shift_range=0.2,
    height_shift_range=0.2,
    horizontal_flip=True,
    vertical_flip=True,
    zoom_range=0.3,
    shear_range=0.2,
    fill_mode='nearest'
)

valid_datagen = ImageDataGenerator(rescale=1.0/255.0)
test_datagen = ImageDataGenerator(rescale=1.0/255.0)

# Load datasets from directories
train_generator = train_datagen.flow_from_directory(
    os.path.join(DATASET_PATH, 'train'),
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode='binary',
    shuffle=True,
    seed=42
)

valid_generator = valid_datagen.flow_from_directory(
    os.path.join(DATASET_PATH, 'valid'),
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode='binary',
    shuffle=False
)

test_generator = test_datagen.flow_from_directory(
    os.path.join(DATASET_PATH, 'test'),
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode='binary',
    shuffle=False
)

print(f"\n[INFO] Training samples: {train_generator.samples}")
print(f"[INFO] Validation samples: {valid_generator.samples}")
print(f"[INFO] Test samples: {test_generator.samples}")
print(f"[INFO] Class indices: {train_generator.class_indices}")

# Load pre-trained VGG16 model
print("\n[INFO] Loading pre-trained VGG16 model (ImageNet weights)...")

base_model = VGG16(
    weights='imagenet',
    include_top=False,
    input_shape=(IMG_SIZE, IMG_SIZE, 3)
)

# Freeze only the first 15 layers for fine-tuning
print("[INFO] Freezing first 15 layers, rest are trainable for fine-tuning...")
for layer in base_model.layers[:15]:
    layer.trainable = False
for layer in base_model.layers[15:]:
    layer.trainable = True

# Count frozen parameters
trainable_count = sum([tf.size(w).numpy() for w in base_model.trainable_weights])
non_trainable_count = sum([tf.size(w).numpy() for w in base_model.non_trainable_weights])
print(f"[INFO] Base model - Trainable params: {trainable_count:,}")
print(f"[INFO] Base model - Non-trainable params: {non_trainable_count:,}")

# Build model with custom top layers
print("\n[INFO] Building transfer learning model...")

model = keras.Sequential([
    base_model,
    layers.Flatten(),
    layers.Dense(128, activation='relu'),
    layers.Dropout(0.5),
    layers.Dense(1, activation='sigmoid')
])

# Compile model with lower learning rate for fine-tuning
model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=1e-5),
    loss='binary_crossentropy',
    metrics=['accuracy', keras.metrics.Precision(), keras.metrics.Recall()]
)

print("\n[INFO] Model architecture:")
model.summary()

# Callbacks
callbacks = [
    EarlyStopping(
        monitor='val_loss',
        patience=5,
        restore_best_weights=True,
        verbose=1
    ),
    ModelCheckpoint(
        MODEL_SAVE_PATH,
        monitor='val_accuracy',
        save_best_only=True,
        verbose=1
    )
]

# Train the model
print("\n" + "=" * 70)
print("Starting Training...")
print("=" * 70 + "\n")

history = model.fit(
    train_generator,
    epochs=EPOCHS,
    validation_data=valid_generator,
    callbacks=callbacks,
    verbose=1
)

# Evaluate on test set
print("\n" + "=" * 70)
print("Evaluating on Test Set...")
print("=" * 70 + "\n")

test_loss, test_accuracy, test_precision, test_recall = model.evaluate(test_generator, verbose=1)

# Calculate F1-Score
f1_score = 2 * (test_precision * test_recall) / (test_precision + test_recall + 1e-10)

print("\n" + "=" * 70)
print("FINAL TEST RESULTS")
print("=" * 70)
print(f"Test Loss:      {test_loss:.4f}")
print(f"Test Accuracy:  {test_accuracy:.4f} ({test_accuracy * 100:.2f}%)")
print(f"Test Precision: {test_precision:.4f}")
print(f"Test Recall:    {test_recall:.4f}")
print(f"F1-Score:       {f1_score:.4f}")
print("=" * 70)

# Display class mapping
print("\n[INFO] Class Mapping:")
for class_name, class_idx in train_generator.class_indices.items():
    print(f"  {class_name}: {class_idx}")

print(f"\n[SUCCESS] Model saved to: {MODEL_SAVE_PATH}")
print("\nFine-tuning training complete!")

