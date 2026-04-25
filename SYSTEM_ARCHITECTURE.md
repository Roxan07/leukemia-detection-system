# 🏗️ System Architecture - Blood Cell Analysis

## 📊 Complete System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                    BLOOD CELL ANALYSIS SYSTEM                       │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────┐         ┌─────────────────┐         ┌─────────────┐
│   FRONTEND      │ HTTP    │    BACKEND      │  Load   │   MODELS    │
│   HTML/CSS/JS   │────────>│    FastAPI      │<───────>│  YOLO + CNN │
│                 │<────────│    Python       │         │             │
└─────────────────┘         └─────────────────┘         └─────────────┘
                                    │                           │
                                    │                           │
                                    ▼                           ▼
                            ┌───────────────┐         ┌─────────────────┐
                            │ Static Files  │         │  Trained Models │
                            │ /static/      │         │  - best.pt      │
                            │  results/     │         │  - transfer.h5  │
                            └───────────────┘         └─────────────────┘
```

---

## 🔄 Request Flow Diagram

```
USER ACTION: Upload Blood Smear Image
        │
        ▼
┌──────────────────────────────────────────────────────────────────┐
│ 1. FRONTEND (test_upload.html / upload.html)                    │
│    - User selects/drops image                                   │
│    - Creates FormData                                            │
│    - Shows loading spinner                                       │
└──────────────────────────────────────────────────────────────────┘
        │
        │ POST http://127.0.0.1:8000/predict
        │ FormData: { file: <image_blob> }
        ▼
┌──────────────────────────────────────────────────────────────────┐
│ 2. BACKEND ENDPOINT (/predict)                                   │
│    - Receives multipart/form-data                                │
│    - Saves image temporarily                                     │
└──────────────────────────────────────────────────────────────────┘
        │
        ├──────────────────────┬─────────────────────┐
        ▼                      ▼                     ▼
┌──────────────────┐  ┌─────────────────┐  ┌────────────────┐
│ 3. YOLO MODEL    │  │ 4. CNN MODEL    │  │ 5. SAVE IMAGE  │
│  - Detect cells  │  │  - Predict      │  │  - Annotate    │
│  - Count RBC/    │  │    leukemia     │  │  - Draw boxes  │
│    WBC/Platelets │  │  - Threshold    │  │  - Save to     │
│  - Draw boxes    │  │    > 0.6        │  │    /static/    │
└──────────────────┘  └─────────────────┘  └────────────────┘
        │                      │                     │
        └──────────────────────┴─────────────────────┘
                               ▼
┌──────────────────────────────────────────────────────────────────┐
│ 6. JSON RESPONSE                                                 │
│    {                                                              │
│      "counts": {                                                  │
│        "RBC": 28,                                                 │
│        "WBC": 5,                                                  │
│        "Platelets": 12                                            │
│      },                                                           │
│      "diagnosis": "Normal",                                       │
│      "annotated_image_url": "/static/results/annotated_xyz.jpg"  │
│    }                                                              │
└──────────────────────────────────────────────────────────────────┘
        │
        ▼
┌──────────────────────────────────────────────────────────────────┐
│ 7. FRONTEND DISPLAYS RESULTS                                     │
│    - Cell counts in cards                                        │
│    - Diagnosis badge                                             │
│    - Annotated image from backend URL                            │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🗂️ Directory Structure

