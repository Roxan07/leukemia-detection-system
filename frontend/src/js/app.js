/**
 * AI-Powered Leukemia Detection System
 * Frontend JavaScript Application
 */

// Configuration
const CONFIG = {
    BASE_URL: 'http://localhost:8000',
    API_VERSION: 'v1',
    TOKEN_KEY: 'authToken',
    DOCTOR_KEY: 'doctorEmail',
    PATIENT_KEY: 'currentPatient',
    RESULT_KEY: 'analysisResult'
};

// Authentication utilities
const auth = {
    /**
     * Get authentication token from localStorage
     */
    getToken() {
        return localStorage.getItem(CONFIG.TOKEN_KEY);
    },

    /**
     * Set authentication token
     */
    setToken(token) {
        localStorage.setItem(CONFIG.TOKEN_KEY, token);
    },

    /**
     * Remove authentication token
     */
    removeToken() {
        localStorage.removeItem(CONFIG.TOKEN_KEY);
        localStorage.removeItem(CONFIG.DOCTOR_KEY);
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated() {
        return !!this.getToken();
    },

    /**
     * Require authentication - redirect to login if not authenticated
     */
    requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },

    /**
     * Logout user
     */
    logout() {
        this.removeToken();
        localStorage.clear();
        window.location.href = 'login.html';
    }
};

// API utilities
const api = {
    /**
     * Make a POST request with multipart/form-data
     */
    async postMultipart(endpoint, formData, includeAuth = true) {
        const url = `${CONFIG.BASE_URL}${endpoint}`;
        const headers = {};

        if (includeAuth) {
            const token = auth.getToken();
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: formData
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Request failed');
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    /**
     * Make a POST request with JSON data
     */
    async post(endpoint, data, includeAuth = true) {
        const url = `${CONFIG.BASE_URL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json'
        };

        if (includeAuth) {
            const token = auth.getToken();
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Request failed');
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    /**
     * Make a GET request
     */
    async get(endpoint, includeAuth = true) {
        const url = `${CONFIG.BASE_URL}${endpoint}`;
        const headers = {};

        if (includeAuth) {
            const token = auth.getToken();
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: headers
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Request failed');
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    /**
     * Check API health
     */
    async healthCheck() {
        try {
            const response = await this.get('/health', false);
            return response.status === 'healthy';
        } catch (error) {
            return false;
        }
    }
};

// UI utilities
const ui = {
    /**
     * Show loading overlay
     */
    showLoading(message = 'Loading...') {
        let overlay = document.getElementById('loadingOverlay');
        
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'loadingOverlay';
            overlay.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
            overlay.innerHTML = `
                <div class="bg-white rounded-2xl p-8 max-w-sm mx-4 text-center">
                    <div class="spinner mx-auto mb-4"></div>
                    <p class="text-gray-700 font-semibold">${message}</p>
                </div>
            `;
            document.body.appendChild(overlay);
        } else {
            overlay.classList.remove('hidden');
            overlay.querySelector('p').textContent = message;
        }
    },

    /**
     * Hide loading overlay
     */
    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    },

    /**
     * Show error message
     */
    showError(message, duration = 5000) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-fade-in';
        errorDiv.innerHTML = `
            <div class="flex items-center">
                <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p>${message}</p>
            </div>
        `;
        document.body.appendChild(errorDiv);

        setTimeout(() => {
            errorDiv.remove();
        }, duration);
    },

    /**
     * Show success message
     */
    showSuccess(message, duration = 3000) {
        const successDiv = document.createElement('div');
        successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-fade-in';
        successDiv.innerHTML = `
            <div class="flex items-center">
                <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p>${message}</p>
            </div>
        `;
        document.body.appendChild(successDiv);

        setTimeout(() => {
            successDiv.remove();
        }, duration);
    },

    /**
     * Show confirmation dialog
     */
    confirm(message, callback) {
        if (window.confirm(message)) {
            callback();
        }
    }
};

// Storage utilities
const storage = {
    /**
     * Save patient data
     */
    savePatient(data) {
        localStorage.setItem(CONFIG.PATIENT_KEY, JSON.stringify(data));
    },

    /**
     * Get patient data
     */
    getPatient() {
        const data = localStorage.getItem(CONFIG.PATIENT_KEY);
        return data ? JSON.parse(data) : null;
    },

    /**
     * Clear patient data
     */
    clearPatient() {
        localStorage.removeItem(CONFIG.PATIENT_KEY);
    },

    /**
     * Save analysis result
     */
    saveResult(data) {
        localStorage.setItem(CONFIG.RESULT_KEY, JSON.stringify(data));
    },

    /**
     * Get analysis result
     */
    getResult() {
        const data = localStorage.getItem(CONFIG.RESULT_KEY);
        return data ? JSON.parse(data) : null;
    },

    /**
     * Clear analysis result
     */
    clearResult() {
        localStorage.removeItem(CONFIG.RESULT_KEY);
    },

    /**
     * Clear all app data
     */
    clearAll() {
        this.clearPatient();
        this.clearResult();
    }
};

// Validation utilities
const validate = {
    /**
     * Validate email
     */
    email(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    /**
     * Validate phone number
     */
    phone(phone) {
        const re = /^[\d\s\-\+\(\)]+$/;
        return re.test(phone);
    },

    /**
     * Validate required field
     */
    required(value) {
        return value && value.trim() !== '';
    },

    /**
     * Validate number range
     */
    numberRange(value, min, max) {
        const num = parseFloat(value);
        return !isNaN(num) && num >= min && num <= max;
    },

    /**
     * Validate file type
     */
    fileType(file, allowedTypes) {
        return allowedTypes.includes(file.type);
    },

    /**
     * Validate file size
     */
    fileSize(file, maxSizeInMB) {
        return file.size <= maxSizeInMB * 1024 * 1024;
    }
};

// Format utilities
const format = {
    /**
     * Format date
     */
    date(date) {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    /**
     * Format time
     */
    time(date) {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    /**
     * Format file size
     */
    fileSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    },

    /**
     * Format percentage
     */
    percentage(value, decimals = 1) {
        return value.toFixed(decimals) + '%';
    }
};

// Export for use in other scripts
window.APP = {
    CONFIG,
    auth,
    api,
    ui,
    storage,
    validate,
    format
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    console.log('AI-Powered Leukemia Detection System initialized');
    
    // Check API health on load
    api.healthCheck().then(isHealthy => {
        if (!isHealthy) {
            console.warn('Backend API is not responding. Some features may not work.');
        } else {
            console.log('Backend API is healthy ✓');
        }
    });
});

