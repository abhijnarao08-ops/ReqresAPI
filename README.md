# ReqRes API Testing with Playwright

Automated API tests for the [ReqRes](https://reqres.in) REST API using [Playwright](https://playwright.dev).

## Test Coverage

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users?page=2` | Returns paginated list of users |
| GET | `/api/users/2` | Returns a single user by ID |
| GET | `/api/users/999999` | Returns 404 for a non-existent user |
| POST | `/api/users` | Creates a new user and returns 201 with generated ID |
| PUT | `/api/users/2` | Updates a user and returns 200 with updatedAt timestamp |
| DELETE | `/api/users/2` | Deletes a user and returns 204 with empty body |

## Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- A ReqRes API key — get one free at [app.reqres.in](https://app.reqres.in/?next=/api-keys)

## Setup

**1. Install dependencies**
```bash
npm install
```

**2. Add your API key**

Create a `.env` file in the project root:
```
REQRES_API_KEY=your_key_here
```

## Running Tests

Run only the API tests:
```bash
npm run test:api
```

Run all tests:
```bash
npm test
```

View the HTML report after a run:
```bash
npx playwright show-report
```

## Project Structure

```
ReqresAPI/
├── tests/
│   ├── api.spec.ts       # GET, POST, PUT, DELETE API tests
│   └── example.spec.ts   # Default Playwright browser test
├── .env                  # API key (gitignored)
├── playwright.config.ts  # Playwright configuration
└── package.json
```