```
C:\ALL_Capstone\
│
├── 📁 backend/
│   ├── main.py                    ⚡ FastAPI application
│   ├── test_predict.py            🧪 Test script
│   ├── PREDICT_ENDPOINT.md        📄 API documentation
│   │
│   ├── 📁 static/
│   │   └── 📁 results/            🖼️ Annotated images served here
│   │       ├── annotated_abc123.jpg
│   │       └── annotated_xyz789.jpg
│   │
│   ├── 📁 models/
│   │   └── leukemia_transfer.h5   🧠 CNN model (VGG16 + Dense)
│   │
│   └── 📁 app/
│       └── requirements.txt        📦 Python dependencies
│
├── 📁 frontend/
│   ├── test_upload.html           🎨 Simple test page (no login)
│   │
│   ├── 📁 public/
│   │   ├── index.html             🏠 Landing page
│   │   └── 📁 assets/
│   │       └── logo.png
│   │
│   └── 📁 src/
│       ├── login.html             🔐 Doctor login
│       ├── patient.html           👤 Patient info form
│       ├── upload.html            📤 Image upload
│       ├── result.html            📊 Results dashboard
│       │
│       ├── 📁 css/
│       │   └── style.css          🎨 Styles
│       │
│       └── 📁 js/
│           └── app.js             ⚙️ JavaScript logic
│
├── 📁 runs/
│   └── 📁 train/
│       └── 📁 bccd_yolo11_final2/
│           └── 📁 weights/
│               └── best.pt        🧠 YOLOv11 model
│
├── 📁 datasets/
│   ├── 📁 bccd/                   🩸 Blood cell dataset (YOLO)
│   │   ├── train/
│   │   ├── valid/
│   │   ├── test/
│   │   └── bccd.yaml
│   │
│   └── 📁 all_idb_final/          🧬 Leukemia dataset (CNN)
│       ├── train/
│       ├── valid/
│       └── test/
│
├── 📁 venv/                       🐍 Virtual environment
│
└── 📄 Documentation
    ├── QUICK_START_GUIDE.md
    ├── FRONTEND_BACKEND_INTEGRATION.md
    ├── PREDICT_ENDPOINT_SUMMARY.md
    └── SYSTEM_ARCHITECTURE.md       👈 You are here
```

---

## 🔌 API Endpoints

```
┌──────────────────────────────────────────────────────────────────────┐
│                        FASTAPI ENDPOINTS                             │
└──────────────────────────────────────────────────────────────────────┘

GET  /
     └─> Root endpoint, API status

GET  /health
     └─> Health check, model status

POST /predict                              ⭐ NEW - Main endpoint
     └─> Unified cell detection + diagnosis
     └─> Input: multipart/form-data (file)
     └─> Output: {counts, diagnosis, image_url}

POST /detect_cells
     └─> YOLO cell detection only
     └─> Output: {counts, annotated_image}

POST /diagnose_leukemia
     └─> CNN leukemia diagnosis only
     └─> Output: {diagnosis, confidence}

POST /analyze
     └─> Comprehensive analysis with recommendations
     └─> Output: {cell_detection, cnn_diagnosis, recommendations}

GET  /static/results/{filename}
     └─> Serve annotated images
     └─> Example: /static/results/annotated_abc123.jpg

GET  /docs
     └─> Interactive API documentation (Swagger UI)

GET  /redoc
     └─> Alternative API documentation (ReDoc)
```

---

## 🧠 Model Pipeline

