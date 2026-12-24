# Day 05 - Spring Testing and Mocking

## Project Overview

This exercise demonstrates unit testing and integration testing in a Spring Boot Student Management REST API using JUnit 5, Mockito, and MockMvc.

## Technologies Used

- Java 21
- Spring Boot 4.2.1
- Maven
- Spring Data JPA
- MySQL 8.0
- JUnit 5
- Mockito
- MockMvc

## Exercise 1: JUnit Testing for StudentService

Created JUnit test cases for the `StudentService` class.

Implemented tests for:
- Student creation
- Student retrieval
- Student not found
- Student deletion
- Duplicate student handling

## Exercise 2: Student Service Test Scenarios

Verified the following operations:

1. Student creation
2. Student retrieval
3. Student not found
4. Student deletion

Also tested duplicate student handling to verify exception behaviour.

## Exercise 3: Mockito

Used Mockito to isolate the service layer from the database.

Mockito features implemented:

- `@Mock` - Creates a mock StudentRepository.
- `@InjectMocks` - Injects the mocked repository into StudentService.
- `when()` - Defines mock behaviour.
- `thenReturn()` - Specifies returned values.
- `verify()` - Verifies repository method calls.

## Exercise 4: REST API Integration Testing with MockMvc

Created `StudentControllerTest.java` to test REST API endpoints without starting an external server or using Postman.

Test scenarios:

1. Retrieve all students.
2. Retrieve student by ID.
3. Verify student not found.
4. Create a student.
5. Validate invalid student data.
6. Update a student.
7. Delete a student.

Used:
- `@SpringBootTest`
- `@AutoConfigureMockMvc`
- `MockMvc`
- `jsonPath()`
- `status()`

## Project Structure

```text
Day-05-Spring-Testing-and-Mocking/
│
├── screenshots/
│   ├── 01-StudentController-MockMvc-Tests.png
│   ├── 02-StudentService-JUnit-Mockito-Tests.png
│   └── 03-Complete-Test-Suite-Success.png
│
├── student-management/
│   ├── src/
│   │   ├── main/
│   │   │   └── java/com/varunsai/student_management/
│   │   │       ├── Student.java
│   │   │       ├── StudentRepository.java
│   │   │       ├── StudentService.java
│   │   │       ├── StudentController.java
│   │   │       └── StudentManagementApplication.java
│   │   │
│   │   └── test/
│   │       └── java/com/varunsai/student_management/
│   │           ├── StudentServiceTest.java
│   │           ├── StudentControllerTest.java
│   │           └── StudentManagementApplicationTests.java
│   │
│   ├── pom.xml
│   └── mvnw
│
└── README.md
```

## Running the Tests

Open a terminal inside the `student-management` directory.

Run all tests:

```powershell
.\mvnw.cmd clean test
```

Run service tests:

```powershell
.\mvnw.cmd -Dtest=StudentServiceTest test
```

Run controller integration tests:

```powershell
.\mvnw.cmd -Dtest=StudentControllerTest test
```

## Test Execution Results

| Test Class | Tests Passed |
|---|---:|
| StudentServiceTest | 5 |
| StudentControllerTest | 7 |
| StudentManagementApplicationTests | 1 |
| **Total** | **13** |

**Final Result: BUILD SUCCESS**

- Total tests: 13
- Failures: 0
- Errors: 0
- Skipped: 0

## Conclusion

Successfully implemented unit testing using JUnit 5 and Mockito and REST API integration testing using MockMvc.

All 13 automated tests executed successfully with zero failures or errors.