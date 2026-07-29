# SCJC Digital Campus

Sri Chaitanya Junior College, Korutla public website and role-based digital campus. The repository is a modular monolith: React/Vite serves the experience and a Spring Boot API owns authentication and persisted data.

## Architecture

- `src/` — React 19, Vite, React Router, Framer Motion and Recharts frontend
- `backend/` — Java 21, Spring Boot 3.4, Spring Security, JPA, Flyway and OpenAPI
- `backend/src/main/java/com/scjc/korutla/` — feature packages (`auth`, `user`, `academic`, `admission`, `publicapi`)
- `backend/src/main/resources/db/migration/` — versioned schema migrations

The current backend foundation implements database-backed opaque access/refresh sessions, public programs/content, and persisted admission enquiries. Remaining ERP modules retain clearly labelled frontend demonstration data until their APIs are implemented.

## Local development

Requirements: Node.js, Java 21 or newer. Maven is downloaded by the included wrapper.

```powershell
# Terminal 1
cd backend
$env:SCJC_DEMO_PASSWORD="choose-a-local-password"
.\mvnw.cmd spring-boot:run

# Terminal 2, repository root
npm install
npm run dev -- --host 127.0.0.1 --port 5192
```

- Frontend: `http://127.0.0.1:5192`
- API: `http://127.0.0.1:8080/api`
- Health: `http://127.0.0.1:8080/actuator/health`
- Swagger UI (development): `http://127.0.0.1:8080/swagger-ui.html`
- H2 data: `backend/data/scjc-dev.mv.db`

Vite proxies `/api` to port 8080. Copy `.env.example` only when an explicit absolute API URL is preferred.

## Development accounts

Accounts are created only in the `dev` profile and only when `SCJC_DEMO_PASSWORD` is supplied. No password is stored in source; BCrypt strength 12 hashes are stored in H2.

- `student@scjc.local`
- `parent@scjc.local`
- `faculty@scjc.local`
- `admin@scjc.local`

## MySQL production profile

Create a least-privilege MySQL database/user, then configure `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `SCJC_CORS_ORIGINS`, and `SPRING_PROFILES_ACTIVE=prod` using the deployment secret manager. See `backend/.env.example`. Production uses `ddl-auto: validate`, Flyway migrations, restricted CORS, and disables Swagger UI. Never commit a populated `.env`.

## Verification

```powershell
cd backend
.\mvnw.cmd clean test
.\mvnw.cmd clean package

cd ..
npm run lint
npm run build
```

## Security and known integrations

Frontend roles are never trusted by the API. Protected route families require server-derived authorities. Access tokens expire after 15 minutes; refresh sessions expire after seven days and are revoked on logout. Production still requires TLS, managed secrets, rate limiting at the edge, backup/restore procedures, and implementation/testing of ownership rules for the remaining student, parent, faculty, fees, attendance, examination, CMS, file, and notification modules.
