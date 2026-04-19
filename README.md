# 🚀 Smart Operations System – Frontend

A role-based internal operations system built with **React + Vite**, designed to improve task management, accountability, and workflow visibility.

---

## Overview

This frontend application connects to a REST API backend and provides:

* Authentication (JWT-based)
* Role-Based Access Control (Admin, Manager, User)
* Task Management (create, assign, update)
* User Management (Admin/Manager)
* Clean, minimal UI focused on functionality

---

## ⚙️ Tech Stack

* React (Vite)
* Material UI (MUI)
* React Router DOM
* React Hook Form + Yup
* React Query (TanStack)
* Axios
* React Hot Toast

---

## Installation

### 1. Clone repository

```bash
git clone <repo-url>
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5170/api
```

---

### 4. Run the app

```bash
npm run dev
```

App will run on:

```
http://localhost:5173
```

---

## Authentication Flow

* User logs in → receives JWT token
* Token stored in localStorage
* Axios interceptor attaches token to every request
* AuthContext manages global auth state

---

## Routing Structure

### Public Routes

* `/login`
* `/signup`

### Protected Routes

* `/dashboard`
* `/tasks`
* `/users` (Admin, Manager)

---

## Route Guards

* **PublicRoute** → blocks logged-in users from auth pages
* **ProtectedRoute** → blocks unauthenticated access
* **RoleBasedRoute** → restricts by role

---

## Roles & Permissions

| Feature       | Admin | Manager | User |
| ------------- | ----- | ------- | ---- |
| Create Task   | ✅     | ✅       | ❌    |
| Assign Task   | ✅     | ✅       | ❌    |
| Update Task   | ✅     | ✅ (own) | ❌    |
| Update Status | ✅     | ✅       | ✅    |
| View Users    | ✅     | ✅       | ❌    |
| Change Roles  | ✅     | ❌       | ❌    |

---

## Features Implemented

### Authentication

* Signup & Login
* Validation with Yup
* Toast feedback

### Task Management

* View tasks (role-filtered)
* Create task (Admin/Manager)
* Assign task (Admin/Manager)
* Update status (all roles)
* Edit task (Admin/Manager)

### User Management

* View users (Admin/Manager)
* Update roles (Admin only)

---

## State Management Strategy

* **AuthContext** → authentication state
* **React Query** → server state (tasks, users)
* No Redux used (to avoid over-engineering, not needed for current scale) 

---

## API Layer

* Central Axios instance
* Token interceptor
* Modular service files:

  * `authServices.js`
  * `taskServices.js`
  * `userServices.js`

---

## Key Design Goals

* Minimal UI, focused on functionality
* Clean separation of concerns
* Scalable folder structure
* Strong RBAC implemted

---

## Future Improvements with more time provided


* Activity Logs UI
* Pagination & filters
* Testing
* Dashboard analytics
* Security

---

## Notes

This project focuses on **product thinking, system design, and clean architecture**, rather than UI complexity.

---


