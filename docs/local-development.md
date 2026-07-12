# Local Development Guide

This guide explains how to set up and run the Forma project on your local development environment.

---

## Prerequisites

Before starting, ensure the following software is installed:

- Node.js 22 or later
- pnpm 10 or later
- Docker Desktop
- Git

Verify the installations:

```bash
node -v
pnpm -v
docker -v
git --version
```

---

## Clone the Repository

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd Forma
```

---

## Install Dependencies

Install all workspace dependencies from the project root:

```bash
pnpm install
```

---

## Configure Environment Variables

### Web Application

Create the following file:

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

Configure the required database settings and application secrets.

---

## Start the Database

Start PostgreSQL using Docker:

```bash
pnpm db:up
```

Verify that the container is running:

```bash
docker ps
```

---

## Start the CMS

Run:

```bash
pnpm dev:cms
```

Open:

```text
http://localhost:1337/admin
```

---

## Start the Web Application

Open a new terminal and run:

```bash
pnpm dev:web
```

Open:

```text
http://localhost:3000
```

---

## Verify the Setup

Confirm that:

- PostgreSQL is running.
- The Strapi Admin Panel opens successfully.
- The Next.js application loads correctly.
- Products are displayed on the storefront.
- The web application can retrieve data from the CMS.

---

## Troubleshooting

### Docker is not running

Start Docker Desktop before executing:

```bash
pnpm db:up
```

---

### CMS cannot connect to the database

Check:

- Docker is running.
- PostgreSQL container is active.
- Environment variables are configured correctly.

---

### Web application cannot load products

Verify:

- The CMS is running.
- `NEXT_PUBLIC_STRAPI_URL` is correct.
- The requested content has been published in Strapi.

---

## Development Workflow

A typical development session looks like this:

```text
1. Start Docker
        ↓
2. pnpm db:up
        ↓
3. pnpm dev:cms
        ↓
4. pnpm dev:web
        ↓
5. Begin development
```