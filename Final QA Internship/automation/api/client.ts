import { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * Thin wrapper over Playwright's request context.
 * baseURL and the x-api-key header come from playwright.config.ts (key from .env),
 * so nothing secret lives in the code.
 */
export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  get(path: string, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.get(path, { headers });
  }

  post(path: string, data?: unknown, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.post(path, { data, headers });
  }

  put(path: string, data?: unknown, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.put(path, { data, headers });
  }

  patch(path: string, data?: unknown, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.patch(path, { data, headers });
  }

  delete(path: string, headers?: Record<string, string>): Promise<APIResponse> {
    return this.request.delete(path, { headers });
  }
}