```
INPUT IMAGE (Blood Smear)
         │
         ▼
┌─────────────────────────────────────────────────────────────────┐
│ PREPROCESSING                                                   │
│ - Read image (PIL/OpenCV)                                       │
│ - Save temporarily                                              │
└─────────────────────────────────────────────────────────────────┘
         │
         ├─────────────────────┬────────────────────┐
         ▼                     ▼                    ▼
┌──────────────────┐  ┌──────────────────┐  ┌─────────────────┐
│ YOLO DETECTION   │  │ CNN PREDICTION   │  │ IMAGE SAVE      │
│                  │  │                  │  │                 │
│ Model: YOLOv11n  │  │ Model: VGG16+    │  │ Format: JPG     │
│ Input: 640x640   │  │        Dense     │  │ Location:       │
│ Conf: 0.25       │  │ Input: 224x224   │  │  /static/       │
│                  │  │ Threshold: 0.6   │  │  results/       │
│ Classes:         │  │                  │  │                 │
│ - Platelets (0)  │  │ Classes:         │  │ Operations:     │
│ - RBC (1)        │  │ - Benign (0)     │  │ - Draw boxes    │
│ - WBC (2)        │  │ - Lymphoblast(1) │  │ - Add labels    │
│                  │  │                  │  │ - Save          │
│ Output:          │  │ Output:          │  │                 │
│ - Bounding boxes │  │ - Probability    │  │                 │
│ - Class IDs      │  │ - Class label    │  │                 │
│ - Confidences    │  │                  │  │                 │
└──────────────────┘  └──────────────────┘  └─────────────────┘
         │                     │                    │
         ▼                     ▼                    ▼
┌──────────────────────────────────────────────────────────────┐
│ RESULT AGGREGATION                                           │
│ - Count cells by type                                        │
│ - Apply diagnosis threshold                                  │
│ - Generate image URL                                         │
└──────────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────────┐
│ JSON RESPONSE                                                │
│ {                                                             │
│   "counts": {"RBC": 28, "WBC": 5, "Platelets": 12},          │
│   "diagnosis": "Normal" | "Leukemia Detected",               │
│   "annotated_image_url": "/static/results/annotated_x.jpg"   │
│ }                                                             │
└──────────────────────────────────────────────────────────────┘
```

---

## 🎨 Frontend Components

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND ARCHITECTURE                        │
└─────────────────────────────────────────────────────────────────┘

📄 index.html
   └─> Landing page
       └─> Login button → login.html

📄 login.html
   └─> Doctor authentication (demo@doctor.com / demo123)
       └─> Success → patient.html

📄 patient.html
   └─> Patient information form
       ├─> Name, Age, Sex, ID
       ├─> Contact, Sample Date
       ├─> Notes
       └─> Save to localStorage → upload.html

📄 upload.html ⭐ KEY PAGE
   └─> Image upload interface
       ├─> Drag & drop area
       ├─> File preview
       ├─> Patient summary
       ├─> Analyze button
       │   └─> POST /predict
       └─> Success → result.html

📄 result.html
   └─> Results dashboard
       ├─> Patient info
       ├─> Cell counts (RBC, WBC, Platelets)
       ├─> Diagnosis (Normal/Leukemia)
       ├─> Confidence meter
       ├─> Risk level
       ├─> Recommendations
       └─> Annotated image (from backend)

📄 test_upload.html ⭐ QUICK TEST
   └─> Standalone test page (no login)
       ├─> Direct upload
       ├─> Backend status indicator
       ├─> Instant results
       └─> Simple interface
```

---

## 🔐 Authentication Flow

```
┌────────────────┐
│ User Opens App │
└────────────────┘
        │
        ▼
┌────────────────────────────────────┐
│ Check localStorage for 'authToken' │
└────────────────────────────────────┘
        │
        ├─── No Token ───┐
        │                 ▼
        │        ┌─────────────────┐
        │        │ Redirect to     │
        │        │ login.html      │
        │        └─────────────────┘
        │                 │
        │                 ▼
        │        ┌─────────────────┐
        │        │ Enter Creds     │
        │        │ demo@doctor.com │
        │        │ demo123         │
        │        └─────────────────┘
        │                 │
        │                 ▼
        │        ┌─────────────────┐
        │        │ Set 'authToken' │
        │        │ in localStorage │
        │        └─────────────────┘
        │                 │
        └─── Has Token ───┤
                          ▼
                ┌──────────────────┐
                │ Access Protected │
                │ Pages            │
                └──────────────────┘
```

---

## 📊 Data Flow

```
┌────────────────────────────────────────────────────────────────────┐
│                         DATA FLOW                                  │
└────────────────────────────────────────────────────────────────────┘

1. Patient Data (patient.html)
   ↓
   localStorage.setItem('currentPatient', JSON.stringify(data))
   ↓
2. Image Upload (upload.html)
   ↓
   FormData.append('file', selectedFile)
   ↓
3. API Request
   ↓
   fetch('http://127.0.0.1:8000/predict', {method: 'POST', body: formData})
   ↓
