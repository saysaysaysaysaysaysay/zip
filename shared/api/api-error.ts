export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function resolveApiError(
  error: unknown,
  fallbackMessage = "Не удалось выполнить запрос",
) {
  if (error instanceof ApiError) {
    return {
      message: error.message || fallbackMessage,
      status: error.status,
    };
  }

  if (error instanceof Error && error.message) {
    return {
      message: error.message,
      status: 502,
    };
  }

  return {
    message: fallbackMessage,
    status: 502,
  };
}

export function extractApiErrorMessage(
  data: unknown,
  fallbackMessage = "Не удалось выполнить запрос",
) {
  if (typeof data === "string" && data.trim()) {
    return data;
  }

  if (typeof data !== "object" || data === null) {
    return fallbackMessage;
  }

  if ("message" in data) {
    const message = data.message;

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    if (Array.isArray(message)) {
      const joined = message.filter((item) => typeof item === "string").join(", ");

      if (joined) {
        return joined;
      }
    }
  }

  if ("error" in data && typeof data.error === "string" && data.error.trim()) {
    return data.error;
  }

  return fallbackMessage;
}
