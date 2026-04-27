# Authentication Management System Project Report

Generated on 2026-04-27.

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


---

# Abstract

Authentication Management System is developed to simplify and digitize the daily operations of a authentication management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses NestJS to expose REST APIs documented through Swagger. SQLite stores structured data such as Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Authorize Access, Log Incident, Review Security Audit. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the authentication domain often manage Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Authentication Identities takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Authorize Access and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Authentication Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs in a structured and reliable way.


---

# Objectives

The main objective of Authentication Management System is to build a complete and easy-to-understand management system for the authentication domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs using CRUD operations.
- Store all project data in SQLite.
- Provide dashboard statistics such as Active Identities, Pending Access, Open Incidents, and Audit Findings.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using NestJS.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Authentication Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Authentication Management System.
- The system shall allow users to create, view, update, and delete Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs.
- The system shall support searching and filtering Authentication Identities.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- SQLite, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: NestJS
- Database: SQLite
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Authentication Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs statistics, insight panels, and domain workflow status.
- Authentication Identities: Manages authentication identities with authentication identity code, authentication identity name, authentication category, security & access management owner, authentication identity status, authentication identity code, authentication access level, authentication department.
- Authentication Access Requests: Manages authentication access requests with authentication accessrequest code, authentication accessrequest name, authentication category, security & access management owner, authentication accessrequest status, authentication request number, authentication requested area, authentication approval status.
- Authentication Devices: Manages authentication devices with authentication device code, authentication device name, authentication category, security & access management owner, authentication device status, authentication device code, authentication device type, authentication location.
- Authentication Incidents: Manages authentication incidents with authentication incident code, authentication incident name, authentication category, security & access management owner, authentication incident status, authentication incident number, authentication severity, authentication reported date.
- Authentication Audit Logs: Tracks important actions performed in the system.
- Authorize Access: Supports workflow steps such as Open Request, Verify Identity, Assign Permission, Approve Access.
- Log Incident: Supports workflow steps such as Capture Incident, Assign Severity, Notify Officer, Start Investigation.
- Review Security Audit: Tracks important actions performed in the system.
- Reports: Provides summary views for Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, and Authentication Audit Logs and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Active Identities
- Pending Access
- Open Incidents
- Audit Findings

## Unique Domain Features

- Authorize Access: Authorize Access for authentication system with clear steps, ownership, and audit-ready status updates.
- Log Incident: Log Incident for authentication system with clear steps, ownership, and audit-ready status updates.
- Review Security Audit: Review Security Audit for authentication system with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Authorize Access, Log Incident, Review Security Audit


---

# ER Diagram

This ER diagram describes the main database relationships for Authentication Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Authentication Identities, Authentication Access Requests, Authentication Devices, Authentication Incidents, Authentication Audit Logs. Key fields include Authentication Identities with Authentication Identity Code, Authentication Identity Name, Authentication Category, Security & Access Management Owner, Authentication Identity Status, Authentication Identity Code, Authentication Access Level, Authentication Department; Authentication Access Requests with Authentication AccessRequest Code, Authentication AccessRequest Name, Authentication Category, Security & Access Management Owner, Authentication AccessRequest Status, Authentication Request Number, Authentication Requested Area, Authentication Approval Status; Authentication Devices with Authentication Device Code, Authentication Device Name, Authentication Category, Security & Access Management Owner, Authentication Device Status, Authentication Device Code, Authentication Device Type, Authentication Location; Authentication Incidents with Authentication Incident Code, Authentication Incident Name, Authentication Category, Security & Access Management Owner, Authentication Incident Status, Authentication Incident Number, Authentication Severity, Authentication Reported Date; Authentication Audit Logs with Authentication AuditLog Code, Authentication AuditLog Name, Authentication Category, Security & Access Management Owner, Authentication AuditLog Status, Authentication Audit Number, Authentication Event Type, Authentication Risk Level.

## Entity Field Summary

- Authentication Identities: Authentication Identity Code, Authentication Identity Name, Authentication Category, Security & Access Management Owner, Authentication Identity Status, Authentication Identity Code, Authentication Access Level, Authentication Department
- Authentication Access Requests: Authentication AccessRequest Code, Authentication AccessRequest Name, Authentication Category, Security & Access Management Owner, Authentication AccessRequest Status, Authentication Request Number, Authentication Requested Area, Authentication Approval Status
- Authentication Devices: Authentication Device Code, Authentication Device Name, Authentication Category, Security & Access Management Owner, Authentication Device Status, Authentication Device Code, Authentication Device Type, Authentication Location
- Authentication Incidents: Authentication Incident Code, Authentication Incident Name, Authentication Category, Security & Access Management Owner, Authentication Incident Status, Authentication Incident Number, Authentication Severity, Authentication Reported Date
- Authentication Audit Logs: Authentication AuditLog Code, Authentication AuditLog Name, Authentication Category, Security & Access Management Owner, Authentication AuditLog Status, Authentication Audit Number, Authentication Event Type, Authentication Risk Level


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Authentication Identities]
  ManageWorkflow[Run Authorize Access]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as SQLite

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Authentication Identities
  UI->>API: POST /api/domain/AuthenticationIdentity
  API->>DB: Save AuthenticationIdentity
  API-->>UI: Created response
```


---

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


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Active Identities, Pending Access, Open Incidents, and Audit Findings are shown |
| TC-004 | Create AuthenticationIdentity | Open Authentication Identities page and submit valid form | New AuthenticationIdentity entry is created |
| TC-005 | Edit record | Update an existing Authentication Identities item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Authentication Identities | Search by domain fields | Matching Authentication Identities are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Authorize Access, Log Incident, Review Security Audit.


---

# Future Scope

Authentication Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for SQLite.
- Add approval workflows for important Authorize Access actions.

## Domain-Specific Enhancements

- Authorize Access: Authorize Access for authentication system with clear steps, ownership, and audit-ready status updates.
- Log Incident: Log Incident for authentication system with clear steps, ownership, and audit-ready status updates.
- Review Security Audit: Review Security Audit for authentication system with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Authentication Management System provides a complete full-stack management project for the authentication domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Authentication Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

