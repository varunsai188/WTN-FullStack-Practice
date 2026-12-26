
import { useState } from "react";
import "./EventHandling.css";

function EventHandling() {
  const [clickCount, setClickCount] = useState(0);
  const [studentName, setStudentName] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  // onClick event
  function handleClick() {
    setClickCount((previousCount) => previousCount + 1);
  }

  // onChange event
  function handleChange(event) {
    setStudentName(event.target.value);
  }

  // onSubmit event
  function handleSubmit(event) {
    event.preventDefault();

    if (!studentName.trim()) {
      return;
    }

    setSubmittedName(studentName.trim());
    setStudentName("");
  }

  return (
    <main className="events-page">
      <section className="events-heading">
        <span className="events-tag">DAY 17 · EXERCISE 1</span>
        <h1>React Event Handling</h1>
        <p>
          Learn how React responds to clicks, input changes,
          and form submissions.
        </p>
      </section>

      <section className="event-card">
        <div className="event-number">01</div>
        <h2>onClick Event</h2>
        <p>Click the button to increase the counter.</p>

        <div className="counter-display">{clickCount}</div>

        <button className="event-button" onClick={handleClick}>
          Click Me
        </button>
      </section>

      <section className="event-card">
        <div className="event-number">02</div>
        <h2>onChange Event</h2>
        <p>Type your name and watch the value update.</p>

        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          type="text"
          placeholder="Enter your name"
          value={studentName}
          onChange={handleChange}
        />

        <div className="live-preview">
          <span>Live Preview</span>
          <strong>{studentName || "Your name will appear here"}</strong>
        </div>
      </section>

      <section className="event-card">
        <div className="event-number">03</div>
        <h2>onSubmit Event</h2>
        <p>Submit the form to display your student name.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="submitName">Student Name</label>
          <input
            id="submitName"
            type="text"
            placeholder="Enter your name"
            value={studentName}
            onChange={handleChange}
            required
          />

          <button className="event-button" type="submit">
            Submit Form
          </button>
        </form>

        {submittedName && (
          <div className="success-message">
            <strong>Form submitted successfully!</strong>
            <span>Welcome, {submittedName}.</span>
          </div>
        )}
      </section>

      <footer className="events-footer">
        React Events · onClick · onChange · onSubmit
      </footer>
    </main>
  );
}

export default EventHandling;
