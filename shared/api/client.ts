import axios, { type AxiosInstance } from "axios";

import { ApiError, extractApiErrorMessage } from "./api-error";

function resolveAppOrigin() {
  if (typeof window !== "undefined") {
    return "";
  }

  // На сервере/в Docker нельзя ходить на публичный BETTER_AUTH_URL (https://домен):
  // nginx часто ещё не up (ждёт healthy frontend) — получается deadlock.
  // BFF всегда доступен локально на PORT.
  return (
    process.env.INTERNAL_APP_URL ??
    `http://127.0.0.1:${process.env.PORT ?? 3000}`
  ).replace(/\/$/, "");
}

function attachErrorInterceptor(client: AxiosInstance) {
  client.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status ?? 502;
        const message = extractApiErrorMessage(
          error.response?.data,
          error.message || "Не удалось выполнить запрос",
        );

        return Promise.reject(new ApiError(message, status));
      }

      if (error instanceof Error) {
        return Promise.reject(new ApiError(error.message, 502));
      }

      return Promise.reject(new ApiError("Не удалось выполнить запрос", 502));
    },
  );
}

function createApiClient(baseOrigin: string): AxiosInstance {
  const baseURL = baseOrigin ? `${baseOrigin}/api` : "/api";

  const client = axios.create({
    baseURL,
    headers: {
      Accept: "application/json",
    },
  });

  attachErrorInterceptor(client);

  return client;
}

export const apiClient = createApiClient(resolveAppOrigin());

let sourceApiClient: AxiosInstance | null = null;

export function getSourceApiClient(): AxiosInstance {
  if (sourceApiClient) {
    return sourceApiClient;
  }

  const baseUrl = process.env.LISTINGS_API_URL?.replace(/\/$/, "");

  if (!baseUrl) {
    throw new Error("LISTINGS_API_URL is not configured");
  }

  sourceApiClient = createApiClient(baseUrl);

  return sourceApiClient;
}
