import type { components } from "./swagger";

export type RegisterRequest = components["schemas"]["RegisterRequest"];
export type CreateUserRequest = RegisterRequest;
export type LoginRequest = components["schemas"]["LoginRequest"];
export type TokenOut = components["schemas"]["TokenOut"];
export type UserOut = components["schemas"]["UserOut"];
export type ProductOut = components["schemas"]["ProductOut"];
export type ProductListResponse = ProductOut[];
