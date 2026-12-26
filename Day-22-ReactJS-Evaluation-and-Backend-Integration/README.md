# Day 22: ReactJS Evaluation and Backend Integration

## Project Overview

This project demonstrates the integration of a ReactJS frontend with a Spring Boot backend using REST APIs and Axios.

The application is a Student Management System that allows users to register, view, search, update, and delete student records. Student information is retrieved and managed through backend REST API endpoints.

## Technologies Used

### Frontend
- ReactJS
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Java
- Spring Boot
- Spring Web
- REST APIs
- Maven

### Development Tools
- Visual Studio Code
- IntelliJ IDEA / Eclipse
- Postman / Web Browser
- Git and GitHub
- Node.js and npm

## Project Structure

```text
Day-22-ReactJS-Evaluation-and-Backend-Integration/
│
├── student-react-app/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── studentApi.js
│   │   ├── components/
│   │   │   └── StudentList.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── README.md
│
├── student-backend/
│   └── src/
│       └── main/
│           └── java/
│               └── com/student/student_backend/
│                   └── controller/
│                       └── StudentController.java
│
├── screenshots/
│   ├── 01-backend-get-all-students
│   ├── 02-backend-get-student-by-id
│   ├── 03-react-springboot-axios-integration
│   ├── 04-student-registration-success
│   ├── 05-student-list
│   ├── 06-student-update-success
│   ├── 07-student-delete
│   ├── 08-student-search
│   └── 09-backend-error-handling
│
└── README.md
```

## Exercise 1: Connect React Frontend to Spring Boot REST APIs

The React frontend is connected to the Spring Boot backend using Axios.

**Backend API Base URL:**

```text
http://localhost:8080/api/students
```

**Frontend URL:**

```text
http://localhost:5173
```

The application retrieves student records from the Spring Boot REST API and displays them in the React dashboard.

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/{id}` | Retrieve a student by ID |
| POST | `/api/students` | Register a new student |
| PUT | `/api/students/{id}` | Update student details |
| DELETE | `/api/students/{id}` | Delete a student |

### Example Student JSON

```json
{
  "id": "2300030172",
  "name": "Donthula Varun Sai",
  "department": "Computer Science",
  "course": "Full Stack Development",
  "email": "varun@example.com"
}
```

## Exercise 2: Implement Student Management Operations

The application implements the following CRUD operations.

### 1. Student Registration

- Provides a form to enter student details.
- Accepts Student ID, Student Name, Department, Course and Email.
- Sends the student information to the backend using an HTTP POST request.
- Displays a success message after successful registration.

### 2. Student List

- Retrieves student records from the Spring Boot backend.
- Displays student information in a structured table.
- Shows the total number of registered students.

### 3. Student Update

- Provides an Edit option for each student.
- Loads the selected student's information into the registration form.
- Allows users to modify student details.
- Sends updated information using an HTTP PUT request.

### 4. Student Delete

- Provides a Delete option for each student.
- Displays a confirmation before deletion.
- Sends an HTTP DELETE request to the backend.
- Refreshes the student list after successful deletion.

### 5. Student Search

- Provides a search input field.
- Supports searching by Student Name or Student ID.
- Displays matching student records dynamically.

## Exercise 3: Display Loading and Error Messages

Loading and error handling are implemented using React state management.

### Loading Message

While student records are being retrieved from the backend, the application displays:

```text
Loading student records...
```

### Error Message

When the backend is unavailable or the API request fails, the application displays:

```text
Unable to load students. Check whether Spring Boot is running.
```

### Error Handling Features

- Handles backend connection failures.
- Displays appropriate error messages.
- Handles registration, update and deletion failures.
- Restores the application when the backend connection becomes available again.

## Exercise 4: Complete React Student Management Mini-Project

The final application combines ReactJS and Spring Boot into a complete Student Management Dashboard.

### Dashboard Features

- Professional and responsive user interface.
- Student registration form.
- Dynamic student records table.
- Student search functionality.
- Student update functionality.
- Student deletion functionality.
- Total student count.
- Loading and error messages.
- REST API integration using Axios.

### Sample Student Records

| Student ID | Student Name | Department | Course |
|---|---|---|---|
| 2300030172 | Donthula Varun Sai | Computer Science | Full Stack Development |
| 2300030173 | Rahul Kumar | Information Technology | Java Programming |
| 2300030174 | Priya Sharma | Computer Science | React JS |

Additional student records can be registered through the application.

## How to Run the Project

### Step 1: Start the Spring Boot Backend

Open the backend project in your Java IDE.

Run the Spring Boot application and verify that the backend is available at:

```text
http://localhost:8080
```

### Step 2: Test the Backend API

Open the following URL in a browser:

```text
http://localhost:8080/api/students
```

The API should return the student records in JSON format.

### Step 3: Start the React Frontend

Open a terminal inside the `student-react-app` directory.

Install dependencies:

```bash
npm.cmd install
```

Start the development server:

```bash
npm.cmd run dev
```

Open the application:

```text
http://localhost:5173
```

**Important:** Keep both the Spring Boot backend and React frontend running while testing the application.

## Screenshots

The `screenshots` folder contains evidence of the following:

1. Backend GET all students API response.
2. Backend GET student by ID API response.
3. React and Spring Boot Axios integration.
4. Student registration.
5. Student list.
6. Student update.
7. Student deletion.
8. Student search.
9. Backend connection error handling.

## Learning Outcomes

After completing this exercise, the following concepts were practised:

- Connecting ReactJS applications to Spring Boot backends.
- Understanding REST API communication.
- Using Axios for HTTP requests.
- Implementing GET, POST, PUT and DELETE operations.
- Managing application state using React Hooks.
- Handling asynchronous API requests.
- Implementing loading and error states.
- Building a complete full-stack CRUD application.
- Testing frontend and backend integration.

## Conclusion

Day 22 successfully demonstrates the integration of a ReactJS frontend with a Spring Boot REST API.

The completed Student Management System supports student registration, listing, searching, updating and deleting records. It also includes loading indicators and error handling for backend communication.

This exercise provides practical experience in full-stack application development and frontend-backend integration.

---

**Project:** Student Management System  
**Training:** Wipro Full Stack Development  
**Day:** 22  
**Topic:** ReactJS Evaluation and Backend Integration  
**Student ID:** 2300030172
