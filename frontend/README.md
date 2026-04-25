# AI-Powered Leukemia Detection System - Frontend

A beautiful, responsive medical diagnostic interface with a baby-blue theme designed for healthcare professionals.

## 🎨 Features

- **Modern Baby-Blue Theme**: Professional medical interface with soft colors
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Intuitive Workflow**: Patient Info → Image Upload → Results
- **Real-time Analysis**: AI-powered blood cell detection and leukemia diagnosis
- **Comprehensive Reports**: Detailed cell counts, diagnosis, and recommendations
- **Secure Authentication**: Doctor login with JWT tokens

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html          # Landing page
│   └── assets/
│       └── logo.png        # Application logo (add your own)
├── src/
│   ├── login.html          # Doctor login page
│   ├── patient.html        # Patient information form
│   ├── upload.html         # Image upload page
│   ├── result.html         # Analysis results dashboard
│   ├── css/
│   │   └── style.css       # Custom styling
│   └── js/
│       └── app.js          # Application logic
└── README.md
```

## 🚀 Quick Start

### Prerequisites

1. **Backend API Running**
   ```bash
   cd C:\ALL_Capstone\backend
   ..\venv\Scripts\activate
   python main.py
   ```
   The backend should be running at `http://localhost:8000`

### Running the Frontend

**Option 1: Direct File Access**
```bash
# Simply open the HTML file in your browser
C:\ALL_Capstone\frontend\public\index.html
```

**Option 2: Using Live Server (Recommended)**

If you have VS Code with Live Server extension:
1. Right-click on `public/index.html`
2. Select "Open with Live Server"
3. Navigate to `http://localhost:5500` or the port shown

**Option 3: Using Python HTTP Server**
```bash
cd C:\ALL_Capstone\frontend\public
python -m http.server 3000
# Open http://localhost:3000 in your browser
```

## 🔐 Demo Login Credentials

```
Email: demo@doctor.com
Password: demo123
```

## 📊 User Flow

1. **Landing Page** (`index.html`)
   - Welcome hero section
   - Feature highlights
   - "Doctor Login" button

2. **Login** (`login.html`)
   - Email/password authentication
   - Password visibility toggle
   - Demo credentials provided

3. **Patient Information** (`patient.html`)
   - Collect patient demographics
   - Medical notes
   - Save to localStorage

4. **Upload Image** (`upload.html`)
   - Drag & drop or file browser
   - Image preview
   - Real-time upload to API
   - Progress indicator

5. **Results Dashboard** (`result.html`)
   - Patient summary
   - Cell count statistics
   - Leukemia diagnosis
   - Risk assessment
   - Medical recommendations
   - Downloadable report

## 🎨 Color Palette

```css
Primary Blue:    #89c2ff
Secondary:       #d6eaff
Accent:          #4b9ce2
Text Dark:       #1b263b
Background:      #e8f1fb
Success:         #10b981
Warning:         #f59e0b
Danger:          #ef4444
```

## 🔧 Configuration

Edit `src/js/app.js` to change API configuration:

```javascript
const CONFIG = {
    BASE_URL: 'http://localhost:8000',  // Backend API URL
    API_VERSION: 'v1',
    TOKEN_KEY: 'authToken',
    DOCTOR_KEY: 'doctorEmail',
    PATIENT_KEY: 'currentPatient',
    RESULT_KEY: 'analysisResult'
};
```

## 📱 Responsive Design

- **Desktop**: Full-width layout with multi-column grids
- **Tablet**: Optimized 2-column layouts
- **Mobile**: Single-column stacked layout with touch-friendly buttons

## 🔌 API Integration

The frontend connects to the following backend endpoints:

- `POST /analyze` - Upload and analyze blood sample image
- `POST /detect_cells` - Detect and count blood cells
- `POST /diagnose_leukemia` - Diagnose leukemia from image
- `GET /health` - Check API health status

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Vanilla JavaScript**: No frameworks, pure JS
- **LocalStorage**: Client-side data persistence
- **Fetch API**: HTTP requests to backend

## 📋 Features Checklist

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Baby-blue medical theme
- ✅ Doctor authentication
- ✅ Patient information form
- ✅ Drag & drop file upload
- ✅ Real-time image preview
- ✅ Loading states & progress bars
- ✅ Comprehensive results dashboard
- ✅ Cell count statistics
- ✅ Leukemia diagnosis display
- ✅ Medical recommendations
- ✅ Report download
- ✅ Error handling
- ✅ CORS enabled
- ✅ Accessibility features

## 🎯 Testing

1. **Start Backend**
   ```bash
   cd C:\ALL_Capstone\backend
   ..\venv\Scripts\activate
   uvicorn main:app --reload
   ```

2. **Open Frontend**
   - Navigate to `http://localhost:3000` (or open `public/index.html`)

3. **Test Flow**
   - Click "Doctor Login"
   - Use demo credentials
   - Fill patient information
   - Upload a blood sample image from:
     - `C:\ALL_Capstone\datasets\bccd\test\images\`
     - `C:\ALL_Capstone\datasets\all_idb_final\test\`
   - View results

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend is running with CORS enabled
- Check `backend/main.py` has `CORSMiddleware` configured

### API Connection Failed
- Verify backend is running: `http://localhost:8000/health`
- Check browser console for error messages
- Ensure firewall isn't blocking localhost connections

### Images Not Loading
- Check image paths in backend response
- Verify results directory exists: `C:\ALL_Capstone\backend\results\`

### Login Not Working
- Using demo credentials: `demo@doctor.com` / `demo123`
- Check browser console for errors
- Clear localStorage and try again

## 📝 Notes

- This is a **demo/educational application**
- Not intended for actual medical diagnosis
- Always consult qualified healthcare professionals
- All data is stored locally in browser (localStorage)

## 🎓 Educational Use

This project demonstrates:
- Modern web design principles
- Medical UI/UX best practices
- API integration
- Responsive design
- Client-side state management
- Form validation
- File upload handling
- Data visualization

## 📄 License

Educational/Research purposes only. Part of Capstone project.

---

**Created with ❤️ for the AI-Powered Leukemia Detection System**

