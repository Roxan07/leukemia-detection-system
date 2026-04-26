# `/predict` Endpoint Documentation

## Overview

The `/predict` endpoint provides a unified API for blood cell detection and leukemia diagnosis in a single request.

---

## Endpoint Details

**URL:** `POST /predict`  
**Content-Type:** `multipart/form-data`  
**Field Name:** `file`

---

## Request

### cURL Example

```bash
curl -X POST "http://localhost:8000/predict" \
  -F "file=@blood_sample.jpg"
```

### Python Example

```python
import requests

url = "http://localhost:8000/predict"
files = {'file': open('blood_sample.jpg', 'rb')}
response = requests.post(url, files=files)

result = response.json()
print(f"RBC Count: {result['counts']['RBC']}")
print(f"Diagnosis: {result['diagnosis']}")
print(f"Image URL: {result['annotated_image_url']}")
```

### JavaScript Example

```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);

fetch('http://localhost:8000/predict', {
    method: 'POST',
    body: formData
})
.then(response => response.json())
.then(data => {
    console.log('Cell Counts:', data.counts);
    console.log('Diagnosis:', data.diagnosis);
    console.log('Image URL:', data.annotated_image_url);
});
```

---

## Response

### Success Response (200 OK)

```json
{
  "counts": {
    "RBC": 28,
    "WBC": 5,
    "Platelets": 12
  },
  "diagnosis": "Normal",
  "annotated_image_url": "/static/results/annotated_abc12345.jpg"
}
```

### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `counts` | Object | Cell counts by type |
| `counts.RBC` | Integer | Red Blood Cell count |
| `counts.WBC` | Integer | White Blood Cell count |
| `counts.Platelets` | Integer | Platelet count |
| `diagnosis` | String | Either "Leukemia Detected" or "Normal" |
| `annotated_image_url` | String | URL path to view annotated image |

---

## Diagnosis Logic

The diagnosis is determined by the CNN model's prediction:

```python
if prediction > 0.6:
    diagnosis = "Leukemia Detected"
else:
    diagnosis = "Normal"
```

- **Leukemia Detected**: Lymphoblasts present (probability > 60%)
- **Normal**: Benign cells (probability ≤ 60%)

---

## Processing Pipeline

1. **Image Upload** → Receive multipart/form-data
2. **YOLO Detection** → Count RBC, WBC, Platelets
3. **Annotate Image** → Draw bounding boxes
4. **Save to Static** → Store in `/static/results/`
5. **CNN Prediction** → Classify leukemia/normal
6. **Return Results** → JSON response

---

## Viewing Annotated Images

### In Browser

```
http://localhost:8000/static/results/annotated_abc12345.jpg
```

### In HTML

```html
<img src="http://localhost:8000/static/results/annotated_abc12345.jpg" alt="Annotated">
```

### Local File Path

```
C:/ALL_Capstone/backend/static/results/annotated_abc12345.jpg
```

---

## Error Responses

### 500 Internal Server Error

```json
{
  "detail": "Prediction failed: <error_message>"
}
```

**Common Causes:**
- Invalid image format
- Corrupted file
- Model loading issue
- Insufficient memory

### 422 Validation Error

```json
{
  "detail": [
    {
      "loc": ["body", "file"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

**Cause:** Missing `file` parameter in request

---

## Testing

### Using Test Script

```bash
cd C:\ALL_Capstone\backend
..\venv\Scripts\activate
python test_predict.py
```

### Manual Test with cURL

```bash
# Test with BCCD dataset image
curl -X POST "http://localhost:8000/predict" \
  -F "file=@C:/ALL_Capstone/datasets/bccd/test/images/BloodImage_00134_jpg.rf.f026a98ce4257048a617a01c70aac485.jpg"

# Test with ALL-IDB dataset image
curl -X POST "http://localhost:8000/predict" \
  -F "file=@C:/ALL_Capstone/datasets/all_idb_final/test/Benign/Sap_013 (19).jpg"
