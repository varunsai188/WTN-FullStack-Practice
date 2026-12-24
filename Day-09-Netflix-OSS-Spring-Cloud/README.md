 Day 09: Netflix OSS and Spring Cloud

 Overview

This practical focuses on implementing service discovery and inter-service communication using Netflix Eureka, Spring Cloud LoadBalancer, and OpenFeign.

The Student Management Microservices application contains three independent services registered with a Eureka Discovery Server.

 Technologies Used

- Java 21
- Spring Boot
- Spring Cloud
- Netflix Eureka Server
- Eureka Discovery Client
- Spring Cloud LoadBalancer
- OpenFeign
- Maven
- MySQL
- Postman

 Project Architecture

The application consists of the following services:

| Application | Port | Purpose |
|---|---:|---|
| Eureka Discovery Server | 8761 | Service registration and discovery |
| Student Service | 8081 | Student management |
| Course Service | 8082 | Course management |
| Marks Service | 8083 | Marks management |

 Architecture Flow

1. Start the Eureka Discovery Server.
2. Student Service registers itself with Eureka.
3. Course Service registers itself with Eureka.
4. Marks Service registers itself with Eureka.
5. Eureka maintains the registered service instances.
6. Marks Service communicates with Student Service using OpenFeign and service discovery.

 Exercises Completed

 Exercise 1: Create a Eureka Discovery Server

- Created an independent Eureka Server application.
- Configured the Eureka Server dependency.
- Enabled the Eureka Server using `@EnableEurekaServer`.
- Configured the server to run on port 8761.
- Verified the Eureka dashboard.

 Exercise 2: Register Student Service with Eureka

- Added Eureka Discovery Client dependency.
- Configured the application name as `STUDENT-SERVICE`.
- Configured the Eureka server URL.
- Started the Student Service on port 8081.
- Verified its registration in Eureka.

 Exercise 3: Register Course Service with Eureka

- Configured Course Service as an independent application.
- Set its application name to `COURSE-SERVICE`.
- Configured Eureka client properties.
- Started the Course Service on port 8082.
- Verified its registration in Eureka.

 Exercise 4: Register Marks Service with Eureka

- Configured Marks Service as an independent application.
- Set its application name to `MARKS-SERVICE`.
- Configured Eureka client properties.
- Started the Marks Service on port 8083.
- Verified its registration in Eureka.

 Exercise 5: Verify Registered Services through Eureka Dashboard

- Opened the Eureka dashboard.
- Verified that Student Service, Course Service, and Marks Service were registered.
- Confirmed that all three services displayed an UP status.

Eureka Dashboard:

`http://localhost:8761`

 Exercise 6: Implement Service-to-Service Communication using Spring Cloud LoadBalancer and OpenFeign

- Added Spring Cloud OpenFeign dependency.
- Enabled Feign clients.
- Created a StudentClient interface.
- Configured the Feign client to communicate with Student Service using its Eureka service name.
- Implemented student details retrieval in Marks Service.
- Tested the service-to-service communication using Postman.

 API Testing

 Student Service

Base URL:

`http://localhost:8081`

Example endpoint:

`GET http://localhost:8081/students`

 Marks Service

Base URL:

`http://localhost:8083`

Student details endpoint:

`GET http://localhost:8083/marks/student-details/{studentId}`

Replace `{studentId}` with an actual student ID registered in Student Service.

 Screenshots

The `screenshots/` folder contains the practical execution evidence.

| Screenshot | Description |
|---|---|
| 01-Eureka-Server-Started | Eureka Discovery Server running |
| 02-Student-Service-Registered | Student Service registered |
| 03-Course-Service-Registered | Course Service registered |
| 04-Marks-Service-Registered | Marks Service registered |
| 05-All-Three-Services-Registered | All three services registered |
| 06-Eureka-Server-Started | Eureka dashboard verification |
| 07-Microservices-Registered | Microservices registration overview |
| 08-Feign-Client-Student-Details | Feign Client communication test |

 How to Run the Applications

Start the applications in the following order:

1. Start Eureka Discovery Server.
2. Start Student Service.
3. Start Course Service.
4. Start Marks Service.

Wait for all services to register with Eureka.

Open the dashboard:

`http://localhost:8761`

Use Postman to test the REST APIs and service-to-service communication.

 Learning Outcomes

- Understood service discovery in microservices architecture.
- Created and configured a Eureka Discovery Server.
- Registered multiple Spring Boot services with Eureka.
- Verified service registration and availability.
- Implemented service-to-service communication using OpenFeign.
- Understood client-side load balancing with Spring Cloud LoadBalancer.
- Tested microservices communication using Postman.

 Conclusion

Successfully implemented Netflix OSS and Spring Cloud service discovery using Eureka Server. Registered Student, Course, and Marks services and implemented service-to-service communication using OpenFeign and Spring Cloud LoadBalancer.

**Status:** All six practical exercises completed.