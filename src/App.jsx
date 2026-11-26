import "./App.css";
import StudentCard from "./StudentCard";
import Counter from "./Counter";

function App() {
  return (
    <div className="app">
      <StudentCard name="Your Name" course="Computer Science" level="200" />
      <StudentCard name="Another Student" course="Software Engineering" level="300" />
      <Counter />
    </div>
  );
}

export default App;