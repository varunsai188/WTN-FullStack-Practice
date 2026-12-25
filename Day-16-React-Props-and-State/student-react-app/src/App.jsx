
import StudentSearch from "./components/StudentSearch";
import "./App.css";

function App() {
  return (
    <div className="props-app">
      <header className="props-header">
        <h1>Student Management System</h1>
        <p>Student Search Application using React State</p>
      </header>

      <main className="props-main">
        <StudentSearch />
      </main>

      <footer className="props-footer">
        React JS | Student Search | 2026
      </footer>
    </div>
  );
}

export default App;
