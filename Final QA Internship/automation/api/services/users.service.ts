import { APIResponse } from '@playwright/test';
import { ApiClient } from '../client';
import { AuthPayload, UserPayload } from '../types/user.types';

/** Typed access to the ReqRes users and auth endpoints. Returns raw responses so tests can assert status and headers. */
export class UsersService {
  constructor(private readonly client: ApiClient) {}

  list(page = 1): Promise<APIResponse> {
    return this.client.get(`users?page=${page}`);
  }

  getById(id: number): Promise<APIResponse> {
    return this.client.get(`users/${id}`);
  }

  create(payload: UserPayload): Promise<APIResponse> {
    return this.client.post('users', payload);
  }

  update(id: number, payload: UserPayload): Promise<APIResponse> {
    return this.client.put(`users/${id}`, payload);
  }

  patch(id: number, payload: Partial<UserPayload>): Promise<APIResponse> {
    return this.client.patch(`users/${id}`, payload);
  }

  remove(id: number): Promise<APIResponse> {
    return this.client.delete(`users/${id}`);
  }

  register(payload: AuthPayload): Promise<APIResponse> {
    return this.client.post('register', payload);
  }

  login(payload: AuthPayload): Promise<APIResponse> {
    return this.client.post('login', payload);
  }
}
