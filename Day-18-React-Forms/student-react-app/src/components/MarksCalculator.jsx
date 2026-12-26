
import { useState } from "react";
import "./MarksCalculator.css";

function MarksCalculator() {
  const [marks, setMarks] = useState(["", "", "", "", ""]);
  const [result, setResult] = useState(null);

  const subjects = [
    "Java",
    "Python",
    "React JS",
    "Database Management",
    "Computer Networks",
  ];

  const handleChange = (index, value) => {
    const updatedMarks = [...marks];
    updatedMarks[index] = value;
    setMarks(updatedMarks);
    setResult(null);
  };

  const calculateResults = (event) => {
    event.preventDefault();

    const enteredMarks = marks.map(Number);

    const total = enteredMarks.reduce(
      (sum, mark) => sum + mark,
      0
    );

    const average = total / marks.length;

    const passed = enteredMarks.every((mark) => mark >= 35);

    setResult({
      total,
      average,
      status: passed ? "Pass" : "Fail",
    });
  };

  return (
    <section className="marks-container">
      <div className="marks-heading">
        <h2>Student Marks Calculator</h2>
        <p>Enter marks for all five subjects to calculate results.</p>
      </div>

      <form onSubmit={calculateResults}>
        <div className="marks-input-grid">
          {subjects.map((subject, index) => (
            <div className="marks-field" key={subject}>
              <label htmlFor={`subject-${index}`}>
                {subject}
              </label>

              <input
                id={`subject-${index}`}
                type="number"
                min="0"
                max="100"
                value={marks[index]}
                onChange={(event) =>
                  handleChange(index, event.target.value)
                }
                placeholder="Enter marks (0-100)"
                required
              />
            </div>
          ))}
        </div>

        <button className="calculate-btn" type="submit">
          Calculate Results
        </button>
      </form>

      {result && (
        <div className="marks-result">
          <h3>Academic Results</h3>

          <div className="result-item">
            <span>Total Marks</span>
            <strong>{result.total} / 500</strong>
          </div>

          <div className="result-item">
            <span>Average</span>
            <strong>{result.average.toFixed(2)}%</strong>
          </div>

          <div className="result-status">
            <span>Final Result</span>
            <strong className={result.status === "Pass" ? "pass" : "fail"}>
              {result.status}
            </strong>
          </div>
        </div>
      )}
    </section>
  );
}

export default MarksCalculator;
