import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../api/client';
import { UsersService } from '../api/services/users.service';
import {
  ApiErrorResponse,
  CreateUserResponse,
  RegisterResponse,
  SingleUserResponse,
  UpdateUserResponse,
  UserListResponse,
} from '../api/types/user.types';

/**
 * ReqRes API tests (Playwright).
 *
 * Expected results below follow ReqRes's classic demo endpoints. Confirm each one in Postman
 * first (project Task 5) and keep this file in line with what the API really does.
 * If a test fails, investigate: API change, rate limit or key problem, or a wrong expectation.
 * Do not change an assertion only to turn a test green.
 */
const test = base.extend<{ users: UsersService }>({
  users: async ({ request }, use) => use(new UsersService(new ApiClient(request))),
});

test.describe('ReqRes users API', () => {
  test('GET list returns a page of users with the expected structure', async ({ users }) => {
    const response = await users.list(2);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const body = (await response.json()) as UserListResponse;
    expect(body.page).toBe(2);
    expect(body.per_page).toBe(6);
    expect(body.data).toHaveLength(body.per_page);
    for (const user of body.data) {
      expect(user).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          email: expect.stringContaining('@'),
          first_name: expect.any(String),
          last_name: expect.any(String),
        })
      );
    }
  });

  test('GET single user returns that user', async ({ users }) => {
    const response = await users.getById(2);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as SingleUserResponse;
    expect(body.data.id).toBe(2);
    expect(body.data.email).toContain('@');
  });

  test('GET unknown user returns 404', async ({ users }) => {
    const response = await users.getById(23);
    expect(response.status()).toBe(404);
  });

  test('POST creates a user and echoes the submitted data', async ({ users }) => {
    const payload = { name: 'Asha Tester', job: 'QA Engineer' };
    const response = await users.create(payload);
    expect(response.status()).toBe(201);

    const body = (await response.json()) as CreateUserResponse;
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.id).toBeTruthy();
    expect(body.createdAt).toBeTruthy();
  });

  test('PUT updates a user', async ({ users }) => {
    const payload = { name: 'Asha Tester', job: 'Senior QA Engineer' };
    const response = await users.update(2, payload);
    expect(response.status()).toBe(200);

    const body = (await response.json()) as UpdateUserResponse;
    expect(body.job).toBe(payload.job);
    expect(body.updatedAt).toBeTruthy();
  });

  test('PATCH partially updates a user', async ({ users }) => {
    const response = await users.patch(2, { job: 'QA Lead' });
    expect(response.status()).toBe(200);

    const body = (await response.json()) as UpdateUserResponse;
    expect(body.job).toBe('QA Lead');
    expect(body.updatedAt).toBeTruthy();
  });

  test('DELETE removes a user and returns no content', async ({ users }) => {
    const response = await users.remove(2);
    expect(response.status()).toBe(204);
  });
});

test.describe('ReqRes auth endpoints', () => {
  test('register without a password is rejected with 400', async ({ users }) => {
    const response = await users.register({ email: 'sydney@fife' });
    expect(response.status()).toBe(400);

    const body = (await response.json()) as ApiErrorResponse;
    expect(body.error).toBe('Missing password');
  });

  test('login without a password is rejected with 400', async ({ users }) => {
    const response = await users.login({ email: 'eve.holt@reqres.in' });
    expect(response.status()).toBe(400);

    const body = (await response.json()) as ApiErrorResponse;
    expect(body.error).toBe('Missing password');
  });

  test('register with valid credentials returns an id and token', async ({ users }) => {
    const response = await users.register({ email: 'eve.holt@reqres.in', password: 'pistol' });
    expect(response.status()).toBe(200);

    const body = (await response.json()) as RegisterResponse;
    expect(body.id).toEqual(expect.any(Number));
    expect(body.token).toBeTruthy();
  });
});
