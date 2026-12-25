Day 14: React JS Hands-on Lab Exercises

Overview

This practical introduces React JS and the setup of a frontend development environment using Node.js, npm, and Vite.

Objective: Learn React project setup and create a Welcome component displaying student information.

Technologies Used

- Node.js: v24.18.1
- npm: v11.16.0
- React JS
- Vite: v8.4.6
- JavaScript
- JSX
- CSS
- Visual Studio Code

Exercises Completed

Exercise 1: Install Node.js and npm

Installed and verified Node.js and npm.

Verification commands:

node --version
npm --version

Verified versions:

- Node.js: v24.18.1
- npm: 11.16.0

Exercise 2: Create a React Application

Created a React application using Vite.

Project creation command:

npm create vite@latest student-react-app -- --template react

Selected:

- Linter: ESLint
- Vite DevTools: No
- Install with npm and start now: Yes

Vite automatically installed the dependencies and started the development server.

Development URL:

http://localhost:5173/

Exercise 3: Understand React Project Structure

Explored the following project files and folders:

| File or Folder | Purpose |
| package.json | Contains project information, dependencies, and scripts |
| src/ | Contains the application’s source code |
| public/ | Stores static assets |
| App.jsx | Main React application component |
| main.jsx | Entry point that renders the React application |

Exercise 4: Create a Welcome Component

Created a reusable React component named Welcome.jsx.

The component displays:

- Student Name: Donthula Varun Sai
- Student ID: 2300030172
- Technology: Full Stack Development
- Framework: React JS

Imported and rendered the Welcome component inside App.jsx and applied styling using App.css.

Verified the final output in the browser.

Project Structure

Day-14-React-Setup/
│
├── README.md
│
└── student-react-app/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── Welcome.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    │
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    └── vite.config.js

How to Run the Project

Open a terminal in the project directory.

cd student-react-app

Install dependencies if they are not already installed:

npm install

Start the development server:

npm run dev

Open the local URL displayed in the terminal, normally:

http://localhost:5173/

Learning Outcomes

After completing these exercises, I learned how to:

1. Install and verify Node.js and npm.
2. Create a React application using Vite.
3. Understand the basic React project structure.
4. Create reusable functional components.
5. Import and render components in React.
6. Apply CSS styling to React components.
7. Run and verify a React application locally.

Completion Status

All four exercises in the Day 14 React JS Hands-on Lab section have been completed and the final application output has been verified in the browser.
