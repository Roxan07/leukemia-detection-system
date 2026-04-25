/**
 * Result page functionality for leukemia detection system
 * Displays analysis results from upload.js via localStorage
 */

/**
 * Initialize result page
 */
function initializeResultPage() {
    // Check authentication
    if (!localStorage.getItem('authToken')) {
        window.location.href = 'login.html';
        return;
    }

    // Load data from localStorage
    const patientData = JSON.parse(localStorage.getItem('currentPatient') || '{}');
    const analysisResult = JSON.parse(localStorage.getItem('analysisResult') || '{}');

    // Validate data exists
    if (!analysisResult.status) {
        alert('No analysis results found. Please upload an image first.');
        window.location.href = 'upload.html';
        return;
    }

    // Display all components
    displayPatientInfo(patientData, analysisResult);
    displayAnalysisDate();
    displayDiagnosis(analysisResult);
    displayCellCounts(analysisResult);
    displayTechnicalDetails(analysisResult);
    displayAbnormalCells(analysisResult);
    displayRecommendations(analysisResult);
    displayAnnotatedImage(analysisResult);
    displayLymphoblastDetection(analysisResult);
}

/**
 * Display patient information card
 */
function displayPatientInfo(patientData, analysisResult) {
    const patientInfoEl = document.getElementById('patientInfo');
    if (!patientInfoEl) return;

    patientInfoEl.innerHTML = `
        <div class="grid md:grid-cols-5 gap-4">
            <div>
                <p class="text-sm text-gray-500">Patient Name</p>
                <p class="font-semibold text-gray-800">${patientData.patientName || 'N/A'}</p>
            </div>
            <div>
                <p class="text-sm text-gray-500">Patient ID</p>
                <p class="font-semibold text-gray-800">${patientData.patientId || 'N/A'}</p>
            </div>
            <div>
                <p class="text-sm text-gray-500">Age / Sex</p>
                <p class="font-semibold text-gray-800">${patientData.age || 'N/A'} / ${patientData.sex || 'N/A'}</p>
            </div>
            <div>
                <p class="text-sm text-gray-500">Sample Date</p>
                <p class="font-semibold text-gray-800">${patientData.sampleDate ? new Date(patientData.sampleDate).toLocaleDateString() : 'N/A'}</p>
            </div>
            <div>
                <p class="text-sm text-gray-500">Analysis ID</p>
                <p class="font-semibold text-gray-800">#${analysisResult.analysis_id || 'N/A'}</p>
            </div>
        </div>
    `;
}

/**
 * Display analysis date
 */
function displayAnalysisDate() {
    const dateEl = document.getElementById('analysisDate');
    if (dateEl) {
        dateEl.textContent = `Analyzed on ${new Date().toLocaleString()}`;
    }
}

/**
 * Display diagnosis result card
 */
function displayDiagnosis(analysisResult) {
    const diagnosisCard = document.getElementById('diagnosisCard');
    if (!diagnosisCard) return;

    const leukemiaDetected = analysisResult.final_assessment?.leukemia_detected || false;
    const diagnosis = analysisResult.final_assessment?.diagnosis || 'Unknown';
    const predictionClass = analysisResult.cnn_diagnosis?.class || 'N/A';

    // Set card styling based on diagnosis
    diagnosisCard.className = leukemiaDetected ? 
        'rounded-3xl shadow-2xl p-8 mb-6 animate-fade-in bg-gradient-to-br from-red-50 via-red-100 to-pink-50 border-2 border-red-300' : 
        'rounded-3xl shadow-2xl p-8 mb-6 animate-fade-in bg-gradient-to-br from-green-50 via-green-100 to-emerald-50 border-2 border-green-300';

    diagnosisCard.innerHTML = `
        <div class="text-center">
            <div class="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center shadow-lg ${leukemiaDetected ? 'bg-gradient-to-br from-red-500 to-red-600' : 'bg-gradient-to-br from-green-500 to-green-600'}">
                <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    ${leukemiaDetected ? 
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>' :
                        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>'
                    }
                </svg>
            </div>
            <h2 class="text-4xl font-bold mb-3 ${leukemiaDetected ? 'text-red-700' : 'text-green-700'}">${diagnosis}</h2>
            <p class="text-lg text-gray-700 mb-2">Classification: <span class="font-semibold">${predictionClass}</span></p>
            <div class="inline-block px-6 py-2 rounded-full ${leukemiaDetected ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'} font-semibold text-sm">
                ${leukemiaDetected ? '⚠️ Positive Detection' : '✅ Negative Detection'}
            </div>
        </div>
    `;

    // Confidence bar just below diagnosis
    const confidencePct = (analysisResult.confidence ?? analysisResult.cnn_probability ?? analysisResult.cnn_diagnosis?.confidence ?? 0);
    const fillEl = document.getElementById('diagnosisConfidenceFill');
    const textEl = document.getElementById('diagnosisConfidenceText');
    if (fillEl && textEl) {
        const pct = Math.max(0, Math.min(100, Number(confidencePct)));
        // Color: green if <60, red if >=60
        const isHigh = pct >= 60;
        fillEl.style.backgroundColor = isHigh ? '#ef4444' : '#10b981';
        // Animate after small delay to trigger transition
        setTimeout(() => { fillEl.style.width = pct + '%'; }, 100);
        textEl.textContent = 'Confidence: ' + pct.toFixed(0) + '%';
    }
}

