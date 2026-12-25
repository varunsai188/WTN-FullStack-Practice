# \# Day 13: GenAI and Backend Evaluation

# 

# \## Student Management Microservices Application

# 

# \*\*Wipro TalentNext Full Stack Training\*\*

# 

# This project covers practical GenAI-assisted backend development and the implementation of a Student Management Microservices Application using Spring Boot, Spring Cloud, MySQL, Apache Kafka, and Resilience4J.

# 

# The project includes five exercises covering REST API test-case generation, Spring Boot exception debugging, SQL query generation, code review, and a backend microservices mini-project.

# 

# \---

# 

# \## 1. Project Objectives

# 

# The main objectives are:

# 

# \- Generate REST API test cases using Generative AI.

# \- Understand and debug Spring Boot exceptions using GenAI.

# \- Generate SQL queries and verify their correctness.

# \- Review Spring Boot service classes and identify code improvements.

# \- Develop a Student Management Microservices Application.

# \- Implement service discovery using Eureka Server.

# \- Configure API routing using Spring Cloud Gateway.

# \- Implement fault tolerance using Resilience4J.

# \- Implement event-driven communication using Apache Kafka.

# \- Connect microservices with MySQL databases.

# \- Document REST APIs and implement automated testing.

# 

# \---

# 

# \## 2. Technologies and Tools

# 

# | Technology | Version / Purpose |

# |---|---|

# | Java | 21 |

# | Spring Boot | 4.2.1 |

# | Spring Cloud | 2026.0.1 |

# | Apache Maven | Maven Wrapper / Maven 3.10.2 |

# | MySQL | 8.x |

# | Apache Kafka | 4.1.0 Docker image |

# | Spring Data JPA | Database persistence |

# | Spring Cloud Netflix Eureka | Service discovery |

# | Spring Cloud Gateway | API Gateway |

# | Resilience4J | Circuit breaker |

# | Spring Kafka | Event-driven communication |

# | JUnit 5 | Unit and application testing |

# | Mockito | Mocking dependencies |

# | Postman | REST API testing |

# | Docker Compose | MySQL and Kafka containers |

# | Git and GitHub | Version control |

# 

# \---

# 

# \## 3. Project Structure

# 

# ```text

# Day-13-GenAI-and-Backend-Evaluation/

# │

# ├── pom.xml

# ├── docker-compose.yml

# ├── .gitignore

# │

# ├── eureka-server/

# │   ├── pom.xml

# │   └── src/

# │

# ├── api-gateway/

# │   ├── pom.xml

# │   └── src/

# │

# ├── student-service/

# │   ├── pom.xml

# │   └── src/

# │       ├── main/

# │       │   ├── java/

# │       │   └── resources/

# │       └── test/

# │

# ├── course-service/

# │   ├── pom.xml

# │   └── src/

# │

# ├── marks-service/

# │   ├── pom.xml

# │   └── src/

# │

# ├── database/

# │   └── init.sql

# │

# ├── docs/

# │   ├── architecture.png

# │   ├── Exercise1\_TestCases.md

# │   ├── Exercise2\_Exception.md

# │   ├── Exercise3\_SQL.md

# │   └── Exercise4\_CodeReview.md

# │

# ├── postman/

# │   └── student-management.postman\_collection.json

# │

# └── README.md

# ```

# 

# \---

# 

# \# 4. Exercise 1: Generate REST API Test Cases Using GenAI

# 

# \### Objective

# 

# Use Generative AI to generate sample REST API test cases for Student, Course, and Marks Management APIs.

# 

# \### Test case categories

# 

# \- Positive test cases

# \- Negative test cases

# \- Input validation test cases

# \- Duplicate record test cases

# \- Resource not found test cases

# \- Boundary value test cases

# 

# \### Sample test cases

# 

# | Test | API | Expected result |

# |---|---|---|

# | Create student | POST /api/students | 201 Created |

# | Create duplicate student | POST /api/students | 409 Conflict |

# | Invalid student email | POST /api/students | 400 Bad Request |

