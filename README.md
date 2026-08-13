# QA_MaisonLumiere_API_Automation

API test automation for the Maison Lumière application, built with **Playwright** and **TypeScript** and Client Pattern.

This suite organizes API calls into client classes (`src/clients`) and keeps configuration in `src/config/config.ts`. Tests focus on behavior and assertions instead of HTTP plumbing.

> The API service under test must be available at the URL configured in `.env` before running tests.

## IMPORTANT — This Project Uses TWO Separate Repositories

**You must clone BOTH repos. They are NOT the same project.** One is the
application being tested; the other is this test suite. The tests will not run
unless both are set up.

| #     | Repository                                                                                  | What it is                                                    | You must...                           |
| ----- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------- |
| **1** | **[konradgroup/QA_MaisonLumiere_API](https://github.com/konradgroup/QA_MaisonLumiere_API)** | **The API UNDER TEST**                                        | Clone it **and serve it**             |
| **2** | **THIS repository** (`Maison_Lumiere_API_Automation`)                                       | **The API automation / test suite** (Playwright + TypeScript) | Clone it, install deps, run the tests |

> ### The two are different things
>
> - **Repo 1 = the target.** It is a _separate_ codebase. The tests do nothing
>   without it running — there would be no API to make requests.
> - **Repo 2 = the tests.** This is where you are now.
>
> **Order matters:** get **Repo 1** cloned and running on `http://127.0.0.1:8000`
> first, then set up **Repo 2** and point `BASE_URL` in `.env` at it.

---

## Tech Stack

| Layer              | Tool                  | Purpose                                                     |
| ------------------ | --------------------- | ----------------------------------------------------------- |
| Language           | **TypeScript**        | Implements tests and API clients                            |
| Test runner        | **Playwright Test**   | Runs tests, fixtures, and assertions                        |
| Dependency manager | **npm**               | Package management                                          |
| Config             | **dotenv**            | Loads environment variables from `.env`                     |
| API contract       | **Swagger / OpenAPI** | Defines the canonical API schema and generates typed models |

---

## Swagger-Driven API Contract

This project now uses the API schema exposed by the backend as the source of truth for request/response types.

- The backend exposes an OpenAPI document at `http://127.0.0.1:8000/openapi.json`.
- `openapi-typescript` generates the TypeScript contract in `src/types/swagger.ts`.
- `src/types/api.ts` maps the generated Swagger schema to reusable aliases used by the clients and tests.
- The client classes consume typed payloads such as `LoginRequest`, `CreateUserRequest`, and `ProductListResponse` instead of ad hoc inline objects.

### Regenerate Swagger types

```bash
npm run swagger:update
```

This command keep the generated file in sync with the backend API contract before updating or extending the tests.

---

## Project Structure

```
QA_MaisonLumiere_API_Automation/
├── src/
│   ├── clients/          # Client classes for HTTP calls (AuthClient, ProductClient)
│   ├── config/           # Loads .env and exports configuration values
│   └── types/            # Swagger-generated schema + reusable API aliases
│       ├── swagger.ts    # Generated OpenAPI TypeScript contract
│       └── api.ts        # Strongly typed aliases used by tests and clients
├── tests/                # Playwright test files (auth.spec.ts, products.spec.ts)
├── playwright.config.ts  # Playwright configuration
├── package.json          # Scripts and dependencies
├── tsconfig.json         # TypeScript configuration
├── .env                  # Local environment variables (not committed)
└── README.md             # Project documentation
```

**How everything fits together:**

- `tests/*.spec.ts` uses Playwright fixtures.
- Tests create instances of clients from `src/clients`.
- Clients use typed payloads coming from `src/types/api.ts`.
- `src/config/config.ts` reads `BASE_URL`, credentials, and timeout settings.
- `src/types/swagger.ts` is generated from the backend OpenAPI document and acts as the API contract.
- `playwright.config.ts` uses `config.baseUrl` as the `baseURL` for requests.

---

## Installation

### Requirements

- Node.js 16+ and npm.
- The API service must be running and reachable from `BASE_URL`.

### Steps

```bash
npm install
npx playwright install
```

---

## Configuration

Create a `.env` file in the project root with your local values:

```dotenv
BASE_URL=http://127.0.0.1:8000
ADMIN_EMAIL=value
ADMIN_PASSWORD=value
CUSTOMER_EMAIL=value
CUSTOMER_PASSWORD=value
API_TIMEOUT=30000
```

- `BASE_URL`: base URL of the API under test.
- `ADMIN_EMAIL` / `ADMIN_PASSWORD`: credentials used in `auth.spec.ts`
- `CUSTOMER_EMAIL` / `CUSTOMER_PASSWORD`: optional example values.
- `API_TIMEOUT`: timeout in milliseconds.

---

## Running Tests

```bash
npm test
```

Run specific tests:

```bash
npm run test:auth
npm run test:products
```

Open the HTML report generated by Playwright:

```bash
npm run test:report
```

---

## Important Details

- `src/config/config.ts` loads environment variables with `dotenv.config()`.
- `playwright.config.ts` adds `Accept: application/json` and `Content-Type: application/json` headers to every request.
- API routes in the clients use `config.baseUrl`.

---

## Developing New Clients

1. Create the client class in `src/clients/`.
2. Accept `APIRequestContext` in the constructor.
3. Implement `get`, `post`, etc. methods using `config.baseUrl`.
4. Add tests in `tests/`.

---

## Tips

- Start the API before running tests.
- Use valid credentials in `.env` for authentication tests.
- Increase `API_TIMEOUT` if the API is slow.
- `npm test` runs `playwright test` directly.

---

## Contributing

- Create a new branch.
- Add tests for any changes.
- Keep tests isolated and follow the existing style.
