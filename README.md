# KOREVIANER — Financial Management & Billing SaaS

> A multi-tenant financial operations platform for businesses to manage customers, vendors, invoices, expenses, payments, subscriptions, refunds, accounting records, and financial reporting.

**Document type:** Product overview + REST API specification  
**API version:** `v1`  
**Base path:** `/api/v1`  
**Suggested stack:** Node.js, Express, TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Flutter, Next.js, Docker

---

## 1. Project overview

### 1.1 What is KOREVIANER?

KOREVIANER is a multi-tenant SaaS platform that helps businesses manage their day-to-day financial operations in one place. A business can create an organization workspace, invite employees, assign roles and permissions, manage customers and vendors, issue invoices, record expenses, collect payments, process refunds, manage recurring subscriptions, and review financial reports.

KOREVIANER is designed as a product that could serve agencies, consultancies, small and medium-sized businesses, and larger organizations. Each organization operates inside its own workspace. Users can only access the organizations and records they are authorized to access.

### 1.2 The problem KOREVIANER solves

Many businesses manage invoices in spreadsheets, track expenses through messages or paper receipts, and maintain payment records in separate systems. This creates problems:

- Financial information is scattered across tools.
- It is difficult to know which invoices are overdue.
- Expense approvals are slow and difficult to audit.
- Payment and refund records can become inconsistent.
- Owners lack a reliable overview of revenue, expenses, and cash flow.
- Employees may see financial information they should not access.
- Repeated manual work increases errors.

KOREVIANER centralizes these workflows and adds permissions, approval rules, audit history, and reliable financial records.

### 1.3 Product goals

1. Provide each business with a secure, isolated workspace.
2. Make invoicing and payment collection straightforward.
3. Make employee expense submission and approval traceable.
4. Support subscription-based billing for KOREVIANER customers.
5. Preserve accurate transaction and refund history.
6. Provide useful financial dashboards and reports.
7. Offer APIs that can power both a web dashboard and mobile application.
8. Build a foundation that can grow into a commercial SaaS product.

### 1.4 What KOREVIANER is not

The first release should be a financial operations product, not a replacement for every regulated banking, tax, or enterprise resource planning system. Accounting, tax calculations, payment processing, and compliance requirements vary by country. These areas must be validated with qualified accounting, legal, and payment-provider guidance before commercial use.

---

## 2. User roles and responsibilities

KOREVIANER uses role-based access control (RBAC) with permission checks. Roles are starting permission bundles; organizations may define custom roles.

| Role | Main responsibilities | Typical access |
|---|---|---|
| Platform Super Admin | Operates the KOREVIANER SaaS platform | Platform-level organizations, plans, system operations |
| Business Owner | Owns a business workspace | Organization-wide business and financial visibility |
| Finance Admin | Oversees finance operations | Invoices, expenses, payments, reports |
| Accountant | Maintains invoice and accounting records | Invoices, journal drafts, ledgers, reports |
| Billing Manager | Manages recurring billing | Subscription plans, subscriptions, billing |
| Payment Manager | Monitors collections and refunds | Payment records, reconciliation, approved refunds |
| Expense Manager | Reviews employee expenses | Expense review and approval workflows |
| Auditor | Reviews financial activity | Read-only financial records and audit logs |
| Employee | Submits work-related expenses | Own expenses, receipts, reimbursement status |
| Customer | Pays and views their invoices | Their own invoices, payments, receipts |
| Vendor | Supplies goods or services | Their own submitted bills and payment status |

**Authorization principles**

- Authenticate every protected request.
- Resolve the active organization from a trusted membership/context, not from an untrusted body field alone.
- Check both permission and record ownership/tenant scope.
- Never rely on hiding buttons in the frontend as security.
- Auditors should normally have read-only access.
- Restrict sensitive actions such as refunds, posting journal entries, changing payment settings, and exporting financial data.
- Record important actions in audit logs.

Example permission names:

```text
permissions/
├── organization/
│   ├── organization:read
│   └── organization:update
│
├── users/
│   ├── user:invite
│   └── user:read
│
├── roles/
│   └── role:manage
│
├── customers/
│   ├── customer:create
│   └── customer:read
│
├── invoices/
│   ├── invoice:create
│   ├── invoice:issue
│   └── invoice:void
│
├── payments/
│   ├── payment:create
│   └── payment:reconcile
│
├── refunds/
│   ├── refund:create
│   ├── refund:approve
│   └── refund:process
│
├── expenses/
│   ├── expense:create
│   └── expense:approve
│
├── accounting/
│   ├── accounting:journal:create
│   └── accounting:journal:post
│
├── reports/
│   └── report:read
│
└── audit-logs/
    └── audit_log:read
```

---

## 3. Main product modules

### 3.1 Authentication and account security

Registration, login, email verification, password recovery, access-token refresh, logout, and session management. Use short-lived access tokens and securely stored refresh tokens. Store password hashes, never plaintext passwords.

### 3.2 Organizations and multi-tenancy

Businesses create workspaces. Each workspace owns its customers, vendors, invoices, expenses, payments, settings, and accounting records. Users can belong to more than one organization with different roles in each.

**Tenant isolation is mandatory:** every organization-owned query must be scoped to the active organization. A user must not be able to access another tenant's record by changing an ID in the URL.

### 3.3 Users, roles, and permissions

Organization owners invite users and assign roles. Permission checks are performed in the backend. Custom roles allow a business to define its own access policies.

### 3.4 Customers and vendors

Customers receive invoices and make payments. Vendors provide goods or services and may receive payments from the business. Each record can have contact information, billing details, status, and transaction history.

### 3.5 Invoice management

Users create draft invoices, add line items, apply permitted discounts and taxes, issue invoices, send them to customers, and track payment status. Issued invoices should not be silently edited; corrections should use a controlled void, credit note, or adjustment process appropriate to the accounting policy.

### 3.6 Payments

Payments may be initiated through a payment provider or recorded as externally received payments by authorized staff. Provider webhooks are the trusted source for asynchronous online payment outcomes. Support partial payments and payment reconciliation.

### 3.7 Expense management

Employees submit expenses with categories, descriptions, amounts, dates, and receipt attachments. Configurable approval workflows route submissions to the correct managers. Approved expenses can be marked as reimbursed when payment is actually made.

### 3.8 Approvals

Approval workflows can contain one or more steps, approver roles, amount thresholds, and decision rules. Every approval, rejection, or request for changes should be recorded with actor, timestamp, and reason.

### 3.9 Refunds

Refunds are linked to original payments. The system must prevent refunds exceeding the refundable amount. Refund requests, approvals, provider processing, failures, and final outcomes must be tracked separately.

### 3.10 Subscription billing

This module bills businesses for using KOREVIANER. It supports plans, trials, recurring billing periods, upgrades, downgrades, cancellation, and subscription invoices. This is distinct from invoices that a KOREVIANER customer issues to their own customers.

