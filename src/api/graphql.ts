import { createClient } from "graphql-ws";

// For GraphQL queries + mutations
export async function gqlFetch<T>(token: string, query: string, variables?: Record<string, unknown>) : Promise<T> {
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

// For GraphQL subscriptions
export function gqlSubscribe(
  token: string,
  query: string, 
  onData: (data: any) => void,
  variables?: Record<string, unknown>
) {
  const client = createClient({
    url: import.meta.env.VITE_GRAPHQL_URL.replace("https", "wss"),
    connectionParams: {
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token}`
      }
    }
  });

  const subscription = client.iterate({
    query,
    variables,
  });

  (async () => {
    for await (const event of subscription) {
      if (event.data) {
        onData(event.data);
      }
    }
  })();

  return () => {
    subscription.return?.();
    client.dispose();
  };
}