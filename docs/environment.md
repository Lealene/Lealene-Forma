# Environment Variables

This document describes the environment variables required to run the Forma project.

The project uses separate environment files for the web application and the CMS.

---

# Web Application

Location:

```text
apps/web/.env.local
```

Example:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

## Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_STRAPI_URL` | URL of the Strapi CMS API used by the frontend | Yes |

---

# CMS

Location:

```text
apps/cms/.env
```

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

---

## Server Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `HOST` | Host address used by the Strapi server | Yes |
| `PORT` | Port where Strapi runs | Yes |

---

## Database Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_CLIENT` | Database driver | Yes |
| `DATABASE_HOST` | PostgreSQL host | Yes |
| `DATABASE_PORT` | PostgreSQL port | Yes |
| `DATABASE_NAME` | Database name | Yes |
| `DATABASE_USERNAME` | Database username | Yes |
| `DATABASE_PASSWORD` | Database password | Yes |

---

## Security Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `APP_KEYS` | Application encryption keys | Yes |
| `API_TOKEN_SALT` | Salt used for API tokens | Yes |
| `ADMIN_JWT_SECRET` | Secret for administrator authentication | Yes |
| `JWT_SECRET` | Secret for JSON Web Tokens | Yes |

---

# Security Notes

- Never commit `.env` files to version control.
- Store production secrets securely.
- Use different secrets for development and production.
- Keep credentials private.

---

# Development vs Production

Development typically uses:

```text
localhost
Docker
Local PostgreSQL
```

Production typically uses:

```text
Cloud database
Production environment variables
HTTPS
```