# Day 17: React Events, Hooks and Component Lifecycle

**Wipro Full Stack Development Training**

## 1. Overview

Day 17 focuses on handling user interactions in React and understanding how components behave during their lifecycle. The exercises cover React event handling, the `useRef` Hook, class component lifecycle methods, and the `useEffect` Hook in functional components.

## 2. Learning Objectives

- Handle click events, input changes, and form submissions in React.
- Use `useRef` to focus an input, read its current value, and access a DOM element.
- Understand mounting, updating, and unmounting in class components.
- Use `useEffect` to run side effects and return a cleanup function.
- Observe lifecycle behaviour through browser developer tools and Console messages.

## 3. Technologies and Tools

- React JS
- JavaScript (ES6+)
- Vite
- HTML and CSS
- Visual Studio Code
- Node.js and npm
- Google Chrome Developer Tools

## 4. Exercises Completed

### Exercise 1: React Event Handling

Implemented three event-handling examples:

- **onClick Event:** Clicking a button increases a counter.
- **onChange Event:** Typing in a text field updates a live preview of the student name.
- **onSubmit Event:** Submitting a form displays a confirmation message containing the entered name.

**Concepts:** `onClick`, `onChange`, `onSubmit`, event handlers, controlled inputs, and form submission.

### Exercise 2: React useRef Hook

Created a `useRef` demonstration with an input field and a heading.

- **Focus an Input Field:** Clicking **Focus Input** moves keyboard focus to the text field.
- **Read Input Value:** Clicking **Read Input Value** retrieves `inputRef.current.value` and displays it.
- **Access a DOM Element:** Clicking **Access DOM Element** updates the referenced heading through `headingRef`.

**Concepts:** `useRef`, `ref.current`, `focus()`, `select()`, reading input values, and DOM access.

### Exercise 3: React Class Component Lifecycle

Built a class component with a counter and controls to remove and restore the component.

- **Mounting:** `componentDidMount()` runs after the component is added to the page.
- **Updating:** `componentDidUpdate()` runs after the component updates.
- **Unmounting:** `componentWillUnmount()` runs before the component is removed.

**Concepts:** Class components, state updates, `componentDidMount()`, `componentDidUpdate()`, and `componentWillUnmount()`.

### Exercise 4: React useEffect Hook

Built a functional component that demonstrates lifecycle-style behaviour with `useEffect`.

- **Mounting:** `useEffect` with an empty dependency array runs after the component mounts.
- **Updating:** An effect with `count` in its dependency array runs when the count changes.
- **Cleanup:** The function returned by `useEffect` runs when the component unmounts.

**Concepts:** `useEffect`, dependency arrays, state-driven rendering, cleanup functions, and Console logging.

## 5. Project Structure

The following files contain the main Day 17 exercise implementations. Keep the exact filenames used in your project.

```text
Day-17-React-Events-and-Hooks/
└── student-react-app/
    └── src/
        ├── components/
        │   ├── EventHandling.jsx
        │   ├── EventHandling.css
        │   ├── UseRefDemo.jsx
        │   ├── UseRefDemo.css
        │   ├── [Lifecycle class component files]
        │   └── [useEffect component files]
        └── App.jsx
```

- `EventHandling.jsx`: React click, input-change, and form-submit examples.
- `UseRefDemo.jsx`: Focus, read input value, and access a DOM element using `useRef`.
- Lifecycle class component: Demonstrates class component lifecycle methods.
- `useEffect` component: Demonstrates mounting, updating, and cleanup using `useEffect`.
- `App.jsx`: Renders the exercise component currently being tested.

> Note: The lifecycle component filenames are shown descriptively. Retain the actual filenames in your project rather than creating duplicate files.

## 6. Running the Project

Open a terminal inside the `student-react-app` folder and run:

```bash
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite in the terminal (commonly `http://localhost:5173`) to view the application.

## 7. Verification and Testing

- **Exercise 1:** Click the counter button, type a name and verify the live preview, then submit the form.
- **Exercise 2:** Type a name, click **Focus Input** and verify focus; click **Read Input Value**; then test **Access DOM Element**.
- **Exercise 3:** Increment and reset the counter, unmount the component, and mount it again.
- **Exercise 4:** Increment and reset the counter, inspect mounting and updating messages in the browser Console, then unmount and verify the cleanup message.

## 8. Screenshot Evidence

The Day 17 exercises discussed here do not explicitly require screenshots. The following are suggested optional evidence filenames. Keep only the screenshots that you actually captured.

1. `01-event-handling.png`
2. `02-event-handling-live-preview.png`
3. `03-event-handling-form-submit.png`
4. `04-useref-focus-input.png`
5. `05-useref-read-input-value.png`
6. `06-useref-dom-access.png`
7. `07-useeffect-lifecycle-console.png`

Screenshot numbering resets to `01` for each new day.

## 9. Key Learning Outcomes

- React event handlers connect user actions to component behaviour.
- `useRef` retains a reference to a DOM element between renders.
- Class components provide explicit lifecycle methods.
- `useEffect` supports side effects and cleanup in functional components.
- Dependency arrays determine when effects run, and cleanup functions handle teardown.

## 10. Conclusion

Day 17 strengthened practical understanding of React interactions, refs, and component lifecycle management. The exercises progressed from handling browser events to accessing DOM elements and observing lifecycle behaviour in both class and functional components.
