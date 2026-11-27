export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface UserListResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

export interface SingleUserResponse {
  data: User;
}

export interface UserPayload {
  name: string;
  job: string;
}

export interface CreateUserResponse extends UserPayload {
  id: string;
  createdAt: string;
}

export interface UpdateUserResponse extends UserPayload {
  updatedAt: string;
}

export interface AuthPayload {
  email: string;
  password?: string;
}

export interface RegisterResponse {
  id: number;
  token: string;
}

export interface ApiErrorResponse {
  error: string;
}
