import { APIRequestContext, APIResponse } from "@playwright/test";
import { config } from "../config/config";

export class ProductClient {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getProductByName(productName: string): Promise<APIResponse> {
    const query = new URLSearchParams({ search: productName }).toString();
    return await this.request.get(`${config.baseUrl}/products?${query}`);
  }
}
