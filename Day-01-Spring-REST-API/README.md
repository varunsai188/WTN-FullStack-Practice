# Student Management REST API

## 1. Project Overview

This project is a Student Management application developed using Spring Boot. It provides REST APIs to perform CRUD operations on student records.

## 2. Technologies Used

- Java
- Spring Boot
- Maven
- REST API
- Postman
- Git and GitHub

## 3. Student Information

Each student contains:

- Student ID
- Student Name
- Department
- Email
- Marks

## 4. REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /students | Retrieve all students |
| GET | /students/{id} | Retrieve student by ID |
| POST | /students | Add a new student |
| PUT | /students/{id} | Update student details |
| DELETE | /students/{id} | Delete a student |

## 5. How to Run

Navigate into the inner `student-management` folder and execute:

```powershell
.\mvnw.cmd spring-boot:run
```

Application URL: http://localhost:8080

## 6. API Testing

All five CRUD operations were tested using Postman.

The screenshots are available in the `screenshots` folder.

## 7. Data Storage

Student records are temporarily stored in memory using ConcurrentHashMap. Records are cleared when the application restarts.

## 8. Project Status

Exercise 1: Completed.
**Status:** Day 01 Exercise completed.