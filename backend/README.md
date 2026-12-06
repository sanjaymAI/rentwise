# RentWise

RentWise contains a Spring Boot REST API and an Angular web frontend. Both applications are in this repository:

- Backend: this repository root
- Frontend: [`frontend/`](./frontend)

Start the backend and configure MySQL before starting the frontend.

## Architecture

```text
Angular 19 frontend (http://localhost:4200)
              │ REST / JSON
              ▼
Spring Boot 3.5 API (http://localhost:8080)
              │ JPA / JDBC
              ▼
MySQL 8 database (rentwise_db)
```

## Repository layout

```text
src/                 Spring Boot backend source
database/            MySQL schema
postman/             API request collection
frontend/            Angular application
```

## Backend

The backend is a Spring Boot REST API for property, rental unit, tenant, lease, maintenance, invoice, payment, and authentication management.

### Backend Tech Stack

- Java 21
- Spring Boot 3.5
- Spring Data JPA
- Spring Security
- Maven
- MySQL 8

## Features

- Property and rental unit management
- Tenant and lease administration
- Active lease overlap validation
- Unit status updates based on lease activity
- Maintenance request tracking
- Rent invoice and payment management
- Session-based demo login
- Dashboard summary endpoint
- CORS support for local Angular frontends

### Backend Prerequisites

- JDK 21
- Maven 3.9 or later
- MySQL 8

### Database Setup

Create the database and tables:

```sql
SOURCE database/schema.sql;
```

Alternatively, run the SQL file directly in MySQL Workbench. The application can also create/update tables through JPA because `spring.jpa.hibernate.ddl-auto=update` is enabled.

### Configuration

The database settings can be supplied through environment variables:

```text
DB_URL=jdbc:mysql://localhost:3306/rentwise_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

PowerShell example:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your_mysql_password"
```

Do not commit real database credentials.

### Run the Backend

From the project directory:

```powershell
mvn spring-boot:run
```

The API starts at `http://localhost:8080`.

### Demo Accounts

The application creates these accounts on startup when they do not already exist:

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `Admin@123` |
| Tenant | `tenant` | `Tenant@123` |

Demo credentials are for local development and should be changed before deployment.

### Main API Routes

| Area | Base route |
|---|---|
| Dashboard | `/api/dashboard` |
| Properties | `/api/properties` |
| Rental units | `/api/units` |
| Tenants | `/api/tenants` |
| Leases | `/api/leases` |
| Maintenance | `/api/maintenance-requests` |
| Invoices and payments | `/api/rent/invoices`, `/api/rent/payments` |
| Authentication | `/api/auth/login`, `/api/auth/me`, `/api/auth/logout` |

Example:

```powershell
curl.exe http://localhost:8080/api/dashboard
```

### Build and Test

```powershell
mvn clean test
mvn package
```

The packaged application will be created in `target/`.

## Frontend

The frontend is an Angular 19 application.

### Frontend Prerequisites

- Node.js 20 or later
- npm

### Run the Frontend

In a second terminal:

```powershell
Set-Location frontend
npm ci
npm start
```

Open `http://localhost:4200`. The frontend calls the backend at `http://localhost:8080/api`; ensure the backend and MySQL are running. The backend CORS configuration allows the local Angular origin `http://localhost:4200`.

To create a production build:

```powershell
Set-Location frontend
npm ci
npm run build
```

## Security notes

- Keep database passwords and environment-specific settings outside source control.
- The included demo accounts are for local development only; change them before deployment.
- Review CORS, session handling, and database settings before public deployment.

## Author

Maintained by [roshansah-ai](https://github.com/roshansah-ai).
