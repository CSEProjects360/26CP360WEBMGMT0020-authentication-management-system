window.PROJECT_CONFIG = {
  "projectName": "authentication-management-system",
  "displayName": "Authentication System",
  "shortDescription": "Authentication System for security & access management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready authentication system generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Security Admin",
    "Access Manager",
    "Compliance Officer",
    "System Auditor"
  ],
  "useCases": [
    "Manage authentication identities for Authentication System",
    "Track authentication access requests and operational ownership",
    "Run authorize access workflow",
    "Generate authentication reports and audit history"
  ],
  "projectCategory": "security",
  "projectCategoryName": "Cyber Security Project",
  "category": "Management",
  "layoutVariant": "split-console",
  "visualIdentity": {
    "icon": "ShieldCheck",
    "heroTitle": "Authentication System Workspace",
    "heroSubtitle": "Authentication System workspace for authentication identities, authentication access requests, authentication devices, authentication incidents, guided workflows, reports, and audit history.",
    "vectorTitle": "Authentication System vector dashboard",
    "vectorMotifs": [
      "Authentication Identities",
      "Authentication Access Requests",
      "Authentication Devices",
      "Authentication Incidents",
      "Authentication Audit Logs"
    ],
    "badge": "Security Major Project",
    "vectorStyle": "security-access-workflow"
  },
  "sidebarGroups": [
    {
      "group": "Access Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Shield",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Authentication Identities",
          "icon": "IdCard",
          "route": "/authentication-identities",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Authentication Access Requests",
          "icon": "KeyRound",
          "route": "/authentication-access-requests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Authentication Devices",
          "icon": "ScanLine",
          "route": "/authentication-devices",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Authentication Incidents",
          "icon": "TriangleAlert",
          "route": "/authentication-incidents",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Authentication Audit Logs",
          "icon": "History",
          "route": "/authentication-audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Authorize Access",
          "icon": "Siren",
          "route": "/authentication-workflows/authorize-access",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Log Incident",
          "icon": "Siren",
          "route": "/authentication-workflows/log-incident",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Review Security Audit",
          "icon": "Siren",
          "route": "/authentication-workflows/review-security-audit",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ShieldAlert",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AuthenticationIdentity",
      "plural": "Authentication Identities",
      "route": "/authentication-identities",
      "icon": "IdCard",
      "fields": [
        {
          "name": "identityCode",
          "label": "Authentication Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication Identity Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication Identity Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "identityCode",
          "label": "Authentication Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accessLevel",
          "label": "Authentication Access Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Authentication Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authentication Identities",
        "createAction": "Add Authentication Identity",
        "intro": "Authentication System uses authentication identities to handle authentication operations with domain-specific tracking.",
        "searchPlaceholder": "Search authentication identities by code, name, category, owner, or status...",
        "emptyState": "No authentication identities have been added yet.",
        "successMessage": "Authentication Identity saved successfully.",
        "validationMessage": "Please enter valid authentication identities details."
      },
      "seed": [
        {
          "identityCode": "AI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authentication Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "accessLevel": 14,
          "department": "Authentication Operations",
          "title": "Authentication Incident Alert"
        },
        {
          "identityCode": "AI-2026-0002",
          "name": "Diya Patel",
          "category": "Authentication Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "accessLevel": 21,
          "department": "Authentication Service",
          "title": "Authentication Audit Log Review"
        },
        {
          "identityCode": "AI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authentication Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "accessLevel": 28,
          "department": "Authentication Review",
          "title": "Authentication Threat Signal"
        },
        {
          "identityCode": "AI-2026-0004",
          "name": "Ananya Rao",
          "category": "Authentication Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "accessLevel": 35,
          "department": "Authentication Support",
          "title": "Authentication Access Request"
        },
        {
          "identityCode": "AI-2026-0005",
          "name": "Kabir Singh",
          "category": "Authentication Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "accessLevel": 42,
          "department": "Authentication Operations",
          "title": "Authentication Incident Alert"
        },
        {
          "identityCode": "AI-2026-0006",
          "name": "Isha Nair",
          "category": "Authentication Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "accessLevel": 49,
          "department": "Authentication Service",
          "title": "Authentication Audit Log Review"
        },
        {
          "identityCode": "AI-2026-0007",
          "name": "Arjun Verma",
          "category": "Authentication Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "accessLevel": 56,
          "department": "Authentication Review",
          "title": "Authentication Threat Signal"
        },
        {
          "identityCode": "AI-2026-0008",
          "name": "Meera Iyer",
          "category": "Authentication Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "accessLevel": 63,
          "department": "Authentication Support",
          "title": "Authentication Access Request"
        },
        {
          "identityCode": "AI-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Authentication Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "accessLevel": 70,
          "department": "Authentication Operations",
          "title": "Authentication Incident Alert"
        },
        {
          "identityCode": "AI-2026-0010",
          "name": "Sara Khan",
          "category": "Authentication Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "accessLevel": 77,
          "department": "Authentication Service",
          "title": "Authentication Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthenticationAccessRequest",
      "plural": "Authentication Access Requests",
      "route": "/authentication-access-requests",
      "icon": "KeyRound",
      "fields": [
        {
          "name": "accessRequestCode",
          "label": "Authentication AccessRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication AccessRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication AccessRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "requestNo",
          "label": "Authentication Request Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "requestedArea",
          "label": "Authentication Requested Area",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "approvalStatus",
          "label": "Authentication Approval Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authentication Access Requests",
        "createAction": "Manage Authentication AccessRequest",
        "intro": "Authentication System uses authentication access requests to handle authentication operations with domain-specific tracking.",
        "searchPlaceholder": "Search authentication access requests by code, name, category, owner, or status...",
        "emptyState": "No authentication access requests have been added yet.",
        "successMessage": "Authentication Access Request saved successfully.",
        "validationMessage": "Please enter valid authentication access requests details."
      },
      "seed": [
        {
          "accessRequestCode": "AAR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authentication Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "requestNo": "AAR-2026-0001",
          "requestedArea": "Pune",
          "approvalStatus": "Active",
          "title": "Authentication Incident Alert"
        },
        {
          "accessRequestCode": "AAR-2026-0002",
          "name": "Diya Patel",
          "category": "Authentication Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "requestNo": "AAR-2026-0002",
          "requestedArea": "Mumbai",
          "approvalStatus": "Pending Review",
          "title": "Authentication Audit Log Review"
        },
        {
          "accessRequestCode": "AAR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authentication Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "requestNo": "AAR-2026-0003",
          "requestedArea": "Bengaluru",
          "approvalStatus": "Approved",
          "title": "Authentication Threat Signal"
        },
        {
          "accessRequestCode": "AAR-2026-0004",
          "name": "Ananya Rao",
          "category": "Authentication Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "requestNo": "AAR-2026-0004",
          "requestedArea": "Hyderabad",
          "approvalStatus": "In Progress",
          "title": "Authentication Access Request"
        },
        {
          "accessRequestCode": "AAR-2026-0005",
          "name": "Kabir Singh",
          "category": "Authentication Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "requestNo": "AAR-2026-0005",
          "requestedArea": "Ahmedabad",
          "approvalStatus": "Closed",
          "title": "Authentication Incident Alert"
        },
        {
          "accessRequestCode": "AAR-2026-0006",
          "name": "Isha Nair",
          "category": "Authentication Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "requestNo": "AAR-2026-0006",
          "requestedArea": "Jaipur",
          "approvalStatus": "Escalated",
          "title": "Authentication Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthenticationDevice",
      "plural": "Authentication Devices",
      "route": "/authentication-devices",
      "icon": "ScanLine",
      "fields": [
        {
          "name": "deviceCode",
          "label": "Authentication Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication Device Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication Device Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "deviceCode",
          "label": "Authentication Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "deviceType",
          "label": "Authentication Device Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "location",
          "label": "Authentication Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authentication Devices",
        "createAction": "Manage Authentication Device",
        "intro": "Authentication System uses authentication devices to handle authentication operations with domain-specific tracking.",
        "searchPlaceholder": "Search authentication devices by code, name, category, owner, or status...",
        "emptyState": "No authentication devices have been added yet.",
        "successMessage": "Authentication Device saved successfully.",
        "validationMessage": "Please enter valid authentication devices details."
      },
      "seed": [
        {
          "deviceCode": "AD-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authentication Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "deviceType": "Authentication Operations",
          "location": "Pune",
          "title": "Authentication Incident Alert"
        },
        {
          "deviceCode": "AD-2026-0002",
          "name": "Diya Patel",
          "category": "Authentication Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "deviceType": "Authentication Service",
          "location": "Mumbai",
          "title": "Authentication Audit Log Review"
        },
        {
          "deviceCode": "AD-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authentication Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "deviceType": "Authentication Review",
          "location": "Bengaluru",
          "title": "Authentication Threat Signal"
        },
        {
          "deviceCode": "AD-2026-0004",
          "name": "Ananya Rao",
          "category": "Authentication Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "deviceType": "Authentication Support",
          "location": "Hyderabad",
          "title": "Authentication Access Request"
        },
        {
          "deviceCode": "AD-2026-0005",
          "name": "Kabir Singh",
          "category": "Authentication Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "deviceType": "Authentication Operations",
          "location": "Ahmedabad",
          "title": "Authentication Incident Alert"
        },
        {
          "deviceCode": "AD-2026-0006",
          "name": "Isha Nair",
          "category": "Authentication Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "deviceType": "Authentication Service",
          "location": "Jaipur",
          "title": "Authentication Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthenticationIncident",
      "plural": "Authentication Incidents",
      "route": "/authentication-incidents",
      "icon": "TriangleAlert",
      "fields": [
        {
          "name": "incidentCode",
          "label": "Authentication Incident Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication Incident Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication Incident Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "incidentNo",
          "label": "Authentication Incident Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "severity",
          "label": "Authentication Severity",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportedDate",
          "label": "Authentication Reported Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authentication Incidents",
        "createAction": "Manage Authentication Incident",
        "intro": "Authentication System uses authentication incidents to handle authentication operations with domain-specific tracking.",
        "searchPlaceholder": "Search authentication incidents by code, name, category, owner, or status...",
        "emptyState": "No authentication incidents have been added yet.",
        "successMessage": "Authentication Incident saved successfully.",
        "validationMessage": "Please enter valid authentication incidents details."
      },
      "seed": [
        {
          "incidentCode": "AI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authentication Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "incidentNo": "AI-2026-0001",
          "severity": "High",
          "reportedDate": "2026-05-01",
          "title": "Authentication Incident Alert"
        },
        {
          "incidentCode": "AI-2026-0002",
          "name": "Diya Patel",
          "category": "Authentication Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "incidentNo": "AI-2026-0002",
          "severity": "Medium",
          "reportedDate": "2026-05-02",
          "title": "Authentication Audit Log Review"
        },
        {
          "incidentCode": "AI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authentication Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "incidentNo": "AI-2026-0003",
          "severity": "Low",
          "reportedDate": "2026-05-03",
          "title": "Authentication Threat Signal"
        },
        {
          "incidentCode": "AI-2026-0004",
          "name": "Ananya Rao",
          "category": "Authentication Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "incidentNo": "AI-2026-0004",
          "severity": "Critical",
          "reportedDate": "2026-05-04",
          "title": "Authentication Access Request"
        },
        {
          "incidentCode": "AI-2026-0005",
          "name": "Kabir Singh",
          "category": "Authentication Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "incidentNo": "AI-2026-0005",
          "severity": "High",
          "reportedDate": "2026-05-05",
          "title": "Authentication Incident Alert"
        },
        {
          "incidentCode": "AI-2026-0006",
          "name": "Isha Nair",
          "category": "Authentication Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "incidentNo": "AI-2026-0006",
          "severity": "Medium",
          "reportedDate": "2026-05-06",
          "title": "Authentication Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthenticationAuditLog",
      "plural": "Authentication Audit Logs",
      "route": "/authentication-audit-logs",
      "icon": "History",
      "fields": [
        {
          "name": "auditLogCode",
          "label": "Authentication AuditLog Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication AuditLog Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication AuditLog Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "auditNo",
          "label": "Authentication Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "eventType",
          "label": "Authentication Event Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "riskLevel",
          "label": "Authentication Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authentication Audit Logs",
        "createAction": "Manage Authentication AuditLog",
        "intro": "Authentication System uses authentication audit logs to handle authentication operations with domain-specific tracking.",
        "searchPlaceholder": "Search authentication audit logs by code, name, category, owner, or status...",
        "emptyState": "No authentication audit logs have been added yet.",
        "successMessage": "Authentication Audit Log saved successfully.",
        "validationMessage": "Please enter valid authentication audit logs details."
      },
      "seed": [
        {
          "auditLogCode": "AAL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authentication Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "auditNo": "AAL-2026-0001",
          "eventType": "Authentication Operations",
          "riskLevel": "High",
          "title": "Authentication Incident Alert"
        },
        {
          "auditLogCode": "AAL-2026-0002",
          "name": "Diya Patel",
          "category": "Authentication Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "auditNo": "AAL-2026-0002",
          "eventType": "Authentication Service",
          "riskLevel": "Medium",
          "title": "Authentication Audit Log Review"
        },
        {
          "auditLogCode": "AAL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authentication Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "auditNo": "AAL-2026-0003",
          "eventType": "Authentication Review",
          "riskLevel": "Low",
          "title": "Authentication Threat Signal"
        },
        {
          "auditLogCode": "AAL-2026-0004",
          "name": "Ananya Rao",
          "category": "Authentication Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "auditNo": "AAL-2026-0004",
          "eventType": "Authentication Support",
          "riskLevel": "Critical",
          "title": "Authentication Access Request"
        },
        {
          "auditLogCode": "AAL-2026-0005",
          "name": "Kabir Singh",
          "category": "Authentication Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "auditNo": "AAL-2026-0005",
          "eventType": "Authentication Operations",
          "riskLevel": "High",
          "title": "Authentication Incident Alert"
        },
        {
          "auditLogCode": "AAL-2026-0006",
          "name": "Isha Nair",
          "category": "Authentication Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "auditNo": "AAL-2026-0006",
          "eventType": "Authentication Service",
          "riskLevel": "Medium",
          "title": "Authentication Audit Log Review"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "AuthorizeAccess",
      "label": "Authorize Access",
      "description": "Authorize Access for authentication system with clear steps, ownership, and audit-ready status updates.",
      "route": "/authentication-workflows/authorize-access",
      "steps": [
        "Open Request",
        "Verify Identity",
        "Assign Permission",
        "Approve Access"
      ],
      "actions": [
        "Open Request",
        "Verify Identity",
        "Assign Permission",
        "Approve Access"
      ],
      "serviceMethod": "authorizeAccess",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "LogIncident",
      "label": "Log Incident",
      "description": "Log Incident for authentication system with clear steps, ownership, and audit-ready status updates.",
      "route": "/authentication-workflows/log-incident",
      "steps": [
        "Capture Incident",
        "Assign Severity",
        "Notify Officer",
        "Start Investigation"
      ],
      "actions": [
        "Capture Incident",
        "Assign Severity",
        "Notify Officer",
        "Start Investigation"
      ],
      "serviceMethod": "logIncident",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ReviewSecurityAudit",
      "label": "Review Security Audit",
      "description": "Review Security Audit for authentication system with clear steps, ownership, and audit-ready status updates.",
      "route": "/authentication-workflows/review-security-audit",
      "steps": [
        "Open Audit Log",
        "Check Risk",
        "Add Action",
        "Close Review"
      ],
      "actions": [
        "Open Audit Log",
        "Check Risk",
        "Add Action",
        "Close Review"
      ],
      "serviceMethod": "reviewSecurityAudit",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "security-access-authentication",
    "sidebarTitle": "Authentication System for security & access management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "authentication-management-system",
    "displayName": "Authentication System",
    "domain": "security-access-authentication",
    "designTemplateId": "security-access-split-console",
    "designTemplateName": "Authentication System Split Console",
    "style": "security-access-major-project",
    "styleDescription": "Authentication System layout with security-access-workflow visuals and domain-specific controls.",
    "colors": {
      "primary": "#111827",
      "accent": "#dc2626",
      "background": "#f9fafb",
      "surface": "#ffffff",
      "muted": "#e5e7eb",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "security-access-workflow",
    "vectorFamily": "security-access-authentication",
    "illustration": {
      "title": "Authentication System visual",
      "motifs": [
        "Authentication Identities",
        "Authentication Access Requests",
        "Authentication Devices",
        "Authentication Incidents"
      ]
    },
    "sidebarVariant": "split-console",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "split-console"
    }
  },
  "dashboardTitle": "Authentication System Command Center",
  "dashboardIntro": "Authentication System shows authentication identities, authentication access requests, authentication devices, authentication incidents, workflows, alerts, and reports.",
  "workflowPanelTitle": "Authentication System Workflow Board",
  "tableSearchPlaceholder": "Search authentication identities, authentication access requests, authentication devices...",
  "emptyState": "No authentication identities found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Shield",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-identities",
      "label": "Authentication Identities",
      "icon": "IdCard",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-access-requests",
      "label": "Authentication Access Requests",
      "icon": "KeyRound",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-devices",
      "label": "Authentication Devices",
      "icon": "ScanLine",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-incidents",
      "label": "Authentication Incidents",
      "icon": "TriangleAlert",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-audit-logs",
      "label": "Authentication Audit Logs",
      "icon": "History",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-workflows/authorize-access",
      "label": "Authorize Access",
      "icon": "Siren",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-workflows/log-incident",
      "label": "Log Incident",
      "icon": "Siren",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authentication-workflows/review-security-audit",
      "label": "Review Security Audit",
      "icon": "Siren",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ShieldAlert",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AuthenticationIdentity",
      "title": "Active Identities",
      "helper": "count metric from AuthenticationIdentity",
      "sourceEntity": "AuthenticationIdentity",
      "metric": "count",
      "value": "40"
    },
    {
      "key": "domain:AuthenticationAccessRequest",
      "title": "Pending Access",
      "helper": "pendingCount metric from AuthenticationAccessRequest",
      "sourceEntity": "AuthenticationAccessRequest",
      "metric": "pendingCount",
      "value": "12"
    },
    {
      "key": "domain:AuthenticationDevice",
      "title": "Open Incidents",
      "helper": "sumValue metric from AuthenticationDevice",
      "sourceEntity": "AuthenticationDevice",
      "metric": "sumValue",
      "value": "35"
    },
    {
      "key": "domain:AuthenticationIncident",
      "title": "Audit Findings",
      "helper": "todayCount metric from AuthenticationIncident",
      "sourceEntity": "AuthenticationIncident",
      "metric": "todayCount",
      "value": "22"
    }
  ],
  "domainModules": [
    {
      "title": "Authentication Identities",
      "description": "Authentication Identities module with Authentication Identity Code, Authentication Identity Name, Authentication Category, Security & Access Management Owner.",
      "metric": "10",
      "tone": "blue"
    },
    {
      "title": "Authentication Access Requests",
      "description": "Authentication Access Requests module with Authentication AccessRequest Code, Authentication AccessRequest Name, Authentication Category, Security & Access Management Owner.",
      "metric": "21",
      "tone": "emerald"
    },
    {
      "title": "Authentication Devices",
      "description": "Authentication Devices module with Authentication Device Code, Authentication Device Name, Authentication Category, Security & Access Management Owner.",
      "metric": "20",
      "tone": "amber"
    },
    {
      "title": "Authentication Incidents",
      "description": "Authentication Incidents module with Authentication Incident Code, Authentication Incident Name, Authentication Category, Security & Access Management Owner.",
      "metric": "10",
      "tone": "rose"
    },
    {
      "title": "Authentication Audit Logs",
      "description": "Authentication Audit Logs module with Authentication AuditLog Code, Authentication AuditLog Name, Authentication Category, Security & Access Management Owner.",
      "metric": "11",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Open Request",
    "Verify Identity",
    "Assign Permission",
    "Approve Access"
  ],
  "quickActions": [
    "Authorize Access",
    "Log Incident",
    "Review Security Audit"
  ],
  "insightPanels": [
    {
      "title": "Authorize Access",
      "value": "14",
      "description": "Authorize Access for authentication system with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Log Incident",
      "value": "16",
      "description": "Log Incident for authentication system with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Review Security Audit",
      "value": "14",
      "description": "Review Security Audit for authentication system with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "identityCode",
      "label": "Authentication Identity Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Authentication Identity Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Authentication Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Security & Access Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Authentication Identity Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "identityCode",
      "label": "Authentication Identity Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "accessLevel",
      "label": "Authentication Access Level",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "department",
      "label": "Authentication Department",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    }
  ],
  "recordPage": {
    "entityName": "AuthenticationIdentity",
    "title": "Authentication Identities",
    "route": "/authentication-identities",
    "createAction": "Add Authentication Identity",
    "intro": "Authentication System uses authentication identities to handle authentication operations with domain-specific tracking.",
    "searchPlaceholder": "Search authentication identities by code, name, category, owner, or status...",
    "emptyState": "No authentication identities have been added yet.",
    "fields": [
      {
        "name": "identityCode",
        "label": "Authentication Identity Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Authentication Identity Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Authentication Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Security & Access Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Authentication Identity Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "identityCode",
        "label": "Authentication Identity Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "accessLevel",
        "label": "Authentication Access Level",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Authentication Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "identityCode",
        "label": "Authentication Identity Code"
      },
      {
        "key": "name",
        "label": "Authentication Identity Name"
      },
      {
        "key": "category",
        "label": "Authentication Category"
      },
      {
        "key": "ownerName",
        "label": "Security & Access Management Owner"
      },
      {
        "key": "status",
        "label": "Authentication Identity Status"
      },
      {
        "key": "identityCode",
        "label": "Authentication Identity Code"
      },
      {
        "key": "accessLevel",
        "label": "Authentication Access Level"
      },
      {
        "key": "department",
        "label": "Authentication Department"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AuthenticationAccessRequest",
    "title": "Authentication Access Requests",
    "route": "/authentication-access-requests",
    "createAction": "Manage Authentication AccessRequest",
    "intro": "Authentication System uses authentication access requests to handle authentication operations with domain-specific tracking.",
    "searchPlaceholder": "Search authentication access requests by code, name, category, owner, or status...",
    "emptyState": "No authentication access requests have been added yet.",
    "fields": [
      {
        "name": "accessRequestCode",
        "label": "Authentication AccessRequest Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Authentication AccessRequest Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Authentication Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Security & Access Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Authentication AccessRequest Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "requestNo",
        "label": "Authentication Request Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "requestedArea",
        "label": "Authentication Requested Area",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "approvalStatus",
        "label": "Authentication Approval Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "accessRequestCode",
        "label": "Authentication AccessRequest Code"
      },
      {
        "key": "name",
        "label": "Authentication AccessRequest Name"
      },
      {
        "key": "category",
        "label": "Authentication Category"
      },
      {
        "key": "ownerName",
        "label": "Security & Access Management Owner"
      },
      {
        "key": "status",
        "label": "Authentication AccessRequest Status"
      },
      {
        "key": "requestNo",
        "label": "Authentication Request Number"
      },
      {
        "key": "requestedArea",
        "label": "Authentication Requested Area"
      },
      {
        "key": "approvalStatus",
        "label": "Authentication Approval Status"
      }
    ]
  },
  "entityPages": {
    "AuthenticationIdentity": {
      "entityName": "AuthenticationIdentity",
      "title": "Authentication Identities",
      "route": "/authentication-identities",
      "createAction": "Add Authentication Identity",
      "intro": "Authentication System uses authentication identities to handle authentication operations with domain-specific tracking.",
      "searchPlaceholder": "Search authentication identities by code, name, category, owner, or status...",
      "emptyState": "No authentication identities have been added yet.",
      "fields": [
        {
          "name": "identityCode",
          "label": "Authentication Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication Identity Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication Identity Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "identityCode",
          "label": "Authentication Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accessLevel",
          "label": "Authentication Access Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Authentication Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "identityCode",
          "label": "Authentication Identity Code"
        },
        {
          "key": "name",
          "label": "Authentication Identity Name"
        },
        {
          "key": "category",
          "label": "Authentication Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authentication Identity Status"
        },
        {
          "key": "identityCode",
          "label": "Authentication Identity Code"
        },
        {
          "key": "accessLevel",
          "label": "Authentication Access Level"
        },
        {
          "key": "department",
          "label": "Authentication Department"
        }
      ]
    },
    "AuthenticationAccessRequest": {
      "entityName": "AuthenticationAccessRequest",
      "title": "Authentication Access Requests",
      "route": "/authentication-access-requests",
      "createAction": "Manage Authentication AccessRequest",
      "intro": "Authentication System uses authentication access requests to handle authentication operations with domain-specific tracking.",
      "searchPlaceholder": "Search authentication access requests by code, name, category, owner, or status...",
      "emptyState": "No authentication access requests have been added yet.",
      "fields": [
        {
          "name": "accessRequestCode",
          "label": "Authentication AccessRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication AccessRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication AccessRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "requestNo",
          "label": "Authentication Request Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "requestedArea",
          "label": "Authentication Requested Area",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "approvalStatus",
          "label": "Authentication Approval Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "accessRequestCode",
          "label": "Authentication AccessRequest Code"
        },
        {
          "key": "name",
          "label": "Authentication AccessRequest Name"
        },
        {
          "key": "category",
          "label": "Authentication Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authentication AccessRequest Status"
        },
        {
          "key": "requestNo",
          "label": "Authentication Request Number"
        },
        {
          "key": "requestedArea",
          "label": "Authentication Requested Area"
        },
        {
          "key": "approvalStatus",
          "label": "Authentication Approval Status"
        }
      ]
    },
    "AuthenticationDevice": {
      "entityName": "AuthenticationDevice",
      "title": "Authentication Devices",
      "route": "/authentication-devices",
      "createAction": "Manage Authentication Device",
      "intro": "Authentication System uses authentication devices to handle authentication operations with domain-specific tracking.",
      "searchPlaceholder": "Search authentication devices by code, name, category, owner, or status...",
      "emptyState": "No authentication devices have been added yet.",
      "fields": [
        {
          "name": "deviceCode",
          "label": "Authentication Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication Device Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication Device Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "deviceCode",
          "label": "Authentication Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "deviceType",
          "label": "Authentication Device Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "location",
          "label": "Authentication Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "deviceCode",
          "label": "Authentication Device Code"
        },
        {
          "key": "name",
          "label": "Authentication Device Name"
        },
        {
          "key": "category",
          "label": "Authentication Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authentication Device Status"
        },
        {
          "key": "deviceCode",
          "label": "Authentication Device Code"
        },
        {
          "key": "deviceType",
          "label": "Authentication Device Type"
        },
        {
          "key": "location",
          "label": "Authentication Location"
        }
      ]
    },
    "AuthenticationIncident": {
      "entityName": "AuthenticationIncident",
      "title": "Authentication Incidents",
      "route": "/authentication-incidents",
      "createAction": "Manage Authentication Incident",
      "intro": "Authentication System uses authentication incidents to handle authentication operations with domain-specific tracking.",
      "searchPlaceholder": "Search authentication incidents by code, name, category, owner, or status...",
      "emptyState": "No authentication incidents have been added yet.",
      "fields": [
        {
          "name": "incidentCode",
          "label": "Authentication Incident Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication Incident Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication Incident Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "incidentNo",
          "label": "Authentication Incident Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "severity",
          "label": "Authentication Severity",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportedDate",
          "label": "Authentication Reported Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "incidentCode",
          "label": "Authentication Incident Code"
        },
        {
          "key": "name",
          "label": "Authentication Incident Name"
        },
        {
          "key": "category",
          "label": "Authentication Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authentication Incident Status"
        },
        {
          "key": "incidentNo",
          "label": "Authentication Incident Number"
        },
        {
          "key": "severity",
          "label": "Authentication Severity"
        },
        {
          "key": "reportedDate",
          "label": "Authentication Reported Date"
        }
      ]
    },
    "AuthenticationAuditLog": {
      "entityName": "AuthenticationAuditLog",
      "title": "Authentication Audit Logs",
      "route": "/authentication-audit-logs",
      "createAction": "Manage Authentication AuditLog",
      "intro": "Authentication System uses authentication audit logs to handle authentication operations with domain-specific tracking.",
      "searchPlaceholder": "Search authentication audit logs by code, name, category, owner, or status...",
      "emptyState": "No authentication audit logs have been added yet.",
      "fields": [
        {
          "name": "auditLogCode",
          "label": "Authentication AuditLog Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authentication AuditLog Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authentication Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authentication AuditLog Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "auditNo",
          "label": "Authentication Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "eventType",
          "label": "Authentication Event Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "riskLevel",
          "label": "Authentication Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "auditLogCode",
          "label": "Authentication AuditLog Code"
        },
        {
          "key": "name",
          "label": "Authentication AuditLog Name"
        },
        {
          "key": "category",
          "label": "Authentication Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authentication AuditLog Status"
        },
        {
          "key": "auditNo",
          "label": "Authentication Audit Number"
        },
        {
          "key": "eventType",
          "label": "Authentication Event Type"
        },
        {
          "key": "riskLevel",
          "label": "Authentication Risk Level"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready authentication system generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage authentication identities for Authentication System, Track authentication access requests and operational ownership, Run authorize access workflow, Generate authentication reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Authentication System domain modelling, Security & Access Management CRUD and dashboard design, Authentication workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Authentication System needs a focused system for authentication identities, authentication access requests, authentication devices, authentication incidents, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Authentication System domain modelling",
      "Security & Access Management CRUD and dashboard design",
      "Authentication workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
