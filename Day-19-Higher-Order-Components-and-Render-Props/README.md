# Day 19: Higher Order Components and Render Props

## Overview

This folder contains the Day 19 React hands-on exercises. The work
demonstrates reusable component patterns in React, including Higher
Order Components (HOCs), lifecycle logging, and the Render Props
pattern.

The exercises use student and course information to show how components
can be enhanced, reused, and supplied with data.

## Technologies Used

-   React
-   JavaScript (ES6+)
-   JSX
-   CSS3
-   Vite
-   React Hooks (`useEffect`)

## Project Structure

The Day 19 exercises are implemented in the React application's `src`
directory. The main files created for the exercises include:

``` text
student-react-app/
├── src/
│   ├── App.jsx
│   ├── LoggerDemo.jsx
│   ├── withLogger.jsx
│   ├── StudentList.jsx
│   ├── CourseList.jsx
│   ├── ComponentComparison.jsx
│   ├── ComponentComparison.css
│   └── ...
├── public/
├── package.json
└── README.md
```

The exact supporting filenames may vary depending on how the exercise
files were organized. Keep the files already created for each exercise
in the `src` directory.

## Exercises

### Exercise 1: Higher Order Component Demonstration

**Objective:** Understand how a Higher Order Component can enhance a
React component with additional functionality.

**Implementation:** - Created `LoggerDemo.jsx` as the demonstration
component. - Used a `withLogger` Higher Order Component to wrap and
enhance the demonstration component. - Used `useEffect` to log when the
wrapped component mounts and unmounts. - Rendered the enhanced component
in the application.

**Expected result:** - The page displays the Higher Order Component
demonstration. - The browser Developer Tools Console displays component
lifecycle log messages.

### Exercise 2: Apply a Higher Order Component to Student and Course Lists

**Objective:** Reuse logging functionality across multiple components.

**Implementation:** - Created or reused `StudentList` to display student
records. - Created or reused `CourseList` to display available
courses. - Wrapped both components using the `withLogger` HOC. - Used
the same logging behaviour for both enhanced components.

**Example data displayed:**

**Students** - Varun Sai, Computer Science - Rahul Kumar, Information
Technology - Priya Sharma, Data Science

**Courses** - Full Stack Development, 6 Months - Java Programming, 3
Months - React JS, 2 Months

**Expected result:** - Student and course information is displayed in
separate sections. - The Console logs mount and unmount messages for the
wrapped components.

### Exercise 3: React Render Props

**Objective:** Understand how a component can share data with another
component through a function passed as a prop.

**Implementation:** - Created a student data provider component. -
Passed a `render` function as a prop. - Supplied student data to that
function. - Used the function to decide how the student profile is
displayed.

**Student information displayed:**

  Field          Value
  -------------- ------------------------
  Student Name   Donthula Varun Sai
  Student ID     2300030172
  Department     Computer Science
  Course         Full Stack Development

**Expected result:** - The student profile is displayed using the Render
Props pattern. - The rendering function receives the student data and
controls its presentation.

### Exercise 4: Compare Normal Components, HOCs, and Render Props

**Objective:** Compare three React component approaches and understand
their differences.

**Implementation:** - Created `ComponentComparison.jsx`. - Created
`ComponentComparison.css`. - Added a Normal Component that directly
displays student information. - Added an HOC example that enhances a
component with lifecycle logging. - Added a Render Props example that
shares student data through a render function. - Added a comparison
section summarizing the purpose of each approach. - Applied responsive
CSS styling to create a three-card layout.

**Comparison:**

  -----------------------------------------------------------------------
  Approach                            Purpose
  ----------------------------------- -----------------------------------
  Normal Component                    Displays its own UI and content.

  Higher Order Component (HOC)        Enhances another component with
                                      reusable functionality.

  Render Props                        Shares data or behaviour through a
                                      function passed as a prop.
  -----------------------------------------------------------------------

**Expected result:** - Three styled cards display the same student
information using different component patterns. - A summary section
explains the differences. - The browser Console shows the HOC lifecycle
logging.

## Running the Application

Open a terminal in the React project directory:

``` powershell
cd student-react-app
```

Install dependencies if they are not already installed:

``` powershell
npm.cmd install
```

Start the Vite development server:

``` powershell
npm.cmd run dev
```

Open the local URL shown in the terminal, usually:

``` text
http://localhost:5173
```

If the development server is already running, save the files and refresh
the browser.

## How to Verify

1.  Open the application in the browser.
2.  Check that the Exercise 1 demonstration is displayed.
3.  Open Developer Tools with `F12` and select the Console tab to
    inspect lifecycle logs.
4.  Verify that the Exercise 2 student and course lists are displayed.
5.  Verify that Exercise 3 displays the student profile using Render
    Props.
6.  Verify that Exercise 4 displays all three approaches and the
    comparison summary.
7.  Resize the browser to check the responsive layout.

React StrictMode may cause additional mount and cleanup messages during
development. This is expected and does not by itself indicate an error.

## Screenshots

The lab exercises do not explicitly require screenshots. Screenshots may
be kept as optional evidence if desired.

Suggested filenames:

  Exercise           Optional screenshot filename
  ------------------ ---------------------------------------
  Exercise 1         `01-logger-demo.png`
  Exercise 2         `02-hoc-student-course-list.png`
  Exercise 3         `03-render-props-student-profile.png`
  Exercise 4         `04-component-comparison.png`
  Console evidence   `05-hoc-console-logs.png`

Only keep screenshot references for screenshots that you actually
capture.

## Learning Outcomes

After completing Day 19, the following concepts have been practised:

-   Understanding Higher Order Components in React.
-   Enhancing components with reusable functionality.
-   Using `useEffect` to observe component mounting and cleanup.
-   Applying one HOC to more than one component.
-   Passing functions as props using the Render Props pattern.
-   Comparing normal components, HOCs, and Render Props.
-   Organizing React components and styling with separate CSS files.

## Completion Summary

Day 19 covers Higher Order Components and Render Props through four
practical exercises. The completed work demonstrates lifecycle logging,
reusable component enhancement, data sharing through render functions,
and a visual comparison of the three approaches.
