/**
 * Upload functionality for blood smear image analysis
 * Sends images to FastAPI backend for leukemia detection
 */

let selectedFile = null;
async function uploadAndAnalyze(file) {
  try {
    APP.ui.showLoading("Analyzing image...");

    const formData = new FormData();
    formData.append("file", file); // 🔥 MUST be "file"

    const result = await APP.api.postMultipart("/analyze", formData, false);

    APP.storage.saveResult(result);

    APP.ui.hideLoading();

    // redirect to result page
    window.location.href = "result.html";
  } catch (error) {
    APP.ui.hideLoading();
    APP.ui.showError("Analysis failed: " + error.message);
  }
}
/**
 * Initialize upload page
 */
function initializeUploadPage() {
    // Check authentication
    if (!localStorage.getItem('authToken')) {
        window.location.href = 'login.html';
    }

    // Load and display patient data
    const patientData = JSON.parse(localStorage.getItem('currentPatient') || '{}');
    if (!patientData.patientName) {
        window.location.href = 'patient.html';
    }

    displayPatientSummary(patientData);
    setupDropZone();
    setupFileInput();
}

/**
 * Display patient summary
 */
function displayPatientSummary(patientData) {
    const summaryElement = document.getElementById('patientSummary');
    if (summaryElement) {
        summaryElement.innerHTML = `
            <div class="grid md:grid-cols-4 gap-4">
                <div>
                    <p class="text-sm text-gray-500">Patient Name</p>
                    <p class="font-semibold text-gray-800">${patientData.patientName}</p>
                </div>
                <div>
                    <p class="text-sm text-gray-500">Patient ID</p>
                    <p class="font-semibold text-gray-800">${patientData.patientId}</p>
                </div>
                <div>
                    <p class="text-sm text-gray-500">Age / Sex</p>
                    <p class="font-semibold text-gray-800">${patientData.age} / ${patientData.sex}</p>
                </div>
                <div>
                    <p class="text-sm text-gray-500">Sample Date</p>
                    <p class="font-semibold text-gray-800">${new Date(patientData.sampleDate).toLocaleDateString()}</p>
                </div>
            </div>
        `;
    }
}

/**
 * Setup drop zone for drag and drop
 */
function setupDropZone() {
    const dropZone = document.getElementById('dropZone');
    if (!dropZone) return;

    dropZone.addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
}

/**
 * Setup file input
 */
function setupFileInput() {
    const fileInput = document.getElementById('fileInput');
    if (!fileInput) return;

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });
}

/**
 * Handle file selection
 */
function handleFile(file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
        alert('File size must be less than 10MB');
        return;
    }

    selectedFile = file;

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('imagePreview').src = e.target.result;
        document.getElementById('fileName').textContent = file.name;
        document.getElementById('fileSize').textContent = formatFileSize(file.size);
        document.getElementById('dropZone').classList.add('hidden');
        document.getElementById('previewSection').classList.remove('hidden');
        document.getElementById('analyzeBtn').disabled = false;
    };
    reader.readAsDataURL(file);
}

/**
 * Clear selected file
 */
function clearFile() {
    selectedFile = null;
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.value = '';
    
    document.getElementById('dropZone').classList.remove('hidden');
    document.getElementById('previewSection').classList.add('hidden');
    document.getElementById('analyzeBtn').disabled = true;
}

/**
 * Format file size
 */
function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

/**
 * Analyze image - Send to FastAPI backend
 */
async function analyzeImage() {
    if (!selectedFile) {
        alert('Please select an image first');
        return;
    }

    const loadingOverlay = document.getElementById('loadingOverlay');
    const progressBar = document.getElementById('progressBar');
    const progressText = document.getElementById('progressText');

    // Show loading overlay
    loadingOverlay.classList.remove('hidden');

    // Simulate progress animation
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 90) progress = 90;
        progressBar.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '%';
    }, 300);

    

    try {
        console.log('[Upload] Starting upload to /predict');
        console.log('[Upload] Selected file:', { name: selectedFile.name, size: selectedFile.size, type: selectedFile.type });
        // Prepare form data with the image file
        const formData = new FormData();
        formData.append('file', selectedFile);
        console.log('[Upload] FormData prepared with key "file"');

        // Send POST request to FastAPI backend
        const response = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            body: formData
        });
        console.log('[Upload] Response received:', response.status, response.statusText);

        // Complete progress animation
        clearInterval(progressInterval);
        progressBar.style.width = '100%';
        progressText.textContent = '100%';

        if (!response.ok) {
            let errorText = '';
            try {
                errorText = await response.text();
            } catch (_) {}
            console.error('[Upload] Non-OK response body:', errorText);
            throw new Error(`Server error: ${response.status}`);
        }

        let data;
        try {
            data = await response.json();
        } catch (parseErr) {
            console.error('[Upload] Failed to parse JSON:', parseErr);
            throw new Error('Failed to parse server response as JSON');
        }
        
        console.log('[Upload] Prediction result JSON:', data);
        
        // Display diagnosis alert
        const computedConfidence = typeof data.confidence === 'number'
            ? data.confidence
            : (data.lymphoblast_detected ? 85 : 90);
        alert("Diagnosis: " + data.diagnosis + (computedConfidence ? " (Confidence: " + Number(computedConfidence).toFixed(1) + "%)" : ''));

        // Transform backend response to match result page format
        const leukemiaDetected = Boolean(data.lymphoblast_detected) || data.diagnosis === 'Acute Lymphoblastic Leukemia';
        const totalCells = (data.counts?.RBC || 0) + (data.counts?.WBC || 0) + (data.counts?.Platelets || 0);
        
        const transformedResult = {
            status: 'success',
            analysis_id: Date.now().toString(),
            cell_detection: {
                total_cells: totalCells,
                counts: data.counts || { RBC: 0, WBC: 0, Platelets: 0 },
                wbc_percentage: totalCells ? (((data.counts?.WBC || 0) / totalCells) * 100) : 0,
                lymphoblast_count: Number(data.lymphoblast_count || 0)
            },
            cnn_diagnosis: {
                prediction: data.diagnosis,
                class: leukemiaDetected ? 'Lymphoblast' : 'Benign',
                confidence: Number(computedConfidence)
            },
            final_assessment: {
                leukemia_detected: leukemiaDetected,
                diagnosis: data.diagnosis,
                risk_level: leukemiaDetected ? 'High' : 'Low'
            },
            images: {
                annotated_image: data.annotated_image_url.split('/').pop(),
                image_path: 'http://127.0.0.1:8000' + data.annotated_image_url
            },
            abnormal_cells: data.abnormal_cells || [],
            avg_probability: data.avg_probability || 0,
            recommendations: leukemiaDetected ? 
                ['⚠️ Immediate consultation with a hematologist recommended', 
                 '🔬 Bone marrow biopsy may be required',
                 '💊 Begin monitoring blood cell counts regularly',
                 '📋 Additional tests recommended for confirmation'] :
                ['✅ Blood profile appears normal', 
                 '📅 Continue routine annual check-ups',
                 '🏥 Maintain regular health monitoring']
        };

        // Store result in localStorage
        localStorage.setItem('analysisResult', JSON.stringify(transformedResult));

        // Redirect to result.html after short delay
        setTimeout(() => {
            window.location.href = 'result.html';
        }, 500);

    } catch (error) {
        // Clear progress and hide loading
        clearInterval(progressInterval);
        loadingOverlay.classList.add('hidden');
        
        console.error("Error:", error);
        alert("Error processing image. Please ensure the backend server is running at http://127.0.0.1:8000");
    }
}

/**
 * Logout function
 */
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeUploadPage);

