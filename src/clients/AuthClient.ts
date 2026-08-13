import { APIRequestContext, APIResponse } from "@playwright/test";
import { config } from "../config/config";
import type { CreateUserRequest, LoginRequest } from "../types/api";

export class AuthClient {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async login(payload: LoginRequest): Promise<APIResponse> {
    return this.request.post(`${config.baseUrl}/auth/login`, {
      data: payload,
    });
  }

  async register(payload: CreateUserRequest): Promise<APIResponse> {
    return this.request.post(`${config.baseUrl}/auth/register`, {
      data: payload,
    });
  }

  async getCurrentUser(token: string): Promise<APIResponse> {
    return this.request.get(`${config.baseUrl}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
