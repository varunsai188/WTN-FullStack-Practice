
import { Component, useState } from "react";
import "./StudentLifecycle.css";

// Class component demonstrating lifecycle methods
class StudentLifecycle extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };

    console.log("1. Constructor: Component initialized");
  }

  // Called after the component is mounted
  componentDidMount() {
    console.log("2. componentDidMount(): Component mounted");

    console.log("Student Lifecycle Demo is now visible.");
  }

  // Called whenever the component updates
  componentDidUpdate(prevProps, prevState) {
    console.log("3. componentDidUpdate(): Component updated");

    console.log(
      "Previous count:",
      prevState.count,
      "| Current count:",
      this.state.count
    );
  }

  // Called just before the component is removed
  componentWillUnmount() {
    console.log("4. componentWillUnmount(): Component removed");
  }

  // Update component state
  handleIncrement = () => {
    this.setState((previousState) => ({
      count: previousState.count + 1,
    }));
  };

  handleReset = () => {
    this.setState({
      count: 0,
    });
  };

  render() {
    return (
      <section className="lifecycle-card">
        <span className="lifecycle-number">CLASS COMPONENT</span>

        <h2>Student Lifecycle Demo</h2>

        <p>
          Click the buttons to update the component and observe
          its lifecycle methods.
        </p>

        <div className="lifecycle-counter">
          <span>Current Count</span>
          <strong>{this.state.count}</strong>
        </div>

        <div className="lifecycle-actions">
          <button onClick={this.handleIncrement}>
            Increment
          </button>

          <button
            className="lifecycle-reset"
            onClick={this.handleReset}
          >
            Reset
          </button>
        </div>

        <div className="lifecycle-info">
          <h3>Lifecycle Methods</h3>

          <ul>
            <li>componentDidMount()</li>
            <li>componentDidUpdate()</li>
            <li>componentWillUnmount()</li>
          </ul>
        </div>
      </section>
    );
  }
}

// Parent component controls mounting and unmounting
function StudentLifecycleDemo() {
  const [showComponent, setShowComponent] = useState(true);

  return (
    <main className="lifecycle-page">
      <header className="lifecycle-heading">
        <span>DAY 17 · EXERCISE 3</span>

        <h1>React Component Lifecycle</h1>

        <p>
          Understand mounting, updating and unmounting.
        </p>
      </header>

      <div className="lifecycle-controls">
        <button
          onClick={() => setShowComponent(!showComponent)}
        >
          {showComponent ? "Unmount Component" : "Mount Component"}
        </button>
      </div>

      {showComponent ? (
        <StudentLifecycle />
      ) : (
        <div className="lifecycle-empty">
          <h2>Component Unmounted</h2>
          <p>
            The Student Lifecycle component has been removed.
          </p>
          <p>Click Mount Component to display it again.</p>
        </div>
      )}

      <footer className="lifecycle-footer">
        React Class Components · Lifecycle Methods
      </footer>
    </main>
  );
}

export default StudentLifecycleDemo;
