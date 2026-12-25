# Day 11: Circuit Breaker Pattern Using Resilience4J

## 1. Project Overview

This project demonstrates the implementation of the **Circuit Breaker Pattern using Resilience4J** in a Spring Boot microservices architecture.

The Circuit Breaker Pattern helps prevent cascading failures between microservices. When a dependent service becomes unavailable, the circuit breaker detects failures and temporarily stops sending requests to that service.

In this project, the Student Service communicates with the Course Service. Resilience4J monitors the communication and provides a fallback response whenever the Course Service becomes unavailable.

## 2. Objectives

- Implement the Circuit Breaker Pattern using Resilience4J.
- Integrate Resilience4J with Spring Boot.
- Configure Circuit Breaker properties.
- Implement fallback methods.
- Handle failures between microservices.
- Understand CLOSED, OPEN, and HALF_OPEN states.
- Monitor Circuit Breaker health using Spring Boot Actuator.
- Test service failure and recovery using Postman.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Programming language |
| Spring Boot 4.2.1 | Application framework |
| Spring Cloud 2026.0.1 | Microservices support |
| Spring Cloud Circuit Breaker | Circuit Breaker abstraction |
| Resilience4J | Fault tolerance |
| Spring Data JPA | Database operations |
| MySQL 8.0 | Database |
| Netflix Eureka | Service discovery |
| Spring Cloud LoadBalancer | Client-side load balancing |
| Spring Boot Actuator | Application monitoring |
| Maven | Dependency management |
| Postman | API testing |
| Git and GitHub | Version control |

## 4. Project Architecture

The Student Service communicates with the Course Service through Spring Cloud LoadBalancer and Resilience4J.

```text
                  Client / Postman
                         |
                         v
                  Student Service
                    Port: 8081
                         |
                         v
                 Resilience4J
                  Circuit Breaker
                         |
                +--------+--------+
                |                 |
             CLOSED             OPEN
                |                 |
                v                 v
          Course Service      Fallback Method
             Port: 8082
                |
                v
             MySQL DB

             Eureka Server
              Port: 8761
```

### Communication Flow

1. The client sends a request to the Student Service.
2. The Student Service receives the request to retrieve courses.
3. Resilience4J monitors the request to the Course Service.
4. If the Course Service responds successfully, the response is returned.
5. If the Course Service fails, the Circuit Breaker records the failure.
6. When the configured failure threshold is reached, the circuit opens.
7. The fallback method returns an alternative response.
8. After the waiting period, the Circuit Breaker allows trial requests in HALF_OPEN state.
9. Depending on the trial results, the circuit closes or opens again.

## 5. Circuit Breaker States

Resilience4J supports different Circuit Breaker states.

### CLOSED State

- Normal operating state.
- Requests are allowed to reach the Course Service.
- Failures are monitored.
- The circuit opens when the configured failure threshold is reached.

### OPEN State

- The dependent service is considered unavailable.
- Requests are prevented from reaching the Course Service.
- The fallback method is executed.
- The circuit remains open for the configured waiting period.

### HALF_OPEN State

- The Circuit Breaker allows a limited number of trial requests.
- Successful trial requests allow the circuit to return to CLOSED.
- Failed trial requests cause the circuit to return to OPEN.

## 6. Resilience4J Configuration

The following configuration is added to the Student Service `application.properties` file.

```properties
# Resilience4J Circuit Breaker Configuration

resilience4j.circuitbreaker.instances.courseService.register-health-indicator=true

resilience4j.circuitbreaker.instances.courseService.sliding-window-type=COUNT_BASED

resilience4j.circuitbreaker.instances.courseService.sliding-window-size=5

resilience4j.circuitbreaker.instances.courseService.minimum-number-of-calls=5

resilience4j.circuitbreaker.instances.courseService.failure-rate-threshold=50

resilience4j.circuitbreaker.instances.courseService.wait-duration-in-open-state=10s

resilience4j.circuitbreaker.instances.courseService.permitted-number-of-calls-in-half-open-state=3

resilience4j.circuitbreaker.instances.courseService.automatic-transition-from-open-to-half-open-enabled=true
```

### Configuration Explanation

| Property | Value | Description |
|---|---|---|
| Sliding Window Type | COUNT_BASED | Counts requests to evaluate failures |
| Sliding Window Size | 5 | Maintains a window of 5 calls |
| Minimum Number of Calls | 5 | Minimum calls required before evaluating failure rate |
| Failure Rate Threshold | 50% | Opens the circuit when the failure threshold is reached |
| Wait Duration | 10 seconds | Time the circuit remains OPEN |
| Permitted Calls in HALF_OPEN | 3 | Number of trial requests allowed |
| Automatic Transition | true | Automatically transitions from OPEN to HALF_OPEN |

## 7. Implementation

### Resilience4J Dependency

The following dependency is added to the Student Service `pom.xml`.

```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-circuitbreaker-resilience4j</artifactId>
</dependency>
```

Spring Boot Actuator is also included for monitoring:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

### RestClient Configuration

A load-balanced RestClient is configured to communicate with the Course Service through Eureka service discovery.

```java
@Configuration
public class RestClientConfig {

    @Bean
    @LoadBalanced
    public RestClient.Builder restClientBuilder() {
        return RestClient.builder();
    }
}
```

### Circuit Breaker Implementation

The Student Service uses `CircuitBreakerFactory` to create a Circuit Breaker instance and execute the Course Service request.

