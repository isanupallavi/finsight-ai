# FinSight AI

**An AI-powered personal financial intelligence platform.**

FinSight AI is a full-stack financial management application designed to help users track transactions, monitor income and expenses, and gain insights into their spending habits. The project is being developed with plans to integrate machine learning and LLM-powered financial assistance.

## Current Features

- Dashboard with financial summaries.
- Income and expense tracking.
- Create, view, update and delete transactions.
- PostgreSQL database integration.
- REST API development.
- Transaction management through a React interface.
- Income versus expenses visualisation.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| API | REST, Axios |
| Validation | Zod |
| Visualisation | Recharts |
| Version Control | Git, GitHub |

## Project Structure

```text
finsight-ai/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
│       ├── lib/
│       └── server.ts
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── data/
│       ├── pages/
│       └── services/
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/isanupallavi/finsight-ai.git
cd finsight-ai
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/finsight_db"
```

Run database migrations and generate the Prisma client:

```bash
npx prisma generate
npx prisma migrate dev
```

Start the backend:

```bash
npx tsx src/server.ts
```

Backend runs at `http://localhost:5000`.

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Roadmap

The following capabilities are planned and are not yet implemented:

- User authentication and authorization.
- Advanced financial analytics.
- CSV transaction import.
- ML-based transaction categorisation.
- Anomaly detection for unusual spending.
- Monthly expense forecasting.
- LLM-powered financial assistant.
- Python-based AI/ML microservice.
- Application deployment and automated testing.

## Project Status

Currently under active development. The core transaction management functionality and database integration are implemented.

## Author

S. Anu Pallavi

[GitHub](https://github.com/isanupallavi)