### 3.11 Accounting and ledger

An optional advanced layer provides chart of accounts, journal entries, general ledger, trial balance, and financial statements. Posted entries should be immutable; corrections should use reversing entries. Every journal entry must balance:

**Total debits = Total credits.**

### 3.12 Reports and dashboards

Provide revenue, expense, profit-and-loss, cash-flow, receivables, payables, tax summaries, and operational dashboards. Reports must define their date basis, currency, and calculation rules.

### 3.13 Notifications, files, audit logs, settings, and webhooks

These supporting modules provide event notifications, secure document handling, traceability, organization configuration, incoming payment-provider webhooks, and optional outgoing webhooks for integrations.

---

## 4. Suggested technology and architecture

| Layer | Recommended technology | Responsibility |
|---|---|---|
| Mobile app | Flutter + Riverpod | Employee, owner, and customer experiences |
| Web app | Next.js + TypeScript | Organization and finance dashboards |
| Backend | Node.js + Express + TypeScript | REST API and business rules |
| ORM | Prisma | Schema, migrations, database access |
| Database | PostgreSQL | Transactional business data |
| Cache / queue | Redis + BullMQ | Caching and background jobs |
| Realtime | Socket.IO (optional) | Live notifications |
| File storage | S3-compatible object storage | Receipts and generated PDFs |
| API docs | OpenAPI / Swagger | API contract |
| Testing | Jest/Vitest + Supertest | Unit and integration tests |
| Deployment | Docker + CI/CD | Repeatable production deployment |
| Monitoring | Sentry / OpenTelemetry | Errors and observability |

Start with a **modular monolith**. Keep modules separated in code, but deploy one backend initially. Split services only when scaling or operational needs justify it.

### High-level request flow

```text
Flutter / Next.js clients
          |
          v
     Express API
          |
          v
 Authentication middleware
          |
          v
 Organization / tenant resolver
          |
          v
 Permission + validation middleware
          |
          v
 Module route -> controller -> service
          |
          v
 Prisma -> PostgreSQL
          |
          +---- Redis / BullMQ
          |
          +---- Object storage
          |
          +---- Payment provider
```

### Suggested backend folder structure

```text
KOREVIANER/
├── src/
│   ├── app/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   └── app.ts
│   │
│   ├── config/
│   │   ├── env.ts
│   │   └── index.ts
│   │
│   ├── db/
│   │   └── prisma.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── organizations/
│   │   ├── roles/
│   │   ├── permissions/
│   │   ├── customers/
│   │   ├── vendors/
│   │   ├── invoices/
│   │   ├── payments/
│   │   ├── expenses/
│   │   ├── approvals/
│   │   ├── refunds/
│   │   ├── subscriptions/
│   │   ├── subscription-plans/
│   │   ├── billing/
│   │   ├── accounting/
│   │   ├── reports/
│   │   ├── dashboard/
│   │   ├── notifications/
│   │   ├── files/
│   │   ├── audit-logs/
│   │   ├── settings/
│   │   └── webhooks/
│   │
│   ├── jobs/
│   ├── utils/
│   ├── types/
│   └── server.ts
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── tests/
│   ├── unit/
│   └── integration/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── LICENSE
```

---

## 5. API conventions

### 5.1 Base URL

```text
/api/v1
```

Example local base URL:

```text
http://localhost:5000/api/v1
```

### 5.2 Authentication headers

Protected endpoints use:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

For organization-scoped operations, use a selected organization context, for example:

```http
X-Organization-Id: <organization_id>
```

The backend must verify that the authenticated user is a member of that organization. The header is a selector, not proof of authorization.

### 5.3 HTTP methods

| Method | Use |
|---|---|
| GET | Read resources |
| POST | Create a resource or perform an explicit action |
| PATCH | Partially update a resource |
| PUT | Replace a resource or configuration |
| DELETE | Delete or deactivate a resource when allowed |

### 5.4 Status codes

| Code | Meaning |
|---|---|
| 200 | Request succeeded |
| 201 | Resource created |
| 202 | Accepted for asynchronous processing |
| 204 | Succeeded with no response body |
| 400 | Malformed or invalid request |
| 401 | Missing or invalid authentication |
| 403 | Authenticated but not permitted |
| 404 | Resource not found in accessible scope |
| 409 | State conflict or duplicate |
| 422 | Valid request shape but business rule failed |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |

### 5.5 Standard success response

```json
{
  "success": true,
  "message": "Invoices retrieved successfully",
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### 5.6 Standard error response

```json
{
  "success": false,
  "message": "You do not have permission to issue invoices",
  "error": {
    "code": "FORBIDDEN",
    "details": []
  }
}
```

### 5.7 Pagination, filtering, and sorting

```http
GET /api/v1/invoices?page=1&limit=20&status=OVERDUE&sortBy=dueDate&sortOrder=asc
```

Use allowlists for sortable fields and validate filter values. Do not interpolate user-supplied SQL identifiers.

### 5.8 Idempotency

For operations that may be retried, especially payment creation, refund processing, and webhook handling, accept an idempotency key:

```http
Idempotency-Key: 4e6a4a4b-unique-operation-key
```

The backend stores the key and result within the appropriate tenant and operation scope. Repeated requests with the same key must not create duplicate financial actions.

---

# 6. Complete API endpoint catalogue

The following catalogue defines the planned REST API. All paths below are relative to `/api/v1`. “Auth” means a valid authenticated user is required. “Org” means the request must be scoped to an organization the user belongs to. Exact permissions are enforced per operation.

## 6.1 Authentication — `/auth`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/auth/register` | Creates a business owner account and initial organization, or starts the registration flow. | `{"name":"Amina","email":"amina@example.com","password":"StrongPass123!" ,"organizationName":"Amina Studio"}` |
| POST | `/auth/login` | Authenticates a user and returns tokens. | `{"email":"amina@example.com","password":"StrongPass123!"}` |
| POST | `/auth/logout` | Revokes the current refresh-token session. | `{"refreshToken":"<refresh_token>"}` |
| POST | `/auth/refresh-token` | Rotates a refresh token and issues a new access token. | `{"refreshToken":"<refresh_token>"}` |
| POST | `/auth/forgot-password` | Starts password recovery by sending a one-time reset link/code. | `{"email":"amina@example.com"}` |
| POST | `/auth/reset-password` | Sets a new password using a valid reset token. | `{"token":"<reset_token>","newPassword":"NewStrongPass123!"}` |
| POST | `/auth/verify-email` | Verifies an email address using a one-time token. | `{"token":"<verification_token>"}` |
| POST | `/auth/resend-verification` | Resends an email verification message. | `{"email":"amina@example.com"}` |
| POST | `/auth/change-password` | Changes the current user's password after checking the current password. | `{"currentPassword":"OldPass123!","newPassword":"NewPass123!"}` |
| GET | `/auth/me` | Returns the authenticated user's profile and accessible organization context. | No body |
| GET | `/auth/sessions` | Lists active sessions so the user can review signed-in devices. | No body |
| DELETE | `/auth/sessions/:sessionId` | Revokes one selected session. | `DELETE /auth/sessions/sess_123` |

