# Day 08: Convert Monolith into Microservices

## Project Overview

This project demonstrates how to convert a monolithic application into three independent Spring Boot microservices.

Each microservice has its own Spring Boot application, REST controller, service layer, entity, repository, and MySQL database. Each service runs independently on a separate port and can be tested individually using Postman.

## Microservices Architecture

The project consists of three independent microservices:

| Microservice | Port | Database |
|---|---:|---|
| Student Service | 8081 | `student_service_db` |
| Course Service | 8082 | `course_service_db` |
| Marks Service | 8083 | `marks_service_db` |

### Project Structure

```text
Day-08-Convert-Monolith-into-Microservices/
│
├── student-service/
│   └── src/
│       └── main/
│           ├── java/com/varunsai/studentservice/
│           │   ├── controller/
│           │   │   └── StudentController.java
│           │   ├── entity/
│           │   │   └── Student.java
│           │   ├── repository/
│           │   │   └── StudentRepository.java
│           │   ├── service/
│           │   │   └── StudentService.java
│           │   └── StudentServiceApplication.java
│           └── resources/
│               └── application.properties
│
├── course-service/
│   └── src/
│       └── main/
│           ├── java/com/varunsai/course_service/
│           │   ├── controller/
│           │   │   └── CourseController.java
│           │   ├── entity/
│           │   │   └── Course.java
│           │   ├── repository/
│           │   │   └── CourseRepository.java
│           │   ├── service/
│           │   │   └── CourseService.java
│           │   └── CourseServiceApplication.java
│           └── resources/
│               └── application.properties
│
├── marks-service/
│   └── src/
│       └── main/
│           ├── java/com/varunsai/marks_service/
│           │   ├── controller/
│           │   │   └── MarksController.java
│           │   ├── entity/
│           │   │   └── Marks.java
│           │   ├── repository/
│           │   │   └── MarksRepository.java
│           │   ├── service/
│           │   │   └── MarksService.java
│           │   └── MarksServiceApplication.java
│           └── resources/
│               └── application.properties
│
└── screenshots/
```

## Technologies Used

- Java 21
- Spring Boot 4.2.1
- Spring Web MVC
- Spring Data JPA
- Hibernate ORM
- MySQL 8.0
- Maven
- Postman
- Visual Studio Code

## Exercises Completed

### Exercise 1: Create Independent Spring Boot Projects

Created three separate Spring Boot applications:

1. Student Service
2. Course Service
3. Marks Service

Each application has its own Maven configuration, source code, application entry point, and runtime configuration.

### Exercise 2: Create Separate REST Controllers and Service Classes

Implemented layered architecture in all three applications.

- **Controller Layer:** Handles HTTP requests and REST endpoints.
- **Service Layer:** Contains application business logic.
- **Repository Layer:** Handles database operations using Spring Data JPA.
- **Entity Layer:** Defines the database entities.

### Exercise 3: Configure Separate Databases

Configured three independent MySQL databases:

```sql
CREATE DATABASE student_service_db;
CREATE DATABASE course_service_db;
CREATE DATABASE marks_service_db;
```

Each microservice connects to its respective database.

Database configuration uses an environment variable for the password instead of storing credentials directly in the source code.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_service_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

The database URL is configured separately for each service.

### Exercise 4: Test Each Service Independently Using Postman

All three microservices were tested independently using Postman.

#### Student Service

Base URL: `http://localhost:8081/students`

| HTTP Method | Endpoint | Operation |
|---|---|---|
| POST | `/students` | Create a student |
| GET | `/students` | Retrieve all students |
| GET | `/students/{id}` | Retrieve a student by ID |
| PUT | `/students/{id}` | Update a student |
| DELETE | `/students/{id}` | Delete a student |

#### Course Service

Base URL: `http://localhost:8082/courses`

| HTTP Method | Endpoint | Operation |
|---|---|---|
| POST | `/courses` | Create a course |
| GET | `/courses` | Retrieve all courses |
| GET | `/courses/{id}` | Retrieve a course by ID |
| PUT | `/courses/{id}` | Update a course |
| DELETE | `/courses/{id}` | Delete a course |

#### Marks Service

Base URL: `http://localhost:8083/marks`

| HTTP Method | Endpoint | Operation |
|---|---|---|
| POST | `/marks` | Create marks |
| GET | `/marks` | Retrieve all marks |
| GET | `/marks/{id}` | Retrieve marks by ID |
| GET | `/marks/student/{studentId}` | Retrieve marks by student ID |
| PUT | `/marks/{id}` | Update marks |
| DELETE | `/marks/{id}` | Delete marks |

All CRUD operations were tested independently through Postman.

## How to Run the Applications

### Prerequisites

- Java 21
- MySQL Server
- Maven Wrapper
- Postman

### Step 1: Configure Database Password

Set the database password as a Windows user environment variable named `DB_PASSWORD`.

In a new PowerShell terminal, load it using:

```powershell
$env:DB_PASSWORD = [Environment]::GetEnvironmentVariable("DB_PASSWORD", "User")
```

### Step 2: Run Student Service

Open PowerShell inside the `student-service` folder.

```powershell
.\mvnw.cmd clean compile
.\mvnw.cmd spring-boot:run
```

Student Service starts at:

`http://localhost:8081`

### Step 3: Run Course Service

Open another PowerShell terminal inside the `course-service` folder.

```powershell
$env:DB_PASSWORD = [Environment]::GetEnvironmentVariable("DB_PASSWORD", "User")
.\mvnw.cmd clean compile
.\mvnw.cmd spring-boot:run
```

Course Service starts at:

`http://localhost:8082`

### Step 4: Run Marks Service

Open another PowerShell terminal inside the `marks-service` folder.

```powershell
$env:DB_PASSWORD = [Environment]::GetEnvironmentVariable("DB_PASSWORD", "User")
.\mvnw.cmd clean compile
.\mvnw.cmd spring-boot:run
```

Marks Service starts at:

`http://localhost:8083`

## Screenshot Evidence

The `screenshots/` directory contains Postman evidence for the three microservices.

| Screenshot Numbers | Description |
|---|---|
| 01 | Student Service Started |
| 02–06 | Student Service CRUD operations |
| 07 | Course Service Started |
| 08–13 | Course Service CRUD operations |
| 14 | Create Marks |
| 15–20 | Marks Service CRUD operations |

## Learning Outcomes

Through this exercise, I learned how to:

- Convert a monolithic application into independent microservices.
- Create multiple Spring Boot applications.
- Implement layered architecture in each microservice.
- Configure separate MySQL databases.
- Build RESTful CRUD APIs.
- Run and test services independently.
- Use Postman to verify API functionality.
- Manage database credentials using environment variables.

## Conclusion

Successfully developed three independent Spring Boot microservices: Student Service, Course Service, and Marks Service.

Each service runs on a separate port, maintains its own database, and provides RESTful CRUD operations. All three services were tested independently using Postman.

This exercise demonstrates the fundamental concepts of microservice architecture and independent service development.