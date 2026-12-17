# Smart Campus Complaint Management System

A web application where students register campus complaints such as damaged equipment, Wi-Fi problems, unclean washrooms, electricity issues and water shortage, and administrators assign, track and resolve them.

## Problem

In many colleges, complaints are passed on verbally, which makes them hard to track and resolve. This system gives students one place to report an issue and follow its progress, and gives administrators a dashboard to manage every complaint.

## Features

- Student registration and login with JWT authentication
- Submit complaints with category, title, description and location
- Unique complaint ID for every complaint, for example `CMP-1A2B3C4D`
- Students track the status of their own complaints
- Admin dashboard listing all complaints with a status filter
- Statistics: total complaints, pending, in progress, resolved and resolution rate
- Admin assigns complaints to maintenance staff
- Staff view their assigned tasks, update the status and add resolution remarks
- Status flow: Pending, In Progress, Resolved
- Admin manages complaint categories
- Role-based access for Student, Admin and Staff

## Tech Stack

| Layer     | Technology                                              |
|-----------|---------------------------------------------------------|
| Backend   | Java 21, Spring Boot, Spring Security, Spring Data JPA |
| Auth      | JWT                                                     |
| Database  | MySQL                                                   |
| Frontend  | React, Vite, React Router                               |

## Project Structure

```
MiniHackathon1/
├── backend/     Spring Boot REST API
│   └── src/main/java/MiniProject/backend/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── entity/
│       ├── dto/
│       ├── security/
│       ├── exception/
│       └── enums/
└── frontend/    React application
    └── src/
        ├── pages/
        ├── api.js
        ├── ui.jsx
        └── App.jsx
```

## Getting Started

### Prerequisites

- Java 21
- Node.js 18 or newer
- MySQL running on port 3306

### 1. Run the backend

Open `backend/src/main/resources/application.properties` and set your MySQL password:

```properties
spring.datasource.password=your_mysql_password
```

Then start the application:

```bash
cd backend
./mvnw spring-boot:run
```

On Windows use `mvnw.cmd spring-boot:run`, or run `BackendApplication` from IntelliJ IDEA.

The database `campus_db` and its tables are created automatically. Demo users and categories are added on the first start. The API runs at http://localhost:8080.

### 2. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at http://localhost:5173 and forwards `/api` requests to the backend.

## Demo Accounts

| Role    | Email               | Password   |
|---------|---------------------|------------|
| Admin   | admin@campus.com    | admin123   |
| Staff   | ravi@campus.com     | staff123   |
| Student | student@campus.com  | student123 |

## How It Works

1. A student logs in and submits a complaint with a category and location.
2. The system generates a unique complaint ID and sets the status to Pending.
3. The admin reviews the complaint and assigns it to a maintenance staff member.
4. The staff member starts the work (In Progress), then resolves it with remarks.
5. The student sees the updated status, and the admin dashboard updates its statistics.

## REST API

| Method | Endpoint                      | Access       | Description                       |
|--------|-------------------------------|--------------|-----------------------------------|
| POST   | /api/students/register        | Public       | Register a student                |
| POST   | /api/auth/login               | Public       | Log in and receive a token        |
| POST   | /api/complaints               | Student      | Submit a complaint                |
| GET    | /api/complaints               | Logged in    | Complaints for the current role   |
| GET    | /api/complaints/{id}          | Logged in    | Complaint details                 |
| PUT    | /api/complaints/{id}/status   | Admin, Staff | Update the status                 |
| PUT    | /api/complaints/{id}/assign   | Admin        | Assign to maintenance staff       |
| GET    | /api/complaints/dashboard     | Admin        | Totals and resolution rate        |
| GET    | /api/categories               | Logged in    | List categories                   |
| POST   | /api/categories               | Admin        | Add a category                    |
| PUT    | /api/categories/{id}          | Admin        | Update a category                 |
| DELETE | /api/categories/{id}          | Admin        | Delete a category                 |
| GET    | /api/staff                    | Admin        | List maintenance staff            |

Protected endpoints require the header `Authorization: Bearer <token>`.

### Example

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@campus.com","password":"admin123"}'
```

## Database Tables

| Table        | Purpose                                                        |
|--------------|----------------------------------------------------------------|
| `users`      | Students, maintenance staff and admin, separated by role       |
| `complaints` | Complaint details, status, assigned staff and resolution notes |
| `categories` | Complaint categories such as Electrical or Wi-Fi               |
