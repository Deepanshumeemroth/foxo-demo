export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new ApiError(res.status, text);
  }
  return res.json() as Promise<T>;
}

export const baseService = {
  get<T>(url: string, init?: RequestInit): Promise<T> {
    return fetch(url, { ...init, method: "GET" }).then((r) =>
      handleResponse<T>(r)
    );
  },

  post<T>(url: string, body: unknown, init?: RequestInit): Promise<T> {
    return fetch(url, {
      ...init,
      method: "POST",
      headers: { "Content-Type": "application/json", ...init?.headers },
      body: JSON.stringify(body),
    }).then((r) => handleResponse<T>(r));
  },

  /** Returns raw Response for streaming endpoints */
  stream(url: string, body: unknown): Promise<Response> {
    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then((r) => {
      if (!r.ok) throw new ApiError(r.status, r.statusText);
      return r;
    });
  },
};