**Why this module matters:** It protects every other module. Implement secure password hashing, email verification, refresh-token rotation, token revocation, rate limiting, and generic password-reset responses that do not reveal whether an email exists.

Example login response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "<access_token>",
    "refreshToken": "<refresh_token>",
    "user": {
      "id": "usr_123",
      "name": "Amina",
      "email": "amina@example.com"
    }
  }
}
```

## 6.2 Users — `/users`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/users` | Creates an organization member, usually by invitation or an admin-controlled flow. | `{"name":"Rahim","email":"rahim@example.com","roleIds":["role_accountant"]}` |
| GET | `/users` | Lists members in the active organization. | `?page=1&limit=20&status=ACTIVE` |
| GET | `/users/:id` | Retrieves one member's details, if accessible. | `GET /users/usr_123` |
| PATCH | `/users/:id` | Updates permitted profile or organization-member fields. | `{"name":"Rahim Hasan","phone":"+8801XXXXXXXXX"}` |
| DELETE | `/users/:id` | Deactivates/removes a member from the organization; do not erase financial history. | `DELETE /users/usr_123` |
| PATCH | `/users/:id/status` | Activates or deactivates a member. | `{"status":"SUSPENDED"}` |
| PATCH | `/users/:id/roles` | Replaces the member's organization role assignments. | `{"roleIds":["role_accountant","role_report_viewer"]}` |
| GET | `/users/:id/permissions` | Shows the effective permissions calculated from assigned roles. | No body |
| GET | `/users/:id/activity` | Lists relevant user activity for management review. | `?page=1&limit=20` |
| POST | `/users/:userId/roles` | Assigns one role to a user. | `{"roleId":"role_accountant"}` |
| DELETE | `/users/:userId/roles/:roleId` | Removes one role assignment. | `DELETE /users/usr_123/roles/role_accountant` |

**Why:** Organizations need to manage staff without sharing passwords or giving everyone owner-level access.

## 6.3 Organizations — `/organizations`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/organizations` | Creates another workspace for an authorized user. | `{"name":"Northstar Agency","legalName":"Northstar Agency Ltd","baseCurrency":"BDT"}` |
| GET | `/organizations` | Lists organizations the current user can access. | No body |
| GET | `/organizations/:id` | Retrieves workspace details. | `GET /organizations/org_123` |
| PATCH | `/organizations/:id` | Updates organization profile and permitted business information. | `{"name":"Northstar Creative"}` |
| DELETE | `/organizations/:id` | Starts an archive/closure process; do not hard-delete financial records. | `DELETE /organizations/org_123` |
| GET | `/organizations/:id/members` | Lists members of a workspace. | `?page=1&limit=20` |
| POST | `/organizations/:id/invitations` | Invites a user to join the workspace. | `{"email":"new@example.com","roleIds":["role_employee"]}` |
| GET | `/organizations/:id/invitations` | Lists pending and historical invitations. | `?status=PENDING` |
| POST | `/organizations/invitations/:token/accept` | Accepts a valid invitation. | `POST /organizations/invitations/inv_abc/accept` |
| DELETE | `/organizations/:id/members/:userId` | Removes a user's membership from the workspace. | `DELETE /organizations/org_123/members/usr_123` |
| PATCH | `/organizations/:id/members/:userId` | Updates membership-level settings. | `{"status":"SUSPENDED"}` |
| GET | `/organizations/:id/statistics` | Returns high-level workspace statistics. | `?period=THIS_MONTH` |

**Why:** Multi-tenancy is the foundation of the SaaS product. A user's membership and organization context determine which records they may access.

## 6.4 Roles and permissions — `/roles`, `/permissions`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/roles` | Creates a custom organization role. | `{"name":"Invoice Reviewer","description":"Can review invoices"}` |
| GET | `/roles` | Lists built-in and custom roles available in the organization. | No body |
| GET | `/roles/:id` | Retrieves role details. | `GET /roles/role_123` |
| PATCH | `/roles/:id` | Updates a custom role's name or description. | `{"name":"Senior Invoice Reviewer"}` |
| DELETE | `/roles/:id` | Deletes an unused custom role; block deletion if still assigned unless reassigned. | `DELETE /roles/role_123` |
| PUT | `/roles/:id/permissions` | Replaces the role's permission set. | `{"permissionIds":["invoice:read","invoice:issue"]}` |
| GET | `/permissions` | Lists permission definitions supported by the application. | `?module=invoices` |
| GET | `/roles/:id/permissions` | Lists permissions assigned to a role. | No body |

**Why:** Role names alone are not enough. Permission-level authorization allows an organization to tailor access without creating a new hardcoded role for every job title.

## 6.5 Customers — `/customers`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/customers` | Creates a customer profile. | `{"name":"Acme Ltd","email":"accounts@acme.example","phone":"+8801XXXXXXXXX","billingAddress":"Dhaka, Bangladesh"}` |
| GET | `/customers` | Lists and searches customers. | `?page=1&limit=20&search=Acme` |
| GET | `/customers/:id` | Retrieves a customer profile. | `GET /customers/cus_123` |
| PATCH | `/customers/:id` | Updates customer details. | `{"phone":"+8801YYYYYYYYY"}` |
| DELETE | `/customers/:id` | Archives a customer while preserving linked financial records. | `DELETE /customers/cus_123` |
| GET | `/customers/:id/invoices` | Lists invoices issued to the customer. | `?status=OVERDUE` |
| GET | `/customers/:id/payments` | Lists the customer's payments. | `?page=1&limit=20` |
| GET | `/customers/:id/transactions` | Shows a combined customer transaction history. | `?startDate=2026-01-01` |
| GET | `/customers/:id/balance` | Calculates the customer's outstanding receivable balance. | No body |

**Why:** Customer records are reused by invoices, payment allocation, statements, and reporting.

## 6.6 Vendors — `/vendors`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/vendors` | Creates a supplier/vendor profile. | `{"name":"Cloud Hosting Co","email":"billing@cloud.example","phone":"+8801XXXXXXXXX"}` |
| GET | `/vendors` | Lists vendors. | `?page=1&limit=20&search=Cloud` |
| GET | `/vendors/:id` | Retrieves vendor details. | `GET /vendors/ven_123` |
| PATCH | `/vendors/:id` | Updates vendor information. | `{"email":"accounts@cloud.example"}` |
| DELETE | `/vendors/:id` | Archives a vendor while preserving history. | `DELETE /vendors/ven_123` |
| GET | `/vendors/:id/expenses` | Lists expenses associated with the vendor. | `?startDate=2026-01-01` |
| GET | `/vendors/:id/payments` | Lists payments made to the vendor. | `?status=COMPLETED` |
| GET | `/vendors/:id/balance` | Calculates outstanding payable balance. | No body |