# | Get all students | GET /api/students | 200 OK |

# | Get student by ID | GET /api/students/1 | 200 OK |

# | Get invalid student ID | GET /api/students/999 | 404 Not Found |

# | Create course | POST /api/courses | 201 Created |

# | Get all courses | GET /api/courses | 200 OK |

# | Create marks | POST /api/marks | 201 Created |

# | Invalid marks score | POST /api/marks | 400 Bad Request |

# | Get marks by student | GET /api/marks/student/1 | 200 OK |

# 

# \### GenAI usage

# 

# GenAI was used to generate test scenarios covering normal API behaviour, invalid inputs, duplicate records, and missing resources.

# 

# The test cases are documented in:

# 

# `docs/Exercise1\_TestCases.md`

# 

# The Postman collection is available in:

# 

# `postman/student-management.postman\_collection.json`

# 

# Actual response results should be recorded after executing the requests.

# 

# \---

# 

# \# 5. Exercise 2: Explain Spring Boot Exceptions Using GenAI

# 

# \### Objective

# 

# Use GenAI to understand Spring Boot exceptions and identify suitable debugging steps.

# 

# \### Sample exception

# 

# ```text

# UnsatisfiedDependencyException:

# Error creating bean with name 'studentController'

# 

# Caused by:

# 

# NoSuchBeanDefinitionException:

# No qualifying bean of type 'StudentService' available.

# ```

# 

# \### Explanation

# 

# This exception occurs when Spring cannot find or create a required bean.

# 

# For example, a StudentController requires StudentService through constructor injection, but Spring cannot locate a registered StudentService bean.

# 

# \### Debugging steps

# 

# 1\. Read the root cause in the exception stack trace.

# 2\. Check whether the service class has the `@Service` annotation.

# 3\. Verify package structure and component scanning.

# 4\. Check constructor dependencies.

# 5\. Verify Maven dependencies.

# 6\. Clean and rebuild the application.

# 7\. Review Spring Boot startup logs.

# 

# \### GenAI usage

# 

# GenAI was used to explain the exception, identify possible root causes, and suggest debugging procedures.

# 

# Documentation:

# 

# `docs/Exercise2\_Exception.md`

# 

# \---

# 

# \# 6. Exercise 3: Generate and Verify SQL Queries

# 

# \### Objective

# 

# Generate SQL queries using GenAI and verify their correctness against the Student Management database structure.

# 

# \### Database entities

# 

# \- Students

# \- Courses

# \- Marks

# 

# \### Sample SQL queries

# 

# \*\*Query 1: Retrieve students belonging to the CSE department\*\*

# 

# ```sql

# SELECT name

# FROM student\_db.students

# WHERE department = 'CSE'

# ORDER BY name;

# ```

# 

# \*\*Query 2: Retrieve student marks with course details\*\*

# 

# ```sql

# SELECT

# &#x20;   s.name,

# &#x20;   c.code,

# &#x20;   m.score

# FROM marks\_db.marks m

# JOIN student\_db.students s

# &#x20;   ON s.id = m.student\_id

# JOIN course\_db.courses c

# &#x20;   ON c.id = m.course\_id

# ORDER BY s.name, c.code;

# ```

# 

# \*\*Query 3: Calculate average marks for each course\*\*

# 

# ```sql

# SELECT

# &#x20;   c.code,

# &#x20;   AVG(m.score) AS average\_score

# FROM marks\_db.marks m

# JOIN course\_db.courses c

# &#x20;   ON c.id = m.course\_id

# GROUP BY c.code;

# ```

# 

# \*\*Query 4: Find the highest scorer\*\*

# 

# ```sql

# SELECT

# &#x20;   s.name,

# &#x20;   m.score

# FROM marks\_db.marks m

# JOIN student\_db.students s

# &#x20;   ON s.id = m.student\_id

# WHERE m.score = (

# &#x20;   SELECT MAX(score)

# &#x20;   FROM marks\_db.marks

# );

# ```

# 

