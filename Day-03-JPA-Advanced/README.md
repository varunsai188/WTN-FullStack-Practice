# Day 03 - Advanced Spring Data JPA

## Project Overview

This project demonstrates advanced Spring Data JPA concepts using Spring Boot and MySQL. It covers pagination, sorting, entity relationships, and custom JPQL queries as part of the Wipro TalentNext Full Stack Development hands-on lab exercises.

## Technologies Used

- Java 21
- Spring Boot 4.2.1
- Spring Data JPA
- Hibernate ORM
- MySQL 8.0
- Maven
- REST APIs
- Postman
- Visual Studio Code

## Project Structure

```text
Day-03-JPA-Advanced/
│
├── README.md
│
├── screenshots/
│   ├── 01-...
│   ├── 02-Pagination-Results.png
│   ├── 03-Sort-By-Name.png
│   ├── 04-Sort-By-Marks.png
│   ├── 05-Department-Filter.png
│   ├── ...
│   ├── 18-Create-Department.png
│   ├── 19-Create-Course.png
│   ├── 20-Assign-Department-To-Student.png
│   ├── 21-Assign-Course-To-Student.png
│   ├── 22-Assign-Address-To-Student.png
│   ├── 23-Verify-All-Student-Relationships.png
│   ├── 24-JPQL-Students-By-Marks.png
│   ├── 25-JPQL-Students-By-Department.png
│   └── 26-JPQL-Students-By-Course.png
│
└── student-management/
    ├── src/
    │   ├── main/
    │   │   ├── java/com/varunsai/student_management/
    │   │   │   ├── Student.java
    │   │   │   ├── Address.java
    │   │   │   ├── Department.java
    │   │   │   ├── Course.java
    │   │   │   ├── StudentController.java
    │   │   │   ├── StudentRepository.java
    │   │   │   ├── AddressRepository.java
    │   │   │   ├── DepartmentRepository.java
    │   │   │   ├── CourseRepository.java
    │   │   │   └── StudentManagementApplication.java
    │   │   │
    │   │   └── resources/
    │   │       └── application.properties
    │   │
    │   └── test/
    │
    ├── pom.xml
    └── mvnw.cmd
```

## Exercise 1: Pagination and Sorting

Implemented pagination and sorting using Spring Data JPA repository methods.

### 1. Pagination

Retrieve students page by page.

**Endpoint:**

```http
GET /students/page?page=0&size=5
```

### 2. Sort Students by Name

```http
GET /students/sort?field=studentName&direction=asc
```

### 3. Sort Students by Marks

```http
GET /students/sort?field=marks&direction=desc
```

### 4. Filter Students by Department

```http
GET /students/department/CSE
```

## Exercise 2: Entity Relationships

Implemented three JPA entity relationships.

### 1. One-to-One Relationship

**Student ↔ Address**

Each student is associated with an address.

```java
@OneToOne(cascade = CascadeType.ALL)
@JoinColumn(name = "address_id", referencedColumnName = "addressId")
private Address address;
```

### 2. One-to-Many and Many-to-One Relationship

**Department ↔ Students**

One department can have multiple students.

Department entity:

```java
@OneToMany(mappedBy = "department", cascade = CascadeType.ALL)
private List<Student> students = new ArrayList<>();
```

Student entity:

```java
@ManyToOne
@JoinColumn(name = "department_id")
private Department department;
```

### 3. Many-to-Many Relationship

**Students ↔ Courses**

A student can enroll in multiple courses, and a course can have multiple students.

Student entity:

```java
@ManyToMany
@JoinTable(
    name = "student_courses",
    joinColumns = @JoinColumn(name = "student_id"),
    inverseJoinColumns = @JoinColumn(name = "course_id")
)
private List<Course> courses = new ArrayList<>();
```

Course entity:

```java
@ManyToMany(mappedBy = "courses")
private List<Student> students = new ArrayList<>();
```

### Relationship API Endpoints

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Create Department | POST | `/students/departments` |
| Create Course | POST | `/students/courses` |
| Assign Address | POST | `/students/{id}/address` |
| Assign Department | POST | `/students/{id}/department/{departmentId}` |
| Assign Course | POST | `/students/{id}/courses/{courseId}` |
| Retrieve Student | GET | `/students/{id}` |

## Exercise 3: Custom JPQL Queries

Implemented custom JPQL queries using the `@Query` annotation and `@Param`.

### 1. Find Students by Marks

```java
@Query("SELECT s FROM Student s WHERE s.marks > :marks")
List<Student> findStudentsWithMarksAbove(
    @Param("marks") double marks);
```

**Endpoint:**

```http
GET /students/jpql/marks/90
```

### 2. Find Students by Department

```java
@Query("SELECT s FROM Student s WHERE LOWER(s.department.departmentName) = LOWER(:departmentName)")
List<Student> findStudentsByDepartmentJPQL(
    @Param("departmentName") String departmentName);
```

**Endpoint:**

```http
GET /students/jpql/department/CSE
```

### 3. Find Students by Course

```java
@Query("SELECT s FROM Student s JOIN s.courses c WHERE LOWER(c.courseName) = LOWER(:courseName)")
List<Student> findStudentsByCourseName(
    @Param("courseName") String courseName);
```

**Endpoint:**

```http
GET /students/jpql/course/Java%20Programming
```

## Database Configuration

Database: `studentdb`

Database tables:

- students
- addresses
- departments
- courses
- student_courses

Configure the database connection in `application.properties`.

The database password is supplied through the `DB_PASSWORD` environment variable and is not stored in the repository.

## How to Run the Project

### Step 1: Open the project directory

```powershell
cd Day-03-JPA-Advanced/student-management
```

### Step 2: Load the database password

```powershell
$env:DB_PASSWORD = [Environment]::GetEnvironmentVariable("DB_PASSWORD", "User")
```

### Step 3: Compile the project

```powershell
.\mvnw.cmd clean compile
```

### Step 4: Run the Spring Boot application

```powershell
.\mvnw.cmd spring-boot:run
```

Application URL:

```text
http://localhost:8080
```

## Testing

All implemented REST API endpoints were tested using Postman.

Successful responses included:

- `200 OK` - Successful GET and relationship operations.
- `201 Created` - Successful department and course creation.

The database relationships were also verified through MySQL Workbench.

## Learning Outcomes

- Understanding Spring Data JPA pagination and sorting.
- Implementing One-to-One entity relationships.
- Implementing One-to-Many and Many-to-One relationships.
- Implementing Many-to-Many relationships.
- Creating custom JPQL queries.
- Using `@Query` and `@Param`.
- Integrating Spring Boot with MySQL.
- Testing REST APIs using Postman.
- Understanding Hibernate entity mapping and foreign keys.

## Conclusion

Day 03 successfully demonstrates advanced Spring Data JPA features, including pagination, sorting, entity relationships, and custom JPQL queries. The project extends the previous Student Management REST API with relational database functionality and advanced data retrieval techniques.

**Status: Completed**