// Base URL of your Express backend's /api/url router.
// Override by setting VITE_API_BASE_URL in a .env file at the client root.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/url";

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function parseResponse(res) {
  let body = null;

  try {
    body = await res.json();
  } catch {
    // no JSON body (e.g. network-level failure surfaced by proxy)
  }

  if (!res.ok) {
    throw new ApiError(body?.message || "Something went wrong. Please try again.", res.status);
  }

  return body;
}

// POST /api/url  { originalUrl } -> { success, message, data: { originalUrl, shortCode, shortUrl } }
export async function shortenUrl(originalUrl) {
  const res = await fetch(`${API_BASE_URL}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ originalUrl }),
  });

  return parseResponse(res);
}

// GET /api/url/:shortCode -> { success, message, data: { originalUrl, shortCode, clicks, createdAt, updatedAt } }
export async function getUrlAnalytics(shortCode) {
  const res = await fetch(`${API_BASE_URL}/${shortCode}`);
  return parseResponse(res);
}

export { ApiError };