4. Backend Processing
   ↓
   YOLO Detection → Cell Counts
   CNN Prediction → Diagnosis
   Image Save     → Annotated Image
   ↓
5. JSON Response
   ↓
   {counts, diagnosis, annotated_image_url}
   ↓
6. Transform Response (upload.html)
   ↓
   Convert /predict format to /analyze format
   Add patient data, recommendations, etc.
   ↓
7. Store Results
   ↓
   localStorage.setItem('analysisResult', JSON.stringify(transformedResult))
   ↓
8. Display Results (result.html)
   ↓
   Load from localStorage
   Display counts, diagnosis, image
   Show recommendations
```

---

## 🌐 Network Communication

```
FRONTEND                          BACKEND
(Browser)                         (FastAPI)

┌──────────────┐                 ┌──────────────┐
│ JavaScript   │                 │ Python       │
│ fetch()      │                 │ @app.post()  │
└──────────────┘                 └──────────────┘
      │                                 │
      │ 1. HTTP POST Request            │
      │    /predict                     │
      ├────────────────────────────────>│
      │    Content-Type:                │
      │    multipart/form-data          │
      │    Body: {file: <blob>}         │
      │                                 │
      │                           ┌─────▼─────┐
      │                           │ Process   │
      │                           │ - YOLO    │
      │                           │ - CNN     │
      │                           │ - Save    │
      │                           └─────┬─────┘
      │                                 │
      │ 2. HTTP 200 OK Response         │
      │    JSON:                        │
      │<────────────────────────────────┤
      │    {                            │
      │      counts: {...},             │
      │      diagnosis: "...",          │
      │      annotated_image_url: "..." │
      │    }                            │
      │                                 │
      ▼                                 │
┌─────────────────┐                    │
│ Display Results │                    │
│ Load Image from │                    │
│ Backend URL     │                    │
└─────────────────┘                    │
      │                                 │
      │ 3. HTTP GET Request             │
      │    /static/results/img.jpg      │
      ├────────────────────────────────>│
      │                                 │
      │ 4. HTTP 200 OK Response         │
      │    Image Binary                 │
      │<────────────────────────────────┤
      │                                 │
      ▼                                 ▼
```

---

## 🔧 Technology Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                     TECHNOLOGY STACK                            │
└─────────────────────────────────────────────────────────────────┘

FRONTEND
├── HTML5
├── CSS3 (Tailwind CSS 2.2.19)
├── JavaScript (ES6+)
│   ├── Fetch API
│   ├── FormData
│   ├── FileReader
│   ├── LocalStorage
│   └── Async/Await
└── Libraries
    └── Font Awesome 6.0 (Icons)

BACKEND
├── FastAPI 0.110.0 (Web Framework)
├── Uvicorn 0.29.0 (ASGI Server)
├── Python 3.8+
└── Dependencies
    ├── Pillow (Image Processing)
    ├── OpenCV (Computer Vision)
    ├── NumPy (Array Operations)
    ├── TensorFlow (CNN Model)
    ├── Ultralytics (YOLO Model)
    └── python-multipart (File Upload)

AI MODELS
├── YOLOv11n (Object Detection)
│   ├── Framework: Ultralytics
│   ├── Task: Cell Detection
│   ├── Classes: 3 (Platelets, RBC, WBC)
│   └── Input: 640x640
│
└── VGG16 + Dense (Classification)
    ├── Framework: TensorFlow/Keras
    ├── Task: Leukemia Detection
    ├── Classes: 2 (Benign, Lymphoblast)
    ├── Input: 224x224
    └── Transfer Learning: VGG16 (ImageNet)

STORAGE
├── Temporary: backend/results/
├── Static Serve: backend/static/results/
├── Models: backend/models/ + runs/train/
└── Client: LocalStorage (Browser)

PROTOCOLS
├── HTTP/HTTPS
├── WebSocket (Not used, could be added)
└── REST API
```

