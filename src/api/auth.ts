// Authentication to ANT61's GraphQL API

export type JWT = {
  token: string,
  expiresAt: string
}

let cachedToken: (JWT | null) = null;
let pendingToken: (Promise<JWT> | null) = null;

export async function fetchJWT(): Promise<JWT> {
  if (cachedToken) {
    // 10 second buffer to avoid any race conditions at the exact expiry
    const hasExpired = Date.now() > Date.parse(cachedToken.expiresAt) - 10000;
    if (!hasExpired) {
      return cachedToken;
    }
  }

  if (!pendingToken) {
    pendingToken = newTokenRequest();
  }

  return pendingToken;
}

// For token request if there isn't an existing cached token
async function newTokenRequest(): Promise<JWT> {
  try {
    const url = import.meta.env.VITE_AUTH_URL;
    const key = import.meta.env.VITE_API_KEY;
  
    if (!url) {
      throw new Error("Missing VITE_AUTH_URL")
    }
  
    if (!key) {
      throw new Error("Missing VITE_AUTH_KEY")
    }
  
    // NOTE : some elements are quoted as it is being registered as mathematical operations
    const response = await fetch(url, {
      headers: {
        "x-api-key": key,
        Accept: "application/json"
      }
    });
  
    if (!response.ok) {
      throw new Error("Couldn't connect to Beacon API");
    }

    // unwrap the token so it's readable by TS
    const { token, expiresAt } = await response.json();
    cachedToken = { token, expiresAt };
    return cachedToken;
  } finally {
    // token finished fetching -> reset back to null
    pendingToken = null;
  }
}
