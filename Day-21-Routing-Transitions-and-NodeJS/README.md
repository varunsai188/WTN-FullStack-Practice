# Day 21: Routing Transitions and Node.js

## Overview

Completed as part of the Wipro Full Stack Development training.

-   **Day:** 21
-   **Topic:** Routing Transitions and Node.js
-   **Frontend:** React.js, React Router DOM, Vite
-   **Backend:** Node.js HTTP module
-   **Language:** JavaScript

This project covers nested routing, dynamic routing using student IDs,
navigation between pages, a basic Node.js HTTP server, core Node.js
concepts, and a Node.js server that returns student information in JSON
format.

## Learning Objectives

-   Implement nested routes using React Router.
-   Implement dynamic routes using student IDs.
-   Navigate between pages using React Router links.
-   Create a basic HTTP server using Node.js.
-   Understand Node.js modules, npm, buffers, streams, and the file
    system.
-   Return student information from a Node.js server in JSON format.

## Project Structure

``` text
Day-21-Routing-Transitions-and-NodeJS/
├── student-react-app/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── PortalLayout.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Student.jsx
│   │   │   ├── StudentDetails.jsx
│   │   │   ├── Courses.jsx
│   │   │   └── About.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
├── node-server/
│   ├── server.js
│   ├── concepts.js
│   ├── student-server.js
│   ├── sample.txt
│   └── student.txt
└── README.md
```

*This lists the main files used for the exercises. Vite support files
and any additional project files may also be present.*

------------------------------------------------------------------------

## Exercise 1: Implement Nested Routing

**Objective:** Create nested routes for the Student Management Portal
using React Router.

### Implementation

-   Configured `BrowserRouter`, `Routes`, and `Route`.
-   Created a shared `PortalLayout` component.
-   Added nested pages for Home, Students, Courses, and About.
-   Used an index route to display the Home page inside the portal
    layout.
-   Used `Outlet` in the layout component to render the selected child
    route.

### Routes

  Page       Route
  ---------- --------------------
  Home       `/portal`
  Students   `/portal/students`
  Courses    `/portal/courses`
  About      `/portal/about`

**Result:** The portal displays a shared header, navigation menu,
content area, and footer. Selecting a navigation item displays the
corresponding page inside the shared layout.

## Exercise 2: Implement Dynamic Routing Using Student ID

**Objective:** Display an individual student's details using a dynamic
route parameter.

### Implementation

-   Created a dynamic route using a student ID parameter.
-   Used React Router's `useParams()` hook to read the ID from the URL.
-   Matched the ID against the available student records.
-   Displayed the selected student's profile.
-   Added a button to return to the Student Directory.

Example route:

``` text
/portal/students/2300030172
```

Student information displayed:

-   Student name
-   Student ID
-   Department
-   Course
-   Email
-   Academic year

**Result:** Selecting **View Details** for a student opens that
student's individual profile using the student ID in the URL.

## Exercise 3: Implement Navigation Between Pages

**Objective:** Navigate between portal pages using React Router.

### Implementation

-   Added navigation links for Overview, Students, Courses, and About.
-   Used React Router's `Link` component for navigation.
-   Used `NavLink` in the portal navigation to identify the active page.
-   Added a breadcrumb section.
-   Added navigation from an individual student profile back to the
    Student Directory.

**Result:** Users can move between portal pages without manually
entering each URL. The active navigation item is visually highlighted.

## Exercise 4: Create a Basic Node.js HTTP Server

**Objective:** Create a basic web server using Node.js's built-in HTTP
module.

**File:** `node-server/server.js`

### Implementation

-   Imported the built-in `http` module.
-   Created a server using `http.createServer()`.
-   Set the HTTP response status and content type.
-   Returned an HTML page from the server.
-   Started the server on port `3000`.

### Run the server

From the `node-server` directory:

``` bash
node server.js
```

Open:

``` text
http://localhost:3000
```

**Result:** The browser displays a welcome page confirming that the
Node.js HTTP server is running successfully.

## Exercise 5: Understand Core Node.js Concepts

**Objective:** Understand Node.js modules, npm, buffers, streams, and
the file system.

### 1. Node Modules

Modules are reusable pieces of code that provide specific functionality.

-   Core modules: built into Node.js, such as `http`, `fs`, and `path`.
-   Local modules: created within a project.
-   External modules: installed using npm.

Example:

``` javascript
const http = require("http");
const fs = require("fs");
const path = require("path");
```

### 2. npm

npm stands for Node Package Manager. It is used to manage packages and
dependencies in Node.js projects.

Common commands:

``` bash
npm init -y
npm install express
npm uninstall express
npm list
```

### 3. Buffers

Buffers handle binary data in Node.js.

Example:

``` javascript
const buffer = Buffer.from("Hello Node.js");

console.log(buffer);
console.log(buffer.toString());
```

### 4. Streams

Streams process data in smaller chunks instead of loading all the data
into memory at once.

Four main types:

-   Readable
-   Writable
-   Duplex
-   Transform

Example:

``` javascript
const fs = require("fs");

const stream = fs.createReadStream("sample.txt");

stream.on("data", (chunk) => {
  console.log(chunk.toString());
});
```

