// Security sanitization utilities

/**
 * Removes HTML tags from a string to prevent XSS
 */
export const stripHtml = (str: string): string => {
  if (!str) return "";
  return str.replace(/<[^>]*>/g, "");
};

/**
 * Escapes special HTML characters
 */
export const escapeHtml = (str: string): string => {
  if (!str) return "";
  const htmlEntities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return str.replace(/[&<>"']/g, char => htmlEntities[char] || char);
};

/**
 * Sanitizes text input by removing dangerous characters
 */
export const sanitizeInput = (str: string): string => {
  if (!str) return "";
  return stripHtml(str).trim();
};

/**
 * Validates and sanitizes email
 */
export const sanitizeEmail = (email: string): string => {
  if (!email) return "";
  return email.toLowerCase().trim();
};

/**
 * Sanitizes phone number
 */
export const sanitizePhone = (phone: string): string => {
  if (!phone) return "";
  return phone.replace(/[^\d+\-\s()]/g, "").trim();
};

/**
 * Checks if a URL is safe (http/https)
 */
export const isValidUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol);
  } catch {
    return false;
  }
};

/**
 * Sanitizes URL for safe use
 */
export const sanitizeUrl = (url: string): string => {
  if (!url) return "";
  if (!isValidUrl(url)) return "";
  return url;
};
