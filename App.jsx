import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  function addTask() {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  }

  return (
    <div className="app">
      <div className="heading">
        <h1>To do list:</h1>
        <i>Help to organise your thoughts...</i>
      </div>
      <div className="inputWrapper">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>+</button>
        {tasks.map((item, index) => (
          <label key={index}>
            <input type="checkbox" />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}

export default App;