# \*\*Query 5: Find students who have no marks records\*\*

# 

# ```sql

# SELECT s.name

# FROM student\_db.students s

# LEFT JOIN marks\_db.marks m

# &#x20;   ON s.id = m.student\_id

# WHERE m.id IS NULL;

# ```

# 

# \### Verification

# 

# The SQL queries are documented with expected results.

# 

# They must be executed against MySQL to verify actual results before submission.

# 

# Database documentation:

# 

# `docs/Exercise3\_SQL.md`

# 

# Database initialization script:

# 

# `database/init.sql`

# 

# \---

# 

# \# 7. Exercise 4: Review Spring Boot Service Classes Using GenAI

# 

# \### Objective

# 

# Use Generative AI to review a Spring Boot service class and identify possible improvements.

# 

# \### Code review areas

# 

# \- Dependency injection

# \- Exception handling

# \- Input validation

# \- Database operations

# \- Kafka message publishing

# \- Code readability

# \- Maintainability

# \- Testability

# 

# \### Identified improvements

# 

# | Problem | Recommended improvement |

# |---|---|

# | Field injection | Use constructor injection |

# | Missing validation | Add Jakarta validation annotations |

# | Missing resource handling | Return suitable 404 responses |

# | Direct repository access | Keep database logic inside service classes |

# | Poor error handling | Use meaningful exceptions |

# | Difficult unit testing | Use Mockito and dependency injection |

# 

# \### Result

# 

# GenAI was used to identify potential issues and recommend improvements to Spring Boot service-layer code.

# 

# Documentation:

# 

# `docs/Exercise4\_CodeReview.md`

# 

# \---

# 

# \# 8. Exercise 5: Backend Mini-Project

# 

# \## Student Management Microservices Application

# 

# \### Objective

# 

# Develop a backend Student Management Application using independent Spring Boot microservices.

# 

# \### Main components

# 

# 1\. Student Registration Service

# 2\. Course Management Service

# 3\. Marks Management Service

# 4\. Eureka Discovery Server

# 5\. API Gateway

# 6\. Resilience4J Circuit Breaker

# 7\. Apache Kafka Integration

# 8\. MySQL Database

# 9\. Swagger / OpenAPI Documentation

# 10\. JUnit and Mockito Testing

# 

# \---

# 

# \## 9. Student Registration Service

# 

# \*\*Application name:\*\* student-service

# 

# \*\*Port:\*\* 8081

# 

# \*\*Database:\*\* student\_service\_db

# 

# \### Responsibilities

# 

# \- Register new students.

# \- Retrieve all students.

# \- Retrieve student information by ID.

# \- Update student information.

# \- Delete student records.

# \- Publish student registration events to Kafka.

# 

# \### REST API endpoints

# 

# | HTTP Method | Endpoint | Operation |

# |---|---|---|

# | POST | /students | Create student |

# | GET | /students | Get all students |

# | GET | /students/{id} | Get student by ID |

# | PUT | /students/{id} | Update student |

# | DELETE | /students/{id} | Delete student |

# 

# \### Validation

# 

# Student registration includes validation for:

# 

# \- Student name

# \- Email format

# \- Marks between 0 and 100

# 

# \---

# 

# \## 10. Course Management Service

# 

# \*\*Application name:\*\* course-service

# 

# \*\*Port:\*\* 8082

# 

# \*\*Database:\*\* course\_service\_db

# 

# \### Responsibilities

# 

# \- Create courses.

# \- Retrieve all courses.

# \- Retrieve courses by ID.

# \- Update course information.

# \- Delete courses.

# \- Validate course information.

# 

# \### REST API endpoints

# 

# | HTTP Method | Endpoint | Operation |

# |---|---|---|

# | POST | /courses | Create course |

# | GET | /courses | Get all courses |

# | GET | /courses/{id} | Get course by ID |

# | PUT | /courses/{id} | Update course |

# | DELETE | /courses/{id} | Delete course |

# 

# \### Validation

# 

# \- Course name is required.

