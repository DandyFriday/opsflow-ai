# User Stories

## Epic 1: Authentication

### Story 1 – User Registration

**As a** new user,

**I want** to create an account,

**So that** I can access the OpsFlow AI platform.

**Acceptance Criteria**
- User can enter first name.
- User can enter last name.
- User can enter email.
- User can enter password.
- Email must be unique.
- Password must be at least 8 characters.
- Verification email is sent.
- Success message is displayed.

---

### Story 2 – User Login

**As a** registered user,

**I want** to log in,

**So that** I can access my dashboard.

**Acceptance Criteria**
- User enters email and password.
- Credentials are validated.
- JWT access token is generated.
- Refresh token is generated.
- Invalid credentials display an error.
- User is redirected to the dashboard.

---

### Story 3 – Forgot Password

**As a** registered user,

**I want** to reset my password,

**So that** I can regain access if I forget it.

---

### Story 4 – Email Verification

**As a** registered user,

**I want** to verify my email,

**So that** my account is secure.

---

### Story 5 – Update Profile

**As a** registered user,

**I want** to update my profile,

**So that** my information remains current.

---

### Story 6 – Change Password

**As a** registered user,

**I want** to change my password,

**So that** I can improve my account security.

---

## Epic 2: Company Management

### Story 1

**As a** Company Administrator,

**I want** to create a company profile,

**So that** my organization can use the platform.

---

### Story 2

**As a** Company Administrator,

**I want** to create departments,

**So that** employees can be grouped appropriately.

---

### Story 3

**As a** Company Administrator,

**I want** to invite employees,

**So that** they can join the company workspace.

---

### Story 4

**As a** Company Administrator,

**I want** to assign user roles,

**So that** users only access permitted resources.

---

### Story 5

**As a** Company Administrator,

**I want** to deactivate employee accounts,

**So that** former employees lose access.

---

## Epic 3: Project Management

- Create Project
- Update Project
- Assign Engineers
- Upload Drawings
- Upload Daily Reports
- Track Progress
- Close Project
- View Project Dashboard

---

## Epic 4: Asset Management

- Register Asset
- Generate QR Code
- View Asset Details
- Assign Asset
- View Maintenance History
- Retire Asset

---

## Epic 5: Inventory Management

- Add Inventory Item
- Update Stock
- Record Material Receipt
- Record Material Issue
- Low Stock Alert
- View Inventory Reports

---

## Epic 6: Maintenance Management

- Create Maintenance Request
- Approve Request
- Assign Technician
- Update Work Status
- Close Work Order
- View Maintenance History
- Schedule Preventive Maintenance
- Generate Maintenance Report