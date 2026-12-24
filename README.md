# Campus Canteen

A simple campus canteen application built with Node.js. It provides API endpoints for checking server health, viewing menu items and handling orders.

## Tech Stack

- Node.js
- JavaScript
- HTTP module
- JSON

## Requirements

- Node.js 18 or later
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/chitturids134-bit/repo-rescue-chitturids134-bit.git
cd repo-rescue-chitturids134-bit
```

Install dependencies:

```bash
npm install
```

## Run the Application

```bash
npm start
```

The server runs at:

`http://localhost:3000`

You can change the port using the `PORT` environment variable.

## API Endpoints

| Method | Endpoint  | Description                 |
| ------ | --------- | --------------------------- |
| GET    | `/health` | Check server health         |
| GET    | `/menu`   | View menu items             |
| GET    | `/orders` | Access order-related routes |

## Environment Variables

Create a local `.env` file if environment settings are needed.

Refer to `.env.example` for the required variable names. Never commit real passwords or secret keys.

| Variable            | Purpose            |
| ------------------- | ------------------ |
| PORT                | Server port        |
| DB_HOST             | Database host      |
| DB_USER             | Database username  |
| DB_PASSWORD         | Database password  |
| RAZORPAY_KEY_SECRET | Payment secret key |

## Run Tests

```bash
npm test
```

## Lint Configuration Check

```bash
npm run lint
```

## Project Structure

- `src/` - Application source code.
- `src/routes/` - API route handlers.
- `src/services/` - Application services.
- `src/config/` - Configuration files.
- `src/utils/` - Utility functions.
- `data/` - Menu data.
- `tests/` - Automated tests.
- `docs/` - Project documentation.
- `scripts/` - Project scripts.
- `.github/` - GitHub pull request template.

## License

MIT
