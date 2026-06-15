export interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  name: string;
  age: number;
  email: string;
  avatarUrl?: string;
}

export interface UpdateUserRequest {
  name?: string;
  age?: number;
  email?: string;
  avatarUrl?: string;
}

export interface SearchUsersResponse {
  data: User[];
  total: number;
}

export interface SearchParams {
  q?: string;
  start?: number;
  limit?: number;
}
