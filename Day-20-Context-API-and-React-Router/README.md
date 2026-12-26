# Day 20: Context API and React Router

## Project Overview

This React-based Student Management System was developed as part of the
Wipro Full Stack Development training. It demonstrates multi-page
navigation, shared state with the Context API, demo user authentication,
and protected routes.

## Objectives

-   Create Home, Students, Courses, and About pages.
-   Implement navigation using React Router.
-   Share student information using the Context API.
-   Create an authentication context with login and logout.
-   Protect the profile/dashboard route from unauthenticated access.

## Technologies Used

-   React JS
-   JavaScript
-   Vite
-   React Router DOM
-   React Context API
-   React Hooks
-   CSS

## Project Structure

``` text
Day-20-Context-API-and-React-Router/
├── README.md
└── student-react-app/
    ├── src/
    │   ├── components/
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   ├── StudentProvider.jsx
    │   │   ├── useStudent.js
    │   │   ├── AuthProvider.jsx
    │   │   └── useAuth.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Student.jsx
    │   │   ├── Courses.jsx
    │   │   ├── About.jsx
    │   │   ├── ContextDemo.jsx
    │   │   ├── Login.jsx
    │   │   └── Profile.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   └── index.css
    ├── package.json
    └── package-lock.json
```

This is the main structure; the project may contain additional CSS and
supporting files.

## Exercises Completed

### Exercise 1: Create Application Pages

Created the Home, Students, Courses, and About pages.

-   **Home:** Welcome section, summary statistics, and quick links.
-   **Students:** Student names, IDs, departments, and courses.
-   **Courses:** Course descriptions, durations, and learning topics.
-   **About:** Application purpose and technologies used.

### Exercise 2: Implement Navigation Using React Router

-   Configured `react-router-dom`.
-   Used `BrowserRouter`, `Routes`, and `Route` to define application
    routes.
-   Used `NavLink` for navigation and active-link styling.
-   Added a not-found route for unknown paths.

### Exercise 3: Implement Context API

-   Created a `StudentProvider` to store shared student information.
-   Used a custom `useStudent()` hook to access the context.
-   Displayed shared student information in multiple components without
    passing it through intermediate components using props.

### Exercise 4: Create User Authentication Context

-   Created an `AuthProvider` to manage authentication state.
-   Created a custom `useAuth()` hook to access authentication details
    and functions.
-   Implemented login and logout functionality.
-   Created a login page with email and password fields.
-   Added demo credentials for testing.

**Demo credentials**

  Field      Value
  ---------- ---------------------
  Email      `admin@example.com`
  Password   `admin123`

> This is a frontend training demonstration. The demo login is not
> production-grade authentication and does not provide server-side
> identity verification or secure credential storage.

### Exercise 5: Implement Protected Routes

-   Created a reusable `ProtectedRoute` component.
-   Checked authentication using `useAuth()`.
-   Used `Navigate` to redirect unauthenticated users to `/login`.
-   Used `Outlet` to render protected content for authenticated users.
-   Protected the `/profile` route.

**Expected behaviour**

1.  Opening `/profile` while logged out redirects to `/login`.
2.  Logging in with the demo credentials allows access to `/profile`.
3.  Logging out returns the user to the login page.
4.  Trying to open `/profile` after logout redirects to `/login` again.

## Running the Project

Open a terminal in the `student-react-app` folder and run:

``` bash
npm.cmd install
npm.cmd run dev
```

Open the local URL displayed by Vite, usually:

``` text
http://localhost:5173
```

If `react-router-dom` has not been installed, run:

``` bash
npm.cmd install react-router-dom
```

## Screenshot Evidence

These screenshots are useful optional evidence for the Day 20 exercises:

  ---------------------------------------------------------------------------
  Screenshot                              Description
  --------------------------------------- -----------------------------------
  `01-four-application-pages.png`         Main application pages

  `05-react-router-about.png`             About page navigation

  `06-context-api-dashboard.png`          Context API dashboard

  `07-user-login-page.png`                User login page

  `08-authenticated-user-profile.png`     Authenticated profile

  `09-protected-route-redirect.png`       Redirect when opening the protected
                                          route while logged out

  `10-protected-dashboard-access.png`     Access to the profile after login

  `11-protected-route-after-logout.png`   Redirect after logout
  ---------------------------------------------------------------------------

Use the filenames that match the screenshots actually saved in your Day
20 evidence folder. Screenshots are optional unless specifically
required by the lab instructions.

## Learning Outcomes

-   Building a multi-page React application.
-   Configuring routes and navigation with React Router.
-   Sharing application data with the Context API.
-   Creating reusable context providers and custom hooks.
-   Managing login and logout state.
-   Restricting route access based on authentication state.
-   Redirecting users with React Router navigation components.

## Conclusion

Day 20 demonstrates how React Router and the Context API work together
in a multi-page application. The Student Management System includes
public pages, shared student data, a demo authentication flow, and a
protected profile route.
