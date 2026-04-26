# 🚀 Quick Start Guide

## Start the API Server

```bash
cd C:\ALL_Capstone\backend
..\venv\Scripts\activate
python main.py
```

**Server URL**: http://localhost:8000  
**API Docs**: http://localhost:8000/docs

---

## 3 Simple Endpoints

### 1️⃣ Detect Blood Cells
```python
import requests

url = "http://localhost:8000/detect_cells"
files = {"file": open("blood_image.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

**Returns**: Cell counts (RBC, WBC, Platelets) + annotated image

---

### 2️⃣ Diagnose Leukemia
```python
import requests

url = "http://localhost:8000/diagnose_leukemia"
files = {"file": open("cell_image.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

**Returns**: Diagnosis (Benign/Leukemia) + confidence score

---

### 3️⃣ Complete Analysis (Combined)
```python
import requests

url = "http://localhost:8000/analyze"
files = {"file": open("blood_image.jpg", "rb")}
response = requests.post(url, files=files)
print(response.json())
```

**Returns**: Full report with cell counts, diagnosis, risk level, and recommendations

---

## Test Images

Use test images from:
- BCCD dataset: `C:\ALL_Capstone\datasets\bccd\test\images\`
- ALL-IDB dataset: `C:\ALL_Capstone\datasets\all_idb_final\test\`

---

## Results Location

Annotated images are saved to:
```
C:\ALL_Capstone\backend\results\
```

---

For detailed documentation, see **API_GUIDE.md**

