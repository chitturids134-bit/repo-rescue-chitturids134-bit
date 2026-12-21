# Campus Canteen

A simple campus canteen application built with Node.js.

## Requirements

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/chitturids134-bit/repo-rescue-chitturids134-bit.git
cd repo-rescue-chitturids134-bit
```

Install the dependencies:

```bash
npm install
```

## Run the Application

Start the server:

```bash
npm start
```

The application runs at:

http://localhost:3000

## Available Endpoints

- `GET /health` - Checks the server health.
- `GET /menu` - Retrieves all menu items.
- `/orders` - Handles order-related requests.

## Run Tests

Execute the test suite:

```bash
npm test
```

## Run Lint Check

Check the project configuration:

```bash
npm run lint
```

## Environment Variables

The application uses port `3000` by default.

You can change the port by setting the `PORT` environment variable.

## Project Structure

- `src/` - Application source code.
- `src/routes/` - API route handlers.
- `src/utils/` - Utility functions.
- `data/` - Menu data.
- `tests/` - Test files.
- `scripts/` - Project scripts.
