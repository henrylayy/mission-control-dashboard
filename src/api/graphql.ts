import { createClient, type Client } from "graphql-ws";

// FOR GRAPHQL QUERIES + MUTATIONS
export async function gqlFetch<T = unknown>(token: string, query: string, variables?: Record<string, unknown>) : Promise<T> {
  const url = import.meta.env.VITE_GRAPHQL_URL

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ query, variables })
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed - ${response.status}`);
  }

  const json = await response.json();

  if (json.errors) {
    throw new Error(json.errors[0].message);
  }

  return json.data;
}

// FOR GRAPHQL SUBSCRIPTIONS

// Enables a singular WebSocket to be used instead of multiple for each subscription
let client: Client | undefined;

// Marking 'T = unknown' means it will change variable to what is passed in
export function gqlSubscribe<T = unknown>(
  token: string,
  query: string, 
  onData: (data: T) => void,
  variables?: Record<string, unknown>
) {
  if (!client) {
    client = createClient({
      url: import.meta.env.VITE_GRAPHQL_URL.replace("https", "wss"),
      connectionParams: {
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${token}`
        }
      }
    });
  }

  const subscription = client.iterate({
    query,
    variables,
  });

  (async () => {
    for await (const event of subscription) {
      if (event.data) {
        onData(event.data as T);
      }
    }
  })();

  return () => {
    subscription.return?.();
  };
}
