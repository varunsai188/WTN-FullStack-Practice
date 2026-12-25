# Day 10: Spring Cloud Gateway

## Overview

This project demonstrates the implementation of an API Gateway using Spring Cloud Gateway, Netflix Eureka Service Discovery, and Spring Cloud LoadBalancer.

The API Gateway acts as a single entry point for multiple microservices. It receives client requests, identifies the appropriate service, and forwards requests using service discovery and load balancing.

## Technologies Used

- Java 21
- Spring Boot 4.2.1
- Spring Cloud 2026.0.1
- Spring Cloud Gateway
- Netflix Eureka Discovery Server
- Spring Cloud Netflix Eureka Client
- Spring Cloud LoadBalancer
- Maven
- Postman
- Visual Studio Code

## Project Structure

```text
Day-10-Spring-Cloud-Gateway/
│
├── README.md
│
├── screenshots/
│   ├── 01-API-Gateway-Project-Setup.png
│   ├── 02-API-Gateway-Application.png
│   ├── 03-Gateway-Configuration.png
│   ├── 04-API-Gateway-Started.png
│   ├── 05-Direct-Vs-Gateway-Access.png
│   ├── 06A-Gateway-Student-Routing.png
│   ├── 06B-Gateway-Course-Routing.png
│   ├── 06C-Gateway-Marks-Routing.png
│   └── 07-All-Services-Registered.png
│
└── api-gateway/
    ├── .mvn/
    ├── mvnw
    ├── mvnw.cmd
    ├── pom.xml
    └── src/
        └── main/
            ├── java/
            │   └── com/
            │       └── varunsai/
            │           └── gateway/
            │               └── ApiGatewayApplication.java
            │
            └── resources/
                └── application.yml
```

## Exercises Completed

### Exercise 1: Create an API Gateway Application

Created a Spring Boot application named `api-gateway`.

Configured the application to run on port **8084**.

Added the following dependencies:

- Spring Cloud Gateway
- Netflix Eureka Discovery Client
- Spring Cloud LoadBalancer
- Spring Boot Starter Test

### Exercise 2: Configure Gateway Routing

Configured three routes in `application.yml`.

| Route ID | Gateway Path | Destination Service |
|---|---|---|
| student-service | `/api/students/**` | STUDENT-SERVICE |
| course-service | `/api/courses/**` | COURSE-SERVICE |
| marks-service | `/api/marks/**` | MARKS-SERVICE |

Used `StripPrefix=1` to remove the `/api` prefix before forwarding requests to the respective services.

### Exercise 3: Send All Requests Through the Gateway

Configured the Gateway as the single entry point for accessing the microservices.

Gateway base URL:

```text
http://localhost:8084
```

Tested the following endpoints using Postman:

```http
GET http://localhost:8084/api/students
GET http://localhost:8084/api/courses
GET http://localhost:8084/api/marks
```

All three requests returned **200 OK**.

### Exercise 4: Test Service Discovery-Based Routing

Integrated API Gateway with Netflix Eureka Discovery Server.

Configured the service destinations using logical service names:

```yaml
uri: lb://STUDENT-SERVICE
uri: lb://COURSE-SERVICE
uri: lb://MARKS-SERVICE
```

The Gateway discovers the registered microservices through Eureka and uses Spring Cloud LoadBalancer to forward requests.

### Exercise 5: Verify Service Registration Through Eureka Dashboard

Started Eureka Discovery Server and registered all four applications.

| Application | Port | Status |
|---|---:|---|
| API-GATEWAY | 8084 | UP |
| STUDENT-SERVICE | 8081 | UP |
| COURSE-SERVICE | 8082 | UP |
| MARKS-SERVICE | 8083 | UP |

Verified that all four applications appeared as registered and healthy instances in the Eureka dashboard.

Eureka Dashboard:

```text
http://localhost:8761
```

### Exercise 6: Compare Direct Service Access with Gateway Access

Tested direct access to the Student Service:

```http
GET http://localhost:8081/students
```

Tested the same service through API Gateway:

```http
GET http://localhost:8084/api/students
```

Both requests returned **200 OK** with the same student information.

This confirmed that the Gateway successfully forwards client requests to the appropriate microservice.

## Application Configuration

### Gateway Configuration

The following configuration is used in `src/main/resources/application.yml`:

```yaml
server:
  port: 8084

spring:
  application:
    name: API-GATEWAY

  cloud:
    gateway:
      server:
        webflux:
          routes:
            - id: student-service
              uri: lb://STUDENT-SERVICE
              predicates:
                - Path=/api/students/**
              filters:
                - StripPrefix=1

            - id: course-service
              uri: lb://COURSE-SERVICE
              predicates:
                - Path=/api/courses/**
              filters:
                - StripPrefix=1

            - id: marks-service
              uri: lb://MARKS-SERVICE
              predicates:
                - Path=/api/marks/**
              filters:
                - StripPrefix=1

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/

  instance:
    prefer-ip-address: true
```

## How to Run the Application

Start the following applications in separate terminals:

1. Eureka Discovery Server.
2. Student Service.
3. Course Service.
4. Marks Service.
5. API Gateway.

Navigate to the API Gateway project directory:

```powershell
cd Day-10-Spring-Cloud-Gateway/api-gateway
```

Compile the application:

```powershell
.\mvnw.cmd clean compile
```

Run the application:

```powershell
.\mvnw.cmd spring-boot:run
```

Verify the application through:

```text
http://localhost:8084
```

Verify service registration through:

```text
http://localhost:8761
```

## Screenshots and Evidence

The `screenshots` folder contains the following evidence:

1. API Gateway project setup.
2. API Gateway application class.
3. Gateway routing configuration.
4. API Gateway startup.
5. Direct service access compared with Gateway access.
6. Student, Course and Marks routing through Gateway.
7. All four services registered in Eureka.

## Learning Outcomes

- Understood the role of an API Gateway in microservices architecture.
- Created and configured a Spring Cloud Gateway application.
- Implemented route predicates and filters.
- Integrated API Gateway with Netflix Eureka.
- Implemented service discovery-based routing.
- Used Spring Cloud LoadBalancer with logical service names.
- Tested direct service access and Gateway-based access using Postman.
- Verified microservice registration through the Eureka dashboard.

## Conclusion

Successfully implemented and tested an API Gateway using Spring Cloud Gateway and Netflix Eureka.

The Gateway provides a centralized entry point for Student, Course and Marks services. Service discovery and load balancing allow requests to be forwarded using registered service names instead of hardcoded service addresses.

**Day 10: Spring Cloud Gateway completed.**