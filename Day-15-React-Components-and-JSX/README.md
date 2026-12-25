# Day 15: React Components and JSX

## Overview

This practical focuses on creating React functional components, displaying components inside the main application, building reusable components with props, and displaying multiple student records using component composition.

**Objective:** Build a Student Management System interface using React components and JSX.

## Technologies Used

* Node.js
* npm
* React JS
* Vite
* JavaScript
* JSX
* CSS
* Visual Studio Code

## Exercises Completed

### Exercise 1: Create React Components

Created the following functional components inside `src/components/`:

* `Header.jsx` – Displays the application header and portal welcome message.
* `Footer.jsx` – Displays the application footer.
* `StudentList.jsx` – Displays the student directory.
* `StudentDetails.jsx` – Displays detailed student information.

### Exercise 2: Display Components inside App.jsx

Imported and displayed the Header, Footer, StudentList, and StudentDetails components inside `App.jsx`.

### Exercise 3: Create a Reusable StudentCard Component

Created:

* `StudentCard.jsx` – A reusable component that accepts student information through props.
* `StudentCard.css` – Styles the reusable student card.

The component receives the following props:

* `name`
* `studentId`
* `course`
* `email`

### Exercise 4: Display Five Student Records using Component Composition

Created `src/StudentData.js` as the shared source of student records.

Created `StudentCardList.jsx` to display student cards by using JavaScript's `.map()` method and passing each record to the reusable `StudentCard` component.

The same five student records are used in both the Student Directory and Student Details sections.

## Student Records

|Student Name|Student ID|Course|Email|
|-|-:|-|-|
|Donthula Varun Sai|2300030172|Full Stack Development|varun@example.com|
|Rahul Kumar|2300030173|Computer Science|rahul@example.com|
|Priya Sharma|2300030174|Information Technology|priya@example.com|
|Arjun Reddy|2300030175|Software Engineering|arjun@example.com|
|Sneha Patel|2300030176|Data Science|sneha@example.com|

*The email addresses are sample placeholder values.*

## Project Structure

```text
Day-15-React-Components-and-JSX/
|
├── README.md
├── screenshots/
|
└── student-react-app/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── StudentList.jsx
    │   │   ├── StudentDetails.jsx
    │   │   ├── StudentCard.jsx
    │   │   ├── StudentCard.css
    │   │   └── StudentCardList.jsx
    │   │
    │   ├── StudentData.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    │
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

## How to Run the Project

Open a terminal in the `student-react-app` directory.

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

If using PowerShell and script execution blocks `npm`, use the Windows command shim:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL shown in the terminal. The default Vite URL is:

```text
http://localhost:5173/
```

## Learning Outcomes

After completing these exercises, I learned how to:

1. Create React functional components.
2. Organize components into separate files.
3. Import and render components inside `App.jsx`.
4. Pass data to reusable components using props.
5. Store student records in a JavaScript array.
6. Use `.map()` to render a list of components.
7. Use the `key` prop when rendering lists.
8. Compose multiple components to build a complete user interface.
9. Apply CSS to create a responsive Student Management dashboard.

## Completion Status

All four exercises in the Day 15 React Components and JSX lab section have been completed. The application was run locally and the final dashboard was visually verified with five student records displayed consistently in the directory and detailed student cards.

