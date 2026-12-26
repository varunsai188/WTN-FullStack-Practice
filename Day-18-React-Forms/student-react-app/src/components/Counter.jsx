
import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((previousCount) => previousCount + 1);
  };

  const decrement = () => {
    setCount((previousCount) => previousCount - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <section className="counter-card">
      <div className="counter-heading">
        <h2>React Counter</h2>
        <p>Manage the counter using useState</p>
      </div>

      <div className="counter-display">
        <span>Current Count</span>
        <strong>{count}</strong>
      </div>

      <div className="counter-actions">
        <button className="counter-btn decrement" onClick={decrement}>
          − Decrease
        </button>

        <button className="counter-btn reset" onClick={reset}>
          Reset
        </button>

        <button className="counter-btn increment" onClick={increment}>
          + Increase
        </button>
      </div>

      <p className="counter-note">
        Every button click updates the state and refreshes the display.
      </p>
    </section>
  );
}

export default Counter;