**Why:** Vendor information supports expense tracking, accounts payable, and payment history.

## 6.7 Invoices — `/invoices`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/invoices` | Creates a draft invoice with customer, line items, currency, and due date. | See invoice example below. |
| GET | `/invoices` | Lists invoices with filters and pagination. | `?status=OVERDUE&page=1&limit=20` |
| GET | `/invoices/:id` | Retrieves invoice details and line items. | `GET /invoices/inv_123` |
| PATCH | `/invoices/:id` | Updates an editable draft invoice. | `{"dueDate":"2026-12-31"}` |
| DELETE | `/invoices/:id` | Deletes a draft only; issued invoices must use a controlled void/correction process. | `DELETE /invoices/inv_123` |
| POST | `/invoices/:id/issue` | Finalizes a draft and assigns its official invoice number. | `{}` |
| POST | `/invoices/:id/send` | Sends the issued invoice to the customer. | `{"channel":"EMAIL"}` |
| POST | `/invoices/:id/duplicate` | Creates a new draft based on an existing invoice. | `{}` |
| POST | `/invoices/:id/void` | Voids an eligible invoice with a required reason and audit event. | `{"reason":"Invoice created in error"}` |
| POST | `/invoices/:id/mark-paid` | Records an externally received payment after authorized verification. | `{"amount":5000,"currency":"BDT","receivedAt":"2026-12-01T10:00:00Z","reference":"BANK-REF-123"}` |
| GET | `/invoices/:id/pdf` | Generates or returns a PDF invoice. | No body |
| GET | `/invoices/:id/payments` | Lists payments allocated to the invoice. | No body |
| GET | `/invoices/:id/activity` | Lists issue, send, edit, payment, and status events. | No body |
| GET | `/invoices/overdue` | Lists invoices past due with an outstanding balance. | `?page=1&limit=20` |
| GET | `/invoices/statistics` | Returns invoice totals by status and period. | `?period=THIS_MONTH` |

Example create-invoice request:

```json
{
  "customerId": "cus_123",
  "currency": "BDT",
  "issueDate": "2026-12-01",
  "dueDate": "2026-12-15",
  "items": [
    {
      "description": "Website development",
      "quantity": 1,
      "unitPrice": 50000,
      "taxRate": 0
    },
    {
      "description": "Maintenance",
      "quantity": 2,
      "unitPrice": 5000,
      "taxRate": 0
    }
  ],
  "notes": "Thank you for your business"
}
```

Example response:

```json
{
  "success": true,
  "message": "Draft invoice created",
  "data": {
    "id": "inv_123",
    "status": "DRAFT",
    "subtotal": 60000,
    "taxTotal": 0,
    "total": 60000,
    "amountPaid": 0,
    "amountDue": 60000,
    "currency": "BDT"
  }
}
```

**Why:** Invoices are the basis for customer receivables and payment allocation. Store money using integer minor units (for example, poisha for BDT) or a carefully chosen fixed-precision decimal representation. Never use JavaScript floating-point arithmetic for financial calculations.

## 6.8 Payments — `/payments`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/payments` | Creates a payment attempt or records an authorized offline payment, depending on payment type. | `{"invoiceId":"inv_123","amount":20000,"currency":"BDT","provider":"SSLCOMMERZ"}` |
| GET | `/payments` | Lists payments. | `?status=SUCCEEDED&page=1&limit=20` |
| GET | `/payments/:id` | Retrieves payment details and current state. | `GET /payments/pay_123` |
| POST | `/payments/:id/confirm` | Confirms a manually verified offline payment; not for trusting a client-side gateway success claim. | `{"reference":"BANK-REF-123"}` |
| POST | `/payments/:id/cancel` | Cancels an eligible payment attempt. | `{"reason":"Customer cancelled checkout"}` |
| GET | `/payments/:id/transactions` | Lists provider events and transaction attempts associated with a payment. | No body |
| GET | `/payments/statistics` | Returns payment totals and success/failure rates. | `?period=THIS_MONTH` |
| GET | `/payments/failed` | Lists failed payments for investigation. | `?page=1&limit=20` |
| GET | `/payments/pending` | Lists payments awaiting provider confirmation. | `?page=1&limit=20` |
| POST | `/payments/:id/reconcile` | Matches a payment against a verified provider/bank record. | `{"externalReference":"SETTLEMENT-123"}` |

**Why:** A payment may be pending, successful, failed, cancelled, or partially refunded. Do not treat creation of a payment attempt as receipt of money.

## 6.9 Expenses — `/expenses`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/expenses` | Creates an expense draft or submission. | `{"categoryId":"cat_travel","vendorId":"ven_123","amount":2500,"currency":"BDT","expenseDate":"2026-12-01","description":"Client meeting transport"}` |
| GET | `/expenses` | Lists expenses with filters. | `?status=SUBMITTED&startDate=2026-12-01` |
| GET | `/expenses/:id` | Retrieves expense details. | `GET /expenses/exp_123` |
| PATCH | `/expenses/:id` | Updates an editable draft or returned expense. | `{"description":"Transport to client meeting"}` |
| DELETE | `/expenses/:id` | Deletes an eligible draft only. | `DELETE /expenses/exp_123` |
| POST | `/expenses/:id/submit` | Submits an expense into its approval workflow. | `{}` |
| POST | `/expenses/:id/cancel` | Cancels an eligible expense request. | `{"reason":"Submitted by mistake"}` |
| GET | `/expenses/my-expenses` | Lists expenses submitted by the current employee. | `?page=1&limit=20` |
| GET | `/expenses/pending` | Lists expenses awaiting review by an authorized user. | `?page=1&limit=20` |
| GET | `/expenses/approved` | Lists approved expenses. | `?startDate=2026-01-01` |
| GET | `/expenses/rejected` | Lists rejected expenses and reasons. | `?page=1&limit=20` |
| GET | `/expenses/statistics` | Returns expense totals by category, status, and period. | `?period=THIS_MONTH` |
| POST | `/expenses/:id/attachments` | Adds a receipt or supporting document. | Multipart form with `file` |
| GET | `/expenses/:id/attachments` | Lists attached receipts. | No body |

**Why:** Employees need a structured way to claim business expenses, and finance teams need evidence and approval history.

