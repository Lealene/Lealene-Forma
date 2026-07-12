# Deployment Guide

This document describes the steps required to prepare and deploy the Forma project.

---

## Prerequisites

Before deploying the project, ensure the following requirements are met:

- Node.js 22 or later
- pnpm 10 or later
- Docker (if using Docker containers)
- PostgreSQL database
- Production environment variables

---

## Install Dependencies

Install all workspace dependencies:

```bash
pnpm install
```

---

## Configure Environment Variables

Before building the project, configure the required environment variables.

### Web Application

Create:

```text
apps/web/.env.local
```

Example:

```env
NEXT_PUBLIC_STRAPI_URL=https://your-domain.com
```

### CMS

Create:

```text
apps/cms/.env
```

Configure:

- Database connection
- Application keys
- JWT secrets
- API token salt

> Never commit production secrets to the repository.

---

## Build the Applications

From the project root, run:

```bash
pnpm build
```

This command builds all applications in the workspace.

---

## Start the Database

If PostgreSQL is hosted with Docker:

```bash
pnpm db:up
```

Otherwise, ensure your production PostgreSQL server is running and accessible.

---

## Start the Applications

### Start the CMS

```bash
pnpm dev:cms
```

### Start the Web Application

Open a new terminal:

```bash
pnpm dev:web
```

---

## Pre-Deployment Checklist

Before deploying, verify the following:

- All dependencies are installed.
- Environment variables are configured.
- PostgreSQL is running.
- The CMS connects successfully to the database.
- The web application can retrieve data from the CMS.
- The project builds without errors.

---

## Deployment Checklist

Confirm the following before going live:

- Database backups are available.
- Environment variables are configured correctly.
- Secrets are stored securely.
- Docker containers are running (if applicable).
- The application is accessible.
- Images and media load correctly.
- API requests succeed.

---

## Maintenance

Recommended maintenance tasks:

- Keep dependencies up to date.
- Monitor application logs.
- Back up the database regularly.
- Review security advisories.
- Test updates before deploying to production.

---

## Future Improvements

Future deployment enhancements may include:

- GitHub Actions CI/CD
- Automated testing
- Docker image publishing
- Cloud deployment
- Automated database migrations