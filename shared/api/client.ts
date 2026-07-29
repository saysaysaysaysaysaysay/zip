import axios, { type AxiosInstance } from "axios";

function resolveAppOrigin() {
  if (typeof window !== "undefined") {
    return "";
  }

  return (
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.BETTER_AUTH_URL ??
    "http://localhost:3000"
  ).replace(/\/$/, "");
}

function createApiClient(baseOrigin: string): AxiosInstance {
  const baseURL = baseOrigin ? `${baseOrigin}/api` : "/api";

  return axios.create({
    baseURL,
    headers: {
      Accept: "application/json",
    },
  });
}

export const apiClient = createApiClient(resolveAppOrigin());

export function getSourceApiClient(): AxiosInstance {
  const baseUrl = process.env.LISTINGS_API_URL?.replace(/\/$/, "");

  if (!baseUrl) {
    throw new Error("LISTINGS_API_URL is not configured");
  }

  return createApiClient(baseUrl);
}
