# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AuthenticationIdentity {
    +identityCode
    +name
    +category
    +ownerName
    +status
    +identityCode
  }
  class AuthenticationAccessRequest {
    +accessRequestCode
    +name
    +category
    +ownerName
    +status
    +requestNo
  }
  class AuthenticationDevice {
    +deviceCode
    +name
    +category
    +ownerName
    +status
    +deviceCode
  }
  class AuthenticationIncident {
    +incidentCode
    +name
    +category
    +ownerName
    +status
    +incidentNo
  }
  class AuthenticationAuditLog {
    +auditLogCode
    +name
    +category
    +ownerName
    +status
    +auditNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AuthenticationIdentity --> AuthenticationAccessRequest
  AuthenticationIdentity --> AuthenticationDevice
  AuthenticationIdentity --> AuthenticationIncident
  AuthenticationIdentity --> AuthenticationAuditLog
  User --> AuditLog
```
