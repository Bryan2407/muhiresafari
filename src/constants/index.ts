// Constantes globais da aplicação

// Application routes
export const ROUTES = {
  HOME: "/",
  ABOUT: "/about-us",
  PACKAGES: "/packages",
  ALL_PACKAGES: "/all-packages",
  PACKAGE_DETAILS: "/package/:id",
  DESTINATIONS: "/destinations",
  DESTINATION_DETAILS: "/destination/:id",
  ACCOMMODATIONS: "/accommodation",
  ALL_ACCOMMODATIONS: "/all-accommodations",
  ACCOMMODATION_DETAILS: "/accommodation/:id",
  BLOG: "/blog",
  GALLERY: "/gallery",
  CONTACT: "/contact-us",
  LOGIN: "/login",
  REGISTER: "/register",
  PROFILE: "/profile",
  RESERVATION: "/reservation",
} as const;

// Protected routes (require authentication)
export const PROTECTED_ROUTES = [
  ROUTES.PROFILE,
] as const;

// Configurações de paginação
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  HOME_ITEMS_LIMIT: 4,
} as const;

// Configurações de upload
export const UPLOAD = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ACCEPTED_IMAGE_TYPES: ["image/jpeg", "image/jpg", "image/png", "image/webp"],
} as const;

// Default error messages
export const ERROR_MESSAGES: Record<string, string> = {
  GENERIC: "An error occurred. Please try again.",
  NETWORK: "Connection error. Check your internet.",
  UNAUTHORIZED: "Session expired. Please log in again.",
  NOT_FOUND: "Resource not found.",
  VALIDATION: "Please check the information provided.",
};

// Success messages
export const SUCCESS_MESSAGES: Record<string, string> = {
  LOGIN: "Login successful!",
  REGISTER: "Registration successful!",
  PROFILE_UPDATE: "Profile updated successfully!",
  LOGOUT: "You have been logged out.",
};

// Configurações de localStorage
export const STORAGE_KEYS = {
  AUTH_TOKEN: "authToken",
  USER_DATA: "userData",
  THEME: "theme",
} as const;