# \- Course code is required.

# \- Credits must be at least 1.

# 

# \---

# 

# \## 11. Marks Management Service

# 

# \*\*Application name:\*\* marks-service

# 

# \*\*Port:\*\* 8083

# 

# \*\*Database:\*\* marks\_service\_db

# 

# \### Responsibilities

# 

# \- Create marks records.

# \- Retrieve all marks.

# \- Retrieve marks by ID.

# \- Retrieve marks by student ID.

# \- Update marks.

# \- Delete marks.

# \- Retrieve student information through service communication.

# \- Consume Kafka student registration events.

# 

# \### REST API endpoints

# 

# | HTTP Method | Endpoint | Operation |

# |---|---|---|

# | POST | /marks | Create marks |

# | GET | /marks | Get all marks |

# | GET | /marks/{id} | Get marks by ID |

# | GET | /marks/student/{studentId} | Get marks by student |

# | PUT | /marks/{id} | Update marks |

# | DELETE | /marks/{id} | Delete marks |

# | GET | /marks/student-details/{studentId} | Get student details |

# 

# \---

# 

# \## 12. Eureka Discovery Server

# 

# \*\*Application name:\*\* eureka-server

# 

# \*\*Port:\*\* 8761

# 

# Eureka Server provides service discovery for the microservices.

# 

# \### Responsibilities

# 

# \- Maintain a registry of registered services.

# \- Allow services to discover each other.

# \- Support service-to-service communication.

# \- Provide a dashboard for service registration.

# 

# \### Eureka dashboard

# 

# ```text

# http://localhost:8761

# ```

# 

# \---

# 

# \## 13. API Gateway

# 

# \*\*Application name:\*\* API-GATEWAY

# 

# \*\*Port:\*\* 8084

# 

# Spring Cloud Gateway provides a single entry point for accessing backend microservices.

# 

# \### Configured routes

# 

# | Gateway endpoint | Destination |

# |---|---|

# | /api/students/\*\* | Student Service |

# | /api/courses/\*\* | Course Service |

# | /api/marks/\*\* | Marks Service |

# 

# \### Example API requests

# 

# ```text

# http://localhost:8084/api/students

# http://localhost:8084/api/courses

# http://localhost:8084/api/marks

# ```

# 

# The Gateway uses service discovery and LoadBalancer routing.

# 

# \---

# 

# \## 14. Resilience4J Circuit Breaker

# 

# Resilience4J is used in Marks Service to improve fault tolerance when communicating with other microservices.

# 

# \### Purpose

# 

# \- Handle failures in remote service calls.

# \- Prevent repeated requests to unavailable services.

# \- Provide fallback responses.

# \- Improve application resilience.

# 

# \### Circuit breaker states

# 

# | State | Description |

# |---|---|

# | CLOSED | Requests are allowed normally |

# | OPEN | Requests are blocked temporarily |

# | HALF\_OPEN | A limited number of requests are tested |

# 

# \### Failure testing

# 

# The expected failure scenario is to stop a dependent service, make a request through Marks Service, and observe the configured fallback behaviour.

# 

# Actual circuit breaker state transitions should be verified during runtime testing.

# 

# \---

# 

# \## 15. Apache Kafka Integration

# 

# Apache Kafka provides asynchronous event-driven communication.

# 

# \### Kafka configuration

# 

# | Property | Value |

# |---|---|

# | Broker | localhost:9092 |

# | Topic | student-events |

# | Producer | Student Service |

# | Consumer | Marks Service |

# | Consumer Group | marks-service-group |

# 

# \### Event communication flow

# 

# ```text

# Student Registration

# &#x20;       |

# &#x20;       v

# Student Service

# &#x20;       |

# &#x20;       v

# StudentRegisteredEvent

# &#x20;       |

# &#x20;       v

# Kafka Producer

# &#x20;       |

# &#x20;       v

# student-events Topic

# &#x20;       |

# &#x20;       v

# Kafka Consumer

# &#x20;       |

# &#x20;       v