## 6.10 Expense categories — `/expense-categories`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/expense-categories` | Creates an expense category. | `{"name":"Travel","code":"TRAVEL"}` |
| GET | `/expense-categories` | Lists available categories. | `?status=ACTIVE` |
| GET | `/expense-categories/:id` | Retrieves a category. | `GET /expense-categories/cat_123` |
| PATCH | `/expense-categories/:id` | Updates category details. | `{"name":"Local Travel"}` |
| DELETE | `/expense-categories/:id` | Archives an unused category; preserve historical references. | `DELETE /expense-categories/cat_123` |

## 6.11 Approval requests — `/approvals`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/approvals` | Lists approval tasks visible to the current user. | `?status=PENDING&page=1` |
| GET | `/approvals/:id` | Retrieves an approval task and context. | `GET /approvals/apr_123` |
| GET | `/approvals/my-pending` | Lists pending tasks assigned to the current approver. | No body |
| POST | `/approvals/:id/approve` | Approves the current step if the user is an authorized approver. | `{"comment":"Receipt and policy checked"}` |
| POST | `/approvals/:id/reject` | Rejects a request with a reason. | `{"reason":"Receipt is missing"}` |
| POST | `/approvals/:id/request-changes` | Returns the request for correction. | `{"comment":"Please attach the original receipt"}` |
| GET | `/approvals/:id/history` | Shows all decisions and comments. | No body |
| GET | `/approvals/statistics` | Shows approval volume and turnaround metrics. | `?period=THIS_MONTH` |

### Approval workflow configuration — `/approval-workflows`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/approval-workflows` | Creates a workflow policy. | `{"name":"Expense Approval","resourceType":"EXPENSE"}` |
| GET | `/approval-workflows` | Lists configured workflows. | No body |
| GET | `/approval-workflows/:id` | Retrieves workflow configuration. | `GET /approval-workflows/wf_123` |
| PATCH | `/approval-workflows/:id` | Updates workflow metadata or conditions. | `{"name":"Travel Expense Approval"}` |
| DELETE | `/approval-workflows/:id` | Deactivates or deletes an unused workflow. | `DELETE /approval-workflows/wf_123` |
| PUT | `/approval-workflows/:id/steps` | Replaces ordered approval steps and thresholds. | `{"steps":[{"order":1,"approverRoleId":"role_manager","maxAmount":10000},{"order":2,"approverRoleId":"role_finance_admin"}]}` |

**Why:** Approval policies make expense control configurable instead of hardcoding one manager into the application.

## 6.12 Refunds — `/refunds`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/refunds` | Creates a refund request linked to an original payment. | `{"paymentId":"pay_123","amount":5000,"reason":"Service partially cancelled"}` |
| GET | `/refunds` | Lists refunds. | `?status=PENDING&page=1` |
| GET | `/refunds/:id` | Retrieves refund details. | `GET /refunds/ref_123` |
| POST | `/refunds/:id/approve` | Approves a refund request. | `{"comment":"Approved under refund policy"}` |
| POST | `/refunds/:id/reject` | Rejects a refund request. | `{"reason":"Outside refund policy"}` |
| POST | `/refunds/:id/process` | Sends an approved refund to the payment provider or authorized payout process. | `{"idempotencyKey":"refund-ref_123"}` |
| POST | `/refunds/:id/cancel` | Cancels a refund before processing when allowed. | `{"reason":"Customer withdrew request"}` |
| GET | `/refunds/pending` | Lists refunds awaiting action. | `?page=1&limit=20` |
| GET | `/refunds/statistics` | Reports refund volume and amounts. | `?period=THIS_MONTH` |

**Why:** Refunds must be traceable and linked to original payments. Enforce the remaining refundable amount under a database transaction to prevent concurrent over-refunds.

## 6.13 Subscription plans — `/subscription-plans`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/subscription-plans` | Creates a SaaS pricing plan. | `{"name":"Professional","interval":"MONTHLY","price":2500,"currency":"BDT","features":["invoices","expense-approvals"]}` |
| GET | `/subscription-plans` | Lists plans available for purchase. | `?active=true` |
| GET | `/subscription-plans/:id` | Retrieves plan details. | `GET /subscription-plans/plan_pro` |
| PATCH | `/subscription-plans/:id` | Updates plan metadata or future pricing configuration. | `{"description":"For growing teams"}` |
| DELETE | `/subscription-plans/:id` | Archives a plan so new customers cannot subscribe. | `DELETE /subscription-plans/plan_pro` |

## 6.14 Subscriptions — `/subscriptions`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/subscriptions` | Starts a business's KOREVIANER subscription. | `{"planId":"plan_pro","paymentMethodId":"pm_123"}` |
| GET | `/subscriptions` | Lists subscriptions accessible to the caller/platform admin. | `?status=ACTIVE` |
| GET | `/subscriptions/:id` | Retrieves subscription state and billing period. | `GET /subscriptions/sub_123` |
| PATCH | `/subscriptions/:id` | Updates allowed subscription metadata. | `{"billingEmail":"finance@company.example"}` |
| POST | `/subscriptions/:id/upgrade` | Schedules or applies an upgrade according to proration policy. | `{"newPlanId":"plan_enterprise","prorationBehavior":"CREATE_PRORATION"}` |
| POST | `/subscriptions/:id/downgrade` | Schedules a downgrade, commonly for the next billing period. | `{"newPlanId":"plan_starter","effectiveAt":"NEXT_BILLING_PERIOD"}` |
| POST | `/subscriptions/:id/cancel` | Cancels immediately or at period end. | `{"cancelAtPeriodEnd":true,"reason":"No longer needed"}` |
| POST | `/subscriptions/:id/reactivate` | Reactivates an eligible subscription before expiry. | `{}` |
| POST | `/subscriptions/:id/pause` | Pauses billing/access according to defined policy. | `{"resumesAt":"2027-01-01T00:00:00Z"}` |
| POST | `/subscriptions/:id/resume` | Resumes a paused subscription. | `{}` |
| GET | `/subscriptions/:id/invoices` | Lists invoices generated for the subscription. | No body |
| GET | `/subscriptions/statistics` | Returns subscription counts and recurring revenue metrics. | `?period=THIS_MONTH` |

**Why:** Subscription billing is how KOREVIANER can monetize its own SaaS service. It is separate from customer invoices created by businesses using KOREVIANER.

## 6.15 Billing — `/billing`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/billing/overview` | Shows current plan, billing status, and next renewal. | No body |
| GET | `/billing/history` | Lists charges and subscription invoices. | `?page=1&limit=20` |
| GET | `/billing/current-period` | Returns current subscription period and usage. | No body |
| GET | `/billing/upcoming-invoice` | Previews the next subscription invoice. | No body |
| GET | `/billing/payment-methods` | Lists saved payment methods. | No body |
| POST | `/billing/payment-methods` | Attaches a provider tokenized payment method. | `{"provider":"STRIPE","paymentMethodToken":"<provider_token>"}` |
| PATCH | `/billing/payment-methods/:id` | Updates permitted payment method metadata. | `{"billingName":"Amina Studio"}` |
| DELETE | `/billing/payment-methods/:id` | Detaches a payment method if it is not required for an active subscription. | `DELETE /billing/payment-methods/pm_123` |
| PATCH | `/billing/payment-methods/:id/default` | Sets the default payment method. | `{}` |
| GET | `/billing/usage` | Returns usage against plan limits. | No body |
| GET | `/billing/portal` | Returns a secure provider-hosted billing portal URL, if supported. | No body |

