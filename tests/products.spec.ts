import { test, expect } from "@playwright/test";
import { ProductClient } from "../src/clients/ProductClient";
import { ProductListResponse } from "../src/types/api";

test.describe("Products Endpoint", () => {
  let productClient: ProductClient;

  test.beforeEach(async ({ request }) => {
    productClient = new ProductClient(request);
  });

  test("Should search a product by name", async () => {
    const response = await productClient.getProductByName("Ming-Style");
    expect(response.status()).toBe(200);

    const responseBody = (await response.json()) as ProductListResponse;
    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);

    const firstProduct = responseBody[0];
    expect(firstProduct?.name).toContain("Ming-Style");
    expect(typeof firstProduct?.price).toBe("number");
  });
});
