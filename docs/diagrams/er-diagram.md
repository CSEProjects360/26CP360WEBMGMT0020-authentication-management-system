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
