import apiClient from './axios';
import {
  User,
  CreateUserRequest,
  UpdateUserRequest,
  SearchUsersResponse,
  SearchParams,
} from '../types/user';

export const userApi = {
  search: async (params: SearchParams): Promise<SearchUsersResponse> => {
    const response = await apiClient.get<SearchUsersResponse>('/user', { params });
    return response.data;
  },

  getById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/user/${id}`);
    return response.data;
  },

  create: async (data: CreateUserRequest): Promise<User> => {
    const response = await apiClient.post<User>('/user', data);
    return response.data;
  },

  update: async (id: string, data: UpdateUserRequest): Promise<User> => {
    const response = await apiClient.put<User>(`/user/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<{ message: string }> => {
    const response = await apiClient.delete<{ message: string }>(`/user/${id}`);
    return response.data;
  },
};
