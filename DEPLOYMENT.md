# Deployment

## Container deployment

1. Provision MySQL 8 with encrypted storage, backups and a least-privilege application user.
2. Supply `DB_PASSWORD`, `MYSQL_ROOT_PASSWORD`, and `FRONTEND_ORIGIN` through a secret manager.
3. Run `docker compose up --build -d`.
4. Confirm `/healthz`, `/actuator/health`, Flyway logs, public content, authentication and admissions.
5. Terminate TLS at the load balancer or reverse proxy.

## Independent deployment

Build the frontend with `npm ci && npm run build`; publish `dist/` with SPA route fallback. Build the backend with `backend/mvnw clean package`; run the jar with the `prod` profile and MySQL variables from `backend/.env.example`.

Before launch, replace the canonical domain if necessary, verify management-approved content, configure DNS/TLS, establish database backups, test restore, configure monitoring and alerts, and complete the remaining ERP APIs listed in the root README.

Rollback uses the previous immutable frontend artifact and backend image. Database migrations must remain forward-compatible; never edit an applied Flyway migration.
