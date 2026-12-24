Day 06: API Documentation Using OpenAPI and Swagger

 Objective
To integrate OpenAPI and Swagger UI into the Student Management REST API to generate interactive API documentation and simplify API testing.

 Technologies Used
- Java 21
- Spring Boot 4.2.1
- Spring Web MVC
- Spring Data JPA
- MySQL 8.0
- Maven
- Springdoc OpenAPI 3.2.1
- Swagger UI

 Implementation

 1. OpenAPI Dependency
Added the Springdoc OpenAPI dependency in `pom.xml`:

`springdoc-openapi-starter-webmvc-ui`
 2. API Documentation
Used OpenAPI annotations in `StudentController.java`:

- `@Tag` to group Student Management APIs.
- `@Operation` to describe API operations.
- `@ApiResponse` to document HTTP responses.
- `@ApiResponses` to document multiple response codes.
- `@Parameter` to describe request parameters.
- `@RequestBody` to document request body details.

 3. Swagger UI
Started the Spring Boot application and accessed the interactive documentation at:

`http://localhost:8080/swagger-ui/index.html`

 4. API Documentation Features
- View available REST API endpoints.
- Understand HTTP methods and endpoint descriptions.
- Inspect request parameters and JSON request bodies.
- View documented response codes.
- Test API endpoints directly through Swagger UI.

 API Endpoints Documented
- GET `/students`
- GET `/students/{id}`
- POST `/students`
- PUT `/students/{id}`
- DELETE `/students/{id}`
- GET `/students/department/{department}`
- GET `/students/name/{studentName}`
- GET `/students/marks-greater-than/{marks}`
- GET `/students/page`
- GET `/students/sort`
- POST `/students/departments`
- POST `/students/courses`
- POST `/students/{id}/address`
- POST `/students/{id}/department/{departmentId}`
- POST `/students/{id}/courses/{courseId}`
- JPQL-based student search endpoints

 Verification
Verified the following:
- OpenAPI specification is available at `/v3/api-docs`.
- Swagger UI loads successfully.
- GET Student API documentation displays parameters and response codes.
- POST Student API documentation displays its JSON request body.
- HTTP response documentation includes success, validation, duplicate-ID, and not-found responses.

 Screenshots
The `screenshots` folder contains:
1. Swagger UI overview.
2. GET Student API response documentation.
3. GET Student API parameters.
4. POST Student API request body.
5. POST Student validation response.
6. POST duplicate student response.

 Conclusion
Successfully integrated OpenAPI and Swagger UI into the Student Management application. The REST APIs are documented interactively, making endpoint discovery, request inspection, response documentation, and API testing easier.