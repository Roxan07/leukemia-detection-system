from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager

import os, io, uuid, logging
from pathlib import Path
import numpy as np
import cv2
from PIL import Image
import tensorflow as tf
from ultralytics import YOLO

# ================= PATHS =================
BASE_DIR = Path(__file__).resolve().parent.parent.parent

YOLO_MODEL_PATH = str(BASE_DIR / "runs" / "train" / "bccd_yolo11_final2" / "weights" / "best.pt")
CNN_MODEL_PATH = str(Path(__file__).parent / "models" / "leukemia_finetuned.h5")

STATIC_DIR = str(Path(__file__).parent / "static")
STATIC_RESULTS_DIR = str(Path(__file__).parent / "static" / "results")

os.makedirs(STATIC_RESULTS_DIR, exist_ok=True)

# ================= GLOBAL MODELS =================
yolo_model = None
cnn_model = None

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("API")

YOLO_CLASSES = ['Platelets', 'RBC', 'WBC']


# ================= LOAD MODELS =================
def load_models():
    global yolo_model, cnn_model

    print("\n🔄 Loading Models...")

    try:
        yolo_model = YOLO(YOLO_MODEL_PATH)
        print("✅ YOLO loaded")
    except Exception as e:
        print("❌ YOLO failed:", e)
        raise

    try:
        cnn_model = tf.keras.models.load_model(CNN_MODEL_PATH)
        print("✅ CNN loaded")
    except Exception as e:
        print("❌ CNN failed:", e)
        raise

    print("🚀 Models ready!\n")


@asynccontextmanager
async def lifespan(app: FastAPI):
    load_models()
    yield


# ================= APP =================
app = FastAPI(
    title="Leukemia Detection API",
    lifespan=lifespan
)

# ================= CORS FIX =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 🔥 IMPORTANT
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= STATIC =================
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


# ================= ROOT =================
@app.get("/")
def root():
    return {"status": "online"}


# ================= HEALTH =================
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "yolo": yolo_model is not None,
        "cnn": cnn_model is not None
    }


# ================= PREDICT =================
@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    if yolo_model is None or cnn_model is None:
        raise HTTPException(status_code=500, detail="Models not loaded yet")

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")

        image_np = np.array(image)

        # ===== YOLO =====
        results = yolo_model.predict(image_np, conf=0.25, verbose=False)
        result = results[0]
        boxes = result.boxes

        counts = {"RBC": 0, "WBC": 0, "Platelets": 0}

        if boxes is not None:
            for box in boxes:
                cls_id = int(box.cls[0])
                counts[YOLO_CLASSES[cls_id]] += 1

        # ===== CNN =====
        img_resized = image.resize((224, 224))
        img_array = np.array(img_resized) / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        prediction = cnn_model.predict(img_array, verbose=0)[0][0]

        diagnosis = "Leukemia" if prediction > 0.5 else "Benign"

        # ===== SAVE IMAGE =====
        output_name = f"{uuid.uuid4().hex[:8]}.jpg"
        output_path = os.path.join(STATIC_RESULTS_DIR, output_name)

        annotated = result.plot()
        Image.fromarray(annotated).save(output_path)

        return JSONResponse({
            "diagnosis": diagnosis,
            "confidence": float(prediction),
            "counts": counts,
            "image": f"/static/results/{output_name}"
        })

    except Exception as e:
        logger.error("Prediction failed", exc_info=True)
        return JSONResponse(status_code=500, content={"error": str(e)})


# ================= RUN =================
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)