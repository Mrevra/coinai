# COINAI - Financial AI Platform

COINAI is a production-ready MVP of an AI-powered crypto portfolio manager focused on risk management and automated capital allocation.

## Architecture

* **Frontend:** Next.js (React), TailwindCSS
* **Backend:** Node.js, NestJS (Prisma ORM)
* **AI Engine:** Python (FastAPI)
* **Database & Cache:** PostgreSQL, Redis
* **Containerization:** Docker & Docker Compose

## Repository Structure

```
coinai/
├── /frontend           # Next.js web application
│   ├── /src/app        # Next.js App Router (Dashboard)
│   └── Dockerfile      # Frontend container config
├── /backend            # NestJS API layer
│   ├── /src            # Core modules (Auth, Portfolio, Market Data)
│   ├── /prisma         # Schema definitions for PostgreSQL
│   └── Dockerfile      # Backend container config
├── /ai-engine          # Python FastAPI microservice
│   ├── main.py         # Model endpoints (XGBoost/LSTM)
│   └── Dockerfile      # AI Engine container config
└── docker-compose.yml  # Root orchestration
```

## Setup Instructions

⚠️ **Prerequisites:** Docker and Docker Compose must be installed.

1. **Clone the repository and enter the root:**
   ```bash
   git clone <repo_url>
   cd coinai
   ```

2. **Configure Environment Variables:**
   - Add a `.env` file in the `/backend` directory:
     ```env
     DATABASE_URL="postgresql://admin:password@db:5432/coinai?schema=public"
     JWT_SECRET="super_secret_jwt_key_for_coinai_mvp"
     BINANCE_API_KEY="your_binance_key"
     BINANCE_SECRET="your_binance_secret"
     AES_SECRET="32_byte_secret_key_for_encryption"
     ```

3. **Deploy using Docker Compose:**
   ```bash
   docker-compose up --build -d
   ```

4. **Verify the Services:**
   - **Frontend:** http://localhost:3000
   - **Backend API:** http://localhost:4000
   - **AI Engine Docs:** http://localhost:8000/docs
   - **Postgres:** Exposed on port 5432
   - **Redis:** Exposed on port 6379

## Core Features Implemented
- **AI Decision Engine**: Basic prediction logic mapping historical prices to action signals (Buy/Sell/Hold).
- **Portfolio & Risk Management**: Prisma definitions mapping user holdings and trading actions.
- **Modern Dashboard**: Visually stunning dashboard displaying account balances and mock trading performance.

## Stopping the environment
```bash
docker-compose down
```
