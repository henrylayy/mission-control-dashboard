// Authentication to ANT61's GraphQL API

export type JWT = {
  token: string,
  expiresAt: string
}

export async function fetchJWT(): Promise<JWT> {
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

  return response.json();
}