# Marks Service

# ```

# 

# When a student is registered:

# 

# 1\. Student Service saves the student in MySQL.

# 2\. A student registration event is created.

# 3\. The event is published to Kafka.

# 4\. Marks Service consumes the event.

# 5\. The consumer receives the student details.

# 

# \---

# 

# \## 16. MySQL Database

# 

# MySQL is used for persistent storage.

# 

# \### Database configuration

# 

# | Microservice | Database |

# |---|---|

# | Student Service | student\_service\_db |

# | Course Service | course\_service\_db |

# | Marks Service | marks\_service\_db |

# 

# The applications use Spring Data JPA and Hibernate for database operations.

# 

# The database initialization file is:

# 

# ```text

# database/init.sql

# ```

# 

# \*\*Database setup note:\*\* The supplied initialization SQL currently uses `student\_db`, `course\_db`, and `marks\_db`, whereas the service properties use the `\_service\_db` names above. Align the database names before running the initialization script. Hibernate is configured to update the service tables.

# 

# The database password should be supplied through the `DB\_PASSWORD` environment variable.

# 

# \---

# 

# \## 17. Swagger and OpenAPI Documentation

# 

# The assignment requires API documentation using Swagger / OpenAPI.

# 

# The intended documentation covers:

# 

# \- Student REST APIs

# \- Course REST APIs

# \- Marks REST APIs

# \- HTTP methods

# \- Request bodies

# \- Response structures

# \- API descriptions

# \- HTTP response codes

# 

# \*\*Implementation status:\*\* The current service POM files do not contain a Springdoc OpenAPI dependency. Add and verify the dependency and Swagger UI before marking this requirement complete.

# 

# \---

# 

# \## 18. JUnit and Mockito Testing

# 

# JUnit and Mockito are used for automated testing.

# 

# \### Testing objectives

# 

# \- Verify application context startup.

# \- Test service-layer methods.

# \- Mock repository dependencies.

# \- Verify successful operations.

# \- Test error scenarios.

# \- Validate REST API behaviour.

# 

# \### Testing technologies

# 

# \- JUnit 5

# \- Mockito

# \- Spring Boot Test

# 

# \### Run tests

# 

# From the project root:

# 

# ```powershell

# mvn test

# ```

# 

# \### Build the complete project

# 

# ```powershell

# mvn clean verify

# ```

# 

# A successful build should finish with:

# 

# ```text

# BUILD SUCCESS

# ```

# 

# Record actual test results after execution.

# 

# \---

# 

# \# 19. Application Ports

# 

# | Component | Port |

# |---|---:|

# | Eureka Server | 8761 |

# | API Gateway | 8084 |

# | Student Service | 8081 |

# | Course Service | 8082 |

# | Marks Service | 8083 |

# | MySQL | 3306 |

# | Kafka | 9092 |

# 

# \---

# 

# \# 20. Application Setup and Execution

# 

# \## Prerequisites

# 

# Install:

# 

# \- JDK 21

# \- Docker Desktop

# \- Git

# \- Maven

# \- Postman

# \- Visual Studio Code or IntelliJ IDEA

# 

# Verify Java and Maven:

# 

# ```powershell

# java -version

# mvn -version

# docker --version

# git --version

# ```

# 

# Configure the database password:

# 

# ```powershell

# $env:DB\_PASSWORD = "root"

# ```

# 

# Use the actual password configured for your MySQL instance.

# 

# \## Step 1: Start Docker services

# 

# Open Docker Desktop.

# 

# Navigate to the project root:

# 

# ```powershell

# cd "Day-13-GenAI-and-Backend-Evaluation"

# ```

# 

# Start MySQL and Kafka:

# 

# ```powershell

# docker compose up -d

# ```

# 

# Verify:

# 

# ```powershell

# docker compose ps

# ```

# 

# \## Step 2: Build all microservices

# 

# From the project root:

# 

# ```powershell

# mvn clean verify

# ```

# 

# \## Step 3: Start Eureka Server

# 

# ```powershell

