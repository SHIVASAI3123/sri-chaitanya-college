# API contract

Base path: `/api`. JSON responses use:

```json
{ "success": true, "data": {}, "message": null, "timestamp": "2026-07-29T10:30:00Z" }
```

Errors contain `code`, `message`, and optional `fieldErrors`. Dates use ISO-8601. Send access tokens as `Authorization: Bearer <token>`.

Implemented endpoints:

- `POST /auth/login`
- `GET /auth/me`
- `POST /auth/refresh`
- `POST /auth/logout`
- `POST /auth/forgot-password`
- `GET /public/programs`
- `GET /public/content/home`
- `POST /public/admissions/enquiries`

Development OpenAPI: `/swagger-ui.html` and `/v3/api-docs`. Swagger UI is disabled in production.