---

## 🚀 Deployment Architecture

```
DEVELOPMENT (Current)
┌──────────────────────────────────────────────────────────────┐
│ Localhost                                                    │
│ ┌─────────────────┐         ┌─────────────────┐             │
│ │ Frontend        │         │ Backend         │             │
│ │ file:/// or     │ ──────> │ http://         │             │
│ │ localhost:3000  │         │ 127.0.0.1:8000  │             │
│ └─────────────────┘         └─────────────────┘             │
│        Browser                   Python                      │
└──────────────────────────────────────────────────────────────┘

PRODUCTION (Recommended)
┌──────────────────────────────────────────────────────────────┐
│                         CLOUD                                │
│ ┌─────────────────┐         ┌─────────────────┐             │
│ │ Frontend        │         │ Backend         │             │
│ │ Netlify/Vercel  │ ──────> │ AWS/Azure/GCP   │             │
│ │ Static Hosting  │  HTTPS  │ Docker Container│             │
│ └─────────────────┘         └─────────────────┘             │
│                                     │                        │
│                             ┌───────┴────────┐               │
│                             │  Load Balancer │               │
│                             │  SSL/TLS       │               │
│                             └────────────────┘               │
│                                     │                        │
│                     ┌───────────────┼───────────────┐        │
│                     ▼               ▼               ▼        │
│              ┌───────────┐   ┌───────────┐  ┌───────────┐   │
│              │ Instance  │   │ Instance  │  │ Instance  │   │
│              │    1      │   │    2      │  │    3      │   │
│              └───────────┘   └───────────┘  └───────────┘   │
│                                                              │
│              ┌─────────────────────────────────────────┐     │
│              │ Shared File Storage (S3/Azure Blob)    │     │
│              │ - Annotated Images                      │     │
│              │ - Model Files                           │     │
│              └─────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────┘
```

---

## 📈 Performance Metrics

```
┌──────────────────────────────────────────────────────────────┐
│                    PERFORMANCE METRICS                       │
└──────────────────────────────────────────────────────────────┘

REQUEST BREAKDOWN (CPU)
┌─────────────────────┬──────────┬───────────┐
│ Operation           │ Time     │ % Total   │
├─────────────────────┼──────────┼───────────┤
│ Image Upload        │ ~100ms   │ 2%        │
│ YOLO Detection      │ ~1-3s    │ 60%       │
│ CNN Prediction      │ ~0.5-1s  │ 20%       │
│ Image Processing    │ ~200ms   │ 8%        │
│ Network Transfer    │ ~300ms   │ 10%       │
├─────────────────────┼──────────┼───────────┤
│ TOTAL               │ ~2-5s    │ 100%      │
└─────────────────────┴──────────┴───────────┘

WITH GPU (CUDA)
┌─────────────────────┬──────────┬───────────┐
│ YOLO Detection      │ ~0.5s    │ 40%       │
│ CNN Prediction      │ ~0.2s    │ 15%       │
│ Other               │ ~0.5s    │ 45%       │
├─────────────────────┼──────────┼───────────┤
│ TOTAL               │ ~1-2s    │ 100%      │
└─────────────────────┴──────────┴───────────┘

THROUGHPUT
- Sequential: ~12-30 requests/minute (CPU)
- Sequential: ~30-60 requests/minute (GPU)
- Concurrent: Limited by available RAM/VRAM
```

---

## ✅ System Status

```
COMPONENT               STATUS    VERSION
─────────────────────────────────────────────
Backend API             ✅ Ready  1.0.0
YOLOv11 Model           ✅ Loaded nano
CNN Model               ✅ Loaded VGG16+Dense
Frontend (Test)         ✅ Ready  test_upload.html
Frontend (Full)         ✅ Ready  full app
CORS                    ✅ Config allow_origins=["*"]
Static Files            ✅ Mount  /static
Documentation           ✅ Ready  Multiple .md files
```

---

**System fully operational and ready for use! 🎉**

