
import { useRef, useState } from "react";
import "./UseRefDemo.css";

function UseRefDemo() {
  const inputRef = useRef(null);
  const headingRef = useRef(null);

  const [focusResult, setFocusResult] = useState("");
  const [readResult, setReadResult] = useState("");
  const [domMessage, setDomMessage] = useState(false);

  // 1. Focus the input and display its value
  function handleFocus() {
    const value = inputRef.current?.value.trim();

    inputRef.current?.focus();
    inputRef.current?.select();

    if (value) {
      setFocusResult(value);
    } else {
      setFocusResult("Please enter a student name first.");
    }
  }

  // 2. Read the input value independently
  function handleReadValue() {
    const value = inputRef.current?.value.trim();

    if (value) {
      setReadResult(value);
    } else {
      setReadResult("Please enter a student name first.");
    }
  }

  // 3. Access and modify a DOM element
  function handleChangeHeading() {
    const value = inputRef.current?.value.trim();

    if (!value) {
      headingRef.current.textContent =
        "Please enter a student name first!";

      headingRef.current.style.color = "#f87171";
      setDomMessage(false);
      return;
    }

    headingRef.current.textContent = `Welcome, ${value}!`;
    headingRef.current.style.color = "#8b9cff";

    setDomMessage(true);
  }

  // Clear previous results when input changes
  function handleInputChange() {
    setFocusResult("");
    setReadResult("");
    setDomMessage(false);

    headingRef.current.textContent = "Original Heading";
    headingRef.current.style.color = "#e8edf7";
  }

  return (
    <main className="ref-page">

      <header className="ref-heading">
        <span className="ref-tag">DAY 17 · EXERCISE 2</span>

        <h1>React useRef Hook</h1>

        <p>
          Focus inputs, read values and access DOM elements.
        </p>
      </header>

      {/* Section 1: Focus Input */}
      <section className="ref-card">
        <span className="ref-number">01</span>

        <h2>Focus an Input Field</h2>

        <p>
          Enter your name and click Focus Input to focus the
          field and display its value.
        </p>

        <input
          ref={inputRef}
          type="text"
          placeholder="Enter student name"
          onChange={handleInputChange}
        />

        <button onClick={handleFocus}>
          Focus Input
        </button>

        {focusResult && (
          <div className="ref-result">
            Focus Input Result: <strong>{focusResult}</strong>
          </div>
        )}
      </section>

      {/* Section 2: Read Input Value */}
      <section className="ref-card">
        <span className="ref-number">02</span>

        <h2>Read Input Value</h2>

        <p>
          Click Read Input Value to retrieve the current input value.
        </p>

        <button onClick={handleReadValue}>
          Read Input Value
        </button>

        {readResult && (
          <div className="ref-result">
            Read Input Result: <strong>{readResult}</strong>
          </div>
        )}
      </section>

      {/* Section 3: Access DOM Element */}
      <section className="ref-card">
        <span className="ref-number">03</span>

        <h2>Access a DOM Element</h2>

        <p>
          Change the heading directly through its DOM reference.
        </p>

        <h3 ref={headingRef}>
          Original Heading
        </h3>

        <button onClick={handleChangeHeading}>
          Access DOM Element
        </button>

        {domMessage && (
          <div className="ref-result">
            DOM element updated successfully!
          </div>
        )}
      </section>

      <footer className="ref-footer">
        React Hooks · useRef · DOM Access
      </footer>

    </main>
  );
}

export default UseRefDemo;
