# API Documentation

The backend exposes REST APIs for Authentication Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AuthenticationIdentity` | List Authentication Identities |
| POST | `/api/domain/AuthenticationIdentity` | Create Authentication Identities entry |
| GET | `/api/domain/AuthenticationAccessRequest` | List Authentication Access Requests |
| POST | `/api/domain/AuthenticationAccessRequest` | Create Authentication Access Requests entry |
| GET | `/api/domain/AuthenticationDevice` | List Authentication Devices |
| POST | `/api/domain/AuthenticationDevice` | Create Authentication Devices entry |
| GET | `/api/domain/AuthenticationIncident` | List Authentication Incidents |
| POST | `/api/domain/AuthenticationIncident` | Create Authentication Incidents entry |
| GET | `/api/domain/AuthenticationAuditLog` | List Authentication Audit Logs |
| POST | `/api/domain/AuthenticationAuditLog` | Create Authentication Audit Logs entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
