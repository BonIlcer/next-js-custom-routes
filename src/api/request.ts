export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`JSONPlaceholder: HTTP ${status}`);
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`https://jsonplaceholder.typicode.com${path}`, {
    cache: 'no-store',
    ...init,
  });
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}