# mvn -pl eureka-server spring-boot:run

# ```

# 

# \## Step 4: Start Student Service

# 

# ```powershell

# mvn -pl student-service spring-boot:run

# ```

# 

# \## Step 5: Start Course Service

# 

# ```powershell

# mvn -pl course-service spring-boot:run

# ```

# 

# \## Step 6: Start Marks Service

# 

# ```powershell

# mvn -pl marks-service spring-boot:run

# ```

# 

# \## Step 7: Start API Gateway

# 

# ```powershell

# mvn -pl api-gateway spring-boot:run

# ```

# 

# Run each command in a separate terminal.

# 

# \---

# 

# \# 21. Postman API Testing

# 

# The Postman collection is provided at:

# 

# ```text

# postman/student-management.postman\_collection.json

# ```

# 

# \### Import instructions

# 

# 1\. Open Postman.

# 2\. Select Import.

# 3\. Choose the collection JSON file.

# 4\. Open the Student Management collection.

# 5\. Execute the requests.

# 6\. Verify the HTTP response codes and response bodies.

# 

# \### Gateway base URL

# 

# ```text

# http://localhost:8084

# ```

# 

# \### Example student registration request

# 

# ```http

# POST http://localhost:8084/api/students

# ```

# 

# Example JSON:

# 

# ```json

# {

# &#x20;   "studentName": "Ravi Kumar",

# &#x20;   "email": "ravi@example.com",

# &#x20;   "marks": 85.5

# }

# ```

# 

# \### Example course registration request

# 

# ```http

# POST http://localhost:8084/api/courses

# ```

# 

# Example JSON:

# 

# ```json

# {

# &#x20;   "courseName": "Java Programming",

# &#x20;   "courseCode": "CS101",

# &#x20;   "description": "Java and Spring Boot",

# &#x20;   "credits": 4

# }

# ```

# 

# Use the actual API responses to record test results.

# 

# \---

# 

# \# 22. Architecture Diagram

# 

# The architecture diagram is provided at:

# 

# ```text

# docs/architecture.png

# ```

# 

# It represents the Student Management Microservices Application and its major components:

# 

# \- API Gateway

# \- Eureka Discovery Server

# \- Student Service

# \- Course Service

# \- Marks Service

# \- MySQL

# \- Apache Kafka

# \- Service-to-service communication

# 

# \---

# 

# \# 23. Submission Checklist

# 

# The following items are required by the Day 13 assignment.

# 

# | Submission requirement | Location |

# |---|---|

# | Source code | Project root and service folders |

# | GitHub repository | GitHub |

# | Postman collection | postman/ |

# | Database scripts | database/init.sql |

# | Architecture diagram | docs/architecture.png |

# | Exercise 1 documentation | docs/Exercise1\_TestCases.md |

# | Exercise 2 documentation | docs/Exercise2\_Exception.md |

# | Exercise 3 documentation | docs/Exercise3\_SQL.md |

# | Exercise 4 documentation | docs/Exercise4\_CodeReview.md |

# | Exercise 5 mini-project | Five microservice folders |

# | Test evidence | Add actual execution results and screenshots |

# 

# \---

# 

# \# 24. Conclusion

# 

# The Day 13 project combines GenAI-assisted backend evaluation with practical microservices development.

# 

# It demonstrates the use of Spring Boot, Spring Cloud, Eureka, API Gateway, Resilience4J, Apache Kafka, MySQL, JUnit, Mockito, and Postman in a Student Management Application.

# 

# The project provides practical exposure to REST API development, database integration, distributed service communication, event-driven architecture, fault tolerance, debugging, code review, and automated testing.

# 

# \*\*Training:\*\* Wipro TalentNext Full Stack  

# \*\*Day:\*\* 13  

# \*\*Assignment:\*\* GenAI and Backend Evaluation  

# \*\*Project:\*\* Student Management Microservices Application  

# \*\*Language:\*\* Java 21  

# \*\*Framework:\*\* Spring Boot 4.2.1