### 5. File System

The built-in `fs` module provides methods to create, read, update, and
delete files.

Example:

``` javascript
const fs = require("fs");

fs.writeFileSync("student.txt", "Welcome to Node.js");

const data = fs.readFileSync("student.txt", "utf8");

console.log(data);
```

### Practical demonstration

**File:** `node-server/concepts.js`

The demonstration:

-   Displays information about Node.js modules and npm.
-   Creates and reads a Buffer.
-   Reads a text file using a readable stream.
-   Creates and reads a student text file using the File System module.

Run:

``` bash
node concepts.js
```

**Result:** The terminal displays output for all five concepts. The
program also creates `sample.txt` and `student.txt` in the `node-server`
directory.

## Exercise 6: Create a Node.js Server That Returns Student Information in JSON Format

**Objective:** Create a Node.js HTTP server that returns student records
as a JSON response.

**File:** `node-server/student-server.js`

### Implementation

-   Imported the built-in `http` module.
-   Created an array containing three student records.
-   Included student ID, name, department, course, and email for each
    record.
-   Created an HTTP server using `http.createServer()`.
-   Set the response content type to `application/json`.
-   Returned the student data using `JSON.stringify()`.
-   Started the server on port `4000`.

### Run the server

``` bash
node student-server.js
```

Open:

``` text
http://localhost:4000
```

### Example JSON response

``` json
{
  "message": "Student information retrieved successfully",
  "totalStudents": 3,
  "students": [
    {
      "id": "2300030172",
      "name": "Donthula Varun Sai",
      "department": "Computer Science",
      "course": "Full Stack Development",
      "email": "varun@example.com"
    },
    {
      "id": "2300030173",
      "name": "Rahul Kumar",
      "department": "Information Technology",
      "course": "Java Programming",
      "email": "rahul@example.com"
    },
    {
      "id": "2300030174",
      "name": "Priya Sharma",
      "department": "Computer Science",
      "course": "React JS",
      "email": "priya@example.com"
    }
  ]
}
```

**Result:** The server successfully returns all three student records in
JSON format through the browser at `http://localhost:4000`.

------------------------------------------------------------------------

## How to Run the Project

### 1. Run the React application

Open a terminal and navigate to the React project:

``` bash
cd student-react-app
npm install
npm run dev
```

Open the Vite URL displayed in the terminal, usually:

``` text
http://localhost:5173
```

### 2. Run the basic Node.js HTTP server

Open a separate terminal:

``` bash
cd node-server
node server.js
```

Open:

``` text
http://localhost:3000
```

### 3. Run the Node.js concepts demonstration

From the `node-server` directory:

``` bash
node concepts.js
```

### 4. Run the student JSON server

From the `node-server` directory:

``` bash
node student-server.js
```

Open:

``` text
http://localhost:4000
```

**Note:** Run each server in its own terminal. Keep the terminal open
while testing the corresponding server. Stop a running server with
`Ctrl + C`.

## Technologies Used

-   React.js
-   JavaScript
-   React Router DOM
-   Vite
-   Node.js
-   Node.js HTTP module
-   Node.js File System (`fs`) module
-   Node.js Path (`path`) module
-   HTML
-   CSS
-   JSON

## Verification and Screenshots

The following screenshots can be saved as optional evidence in a Day 21
screenshots folder:

  ----------------------------------------------------------------------------------------
                           No. Screenshot filename                   Evidence
  ---------------------------- ------------------------------------- ---------------------
                            01 `01-nested-routing-home.png`          Nested routing Home
                                                                     page

                            02 `02-nested-routing-students.png`      Student Directory
                                                                     page

                            03 `03-dynamic-student-details.png`      Individual student
                                                                     details using student
                                                                     ID

                            04 `04-nodejs-http-server.png`           Basic Node.js HTTP
                                                                     server at port 3000

                            05 `05-nodejs-core-concepts.png`         Terminal output for
                                                                     the five Node.js
                                                                     concepts

                            06 `06-nodejs-student-json-server.png`   Student JSON response
                                                                     at port 4000
  ----------------------------------------------------------------------------------------

## Learning Outcomes

After completing Day 21, I learned how to:

-   Configure nested routes in a React application.
-   Use dynamic route parameters to display individual student
    information.
-   Navigate between pages using React Router.
-   Create an HTTP server using Node.js.
-   Understand Node.js modules and npm.
-   Work with buffers and streams.
-   Perform file operations using the File System module.
-   Return structured student information through a JSON API response.

## Completion Status

  ------------------------------------------------------------------------
                      Exercise Description           Status
  ---------------------------- --------------------- ---------------------
                             1 Implement nested      Completed
                               routing               

                             2 Implement dynamic     Completed
                               routing using student 
                               ID                    

                             3 Implement navigation  Completed
                               between pages         

                             4 Create a basic        Completed
                               Node.js HTTP server   

                             5 Understand Node.js    Completed
                               modules, npm,         
                               buffers, streams, and 
                               file system           

                             6 Create a Node.js      Completed
                               server returning      
                               student information   
                               in JSON format        
  ------------------------------------------------------------------------

**Day 21: All 6 exercises completed and verified.**
