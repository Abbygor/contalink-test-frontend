# Contalink Test - Frontend

React frontend for invoice consultation. Allows users to query invoices by date range and view the results in a table.

## Requirements

- **Node.js 20.19+ or 22.12+**
- A running instance of the backend API (see [contalink-test-backend](https://github.com/Abbygor/contalink-test-backend))

## Quick Start

1. Clone the repository:
```bash
   git clone https://github.com/Abbygor/contalink-test-frontend.git
   cd contalink-test-frontend
```

2. Create your `.env` file from the example:
```bash
   cp .env.example .env
```

3. Edit `.env` and set the backend URL (default: `http://localhost:8000`).

4. Install dependencies:
```bash
   npm install
```

5. Start the development server:
```bash
   npm run dev
```

The app will be available at `http://localhost:5173`.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | Required |

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint

## Project Structure