```

---

## Performance

**Typical Response Times:**

- YOLO Detection: ~1-3 seconds (CPU)
- CNN Prediction: ~0.5-1 second
- Image Processing: ~0.2 seconds
- **Total:** ~2-5 seconds per request

**Optimization Tips:**
- Use GPU if available (edit main.py to enable CUDA)
- Resize images before upload (max 1920x1080)
- Compress images to reduce upload time

---

## Differences from Other Endpoints

| Endpoint | YOLO | CNN | Combined Results | Image URL |
|----------|------|-----|------------------|-----------|
| `/predict` | ✅ | ✅ | Simplified | ✅ Static |
| `/detect_cells` | ✅ | ❌ | Cell counts only | ✅ Results dir |
| `/diagnose_leukemia` | ❌ | ✅ | Diagnosis only | ❌ |
| `/analyze` | ✅ | ✅ | Comprehensive | ✅ Results dir |

**Use `/predict` when:**
- You want a simple, unified response
- You need both cell counts AND diagnosis
- You want to serve images via static URL
- You're building a frontend application

**Use `/analyze` when:**
- You need detailed medical recommendations
- You want risk level assessment
- You need comprehensive reporting
- You're building a medical dashboard

---

## Static Files Configuration

### Directory Structure

```
backend/
├── static/
│   └── results/
│       ├── annotated_abc12345.jpg
│       ├── annotated_xyz67890.jpg
│       └── ...
└── main.py
```

### FastAPI Static Mount

```python
from fastapi.staticfiles import StaticFiles

app.mount("/static", StaticFiles(directory="C:/ALL_Capstone/backend/static"), name="static")
```

### Access URLs

- Base URL: `http://localhost:8000/static/`
- Results: `http://localhost:8000/static/results/<filename>`

---

## Security Considerations

⚠️ **Production Deployment:**

1. **CORS:** Update `allow_origins` to specific domains
2. **File Validation:** Add size limits and format checks
3. **Rate Limiting:** Implement request throttling
4. **Authentication:** Add JWT token verification
5. **HTTPS:** Use SSL certificates for encrypted transmission
6. **File Cleanup:** Implement periodic cleanup of old images

---

## Troubleshooting

### Issue: "Prediction failed"

**Solution:**
1. Check backend logs for detailed error
2. Verify image is valid (JPG, PNG, TIFF)
3. Ensure models are loaded (check startup logs)
4. Try with a different test image

### Issue: "404 Not Found" for image URL

**Solution:**
1. Verify static directory exists: `backend/static/results/`
2. Check StaticFiles mount is configured
3. Restart backend server
4. Confirm image was saved (check directory)

### Issue: Slow response times

**Solution:**
1. Use smaller images (< 2MB recommended)
2. Enable GPU support (if available)
3. Reduce YOLO confidence threshold
4. Consider caching predictions

---

## Complete Example: Frontend Integration

```html
<!DOCTYPE html>
<html>
<head>
    <title>Blood Cell Analysis</title>
</head>
<body>
    <h1>Upload Blood Sample</h1>
    
    <input type="file" id="fileInput" accept="image/*">
    <button onclick="analyze()">Analyze</button>
    
    <div id="results" style="display:none;">
        <h2>Results</h2>
        <p>RBC: <span id="rbc"></span></p>
        <p>WBC: <span id="wbc"></span></p>
        <p>Platelets: <span id="platelets"></span></p>
        <p>Diagnosis: <span id="diagnosis"></span></p>
        <img id="annotated" style="max-width: 600px;">
    </div>

    <script>
        async function analyze() {
            const fileInput = document.getElementById('fileInput');
            const formData = new FormData();
            formData.append('file', fileInput.files[0]);

            const response = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            // Display results
            document.getElementById('rbc').textContent = data.counts.RBC;
            document.getElementById('wbc').textContent = data.counts.WBC;
            document.getElementById('platelets').textContent = data.counts.Platelets;
            document.getElementById('diagnosis').textContent = data.diagnosis;
            document.getElementById('annotated').src = 'http://localhost:8000' + data.annotated_image_url;
            document.getElementById('results').style.display = 'block';
        }
    </script>
</body>
</html>
```

---

## API Version

- **Version:** 1.0.0
- **Last Updated:** 2024
- **Endpoint Added:** `/predict`
- **FastAPI Version:** 0.110.0
- **Python Version:** 3.8+

---

**For more information, visit: http://localhost:8000/docs**

