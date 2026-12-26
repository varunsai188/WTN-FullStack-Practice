
import { useEffect, useState } from "react";
import "./UseEffectDemo.css";

function LifecycleCounter() {
  const [count, setCount] = useState(0);

  // Mounting and unmounting
  useEffect(() => {
    console.log("1. useEffect: Component mounted");

    return () => {
      console.log("3. Cleanup: Component unmounted");
    };
  }, []);

  // Updating when count changes
  useEffect(() => {
    console.log("2. useEffect: Count updated to", count);
  }, [count]);

  return (
    <section className="effect-card">
      <span className="effect-tag">FUNCTION COMPONENT</span>

      <h2>Student Lifecycle Demo</h2>

      <p>
        Update the counter and observe the useEffect lifecycle.
      </p>

      <div className="effect-counter">
        <span>Current Count</span>
        <strong>{count}</strong>
      </div>

      <div className="effect-actions">
        <button onClick={() => setCount((prev) => prev + 1)}>
          Increment
        </button>

        <button
          className="effect-reset"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>

      <div className="effect-info">
        <h3>useEffect Lifecycle</h3>

        <ul>
          <li>Mounting: useEffect with empty dependency array</li>
          <li>Updating: useEffect with count dependency</li>
          <li>Unmounting: Cleanup function</li>
        </ul>
      </div>
    </section>
  );
}

function UseEffectDemo() {
  const [showComponent, setShowComponent] = useState(true);

  return (
    <main className="effect-page">
      <header className="effect-heading">
        <span>DAY 17 · EXERCISE 4</span>

        <h1>React useEffect Hook</h1>

        <p>
          Understand mounting, updating and unmounting using useEffect.
        </p>
      </header>

      <div className="effect-controls">
        <button
          onClick={() => setShowComponent((prev) => !prev)}
        >
          {showComponent ? "Unmount Component" : "Mount Component"}
        </button>
      </div>

      {showComponent ? (
        <LifecycleCounter />
      ) : (
        <div className="effect-empty">
          <h2>Component Unmounted</h2>

          <p>
            The Student Lifecycle component has been removed.
          </p>

          <p>
            Click Mount Component to display it again.
          </p>
        </div>
      )}

      <footer className="effect-footer">
        React Hooks · useEffect · Lifecycle Methods
      </footer>
    </main>
  );
}

export default UseEffectDemo;
