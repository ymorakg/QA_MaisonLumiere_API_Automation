import { test, expect, request, APIRequestContext } from "@playwright/test";
import { AuthClient } from "../src/clients/AuthClient";
import { TokenOut } from "../src/types/api";
import { config } from "../src/config/config";

test.describe("Auth Endpoint Tests - Admin Token", () => {
  // Run tests sequentially to reuse the same admin token generated in beforeAll.
  test.describe.configure({ mode: "default" });

  let apiContext: APIRequestContext;
  let authClient: AuthClient;
  let adminToken: string;

  test.beforeAll(async () => {
    apiContext = await request.newContext();
    authClient = new AuthClient(apiContext);

    const response = await authClient.login({
      email: config.adminEmail,
      password: config.adminPassword,
    });

    adminToken = (await response.json()).access_token;
  });

  test.beforeEach(async ({ request }) => {
    authClient = new AuthClient(request);
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test("Should get current user", async () => {
    const response = await authClient.getCurrentUser(adminToken);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.id).toBeDefined();
  });
});

test.describe("Auth Endpoint Tests - Register User", () => {
  let authClient: AuthClient;

  test.beforeEach(async ({ request }) => {
    authClient = new AuthClient(request);
  });

  test("Should register a new user", async () => {
    const randomEmail = `qa_${crypto.randomUUID().slice(0, 6)}@test.com`;
    const response = await authClient.register({
      name: "QA_Test",
      email: randomEmail,
      password: "QA_Engineer",
    });

    expect(response.status()).toBe(201);

    const responseBody = (await response.json()) as TokenOut;
    expect(responseBody.user.name).toBe("QA_Test");
    expect(responseBody.user.email).toBe(randomEmail);
    expect(responseBody.user.id).toBeDefined();
  });
});
