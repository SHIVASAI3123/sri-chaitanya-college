# Architecture

SCJC is a modular monolith with independently deployable web and API processes.

```text
Browser / installed PWA
        │
        ├── public routes and static assets ── React + Vite
        │
        └── /api ── Spring Security ── feature services ── JPA/Flyway ── MySQL
```

The frontend never determines API authority. Spring Security derives authorities from database-backed sessions. Public offline caching explicitly excludes APIs, authentication and all role portals.

Production boundaries:

- CDN or Nginx serves immutable hashed assets and the SPA fallback.
- Spring Boot is stateless at the HTTP layer; revocable sessions are persisted.
- MySQL is the production system of record.
- Secrets and environment-specific origins are injected at runtime.
- Files, payments, outbound messages and unfinished ERP features require dedicated integrations before production use.
