/**
 * NyaySarthi Frontend API Service
 *
 * All backend calls go through here.
 * The base URL is read from VITE_API_URL env variable.
 * Never hardcode http://localhost:5000 in components.
 *
 * Usage:
 *   import api from '../services/api';
 *   const data = await api.chat({ message: "...", language: "hi" });
 */

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const config = {
    headers: { "Content-Type": "application/json" },
    ...options,
  };

  const response = await fetch(url, config);
  const json = await response.json();

  if (!response.ok || !json.success) {
    const message = json?.error?.message || `Request failed (${response.status})`;
    const error = new Error(message);
    error.code = json?.error?.code || "API_ERROR";
    error.status = response.status;
    throw error;
  }

  return json.data;
}

const api = {
  // ── Health ──────────────────────────────────────────────────
  health() {
    return request("/health");
  },

  // ── Chat ────────────────────────────────────────────────────
  /**
   * @param {{ message: string, language: string, conversationHistory?: Array }} params
   */
  chat({ message, language = "hi", conversationHistory = [] }) {
    return request("/chat", {
      method: "POST",
      body: JSON.stringify({ message, language, conversationHistory }),
    });
  },

  // ── Cases ───────────────────────────────────────────────────
  createCase(payload) {
    return request("/cases", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  getCases() {
    return request("/cases");
  },

  getCaseById(id) {
    return request(`/cases/${id}`);
  },

  updateCase(id, updates) {
    return request(`/cases/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    });
  },

  // ── RTI ─────────────────────────────────────────────────────
  /**
   * @param {{ language: string, department?: string, location?: string, purpose: string, questions?: string[] }} params
   */
  generateRTI({ language = "hi", department = "", location = "", purpose, questions = [] }) {
    return request("/rti/generate", {
      method: "POST",
      body: JSON.stringify({ language, department, location, purpose, questions }),
    });
  },

  // ── Authority Finder ─────────────────────────────────────────
  /**
   * @param {{ message: string, location?: string, language: string }} params
   */
  findAuthority({ message, location = "", language = "hi" }) {
    return request("/authority/find", {
      method: "POST",
      body: JSON.stringify({ message, location, language }),
    });
  },

  // ── Scheme Matching ──────────────────────────────────────────
  /**
   * @param {{ state?: string, income?: string, occupation?: string, familySize?: string, category?: string, language: string }} params
   */
  matchSchemes({ state, income, occupation, familySize, category, language = "hi" }) {
    return request("/schemes/match", {
      method: "POST",
      body: JSON.stringify({ state, income, occupation, familySize, category, language }),
    });
  },

  // ── Document Translator ──────────────────────────────────────
  /**
   * @param {{ text: string, language: string }} params
   */
  analyzeDocument({ text, language = "hi" }) {
    return request("/documents/analyze", {
      method: "POST",
      body: JSON.stringify({ text, language }),
    });
  },
};

export default api;