/**
 * Display cell count statistics
 */
function displayCellCounts(analysisResult) {
    const counts = analysisResult.cell_detection?.counts || {};
    
    const rbcEl = document.getElementById('rbcCount');
    const wbcEl = document.getElementById('wbcCount');
    const plateletsEl = document.getElementById('plateletsCount');
    const totalEl = document.getElementById('totalCount');

    if (rbcEl) rbcEl.textContent = counts.RBC || 0;
    if (wbcEl) wbcEl.textContent = counts.WBC || 0;
    if (plateletsEl) plateletsEl.textContent = counts.Platelets || 0;
    if (totalEl) totalEl.textContent = analysisResult.cell_detection?.total_cells || 0;
}

/**
 * Display technical details
 */
function displayTechnicalDetails(analysisResult) {
    // Display CNN confidence
    const confidence = analysisResult.cnn_diagnosis?.confidence || 0;
    const confidenceBar = document.getElementById('confidenceBar');
    const confidenceText = document.getElementById('confidenceText');
    
    if (confidenceBar) {
        setTimeout(() => {
            confidenceBar.style.width = confidence + '%';
        }, 300);
    }
    if (confidenceText) confidenceText.textContent = confidence.toFixed(1) + '%';

    // Display WBC percentage
    const wbcPercentage = analysisResult.cell_detection?.wbc_percentage || 0;
    const wbcPercentageEl = document.getElementById('wbcPercentage');
    if (wbcPercentageEl) wbcPercentageEl.textContent = wbcPercentage.toFixed(1) + '%';

    // Display risk level
    const riskLevel = analysisResult.final_assessment?.risk_level || 'Unknown';
    const riskElement = document.getElementById('riskLevel');
    if (riskElement) {
        riskElement.textContent = riskLevel;
        riskElement.className = 'text-2xl font-bold ' + 
            (riskLevel === 'High' ? 'text-red-600' : 
             riskLevel === 'Medium' ? 'text-yellow-600' : 
             'text-green-600');
    }
}

/**
 * Display abnormal cells detected
 */
function displayAbnormalCells(analysisResult) {
    const abnormalSection = document.getElementById('abnormalCellsSection');
    if (!abnormalSection) return;

    const abnormalCells = analysisResult.abnormal_cells || [];
    const tableBody = document.querySelector("#abnormalTable tbody");
    
    if (!tableBody) return;

    tableBody.innerHTML = "";
    
    if (abnormalCells && abnormalCells.length > 0) {
        abnormalCells.forEach(cell => {
            const row = document.createElement("tr");
            row.innerHTML = `<td>${cell.id}</td><td>${(cell.probability * 100).toFixed(2)}%</td>`;
            tableBody.appendChild(row);
        });
    } else {
        const row = document.createElement("tr");
        row.innerHTML = `<td colspan="2">No abnormal cells detected ✅</td>`;
        tableBody.appendChild(row);
    }
}

