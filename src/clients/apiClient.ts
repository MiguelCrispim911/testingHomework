import { APIRequestContext, APIResponse } from '@playwright/test';

type JsonData = Record<string, unknown>;
type RequestHeaders = Record<string, string>;

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(endpoint: string, headers?: RequestHeaders): Promise<APIResponse> {
    return this.request.get(endpoint, { headers });
  }

  async post(
    endpoint: string,
    data: JsonData,
    headers?: RequestHeaders
  ): Promise<APIResponse> {
    return this.request.post(endpoint, {
      data,
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
        ...headers,
      },
    });
  }

  async put(
    endpoint: string,
    data: JsonData,
    headers?: RequestHeaders
  ): Promise<APIResponse> {
    return this.request.put(endpoint, {
      data,
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
        ...headers,
      },
    });
  }

  async patch(
    endpoint: string,
    data: JsonData,
    headers?: RequestHeaders
  ): Promise<APIResponse> {
    return this.request.patch(endpoint, {
      data,
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
        ...headers,
      },
    });
  }

  async delete(endpoint: string, headers?: RequestHeaders): Promise<APIResponse> {
    return this.request.delete(endpoint, { headers });
  }
}