## 6.16 Accounting — `/accounting`

### Chart of accounts

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/accounting/accounts` | Creates a ledger account. | `{"code":"1000","name":"Cash","type":"ASSET"}` |
| GET | `/accounting/accounts` | Lists chart-of-account entries. | `?type=ASSET` |
| GET | `/accounting/accounts/:id` | Retrieves one account. | `GET /accounting/accounts/coa_123` |
| PATCH | `/accounting/accounts/:id` | Updates allowed account metadata. | `{"name":"Operating Cash"}` |
| DELETE | `/accounting/accounts/:id` | Archives an unused account; accounts with posted activity must be retained. | `DELETE /accounting/accounts/coa_123` |
| GET | `/accounting/accounts/:id/ledger` | Lists posted ledger lines for an account. | `?startDate=2026-01-01&endDate=2026-12-31` |

### Journal entries and financial statements

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/accounting/journal-entries` | Creates a balanced journal-entry draft. | See journal example below. |
| GET | `/accounting/journal-entries` | Lists journal entries. | `?status=POSTED&page=1` |
| GET | `/accounting/journal-entries/:id` | Retrieves entry and debit/credit lines. | `GET /accounting/journal-entries/je_123` |
| POST | `/accounting/journal-entries/:id/post` | Posts a validated balanced entry to the ledger. | `{}` |
| POST | `/accounting/journal-entries/:id/reverse` | Creates a reversing entry linked to the original. | `{"reason":"Correction of duplicate entry"}` |
| GET | `/accounting/general-ledger` | Retrieves ledger activity across accounts. | `?startDate=2026-01-01&endDate=2026-12-31` |
| GET | `/accounting/trial-balance` | Returns debit and credit balances by account. | `?asOf=2026-12-31` |
| GET | `/accounting/balance-sheet` | Returns assets, liabilities, and equity as of a date. | `?asOf=2026-12-31` |
| GET | `/accounting/profit-and-loss` | Returns income and expense totals for a period. | `?startDate=2026-01-01&endDate=2026-12-31` |
| GET | `/accounting/cash-flow` | Returns cash movements grouped by operating, investing, and financing activity, where configured. | `?startDate=2026-01-01&endDate=2026-12-31` |
| GET | `/accounting/retained-earnings` | Returns retained earnings calculation for a period. | `?asOf=2026-12-31` |

Example journal-entry request:

```json
{
  "entryDate": "2026-12-01",
  "description": "Record customer payment",
  "lines": [
    {
      "accountId": "coa_cash",
      "debit": 10000,
      "credit": 0
    },
    {
      "accountId": "coa_receivables",
      "debit": 0,
      "credit": 10000
    }
  ]
}
```

The example amounts represent the chosen currency's minor units or the application's fixed-precision monetary convention. The debit total and credit total must match before posting.

**Why:** This layer turns operational finance records into formal accounting records. Do not post arbitrary client-provided journal lines without permission, validation, and a balanced-entry check.

## 6.17 Reports — `/reports`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/reports/dashboard` | Returns summary KPIs for the selected period. | `?period=THIS_MONTH` |
| GET | `/reports/revenue` | Reports revenue by date, customer, or category. | `?startDate=2026-01-01&endDate=2026-12-31&groupBy=month` |
| GET | `/reports/expenses` | Reports expenses by category, vendor, or date. | `?groupBy=category` |
| GET | `/reports/profit-loss` | Returns the profit-and-loss report. | `?startDate=2026-01-01&endDate=2026-12-31` |
| GET | `/reports/cash-flow` | Returns cash flow for a period. | `?startDate=2026-01-01&endDate=2026-12-31` |
| GET | `/reports/accounts-receivable` | Lists outstanding customer balances. | `?asOf=2026-12-31` |
| GET | `/reports/accounts-payable` | Lists outstanding vendor balances. | `?asOf=2026-12-31` |
| GET | `/reports/invoices` | Summarizes invoices by status and period. | `?status=PAID` |
| GET | `/reports/payments` | Summarizes payments by method and status. | `?groupBy=paymentMethod` |
| GET | `/reports/refunds` | Summarizes refunds and refund rates. | `?period=THIS_QUARTER` |
| GET | `/reports/tax` | Reports recorded tax amounts by tax rate and period. | `?startDate=2026-01-01&endDate=2026-12-31` |
| GET | `/reports/subscriptions` | Reports subscription revenue and churn metrics. | `?period=THIS_MONTH` |
| GET | `/reports/employee-expenses` | Summarizes employee expense claims. | `?groupBy=employee` |
| POST | `/reports/export` | Starts an asynchronous report export. | `{"reportType":"REVENUE","format":"CSV","startDate":"2026-01-01","endDate":"2026-12-31"}` |
| GET | `/reports/exports/:id` | Checks export status and retrieves a download link when ready. | `GET /reports/exports/export_123` |

**Why:** Owners and finance teams need to make decisions from consistent, explainable numbers. Clearly document whether reports use invoice date, payment date, expense date, or posting date.

## 6.18 Dashboard — `/dashboard`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/dashboard/overview` | Returns high-level financial KPIs. | `?period=THIS_MONTH` |
| GET | `/dashboard/revenue-chart` | Returns revenue chart series. | `?groupBy=day&period=THIS_MONTH` |
| GET | `/dashboard/expense-chart` | Returns expense chart series. | `?groupBy=month&period=THIS_YEAR` |
| GET | `/dashboard/profit-chart` | Returns profit chart series. | `?groupBy=month&period=THIS_YEAR` |
| GET | `/dashboard/recent-transactions` | Returns latest accessible transactions. | `?limit=10` |
| GET | `/dashboard/recent-invoices` | Returns recently created or updated invoices. | `?limit=10` |
| GET | `/dashboard/pending-approvals` | Returns count and preview of pending approvals. | `?limit=5` |
| GET | `/dashboard/upcoming-payments` | Returns expected upcoming payments or subscription renewals. | `?days=30` |
| GET | `/dashboard/top-customers` | Ranks customers by a documented metric, such as paid invoice total. | `?period=THIS_YEAR&limit=10` |
| GET | `/dashboard/financial-health` | Returns indicators such as overdue receivables and cash trend. | `?period=THIS_QUARTER` |

**Why:** Dashboards aggregate information for quick decisions. Apply role-based data visibility so an employee does not see organization-wide financial information by default.