```java
public List<Map<String, Object>> getAllCourses() {

    return circuitBreakerFactory
        .create("courseService")
        .run(
            () -> restClient.get()
                .uri("http://course-service/courses")
                .retrieve()
                .body(new ParameterizedTypeReference<
                    List<Map<String, Object>>>() {}),
            throwable -> getCourseFallback()
        );
}
```

### Fallback Method

When the Course Service is unavailable or the request fails, the fallback method returns an alternative response.

```java
private List<Map<String, Object>> getCourseFallback() {

    return List.of(
        Map.of(
            "message",
            "Course Service is currently unavailable. Please try again later."
        )
    );
}
```

## 8. API Endpoints

### Student Service

Base URL:

`http://localhost:8081`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Create a student |
| GET | `/students` | Retrieve all students |
| GET | `/students/{id}` | Retrieve a student by ID |
| PUT | `/students/{id}` | Update student details |
| DELETE | `/students/{id}` | Delete a student |
| GET | `/students/courses` | Retrieve courses through the Circuit Breaker |

### API Gateway

Base URL:

`http://localhost:8084`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve students through API Gateway |
| GET | `/api/students/courses` | Retrieve courses through API Gateway |

## 9. Spring Boot Actuator Monitoring

Spring Boot Actuator is used to monitor application health and Resilience4J metrics.

The following properties are configured in `application.properties`.

```properties
management.endpoints.web.exposure.include=health,info,metrics

management.endpoint.health.show-details=always

management.health.circuitbreakers.enabled=true
```

### Monitoring Endpoints

| Endpoint | Purpose |
|---|---|
| `/actuator/health` | Displays application and Circuit Breaker health |
| `/actuator/metrics` | Lists available application metrics |
| `/actuator/metrics/resilience4j.circuitbreaker.state` | Displays Circuit Breaker state metrics |

To inspect the Course Service Circuit Breaker:

`http://localhost:8081/actuator/health`

To inspect its state metric:

`http://localhost:8081/actuator/metrics/resilience4j.circuitbreaker.state?tag=name:courseService`

## 10. Testing and Execution

### Step 1: Start the Services

Start the required services:

| Service | Port |
|---|---:|
| Eureka Server | 8761 |
| Student Service | 8081 |
| Course Service | 8082 |
| Marks Service | 8083 |
| API Gateway | 8084 |

### Step 2: Verify Eureka Registration

Open:

`http://localhost:8761`

Verify that the microservices are registered successfully.

### Step 3: Test Student Service

Send a GET request:

`http://localhost:8081/students`

Verify that the Student Service returns student records.

### Step 4: Test Course Service Integration

Send:

`GET http://localhost:8081/students/courses`

When the Course Service is running, the Student Service successfully retrieves course information.

### Step 5: Test Fallback

1. Stop the Course Service.
2. Send a request to `/students/courses`.
3. Verify that the fallback response is returned.

Expected response:

```json
[
  {
    "message": "Course Service is currently unavailable. Please try again later."
  }
]
```

### Step 6: Test Recovery

1. Restart the Course Service.
2. Wait for the Circuit Breaker to permit requests again.
3. Send the request again.
4. Verify that the Course Service responds successfully.

### Step 7: Verify Circuit Breaker States

Use the Actuator health endpoint:

`http://localhost:8081/actuator/health`

Verify the following states:

- CLOSED: Normal communication.
- OPEN: Requests are blocked and fallback is executed.
- HALF_OPEN: Limited trial requests are permitted.

## 11. Screenshots and Test Evidence

The following screenshots document the Day 11 implementation and testing.

| No. | Screenshot | Description |
|---:|---|---|
| 01 | 01-All-Microservices-Registered | Microservices registered with Eureka |
| 02 | 02-Gateway-Student-Service-Success | Successful Student Service request through Gateway |
| 03 | 03-Direct-Student-Service-Success | Successful direct Student Service request |
| 04 | 04-Circuit-Breaker-Fallback | Fallback response when Course Service is unavailable |
| 05 | 05-Circuit-Breaker-Recovery | Successful communication after Course Service recovery |
| 06 | 06-Circuit-Breaker-Closed-State | Circuit Breaker in CLOSED state |
| 07 | 07-Circuit-Breaker-Half-Open-State | Circuit Breaker in HALF_OPEN state |
| 08 | 08-Circuit-Breaker-Open-State | Circuit Breaker in OPEN state |

## 12. Expected Results

The implementation demonstrates the following:

- Successful communication between Student Service and Course Service.
- Detection of failures using Resilience4J.
- Automatic fallback execution when the Course Service is unavailable.
- Prevention of repeated requests while the circuit is OPEN.
- Recovery testing after the dependent service becomes available.
- Monitoring of Circuit Breaker states through Spring Boot Actuator.

## 13. Conclusion

The Circuit Breaker Pattern was successfully implemented using Resilience4J in the Spring Boot microservices architecture.

The Student Service communicates with the Course Service through a load-balanced RestClient. Resilience4J monitors the communication and provides a fallback response when failures occur.

The CLOSED, OPEN, and HALF_OPEN states were tested and verified using Spring Boot Actuator. The implementation demonstrates how fault-tolerance mechanisms improve the reliability and resilience of distributed microservices applications.

---

**Project:** Wipro Full Stack Training

**Day:** 11

**Topic:** Circuit Breaker Pattern Using Resilience4J

**Repository:** WTN-FullStack-Practice