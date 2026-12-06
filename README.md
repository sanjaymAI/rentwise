# RentWise - Property Rental Management System



RentWise is a full-stack Property Rental Management System designed to simplify property operations, tenant administration, lease management, maintenance tracking, and rent payments.



## Project Structure



- `backend/` - Spring Boot REST API

- `frontend/` - Angular web application



## Technology Stack



### Backend

- Java 21

- Spring Boot 3.5.3

- Spring Data JPA

- Spring Security

- Maven

- MySQL 8



### Frontend

- Angular 19

- TypeScript

- HTML5

- CSS3



## Features



- Property and rental unit management

- Tenant management

- Lease administration

- Active lease overlap validation

- Rental unit status management

- Maintenance request tracking

- Rent invoice generation

- Payment tracking

- Authentication and role-based access

- Dashboard overview



## Prerequisites



- Java 21

- Maven

- MySQL 8

- Node.js and npm

- Angular CLI



## Backend Setup



1. Navigate to the backend directory.

2. Configure your MySQL database.

3. Set the database environment variables:

    - `DB_URL`

    - `DB_USERNAME`

    - `DB_PASSWORD`



4. Run the application:



```bash

mvn spring-boot:run

```



Backend runs at `http://localhost:8080`.



## Frontend Setup



1. Navigate to the frontend directory.

2. Install dependencies:



```bash

npm install

```



3. Start the Angular application:



```bash

npm start

```



Frontend runs at `http://localhost:4200`.



## Database



Database name: `rentwise_db`



The backend uses Spring Data JPA for database operations.



## Author



**Roshan Sah**



---



Developed as a full-stack property rental management project.


