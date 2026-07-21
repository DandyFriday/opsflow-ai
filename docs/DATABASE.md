# Database Design

## Overview

OpsFlow AI uses MongoDB as its primary database. The application follows a **multi-tenant architecture**, meaning multiple companies can use the platform while keeping their data completely isolated.

The database is centered around the **Company** entity, with all other entities linked to a company.

---

## Company

### Description

Represents an organization using the OpsFlow AI platform.

### Fields

- _id
- name
- registrationNumber
- industry
- email
- phone
- website
- logo
- address
- country
- timezone
- subscriptionPlan
- status
- createdAt
- updatedAt

### Relationships

- A Company has many Departments.
- A Company has many Users.
- A Company has many Projects.
- A Company has many Assets.
- A Company has many Inventory Items.

---

## Department

### Description

Represents a business unit within a company, such as Engineering, HR, or Procurement.

### Fields

- _id
- name
- description
- companyId
- managerId
- createdAt
- updatedAt

### Relationships

- Belongs to one Company.
- Has many Users.

---

## User

### Description

Represents an employee who can log into the system and perform actions based on their assigned role.

### Fields

- _id
- firstName
- lastName
- email
- password
- phone
- avatar
- role
- departmentId
- companyId
- status
- lastLogin
- createdAt
- updatedAt

# Relationships

- Belongs to one Company.
- Belongs to one Department.
- Can manage Projects.
- Can create Reports.

---

# Design Decisions

Multi-tenant architecture using `companyId`.
Reference-based relationships with ObjectIds.
Scalable structure for future growth.