## 6.19 Notifications — `/notifications`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/notifications` | Lists notifications for the current user. | `?page=1&limit=20&unread=true` |
| GET | `/notifications/:id` | Retrieves one notification. | `GET /notifications/notif_123` |
| PATCH | `/notifications/:id/read` | Marks a notification as read. | `{}` |
| PATCH | `/notifications/read-all` | Marks all current user's notifications as read. | `{}` |
| DELETE | `/notifications/:id` | Deletes or hides a notification for the current user. | `DELETE /notifications/notif_123` |
| GET | `/notifications/unread-count` | Returns unread notification count. | No body |
| GET | `/notifications/preferences` | Retrieves notification channel preferences. | No body |
| PATCH | `/notifications/preferences` | Updates email, push, or in-app preferences. | `{"email":true,"push":false,"inApp":true}` |

**Why:** Notifications keep employees, managers, and customers informed about events without requiring them to repeatedly check the application.

## 6.20 Files — `/files`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/files/upload` | Uploads an allowed file using multipart form data. | `multipart/form-data: file=<receipt.pdf>` |
| POST | `/files/presigned-url` | Creates a short-lived secure object-storage upload URL. | `{"fileName":"receipt.pdf","contentType":"application/pdf","purpose":"EXPENSE_RECEIPT"}` |
| GET | `/files/:id` | Returns file metadata after access checks. | `GET /files/file_123` |
| GET | `/files/:id/download` | Authorizes and streams a file or returns a short-lived download URL. | No body |
| DELETE | `/files/:id` | Removes an eligible file reference/object under retention policy. | `DELETE /files/file_123` |
| GET | `/files` | Lists files accessible to the current user. | `?purpose=EXPENSE_RECEIPT&page=1` |

**Why:** Receipts and invoice documents may contain sensitive business information. Validate file type and size, scan uploads where appropriate, and use private storage rather than public permanent URLs.

## 6.21 Audit logs — `/audit-logs`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/audit-logs` | Searches organization audit events. | `?actorId=usr_123&action=INVOICE_ISSUED&page=1` |
| GET | `/audit-logs/:id` | Retrieves one audit event. | `GET /audit-logs/log_123` |
| GET | `/audit-logs/users/:userId` | Lists events performed by a user. | `?page=1&limit=50` |
| GET | `/audit-logs/resources/:resourceType/:resourceId` | Shows history for a specific resource. | `GET /audit-logs/resources/INVOICE/inv_123` |
| GET | `/audit-logs/export` | Starts or returns an authorized audit export. | `?startDate=2026-01-01&format=CSV` |

**Why:** Financial actions must be accountable. Record actor, organization, action, resource, timestamp, request/correlation ID, and appropriate before/after values. Never log passwords, access tokens, card numbers, or secrets.

## 6.22 Organization settings — `/settings`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| GET | `/settings` | Retrieves organization settings. | No body |
| PATCH | `/settings` | Updates permitted general settings. | `{"timezone":"Asia/Dhaka"}` |
| GET | `/settings/general` | Retrieves business profile and locale settings. | No body |
| PATCH | `/settings/general` | Updates general settings. | `{"displayName":"Amina Studio"}` |
| GET | `/settings/financial` | Retrieves financial preferences. | No body |
| PATCH | `/settings/financial` | Updates base currency and financial defaults. | `{"baseCurrency":"BDT","fiscalYearStartMonth":1}` |
| GET | `/settings/tax` | Lists tax configurations. | No body |
| PUT | `/settings/tax` | Replaces tax configuration after validation. | `{"taxes":[{"name":"VAT","rate":0}]}` |
| GET | `/settings/currencies` | Lists currencies enabled for the organization. | No body |
| PUT | `/settings/currencies` | Replaces the enabled currency list. | `{"currencies":["BDT","USD"]}` |
| GET | `/settings/invoice` | Retrieves invoice numbering and template settings. | No body |
| PATCH | `/settings/invoice` | Updates invoice prefix, numbering policy, and defaults. | `{"prefix":"AMS","nextNumber":1001}` |
| GET | `/settings/payment-gateways` | Lists configured payment gateways without exposing secrets. | No body |
| POST | `/settings/payment-gateways` | Connects a payment gateway using a secure credential flow. | `{"provider":"SSLCOMMERZ","storeId":"<store_id>"}` |
| PATCH | `/settings/payment-gateways/:id` | Updates gateway configuration. | `{"isActive":true}` |
| DELETE | `/settings/payment-gateways/:id` | Disconnects a gateway. | `DELETE /settings/payment-gateways/gw_123` |

**Why:** Each business needs its own currency, timezone, invoice numbering, tax setup, and payment-provider configuration. Never return stored API secrets in ordinary settings responses.

## 6.23 Incoming and outgoing webhooks — `/webhooks`

| Method | Endpoint | What it does / why it exists | Example request |
|---|---|---|---|
| POST | `/webhooks/stripe` | Receives Stripe event notifications. Verify provider signature against the raw request body. | Provider-defined signed event |
| POST | `/webhooks/sslcommerz` | Receives SSLCommerz payment notifications and validates them with the provider. | Provider-defined callback |
| POST | `/webhooks/paypal` | Receives PayPal events and verifies webhook authenticity. | Provider-defined signed event |
| GET | `/webhooks` | Lists organization-configured outgoing webhook endpoints. | No body |
| POST | `/webhooks` | Registers an outgoing webhook destination and event subscriptions. | `{"url":"https://example.com/hooks/KOREVIANER","events":["invoice.paid","expense.approved"]}` |
| GET | `/webhooks/:id` | Retrieves webhook configuration. | `GET /webhooks/hook_123` |
| PATCH | `/webhooks/:id` | Updates destination or subscribed events. | `{"events":["invoice.paid"]}` |
| DELETE | `/webhooks/:id` | Disables/deletes an outgoing webhook endpoint. | `DELETE /webhooks/hook_123` |
| GET | `/webhooks/:id/deliveries` | Lists delivery attempts and results. | `?page=1&limit=20` |
| POST | `/webhooks/:id/test` | Sends a test event to the configured destination. | `{"event":"webhook.test"}` |

**Why:** Payment providers notify the application asynchronously. Outgoing webhooks let a business connect KOREVIANER to its own systems. Verify signatures, handle retries, deduplicate events, and never trust a browser redirect as payment confirmation.

---

# 7. Important business workflows and examples

## 7.1 Create and collect an invoice payment

1. Accountant creates an invoice using `POST /invoices`.
2. The invoice is checked and issued using `POST /invoices/:id/issue`.
3. The invoice is sent using `POST /invoices/:id/send`.
4. Customer starts checkout using `POST /payments`.
5. Backend creates a provider payment session and returns the provider's checkout URL or token.
6. Provider sends a signed webhook to `/webhooks/:provider`.
7. Backend verifies the signature, deduplicates the event, and records the successful payment in a database transaction.
8. Invoice amount paid and amount due are recalculated.
9. Customer and finance users receive notifications.

