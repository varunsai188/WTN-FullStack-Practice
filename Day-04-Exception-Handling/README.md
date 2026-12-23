# Day 04: Exception Handling and REST API Validation

## Overview

This exercise implements custom exception handling and input validation in a Spring Boot REST API. It demonstrates how to handle application errors globally and validate incoming student data using Jakarta Bean Validation.

## Technologies Used

- Java 21
- Spring Boot 4.2.1
- Spring Data JPA
- MySQL 8.0
- Jakarta Bean Validation
- Maven
- Postman
- Visual Studio Code

## Exercise 1: Create Custom Exceptions

The following custom exceptions were implemented:

1. **StudentNotFoundException**: Handles requests for students who do not exist.
2. **DuplicateStudentException**: Handles attempts to create students with existing IDs.
3. **InvalidMarksException**: Handles invalid student marks.

These exceptions extend `RuntimeException` and provide meaningful error messages.

## Exercise 2: Global Exception Handling

Implemented global exception handling using:

- `@RestControllerAdvice`
- `@ExceptionHandler`

The `GlobalExceptionHandler` class handles:

| Exception | HTTP Status |
|---|---|
| StudentNotFoundException | 404 Not Found |
| DuplicateStudentException | 409 Conflict |
| InvalidMarksException | 400 Bad Request |
| MethodArgumentNotValidException | 400 Bad Request |

Error responses are returned in JSON format with meaningful messages and HTTP status information.

## Exercise 3: REST API Validation

Implemented input validation using Jakarta Bean Validation annotations and `@Valid`.

| Field | Validation |
|---|---|
| studentName | `@NotBlank` |
| email | `@NotBlank`, `@Email` |
| marks | `@DecimalMin("0.0")`, `@DecimalMax("100.0")` |

The POST and PUT endpoints use `@Valid` to validate incoming student data.

Invalid requests are rejected with HTTP 400 Bad Request and appropriate validation messages.

## API Testing

The following scenarios were tested using Postman:

| Test Scenario | Expected HTTP Status | Result |
|---|---|---|
| Request a non-existing student (ID 999) | 404 Not Found | Passed |
| Create a duplicate student (ID 101) | 409 Conflict | Passed |
| Submit marks greater than 100 | 400 Bad Request | Passed |
| Submit an empty student name | 400 Bad Request | Passed |
| Submit an invalid email address | 400 Bad Request | Passed |
| Create a valid student (ID 103) | 201 Created | Passed |

## Project Structure

```text
Day-04-Exception-Handling/
│
├── README.md
│
├── screenshots/
│   ├── 01-Student-Not-Found.png
│   ├── 02-Duplicate-Student.png
│   ├── 03-Invalid-Marks.png
│   ├── 04-Empty-Student-Name.png
│   └── 05-Invalid-Email.png
│
└── student-management/
    ├── src/
    │   └── main/
    │       ├── java/
    │       │   └── com/varunsai/student_management/
    │       │       ├── Student.java
    │       │       ├── StudentController.java
    │       │       ├── StudentNotFoundException.java
    │       │       ├── DuplicateStudentException.java
    │       │       ├── InvalidMarksException.java
    │       │       └── GlobalExceptionHandler.java
    │       └── resources/
    │           └── application.properties
    │
    └── pom.xml
```

## How to Run the Application

1. Open the `student-management` project folder.
2. Configure the MySQL database in `application.properties`.
3. Set the `DB_PASSWORD` environment variable.
4. Open a terminal and run:

```powershell
.\mvnw.cmd clean compile
```

5. Start the application:

```powershell
.\mvnw.cmd spring-boot:run
```

6. Test the REST API endpoints using Postman.

## Conclusion

Successfully implemented custom exceptions, global exception handling and REST API validation in a Spring Boot application.

All three exercises were implemented, and the application was successfully compiled and tested using Postman.