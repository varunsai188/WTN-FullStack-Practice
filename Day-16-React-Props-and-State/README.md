# Day 16: React Props and State

## Overview

This project contains the hands-on exercises for **React Props and
State**. It demonstrates reusable React components, passing data through
props, managing interactive UI state with the `useState` hook,
calculating student marks, and filtering student records.

The application was created using **React JS** and **Vite**.

## Technology Stack

* React JS
* JavaScript (ES6+)
* JSX
* CSS3
* React Hooks (`useState`)
* Vite
* Node.js
* npm

## Project Structure

``` text
Day-16-React-Props-and-State/
├── screenshots/
│   ├── 01-student-card-props.png
│   ├── 02-counter-usestate.png
│   ├── 03-marks-calculator-pass.png
│   ├── 04-marks-calculator-fail.png
│   ├── 05-student-search.png
│   └── 06-student-search-filter.png
└── student-react-app/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── Counter.jsx
    │   │   ├── Counter.css
    │   │   ├── Footer.jsx
    │   │   ├── Header.jsx
    │   │   ├── MarksCalculator.jsx
    │   │   ├── MarksCalculator.css
    │   │   ├── StudentCard.jsx
    │   │   ├── StudentCard.css
    │   │   ├── StudentCardList.jsx
    │   │   ├── StudentDetails.jsx
    │   │   ├── StudentList.jsx
    │   │   ├── StudentSearch.jsx
    │   │   └── StudentSearch.css
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

> The screenshot filenames above are the planned evidence filenames.
> Keep only the screenshots you actually capture and save.

## Exercises Completed

### Exercise 1: StudentCard component using props

Created a reusable `StudentCard` component that receives Student ID,
Student Name, Department, and Marks through props. Displayed five
student records using the reusable component.

**Concepts:** React components, JSX, props, reusable components,
component composition.

### Exercise 2: Counter application using `useState`

Created an interactive counter with Increase, Decrease, and Reset
buttons. The displayed counter value is managed using React's `useState`
hook.

**Concepts:** `useState`, state updates, event handling, re-rendering.

### Exercise 3: Marks calculator

Created a marks calculator for five subjects:

1. Java
2. Python
3. React JS
4. Database Management
5. Computer Networks

The application calculates total marks out of 500, average percentage,
and Pass or Fail.

**Pass rule:** A student must score at least 35 marks in every subject.
If any subject mark is below 35, the result is Fail.

**Test cases verified:**

Test   Marks                      Total   Average Result

\---

Pass   90, 85, 95, 80, 90     440 / 500    88.00% Pass
Fail   34, 60, 60, 50, 60     264 / 500    52.80% Fail

**Concepts:** `useState`, controlled inputs, form submission, array
methods, calculations, conditional rendering.

### Exercise 4: Student search application using state

Created a student directory containing five records. The search field
filters records as the user types. Students can be searched by name,
Student ID, department, or email. The application also includes a Clear
button and a message when no records match.

**Concepts:** `useState`, controlled inputs, `filter()`, string methods,
conditional rendering, list rendering and keys.

## Setup and Execution

### Prerequisites

Install Node.js and npm. Verify the installations:

``` bash
node --version
npm --version
```

### Run the application

Open a terminal in the `student-react-app` directory:

``` bash
cd student-react-app
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. The default Vite
address is:

``` text
http://localhost:5173/
```

If PowerShell blocks the `npm.ps1` script, use:

``` powershell
npm.cmd install
npm.cmd run dev
```

## Verification Summary

The four exercises were implemented and visually checked in the browser:

* Five student cards displayed using props.
* Counter controls rendered and updated the count.
* Marks calculator produced the expected Pass and Fail results.
* Student search displayed all five records and filtered the matching
record for the entered search term.

## Learning Outcomes

* Creating functional React components.
* Passing data through props.
* Building reusable components.
* Managing component state with `useState`.
* Handling click and input events.
* Working with controlled form inputs.
* Rendering lists with `map()` and filtering with `filter()`.
* Using conditional rendering.
* Organizing a React application into component and CSS files.

## Notes

* This is a standalone Day 16 React exercise project.
* It is kept separate from the Day 15 project.
* Do not commit the `node\_modules/` directory. It can be recreated
using `npm install`.
* Add the optional screenshots to the `screenshots/` folder if you
want to include visual evidence in the submission.

