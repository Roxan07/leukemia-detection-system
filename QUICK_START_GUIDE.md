

### **Step 1: Start Backend** (Terminal 1)

```bash
cd C:\ALL_Capstone\backend
..\venv\Scripts\activate
python main.py
```

**Expected Output:**
```
======================================================================
Loading Models...
======================================================================
[INFO] Loading YOLOv11 model from: ...
[SUCCESS] YOLOv11 model loaded successfully!
[INFO] Loading CNN model from: ...
[SUCCESS] CNN model loaded successfully!
======================================================================
All models loaded successfully!
======================================================================

INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

✅ Backend is now running at: **http://127.0.0.1:8000**

---

### **Step 2: Open Test Page**

**Option A: Simple Test (Recommended)**
```
Open in browser: C:\ALL_Capstone\frontend\test_upload.html
```

**Option B: Full Application**
```
Open in browser: C:\ALL_Capstone\frontend\public\index.html
Login: demo@doctor.com / demo123
```

---

### **Step 3: Analyze Blood Sample**

1. **Click** or **drag & drop** an image
2. **Click "Analyze Image"**
3. **Wait 2-5 seconds**
4. **View results!**

**Test Image Location:**
```
C:\ALL_Capstone\datasets\bccd\test\images\BloodImage_00134_jpg.rf.f026a98ce4257048a617a01c70aac485.jpg
```

---

## 📊 What You'll See

### **Results Include:**
- 🩸 **Cell Counts:** RBC, WBC, Platelets
- 🧬 **Diagnosis:** Normal or Leukemia Detected
- 🖼️ **Annotated Image:** With bounding boxes
- 📈 **Statistics:** Total cells, WBC percentage
- 💊 **Recommendations:** Based on diagnosis

---

## 🔧 Quick Test Commands

### **Test Backend Health**
```bash
curl http://127.0.0.1:8000/health
```

### **Test Predict Endpoint**
```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -F "file=@C:/ALL_Capstone/datasets/bccd/test/images/BloodImage_00134_jpg.rf.f026a98ce4257048a617a01c70aac485.jpg"
```

### **View API Docs**
```
http://127.0.0.1:8000/docs
```

---

## 📁 File Locations

| Item | Location |
|------|----------|
| Backend API | `backend/main.py` |
| Test Page | `frontend/test_upload.html` |
| Full App | `frontend/public/index.html` |
| Test Images | `datasets/bccd/test/images/` |
| Results | `backend/static/results/` |
| Models | `backend/models/` + `runs/train/.../weights/` |

---

## ⚠️ Troubleshooting

### **Backend Won't Start**
```bash
# Activate virtual environment
cd C:\ALL_Capstone
venv\Scripts\activate

# Install dependencies
cd backend
pip install -r app/requirements.txt

# Try again
python main.py
```

### **"Backend Not Connected"**
1. Make sure backend is running (Step 1)
2. Check URL: `http://127.0.0.1:8000/health`
3. Check firewall isn't blocking port 8000

### **"Analysis Failed"**
1. Check backend terminal for errors
2. Verify models exist:
   - `runs/train/bccd_yolo11_final2/weights/best.pt`
   - `backend/models/leukemia_transfer.h5`
3. Try with a different image

### **Image Not Displaying**
1. Check browser console (F12)
2. Verify: `backend/static/results/` exists
3. Try opening image URL directly

---

## 🎯 Expected Performance

- **Upload:** < 1 second
- **Analysis:** 2-5 seconds (CPU)
- **Total:** ~ 3-6 seconds

**With GPU:** ~1-2 seconds total

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| `QUICK_START_GUIDE.md` | This file - Quick start |
| `FRONTEND_BACKEND_INTEGRATION.md` | Detailed integration guide |
| `PREDICT_ENDPOINT_SUMMARY.md` | API endpoint details |
| `backend/PREDICT_ENDPOINT.md` | Complete API docs |

---

## 🎨 Test Page Features

**Simple Test Page** (`test_upload.html`):
- ✅ No login required
- ✅ Drag & drop upload
- ✅ Live backend status
- ✅ Instant results
- ✅ Beautiful gradient UI

**Full Application** (`public/index.html`):
- ✅ Doctor login
- ✅ Patient information form
- ✅ Comprehensive results dashboard
- ✅ Medical recommendations
- ✅ Download reports

---

## ✅ Success Indicators

**Backend Running:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Frontend Connected:**
```
✅ Backend connected
```

**Analysis Complete:**
```
✅ RBC: 28
✅ WBC: 5
✅ Platelets: 12
✅ Diagnosis: Normal
```

---

## 🔄 Restart Instructions

**If something goes wrong:**

1. **Stop Backend:** Press `Ctrl+C` in terminal
2. **Clear Cache:** Delete `backend/static/results/*`
3. **Restart:** Run Step 1 again
4. **Refresh Browser:** Press `F5` or `Ctrl+F5`

---

## 📞 Support

**Check Status:**
1. Backend logs in terminal
2. Browser console (F12)
3. Network tab (F12 → Network)

**Common Issues:**
- Port 8000 already in use → Change port in `main.py`
- Models not found → Check paths in `main.py`
- CORS error → Already fixed! Shouldn't happen.

---

## 🎉 You're All Set!

**Everything is ready to use:**
1. ✅ Backend API running
2. ✅ Frontend connected
3. ✅ Models loaded
4. ✅ CORS configured
5. ✅ Static files served

**Now go analyze some blood samples!** 🩸🔬

---

## 📊 Quick Reference

```
Backend:  http://127.0.0.1:8000
API Docs: http://127.0.0.1:8000/docs
Health:   http://127.0.0.1:8000/health

Test Page: file:///C:/ALL_Capstone/frontend/test_upload.html
Full App:  file:///C:/ALL_Capstone/frontend/public/index.html

Endpoint: POST http://127.0.0.1:8000/predict
Field:    file (multipart/form-data)
Response: {counts, diagnosis, annotated_image_url}
```

---

**Happy Analyzing! 🚀**

