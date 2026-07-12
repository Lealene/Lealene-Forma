# Forma

A modern furniture e-commerce platform built with a monorepo architecture using **Next.js**, **Strapi**, **PostgreSQL**, **Docker**, **TypeScript**, and **pnpm Workspaces**.

---

## Project Overview

Forma is a modern furniture e-commerce platform that follows a **headless CMS architecture**. The project separates the customer-facing storefront from the content management system, making it easier to manage products and scale the application.

The repository is organized as a **pnpm workspace** and contains two applications:

- **apps/web** – A Next.js storefront where customers can browse furniture products.
- **apps/cms** – A Strapi CMS used by administrators to manage products, categories, images, and other content.

Both applications share the same repository while using PostgreSQL as the database and Docker for local development.

---

## Architecture

The project follows a headless CMS architecture.

- **Next.js** provides the customer-facing storefront.
- **Strapi** manages products, categories, and website content.
- **PostgreSQL** stores all application data.
- **Docker** runs the PostgreSQL database locally.
- **pnpm Workspaces** manage dependencies across the monorepo.

---

## Requirements

Before running the project, ensure the following software is installed:

- Node.js 22 or later
- pnpm 10 or later
- Docker Desktop
- Git

You can verify your installations with:

```bash
node -v
pnpm -v
docker -v
git --version
```

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Navigate to the project folder

```bash
cd Forma
```

### Install dependencies

Install all workspace dependencies from the repository root.

```bash
pnpm install
```

---

## Environment Variables

This project uses separate environment files for the frontend and CMS.

### Web Application

Create:

```text
apps/web/.env.local
```

Example:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

### CMS

Create:

```text
apps/cms/.env
```

Configure the required database connection and application secrets before running the CMS.

Example:

```env
HOST=0.0.0.0
PORT=1337

DATABASE_CLIENT=postgres
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_NAME=forma
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres

APP_KEYS=your-app-keys
API_TOKEN_SALT=your-api-token-salt
ADMIN_JWT_SECRET=your-admin-jwt-secret
JWT_SECRET=your-jwt-secret
```

> **Note:** Never commit real secrets or passwords to version control.

---

## Quick Start

After installing the project, follow these steps:

### 1. Start PostgreSQL

```bash
pnpm db:up
```

### 2. Start the Strapi CMS

```bash
pnpm dev:cms
```

### 3. Start the Next.js storefront

Open a new terminal.

```bash
pnpm dev:web
```

Applications will be available at:

| Application | URL |
|-------------|-----|
| Web | http://localhost:3000 |
| Strapi Admin | http://localhost:1337/admin |

---

## Running Docker

Start the PostgreSQL container:

```bash
pnpm db:up
```

Verify the container is running:

```bash
docker ps
```

Stop the PostgreSQL container:

```bash
pnpm db:down
```

---

## Starting the CMS

Run the following command from the project root:

```bash
pnpm dev:cms
```

Once the server starts, open:

```text
http://localhost:1337/admin
```

Log in using your administrator account.

If this is your first time running Strapi, create an administrator account and then add product categories and products through the Strapi Admin Panel before using the storefront.

---

## Starting the Web Application

Open another terminal window and run:

```bash
pnpm dev:web
```

Open your browser and navigate to:

```text
http://localhost:3000
```

The storefront will communicate with the Strapi CMS running on port **1337**.

---

## Folder Structure

```text
Forma/
├── apps/
│   ├── cms/                  # Strapi CMS
│   └── web/                  # Next.js storefront
├── docs/                     # Project documentation
├── .github/
│   └── workflows/            # GitHub Actions CI
├── docker-compose.yml
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

---

## Available Scripts

Run all commands from the project root.

| Command | Description |
|---------|-------------|
| `pnpm install` | Install workspace dependencies |
| `pnpm dev:web` | Start the Next.js development server |
| `pnpm dev:cms` | Start the Strapi CMS |
| `pnpm build` | Build all applications |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm db:up` | Start the PostgreSQL Docker container |
| `pnpm test` | Run the Vitest unit tests |
| `pnpm db:down` | Stop the PostgreSQL Docker container |

---

## Technologies Used

### Frontend

- Next.js
- React
- TypeScript

### Backend

- Strapi CMS
- PostgreSQL

### Testing

- Vitest

### Development Tools

- Docker
- pnpm Workspaces
- Git

---

## Future Improvements

The following improvements are planned for future development:

- Continuous Integration (GitHub Actions)
- Accessibility enhancements
- Improved loading and error states
- Security and dependency updates
- Deployment documentation
- Additional CMS validation

---

## License

This project was developed for educational purposes as part of a software development project.