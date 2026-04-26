# Blood Cell Analysis & Leukemia Detection API

## 🚀 Quick Start

### Start the Server

```bash
# Option 1: Using Python directly
cd C:\ALL_Capstone\backend
..\venv\Scripts\activate
python main.py

# Option 2: Using uvicorn command
cd C:\ALL_Capstone\backend
..\venv\Scripts\activate
uvicorn main:app --reload
```

The server will start at: **http://localhost:8000**

---

## 📚 API Documentation

Once the server is running, access interactive documentation at:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 🔗 API Endpoints

### 1. Health Check
**GET** `/health`

Check if the API and models are loaded correctly.

**Response:**
```json
{
  "status": "healthy",
  "yolo_model_loaded": true,
  "cnn_model_loaded": true
}
```

---

### 2. Detect Blood Cells
**POST** `/detect_cells`

Detects and counts RBCs, WBCs, and Platelets using YOLOv11.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (image file)

**Example (curl):**
```bash
curl -X POST "http://localhost:8000/detect_cells" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@blood_sample.jpg"
```

**Example (Python):**
```python
import requests

url = "http://localhost:8000/detect_cells"
files = {"file": open("blood_sample.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

**Response:**
```json
{
  "status": "success",
  "total_detections": 45,
  "counts": {
    "Platelets": 12,
    "RBC": 28,
    "WBC": 5
  },
  "annotated_image": "detected_abc123.jpg",
  "image_path": "C:/ALL_Capstone/backend/results/detected_abc123.jpg"
}
```

---

### 3. Diagnose Leukemia
**POST** `/diagnose_leukemia`

Classifies blood cell image as Benign or Lymphoblastic Leukemia using CNN.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (image file)

**Example (curl):**
```bash
curl -X POST "http://localhost:8000/diagnose_leukemia" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@cell_sample.jpg"
```

**Example (Python):**
```python
import requests

url = "http://localhost:8000/diagnose_leukemia"
files = {"file": open("cell_sample.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

**Response:**
```json
{
  "status": "success",
  "diagnosis": "Benign",
  "class": "Benign",
  "confidence": 98.45,
  "raw_prediction": 0.0155
}
```

---

### 4. Complete Analysis
**POST** `/analyze`

Performs comprehensive analysis combining cell detection and leukemia diagnosis.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (image file)

**Example (curl):**
```bash
curl -X POST "http://localhost:8000/analyze" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@blood_sample.jpg"
```

**Example (Python):**
```python
import requests

url = "http://localhost:8000/analyze"
files = {"file": open("blood_sample.jpg", "rb")}
response = requests.post(url, files=files)
result = response.json()

print(f"Total Cells: {result['cell_detection']['total_cells']}")
print(f"Diagnosis: {result['final_assessment']['diagnosis']}")
print(f"Risk Level: {result['final_assessment']['risk_level']}")
```

**Response:**
```json
{
  "status": "success",
  "analysis_id": "abc12345",
  "cell_detection": {
    "total_cells": 45,
    "counts": {
      "Platelets": 12,
      "RBC": 28,
      "WBC": 5
    },
    "wbc_percentage": 11.11
  },
  "cnn_diagnosis": {
    "prediction": "Benign",
    "class": "Benign",
    "confidence": 98.45
  },
  "final_assessment": {
    "leukemia_detected": false,
    "diagnosis": "Normal Blood Profile",
    "risk_level": "Low"
  },
  "images": {
    "annotated_image": "analyzed_abc12345.jpg",
    "image_path": "C:/ALL_Capstone/backend/results/analyzed_abc12345.jpg"
  },
  "recommendations": [
    "✅ Blood profile appears normal",
    "📅 Continue routine annual check-ups"
  ]
}
```

---

## 🧪 Testing the API

### Using cURL (Windows PowerShell)

```powershell
# Health check
curl http://localhost:8000/health

# Detect cells
curl -X POST http://localhost:8000/detect_cells `
  -F "file=@C:\path\to\blood_image.jpg"

# Diagnose leukemia
curl -X POST http://localhost:8000/diagnose_leukemia `
  -F "file=@C:\path\to\cell_image.jpg"

# Complete analysis
curl -X POST http://localhost:8000/analyze `
  -F "file=@C:\path\to\blood_image.jpg"
```

### Using Python

```python
import requests
import json

# Base URL
BASE_URL = "http://localhost:8000"

# 1. Health check
response = requests.get(f"{BASE_URL}/health")
print("Health:", response.json())

# 2. Detect cells
with open("blood_sample.jpg", "rb") as f:
    files = {"file": f}
    response = requests.post(f"{BASE_URL}/detect_cells", files=files)
    print("Cell Detection:", json.dumps(response.json(), indent=2))

# 3. Complete analysis
with open("blood_sample.jpg", "rb") as f:
    files = {"file": f}
    response = requests.post(f"{BASE_URL}/analyze", files=files)
    result = response.json()
    print("Complete Analysis:", json.dumps(result, indent=2))
```

---

## 📁 File Structure

```
backend/
├── main.py                  # FastAPI application
├── cnn_train.py            # CNN training script (from scratch)
├── cnn_train_transfer.py   # CNN transfer learning script
├── test_api.py             # API testing script
├── API_GUIDE.md            # This file
├── app/
│   └── requirements.txt    # Python dependencies
├── models/
│   └── leukemia_transfer.h5  # Trained CNN model
└── results/                # Saved detection/analysis results
    ├── detected_*.jpg
    └── analyzed_*.jpg
```

---

## 🛠️ Models Used

### 1. YOLOv11 (Blood Cell Detection)
- **Path**: `C:/ALL_Capstone/runs/train/bccd_yolo11_final2/weights/best.pt`
- **Classes**: Platelets, RBC, WBC
- **Task**: Object detection and counting
- **Performance**: 93% mAP@50

### 2. VGG16 Transfer Learning (Leukemia Classification)
- **Path**: `C:/ALL_Capstone/backend/models/leukemia_transfer.h5`
- **Classes**: Benign, Lymphoblast
- **Task**: Binary classification
- **Performance**: 100% test accuracy

---

## 🔧 Configuration

### CORS Settings
By default, CORS is enabled for all origins (`*`). For production, modify in `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Results Directory
Annotated images are saved to: `C:/ALL_Capstone/backend/results/`

---

## 📊 Medical Interpretation

### Risk Levels

- **Low**: Normal blood profile, no leukemia indicators
- **Medium**: Potential concerns, further testing recommended
- **High**: Strong leukemia indicators, immediate medical attention needed

### WBC Percentage Threshold
- Normal: < 20% of total cells
- Elevated: > 20% of total cells (may indicate infection or leukemia)

### Lymphoblast Detection
- **Benign**: Normal white blood cells
- **Lymphoblast**: Immature white blood cells (leukemia indicator)

---

## ⚠️ Disclaimer

This API is for **educational and research purposes only**. It should NOT be used as the sole diagnostic tool for medical decisions. Always consult qualified healthcare professionals for medical diagnosis and treatment.

---

## 🐛 Troubleshooting

### Server won't start
```bash
# Check if port 8000 is already in use
netstat -ano | findstr :8000

# Kill the process if needed
taskkill /PID <PID> /F
```

### Models not loading
- Verify model paths in `main.py`
- Ensure models were trained successfully
- Check virtual environment is activated

### CUDA/GPU errors
- The API uses CPU by default for inference
- For GPU support, ensure CUDA and cuDNN are installed

---

## 📝 License

This project is for educational purposes as part of a Capstone project.

