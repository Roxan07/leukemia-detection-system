# 🚀 Setup Instructions - AI-Powered Leukemia Detection System

Complete setup guide for running the entire application (Backend + Frontend).

---

## 📋 Prerequisites

- ✅ Python 3.8+ installed
- ✅ Virtual environment created
- ✅ All dependencies installed
- ✅ Models trained (YOLOv11 + CNN)
- ✅ Modern web browser (Chrome, Firefox, Edge)

---

## 🔧 Step-by-Step Setup

### 1️⃣ Start the Backend API

Open a terminal/command prompt:

```bash
# Navigate to backend directory
cd C:\ALL_Capstone\backend

# Activate virtual environment
..\venv\Scripts\activate

# Start the FastAPI server
python main.py
```

**Expected Output:**
```
======================================================================
Loading Models...
======================================================================
[INFO] Loading YOLOv11 model from: C:/ALL_Capstone/runs/train/bccd_yolo11_final2/weights/best.pt
[SUCCESS] YOLOv11 model loaded successfully!
[INFO] Loading CNN model from: C:/ALL_Capstone/backend/models/leukemia_transfer.h5
[SUCCESS] CNN model loaded successfully!
======================================================================
All models loaded successfully!
======================================================================

Starting Blood Cell Analysis & Leukemia Detection API
Access the API at: http://localhost:8000
API Documentation: http://localhost:8000/docs
```

✅ **Backend is now running!** Keep this terminal open.

---

### 2️⃣ Open the Frontend

**Option A: Direct File Access** (Simplest)
```bash
# Simply open in your browser
C:\ALL_Capstone\frontend\public\index.html
```

**Option B: Using Live Server** (Recommended for development)

If using VS Code:
1. Install "Live Server" extension
2. Right-click `frontend/public/index.html`
3. Select "Open with Live Server"
4. Browser opens automatically at `http://localhost:5500`

**Option C: Using Python HTTP Server**
```bash
# Open a NEW terminal (keep backend running)
cd C:\ALL_Capstone\frontend\public
python -m http.server 3000
# Open http://localhost:3000 in browser
```

---

### 3️⃣ Test the Complete System

#### Step 1: Landing Page
- You should see the hero page with "AI-Powered Leukemia Detection System"
- Click **"Doctor Login"** button

#### Step 2: Login
- Use demo credentials:
  - **Email:** `demo@doctor.com`
  - **Password:** `demo123`
- Click **"Sign In"**

