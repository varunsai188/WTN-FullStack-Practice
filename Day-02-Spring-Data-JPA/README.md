# Day 02: Spring Data JPA and Database Connectivity

## 1. Project Overview

This project demonstrates database connectivity using Spring Boot, Spring Data JPA, Hibernate, and MySQL.

The application manages student records through REST APIs and stores the data permanently in a MySQL database.

## 2. Technologies Used

- Java 21
- Spring Boot 4.2.1
- Spring Data JPA
- Hibernate ORM
- MySQL 8.0
- Maven
- Postman
- MySQL Workbench
- Visual Studio Code

## 3. Project Structure

```text
Day-02-Spring-Data-JPA/
│
├── screenshots/
│
├── student-management/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/varunsai/student_management/
│   │   │   │       ├── Student.java
│   │   │   │       ├── StudentController.java
│   │   │   │       ├── StudentRepository.java
│   │   │   │       └── StudentManagementApplication.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   ├── pom.xml
│   └── mvnw.cmd
│
└── README.md
```

## 4. Database Configuration

**Database Name:** `studentdb`

**Table Name:** `students`

Database connection is configured in `application.properties`.

Database password is supplied through the `DB_PASSWORD` environment variable.

## 5. Student Entity

The Student entity maps Java objects to the MySQL `students` table.

Fields:

- studentId
- studentName
- department
- email
- marks

JPA annotations used:

- `@Entity`
- `@Table`
- `@Id`

## 6. Student Repository

`StudentRepository` extends `JpaRepository<Student, Integer>`.

Built-in repository methods:

- `save()`
- `findAll()`
- `findById()`
- `deleteById()`

### Custom Repository Methods

- `findByDepartment()`
- `findByStudentName()`
- `findByMarksGreaterThan()`

Spring Data JPA automatically generates queries based on these method names.

## 7. REST API Endpoints

Base URL: `http://localhost:8080/students`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Retrieve all students |
| GET | `/students/{id}` | Retrieve student by ID |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |
| GET | `/students/department/{department}` | Search by department |
| GET | `/students/name/{studentName}` | Search by student name |
| GET | `/students/marks-greater-than/{marks}` | Search by marks |

## 8. Sample Student JSON

```json
{
  "studentId": 101,
  "studentName": "Ravi Kumar",
  "department": "CSE",
  "email": "ravi@gmail.com",
  "marks": 85.5
}
```

## 9. Execution Steps

1. Create the MySQL database named `studentdb`.
2. Configure the database connection in `application.properties`.
3. Set the `DB_PASSWORD` environment variable.
4. Open the project in Visual Studio Code.
5. Run the application using Maven:

```powershell
.\mvnw.cmd spring-boot:run
```

6. Test the REST API endpoints using Postman.
7. Verify student records using MySQL Workbench.

## 10. Testing and Verification

The following operations were successfully tested:

- Student insertion using POST.
- Retrieval of all student records.
- Retrieval of a student by ID.
- Student record updates using PUT.
- Student deletion using DELETE.
- Searching students by department.
- Searching students by name.
- Searching students by marks greater than a specified value.
- Direct verification of database records using MySQL Workbench.

**Build Result:** BUILD SUCCESS

**Database Verification:** Successful

## 11. Learning Outcomes

- Understanding Spring Data JPA and Hibernate.
- Connecting Spring Boot applications with MySQL.
- Creating JPA entities and repositories.
- Implementing CRUD operations using JpaRepository.
- Developing custom repository query methods.
- Testing REST APIs using Postman.
- Verifying persistent data using MySQL Workbench.

---

**Program:** Wipro TalentNext Full Stack Development

**Exercise:** Day 02 - Spring Data JPA and Database Connectivity

**Repository:** WTN-FullStack-Practice