**Important:** The provider webhook, not the customer browser, is the trusted confirmation of online payment.

## 7.2 Submit and reimburse an expense

1. Employee creates an expense with `POST /expenses`.
2. Employee uploads receipt with `POST /expenses/:id/attachments`.
3. Employee submits it with `POST /expenses/:id/submit`.
4. System creates approval tasks based on the organization's active workflow.
5. Approver reviews the request with `GET /approvals/my-pending`.
6. Approver uses `POST /approvals/:id/approve` or `/reject`.
7. Finance team records the reimbursement payment using the defined payment/reimbursement operation.
8. Expense status changes to reimbursed only after the payout is verified.

## 7.3 Process a refund

1. Authorized user creates a refund request with `POST /refunds`.
2. System checks the original payment and remaining refundable amount.
3. Authorized manager approves it with `POST /refunds/:id/approve`.
4. Payment manager processes it with `POST /refunds/:id/process`.
5. Backend sends the refund request to the provider with an idempotency key.
6. Provider response/webhook updates the refund status.
7. Ledger and reporting records are updated through the appropriate accounting process.

## 7.4 Subscription renewal

1. A business subscribes to a KOREVIANER plan.
2. A background job identifies subscriptions due for renewal.
3. The billing service creates the renewal invoice/payment attempt.
4. Provider processes payment and sends a webhook.
5. Subscription renews only after verified payment or according to the configured grace-period policy.
6. Failed renewals trigger retry and notification policies.

---

# 8. Financial data integrity and security rules

These rules are more important than the number of endpoints.

1. **Tenant isolation:** Every tenant-owned record must be queried by both its ID and organization ID.
2. **Money representation:** Never use JavaScript `number` floating-point arithmetic for financial totals. Use integer minor units or a fixed-precision decimal strategy.
3. **Transactions:** Use database transactions for payment allocation, refunds, journal posting, and other multi-record financial changes.
4. **Idempotency:** Protect payment, refund, and webhook operations from duplicate execution.
5. **Immutable history:** Do not silently delete posted payments or journal entries. Use reversals and adjustments.
6. **Authorization:** Verify permission and resource scope on every request.
7. **Provider verification:** Verify webhook signatures and provider-side transaction status.
8. **Secrets:** Store gateway credentials securely and never return them in API responses.
9. **Audit logs:** Record sensitive actions and approval decisions.
10. **Concurrency:** Lock or atomically update relevant records to prevent overpayment, over-refund, and duplicate invoice numbering.
11. **Validation:** Validate all request bodies, query parameters, dates, currencies, amounts, and state transitions.
12. **Backups:** Back up the database and test restoration procedures.
13. **Privacy:** Minimize personal and payment data stored. Do not store raw card details; use payment-provider tokenization.
14. **Rate limiting:** Protect login, password recovery, payment initiation, and public endpoints.

---

# 9. Suggested implementation phases

Do not implement every endpoint at once. Build and test the product in vertical slices.

| Phase | Modules | Target outcome |
|---|---|---|
| 1. Foundation | Auth, organizations, users, roles, permissions | Secure multi-tenant foundation |
| 2. Business records | Customers, vendors, settings | Organization data management |
| 3. Invoicing | Invoices, PDF, email | Draft-to-issued invoice workflow |
| 4. Collections | Payments, provider webhooks, reconciliation | Verified payment collection |
| 5. Expenses | Expense categories, expenses, attachments, approvals | Expense submission and approval |
| 6. Refunds | Refund requests, approvals, provider processing | Controlled refund lifecycle |
| 7. SaaS monetization | Plans, subscriptions, billing | Charge businesses for KOREVIANER |
| 8. Accounting | Chart of accounts, journals, ledger | Balanced accounting records |
| 9. Insights | Reports, dashboards, exports | Reliable financial visibility |
| 10. Production | Notifications, audit, files, monitoring, deployment | Secure production-ready release |

### Recommended first milestone

Implement these first:

- Register, login, refresh token, logout, current user
- Create organization and invite members
- Roles, permissions, and tenant isolation
- Create/list/update customers
- Create draft invoice, issue invoice, retrieve invoice
- Initiate payment and verify provider webhook

Write tests for tenant isolation and authorization before expanding to the next module.

---

# 10. Testing checklist

For every protected endpoint, test:

- No token → `401 Unauthorized`.
- Invalid/expired token → `401 Unauthorized`.
- Valid user without required permission → `403 Forbidden`.
- User from another organization tries to access the resource → no data disclosure; normally `404`.
- Invalid body or query → `400` or `422`, consistently documented.
- Duplicate operation → safely handled, not duplicated.
- Concurrent payment/refund attempts → financial invariants remain correct.
- Archived or inactive resources → state rules are enforced.

Critical financial tests:

- Invoice total equals the sum of its line items, discounts, and taxes under the configured rounding policy.
- Payment allocation cannot exceed the outstanding invoice amount unless overpayment is explicitly supported.
- Refund total cannot exceed the refundable payment balance.
- Posted journal entry debits equal credits.
- Replaying a webhook does not create a second payment.
- A failed database transaction leaves no partial financial update.
- One tenant cannot read or modify another tenant's data.

---

# 11. Definition of done

KOREVIANER's first production-style release is ready when:

- Users can register, authenticate, and manage sessions.
- Businesses can create isolated organization workspaces.
- Organization owners can invite members and assign permissions.
- Customers and vendors can be managed.
- Invoices can be created, issued, sent, and tracked.
- Payments are confirmed through trusted provider verification or authorized offline recording.
- Employees can submit expenses and managers can approve them.
- Refunds follow an auditable approval and processing lifecycle.
- Reports use documented and tested calculations.
- API documentation and automated tests are available.
- The app is deployed with HTTPS, backups, monitoring, and secure secrets management.

---

## 12. Final product vision

KOREVIANER should grow into a platform where a business can:

- Manage customers and vendors.
- Create and collect invoices.
- Track every payment.
- Control employee spending.
- Approve expenses.
- Process refunds.
- Manage its own subscription to KOREVIANER.
- Maintain accounting records.
- Understand its financial position through reports.

The goal is not to build the largest possible number of endpoints. The goal is to build a reliable financial product where every endpoint has a clear business purpose, correct authorization, validated input, and consistent financial behavior.

**Suggested GitHub repository description:**

`KOREVIANER is a multi-tenant financial management SaaS built with Node.js, Express, TypeScript, PostgreSQL, Prisma, Flutter, and Next.js. It provides invoicing, expense management, payment processing, subscription billing, refunds, accounting, and financial analytics with granular role-based access control.`