/**
 * Display medical recommendations
 */
function displayRecommendations(analysisResult) {
    const recommendations = analysisResult.recommendations || [];
    const recDiv = document.getElementById('recommendations');
    
    if (!recDiv) return;

    if (recommendations.length === 0) {
        recDiv.innerHTML = '<p class="text-gray-500 text-sm">No specific recommendations available.</p>';
        return;
    }

    recDiv.innerHTML = recommendations.map(rec => {
        // Extract emoji if present
        const emojiMatch = rec.match(/^([⚠️✅🔬💊👨‍⚕️📅📋])\s*/);
        const emoji = emojiMatch ? emojiMatch[1] : '📋';
        const text = rec.replace(/^([⚠️✅🔬💊👨‍⚕️📅📋])\s*/, '').trim();
        
        return `
            <div class="flex items-start p-4 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors">
                <span class="text-2xl mr-3 flex-shrink-0">${emoji}</span>
                <p class="text-sm text-gray-800 leading-relaxed">${text}</p>
            </div>
        `;
    }).join('');
}

/**
 * Display annotated image
 */
function displayAnnotatedImage(analysisResult) {
    const imagePath = analysisResult.images?.image_path || '';
    const annotatedImageEl = document.getElementById('annotatedImage');
    
    if (annotatedImageEl && imagePath) {
        annotatedImageEl.src = imagePath;
        annotatedImageEl.onerror = function() {
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2YzZjRmNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5Y2EzYWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+PC9zdmc+';
        };
    }
}

/**
 * Display lymphoblast detection section
 */
function displayLymphoblastDetection(analysisResult) {
    const lymphoblastSection = document.getElementById('lymphoblastSection');
    if (!lymphoblastSection) return;

    const leukemiaDetected = analysisResult.final_assessment?.leukemia_detected || false;
    const counts = analysisResult.cell_detection?.counts || {};
    
    if (leukemiaDetected) {
        lymphoblastSection.classList.remove('hidden');
        
        // You can add cropped lymphoblast images here if available from backend
        const lymphoblastImagesEl = document.getElementById('lymphoblastImages');
        if (lymphoblastImagesEl) {
            lymphoblastImagesEl.innerHTML = `
                <div class="text-center p-8 bg-red-50 rounded-xl border-2 border-red-200">
                    <svg class="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p class="text-red-700 font-semibold text-lg">Lymphoblast Cells Detected</p>
                    <p class="text-red-600 text-sm mt-2">Abnormal white blood cells identified in the sample</p>
                    <p class="text-gray-600 text-xs mt-4">Cropped cell images will be displayed here when available</p>
                </div>
            `;
        }
    } else {
        lymphoblastSection.classList.add('hidden');
    }
}

/**
 * Toggle bounding boxes on image
 */
function toggleBoxes(checkbox) {
    const canvas = document.getElementById('overlayCanvas');
    if (canvas) {
        canvas.style.display = checkbox.checked ? 'block' : 'none';
    }
}

/**
 * Download analysis report as JSON
 */
function downloadReport() {
    const patientData = JSON.parse(localStorage.getItem('currentPatient') || '{}');
    const analysisResult = JSON.parse(localStorage.getItem('analysisResult') || '{}');
    
    const reportData = {
        patient: patientData,
        analysis: analysisResult,
        generated_at: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `leukemia_analysis_${patientData.patientId}_${Date.now()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    alert('✅ Analysis report downloaded successfully!');
}

/**
 * Start a new analysis
 */
function newAnalysis() {
    if (confirm('Start a new analysis? Current results will be cleared.')) {
        localStorage.removeItem('currentPatient');
        localStorage.removeItem('analysisResult');
        window.location.href = 'patient.html';
    }
}

/**
 * Go back to upload page
 */
function backToUpload() {
    if (confirm('Go back to upload? Current results will remain saved.')) {
        window.location.href = 'upload.html';
    }
}

/**
 * Logout user
 */
function logout() {
    if (confirm('Are you sure you want to logout? All data will be cleared.')) {
        localStorage.clear();
        window.location.href = 'login.html';
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeResultPage);

