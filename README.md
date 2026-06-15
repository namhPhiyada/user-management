# User Management - Full Stack Application

A production-ready full stack application for user management built with **NestJS**, **React**, **TypeORM**, and **PostgreSQL**.

## Tech Stack

### Backend
- NestJS (TypeScript)
- TypeORM
- PostgreSQL
- Swagger (API Documentation)
- Class Validator / Class Transformer

### Frontend
- React 18 (TypeScript)
- Vite
- Material UI + MUI DataGrid
- Axios

## Project Structure

```
user-management/
├── backend/
│   ├── migrations/              # TypeORM migrations
│   ├── src/
│   │   ├── common/filters/     # Global exception filter
│   │   ├── config/             # Data source config
│   │   ├── modules/user/
│   │   │   ├── application/    # DTOs & Services
│   │   │   ├── domain/         # Entities & Repository interfaces
│   │   │   ├── infrastructure/ # Repository implementations
│   │   │   └── presentation/   # Controllers
│   │   └── tests/unit/         # Unit tests
│   ├── Dockerfile
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/               # Axios client & API functions
│   │   ├── components/        # Reusable dialog components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── pages/             # Page components
│   │   └── types/             # TypeScript interfaces
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── schema.sql
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 16+ (or Docker)
- npm

### Option 1: Docker (Recommended)

```bash
docker-compose up --build
```

This starts:
- PostgreSQL on port 5432
- Backend API on port 3000
- Frontend on port 80

### Option 2: Local Development

#### 1. Start PostgreSQL

```bash
# Using Docker for DB only
docker-compose up postgres -d
```

#### 2. Backend Setup

```bash
cd backend
npm install
npm run start:dev
```

The API runs at http://localhost:3000  
Swagger docs at http://localhost:3000/api/docs

#### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at http://localhost:5173

## API Endpoints

| Method | Endpoint         | Description              |
|--------|-----------------|--------------------------|
| POST   | /api/user       | Create a new user        |
| GET    | /api/user/:id   | Get user by ID           |
| GET    | /api/user       | Search users (paginated) |
| PUT    | /api/user/:id   | Update user              |
| DELETE | /api/user/:id   | Soft delete user         |

### Query Parameters (Search)

| Param | Type   | Default | Description           |
|-------|--------|---------|----------------------|
| q     | string | ""      | Search by name/email |
| start | number | 0       | Pagination offset    |
| limit | number | 10      | Records per page     |

## Features

### Backend
- Clean Architecture (Domain / Application / Infrastructure / Presentation)
- Repository Pattern with interface segregation
- DTO validation with class-validator
- Global exception handler
- Swagger documentation
- Soft delete implementation
- TypeORM migrations
- Unit tests with Jest
- Environment configuration

### Frontend
- Material UI DataGrid with server-side pagination
- Search with debounce
- Create/Edit user dialog with client-side validation
- Delete confirmation dialog
- Avatar preview
- Loading states
- Error handling with snackbar notifications
- Responsive layout

## Running Tests

```bash
cd backend
npm test
```

## Environment Variables

| Variable           | Default          | Description         |
|-------------------|------------------|---------------------|
| APP_PORT          | 3000             | Backend port        |
| DB_HOST           | localhost        | Database host       |
| DB_PORT           | 5432             | Database port       |
| DB_USERNAME       | postgres         | Database user       |
| DB_PASSWORD       | postgres         | Database password   |
| DB_NAME           | user_management  | Database name       |
| SWAGGER_TITLE     | User Management API | Swagger title   |
| SWAGGER_DESCRIPTION | REST API...   | Swagger description |
| SWAGGER_VERSION   | 1.0              | Swagger version     |
