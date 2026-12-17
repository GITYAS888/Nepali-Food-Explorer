export type ApiErrorKind = 'network' | 'timeout' | 'http' | 'parse';

export class ApiError extends Error {
  kind: ApiErrorKind;
  status?: number;

  constructor(kind: ApiErrorKind, message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
  }
}

export function buildUrl(
  base: string,
  params: Record<string, string | number>
): string {
  const query = Object.entries(params)
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`
    )
    .join('&');
  return `${base}?${query}`;
}

async function requestJson(
  url: string,
  init: RequestInit,
  options: { headers?: Record<string, string>; timeoutMs?: number }
): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 15000);

  try {
    let response: Response;
    try {
      response = await fetch(url, {
        ...init,
        headers: { Accept: 'application/json', ...options.headers },
        signal: controller.signal,
      });
    } catch {
      if (controller.signal.aborted) {
        throw new ApiError('timeout', 'The request took too long.');
      }
      throw new ApiError('network', 'Could not reach the server.');
    }

    const rawText = await response.text();

    if (!response.ok) {
      if (
        response.status === 502 ||
        response.status === 503 ||
        response.status === 504 ||
        response.status === 429 ||
        rawText.toLowerCase().includes('capacity') ||
        rawText.toLowerCase().includes('timed out')
      ) {
        throw new ApiError(
          'http',
          'The restaurant service is busy right now. Please try again.',
          response.status
        );
      }

      throw new ApiError(
        'http',
        `The server answered with status ${response.status}.`,
        response.status
      );
    }

    try {
      return JSON.parse(rawText);
    } catch {
      throw new ApiError(
        'parse',
        'The server returned an unexpected response. Please try again.'
      );
    }
  } finally {
    clearTimeout(timer);
  }
}

export function getJson(
  url: string,
  options: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<unknown> {
  return requestJson(url, { method: 'GET' }, options);
}

export function postJson(
  url: string,
  body: unknown,
  options: { headers?: Record<string, string>; timeoutMs?: number } = {}
): Promise<unknown> {
  return requestJson(
    url,
    {
      method: 'POST',
      body: JSON.stringify(body),
    },
    {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    }
  );
}

export function describeError(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return 'Something went wrong. Please try again.';
  }

  switch (error.kind) {
    case 'network':
      return 'No internet connection. Check your connection and try again.';
    case 'timeout':
      return 'The request took too long. Please try again.';
    case 'http':
      if (error.status === 403) {
        return 'The Google Places key was rejected. Check your .env settings.';
      }
      if (error.status === 429 || (error.status ?? 0) >= 500) {
        return 'The server is too busy right now. Please try again later.';
      }
      return 'The server could not handle that request. Please try again.';
    case 'parse':
      return error.message;
  }
}