#### Step 3: Patient Information
- Fill in the form:
  - Patient Name: `John Doe`
  - Patient ID: `P-2024-001`
  - Age: `35`
  - Sex: `Male`
  - Contact: `+1 555 123 4567`
  - Sample Date: (today's date)
  - Notes: `Routine checkup`
- Click **"Save & Continue →"**

#### Step 4: Upload Image
- Choose a test image from:
  - `C:\ALL_Capstone\datasets\bccd\test\images\`
  - OR `C:\ALL_Capstone\datasets\all_idb_final\test\`
- Drag & drop or click "Select File"
- Click **"Analyze Image →"**
- Wait for analysis (AI processing)

#### Step 5: View Results
- See comprehensive dashboard with:
  - Cell counts (RBC, WBC, Platelets)
  - Leukemia diagnosis
  - Risk level assessment
  - Medical recommendations
  - Annotated images

---

## 🎨 Frontend Pages Overview

| Page | URL | Purpose |
|------|-----|---------|
| **Landing** | `index.html` | Hero page with login button |
| **Login** | `login.html` | Doctor authentication |
| **Patient** | `patient.html` | Patient information form |
| **Upload** | `upload.html` | Image upload & preview |
| **Results** | `result.html` | Analysis dashboard |

---

## 🔗 Important URLs

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | `file:///C:/ALL_Capstone/frontend/public/index.html` | Main application |
| **Backend API** | `http://localhost:8000` | FastAPI server |
| **API Docs** | `http://localhost:8000/docs` | Swagger UI |
| **API Health** | `http://localhost:8000/health` | Health check |

---

## 🧪 Testing Different Scenarios

### Test Case 1: Normal Blood Sample
**Image:** Use RBC-rich image from BCCD dataset  
**Expected Result:** "Normal Blood Profile" - Low risk

### Test Case 2: Leukemia Sample
**Image:** Use Lymphoblast image from ALL-IDB dataset  
**Expected Result:** "Leukemia Detected" - High risk

### Test Case 3: Mixed Sample
**Image:** Use image with high WBC count  
**Expected Result:** "Potential Leukemia" - Medium risk

---

## 📊 API Endpoints Reference

### `/analyze` (POST)
Complete analysis with cell detection + leukemia diagnosis

**Request:**
```bash
curl -X POST "http://localhost:8000/analyze" \
  -F "file=@blood_sample.jpg"
```

**Response:**
```json
{
  "status": "success",
  "cell_detection": {
    "total_cells": 45,
    "counts": {"RBC": 28, "WBC": 5, "Platelets": 12}
  },
  "final_assessment": {
    "leukemia_detected": false,
    "diagnosis": "Normal Blood Profile",
    "risk_level": "Low"
  }
}
```

---

## 🛠️ Troubleshooting

### ❌ Backend Not Starting

**Problem:** Port 8000 already in use  
**Solution:**
```bash
# Windows - Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Problem:** Models not found  
**Solution:** Check model paths in `backend/main.py`:
- YOLO: `C:/ALL_Capstone/runs/train/bccd_yolo11_final2/weights/best.pt`
- CNN: `C:/ALL_Capstone/backend/models/leukemia_transfer.h5`

---

### ❌ Frontend Not Connecting to API

**Problem:** CORS errors in browser console  
**Solution:** Ensure backend CORS is enabled in `backend/main.py`

**Problem:** Network error when uploading  
**Solution:** 
1. Check backend is running: `http://localhost:8000/health`
2. Clear browser cache
3. Try a different browser

---

### ❌ Login Not Working

**Problem:** Invalid credentials  
**Solution:** Use exact demo credentials:
- Email: `demo@doctor.com`
- Password: `demo123`

**Problem:** Blank page after login  
**Solution:**
1. Open browser DevTools (F12)
2. Check Console for errors
3. Clear localStorage: `localStorage.clear()`
4. Refresh page

---

### ❌ Image Upload Fails

**Problem:** File too large  
**Solution:** Use images < 10MB

**Problem:** Unsupported format  
**Solution:** Use JPG, PNG, or TIFF only

**Problem:** "Analysis failed" error  
**Solution:**
1. Verify backend is running
2. Check image is valid blood sample
3. Look at backend terminal for errors

---

## 📸 Screenshot Locations

After analysis, annotated images are saved to:
```
C:\ALL_Capstone\backend\results\
├── analyzed_abc123.jpg
├── detected_xyz789.jpg
└── ...
```

---

## 🔄 Restarting the System

### To Restart Backend:
```bash
# In backend terminal, press Ctrl+C
# Then restart:
python main.py
```

### To Restart Frontend:
- Simply refresh browser (F5)
- Or close and reopen the HTML file

---

## 💾 Data Storage

**Frontend (Browser):**
- Authentication tokens: `localStorage.authToken`
- Patient data: `localStorage.currentPatient`
- Analysis results: `localStorage.analysisResult`

**Backend (Disk):**
- Annotated images: `backend/results/`
- Models: `runs/` and `backend/models/`

---

## 🎯 Quick Verification Checklist

Before testing, verify:

- [ ] Backend server running on port 8000
- [ ] Both models loaded successfully (check terminal)
- [ ] Frontend opened in browser
- [ ] Browser console has no errors
- [ ] Test images available in datasets folder
- [ ] Virtual environment activated

---

## 📞 Support

If you encounter issues:

1. **Check terminal output** for backend errors
2. **Check browser console** (F12) for frontend errors
3. **Verify all paths** match your system
4. **Restart both** backend and frontend
5. **Clear browser cache** and localStorage

---

## ✅ Success Indicators

**Backend is working when:**
- ✅ Terminal shows "All models loaded successfully!"
- ✅ `http://localhost:8000/health` returns `{"status": "healthy"}`
- ✅ Swagger docs accessible at `http://localhost:8000/docs`

**Frontend is working when:**
- ✅ Landing page displays correctly
- ✅ Login redirects to patient page
- ✅ Upload shows file preview
- ✅ Results display cell counts and diagnosis

---

## 🎉 You're All Set!

Your AI-Powered Leukemia Detection System is now fully operational!

**Next Steps:**
1. Test with different blood sample images
2. Explore the API documentation
3. Try the downloadable reports feature
4. Test on mobile devices for responsive design

---

**Happy Testing! 🚀**

