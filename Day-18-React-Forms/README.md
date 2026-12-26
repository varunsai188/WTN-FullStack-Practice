# Day 18: React Forms and Form Handling

## Overview

This folder contains the Day 18 Wipro Full Stack Development hands-on
exercises. The exercises focus on creating React forms, managing form
data, validating user input, and displaying submitted student details.

## Technologies Used

-   React
-   JavaScript (ES6+)
-   HTML5
-   CSS3
-   React Hooks: `useState` and `useRef`
-   Vite

## Project Structure

``` text
Day-18-React-Forms/
└── student-react-app/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

*The exact component filenames and folders may vary depending on the
implementation.*

## Exercises Completed

### Exercise 1: Student Registration Form

Created a student registration form with the following fields:

-   Student Name
-   Roll Number
-   Email
-   Department
-   Gender

The form provides a structured interface for entering student
information.

### Exercise 2: Controlled Components

Implemented controlled form inputs using React's `useState` Hook.

-   Each input value is managed through React state.
-   Input changes update the corresponding state.
-   A live preview displays the current form values.
-   The form includes a submit button.

### Exercise 3: Uncontrolled Components

Implemented an uncontrolled form using React's `useRef` Hook.

-   Input values are accessed through DOM references.
-   Student details are collected when the form is submitted.
-   Submitted details are displayed in a separate result section.

### Exercise 4: React Form Validation

Implemented validation before allowing form submission.

-   Required student information is checked.
-   Email and roll number are validated.
-   A success message is displayed when the entered details are valid.
-   Invalid or missing information is handled before submission.

### Exercise 5: Display Submitted Student Details

Created a student registration form with Submit and Reset actions.

After successful submission, the application displays the submitted
information in a separate card:

-   Student Name
-   Roll Number
-   Email
-   Department
-   Gender

The result section confirms successful submission and presents the
entered details clearly.

## Running the Project

Open a terminal in the `student-react-app` directory.

Install the project dependencies:

``` bash
npm.cmd install
```

Start the Vite development server:

``` bash
npm.cmd run dev
```

Open the local URL shown in the terminal, usually:

``` text
http://localhost:5173
```

To stop the development server, press `Ctrl + C` in the terminal.

## Verification Checklist

-   [x] Student registration form displayed.
-   [x] Controlled inputs update React state.
-   [x] Live preview reflects current form values.
-   [x] Uncontrolled inputs are read using `useRef`.
-   [x] Form validation is performed before submission.
-   [x] Submitted student details are displayed.
-   [x] Reset action is available in the submission exercise.

## Learning Outcomes

By completing Day 18, the following concepts were practised:

1.  Building forms in React.
2.  Understanding controlled and uncontrolled components.
3.  Managing form data with `useState`.
4.  Accessing input values with `useRef`.
5.  Validating user input before submission.
6.  Handling form submission and reset actions.
7.  Displaying submitted data dynamically.

## Notes

-   This project is intended for learning and practice.
-   Form submissions are handled on the client side unless a backend is
    connected.
-   No database persistence is implied by the successful submission
    message.
-   Screenshots are optional evidence unless the lab instructions
    specifically require them.

------------------------------------------------------------------------

**Day 18 Status:** All five exercises completed.
