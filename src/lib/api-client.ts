import { env } from "./env";

// ============================================================================
// CENTRALIZED API CLIENT - SINGLE SOURCE OF TRUTH
// ============================================================================
// This file is the ONLY source for:
// - HTTP calls (/api/*)
// - Auth headers
// - Error handling
// - Image URL construction
// ============================================================================

// Normalized base URL (without trailing slash)
const BASE_URL = env.VITE_API_URL.replace(/\/+$/, "");
const API_BASE = `${BASE_URL}/api`;
const UPLOADS_BASE = `${BASE_URL}/uploads`;

// ============================================================================
// AUTHENTICATION
// ============================================================================

// Get token from localStorage
const getAuthToken = (): string | null => {
  return localStorage.getItem("authToken");
};

// Default headers for JSON requests
const getHeaders = (includeAuth = true): HeadersInit => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
};

// Headers for FormData (no Content-Type - browser sets it automatically)
const getFormDataHeaders = (): HeadersInit => {
  const headers: HeadersInit = {};
  const token = getAuthToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

// ============================================================================
// ERROR HANDLING
// ============================================================================

class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      response.status,
      response.statusText,
      errorData.message || `Error ${response.status}: ${response.statusText}`
    );
  }
  return response.json();
};

// ============================================================================
// API CLIENT
// ============================================================================

export const apiClient = {
  // GET request
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "GET",
      headers: getHeaders(),
    });
    return handleResponse<T>(response);
  },

  // POST request with JSON
  post: async <T>(endpoint: string, data: unknown): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<T>(response);
  },

  // POST request with FormData (for uploads)
  postForm: async <T>(endpoint: string, data: FormData): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "POST",
      headers: getFormDataHeaders(),
      body: data,
    });
    return handleResponse<T>(response);
  },

  // PUT request with JSON
  put: async <T>(endpoint: string, data: unknown): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<T>(response);
  },

  // PUT request with FormData
  putForm: async <T>(endpoint: string, data: FormData): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "PUT",
      headers: getFormDataHeaders(),
      body: data,
    });
    return handleResponse<T>(response);
  },

  // DELETE request
  delete: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    return handleResponse<T>(response);
  },
};

// ============================================================================
// URL HELPERS - SINGLE SOURCE OF TRUTH FOR IMAGES
// ============================================================================

/**
 * Builds complete URL for backend images/uploads.
 * 
 * RULES:
 * - If path empty → returns empty string
 * - If path is already complete URL (http/https) → returns as is
 * - If path starts with "uploads/" → adds only BASE_URL
 * - Otherwise → adds BASE_URL + "/uploads/"
 * 
 * @example
 * getImageUrl("packages/photo.jpg") → "http://localhost:5000/uploads/packages/photo.jpg"
 * getImageUrl("uploads/packages/photo.jpg") → "http://localhost:5000/uploads/packages/photo.jpg"
 * getImageUrl("http://example.com/img.jpg") → "http://example.com/img.jpg"
 */
export const getImageUrl = (path: string): string => {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  
  // Normalize slashes (Windows → Unix) and remove leading slashes
  const cleanPath = path.replace(/\\/g, "/").replace(/^\/+/, "");
  
  // If already includes 'uploads/', use directly with BASE_URL
  if (cleanPath.startsWith("uploads/")) {
    return `${BASE_URL}/${cleanPath}`;
  }
  
  // Otherwise, add 'uploads/'
  return `${UPLOADS_BASE}/${cleanPath}`;
};

/**
 * Builds URL for uploads with specific subfolder.
 * Useful when you know exactly the uploads folder.
 * 
 * @example
 * getUploadUrl("packages", "photo.jpg") → "http://localhost:5000/uploads/packages/photo.jpg"
 */
export const getUploadUrl = (folder: string, filename: string): string => {
  if (!filename) return "";
  if (filename.startsWith("http://") || filename.startsWith("https://")) return filename;
  
  const cleanFilename = filename.replace(/\\/g, "/").replace(/^\/+/, "");
  return `${UPLOADS_BASE}/${folder}/${cleanFilename}`;
};

/**
 * Builds complete URL for API endpoint.
 * 
 * @example
 * getApiUrl("/packages") → "http://localhost:5000/api/packages"
 */
export const getApiUrl = (endpoint: string): string => {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${API_BASE}${cleanEndpoint}`;
};

// ============================================================================
// EXPORTS
// ============================================================================

export { ApiError, BASE_URL, API_BASE, UPLOADS_BASE };
