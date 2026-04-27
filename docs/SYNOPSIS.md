# Synopsis

## Project Title

Authentication Management System

## Project Category

Management

## Synopsis

Authentication Management System is a web-based management system designed to help users manage Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the authentication domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Authorize Access: Authorize Access for authentication system with clear steps, ownership, and audit-ready status updates.
- Log Incident: Log Incident for authentication system with clear steps, ownership, and audit-ready status updates.
- Review Security Audit: Review Security Audit for authentication system with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Authentication Identities
- Authentication Access Requests
- Authentication Devices
- Authentication Incidents
- Authentication Audit Logs
- Authorize Access
- Log Incident
- Review Security Audit
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: NestJS
- Database: SQLite
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Authentication Identities: Authentication Identity Code, Authentication Identity Name, Authentication Category, Security & Access Management Owner, Authentication Identity Status, Authentication Identity Code, Authentication Access Level, Authentication Department
- Authentication Access Requests: Authentication AccessRequest Code, Authentication AccessRequest Name, Authentication Category, Security & Access Management Owner, Authentication AccessRequest Status, Authentication Request Number, Authentication Requested Area, Authentication Approval Status
- Authentication Devices: Authentication Device Code, Authentication Device Name, Authentication Category, Security & Access Management Owner, Authentication Device Status, Authentication Device Code, Authentication Device Type, Authentication Location
- Authentication Incidents: Authentication Incident Code, Authentication Incident Name, Authentication Category, Security & Access Management Owner, Authentication Incident Status, Authentication Incident Number, Authentication Severity, Authentication Reported Date
- Authentication Audit Logs: Authentication AuditLog Code, Authentication AuditLog Name, Authentication Category, Security & Access Management Owner, Authentication AuditLog Status, Authentication Audit Number, Authentication Event Type, Authentication Risk Level

## Domain Workflows

- Authorize Access: Open Request -> Verify Identity -> Assign Permission -> Approve Access
- Log Incident: Capture Incident -> Assign Severity -> Notify Officer -> Start Investigation
- Review Security Audit: Open Audit Log -> Check Risk -> Add Action -> Close Review

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
