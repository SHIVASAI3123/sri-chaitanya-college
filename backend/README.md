# SCJC API

Spring Boot 3.4 modular backend targeting Java 21.

```powershell
$env:SCJC_DEMO_PASSWORD="choose-a-local-password"
.\mvnw.cmd spring-boot:run
```

The default `dev` profile uses file-backed H2. Production requires the MySQL variables in `.env.example`; secrets must come from the deployment environment. Run `.\mvnw.cmd clean verify` for migrations, security integration tests and packaging.
