# Security Audit

## Dependency Audit

A dependency audit was performed using:

```bash
pnpm audit
```

## Findings

The audit reported several vulnerabilities in transitive dependencies used by Strapi.

Examples include:

- vite
- ws
- nodemailer
- esbuild
- ajv

These packages are installed as dependencies of Strapi and are not direct project dependencies.

## Resolution

- The project is using Strapi **5.50.0**.
- Direct dependencies are up to date (`pnpm outdated` returned no outdated packages).
- Future Strapi releases should be monitored for dependency updates that address these advisories.

## Recommendation

- Keep Strapi updated.
- Run `pnpm audit` periodically.
- Avoid forcing dependency overrides that are incompatible with the current Strapi version.

## Security Best Practices

The Forma project follows these security practices:

- Secrets are stored in environment variables and are not committed to the repository.
- The CMS uses JWT authentication for administrator access.
- API tokens are protected using Strapi's API Token Salt.
- PostgreSQL credentials are configured through environment variables.
- Uploaded media is managed through the Strapi Media Library.
- Only published content is exposed to the storefront.

## Generating Secrets

Generate secure random secrets for Strapi:

```bash
openssl rand -base64 32
```

Run the command once for each secret:

- `APP_KEYS`
- `API_TOKEN_SALT`
- `ADMIN_JWT_SECRET`
- `TRANSFER_TOKEN_SALT`
- `JWT_SECRET`
- `ENCRYPTION_KEY`