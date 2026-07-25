// Central API configuration. Vite substitutes VITE_API_URL at build time.
const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error('VITE_API_URL is not configured');
}

export const API_BASE_URL = apiUrl.replace(/\/$/, '');
export const API_TIMEOUT = 30000;
