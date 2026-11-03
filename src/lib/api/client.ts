const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface FastApiValidationError {
  detail?: Array<{ loc?: Array<string | number>; msg?: string }>;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { message?: string } & FastApiValidationError;
    if (body.message) return body.message;
    if (Array.isArray(body.detail) && body.detail.length > 0) {
      return body.detail
        .map((issue) => [issue.loc?.slice(1).join("."), issue.msg].filter(Boolean).join(": "))
        .join("; ");
    }
  } catch {
    // body was not JSON; fall through to the generic message
  }
  return `Request failed (${response.status})`;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      credentials: "include", // sends/receives the anonymous session cookie that scopes history
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ApiError("Could not reach the pricing service. Is the API running?");
  }

  if (!response.ok) throw new ApiError(await readErrorMessage(response), response.status);
  return (await response.json()) as T;
}
