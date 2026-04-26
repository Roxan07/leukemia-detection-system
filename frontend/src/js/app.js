/**
 * AI-Powered Leukemia Detection System
 * Frontend JavaScript Application
 */

// ================= CONFIG =================
const CONFIG = {
  BASE_URL: "http://127.0.0.1:8000",
  TOKEN_KEY: "authToken",
  DOCTOR_KEY: "doctorEmail",
  PATIENT_KEY: "currentPatient",
  RESULT_KEY: "analysisResult",
};

// ================= AUTH =================
const auth = {
  getToken() {
    return localStorage.getItem(CONFIG.TOKEN_KEY);
  },

  setToken(token) {
    localStorage.setItem(CONFIG.TOKEN_KEY, token);
  },

  removeToken() {
    localStorage.removeItem(CONFIG.TOKEN_KEY);
    localStorage.removeItem(CONFIG.DOCTOR_KEY);
  },

  isAuthenticated() {
    return !!this.getToken();
  },

  requireAuth() {
    if (!this.isAuthenticated()) {
      window.location.href = "login.html";
      return false;
    }
    return true;
  },

  logout() {
    this.removeToken();
    localStorage.clear();
    window.location.href = "login.html";
  },
};

// ================= API =================
const api = {
  async postMultipart(endpoint, formData, includeAuth = true) {
    const url = `${CONFIG.BASE_URL}${endpoint}`;
    const headers = {};

    if (includeAuth) {
      const token = auth.getToken();
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }

    try {
      console.log("🚀 Sending request:", url);

      const response = await fetch(url, {
        method: "POST",
        headers: headers,
        body: formData,
      });

      console.log("📡 Status:", response.status);

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("Invalid JSON from server");
      }

      if (!response.ok) {
        throw new Error(data.detail || `Server error (${response.status})`);
      }

      console.log("✅ Response:", data);
      return data;
    } catch (error) {
      console.error("❌ ERROR:", error);

      if (error.message.includes("Failed to fetch")) {
        throw new Error("Backend not reachable. Start FastAPI.");
      }

      throw error;
    }
  },

  async get(endpoint) {
    try {
      const response = await fetch(`${CONFIG.BASE_URL}${endpoint}`);

      if (!response.ok) {
        throw new Error("GET request failed");
      }

      return await response.json();
    } catch (error) {
      console.error("❌ GET ERROR:", error);
      throw error;
    }
  },

  async healthCheck() {
    try {
      const data = await this.get("/health");
      return data.status === "healthy";
    } catch {
      return false;
    }
  },
};

// ================= UI =================
const ui = {
  showLoading(msg = "Loading...") {
    console.log("⏳", msg);
  },

  hideLoading() {
    console.log("✅ Done");
  },

  showError(message) {
    alert("❌ " + message);
  },

  showSuccess(message) {
    alert("✅ " + message);
  },
};

// ================= STORAGE =================
const storage = {
  saveResult(data) {
    localStorage.setItem(CONFIG.RESULT_KEY, JSON.stringify(data));
  },

  getResult() {
    const data = localStorage.getItem(CONFIG.RESULT_KEY);
    return data ? JSON.parse(data) : null;
  },
};

// ================= EXPORT =================
window.APP = {
  CONFIG,
  auth,
  api,
  ui,
  storage,
};

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 App initialized");

  api.healthCheck().then((ok) => {
    if (ok) {
      console.log("✅ Backend is running");
    } else {
      console.warn("⚠️ Backend not reachable");
    }
  });
});
