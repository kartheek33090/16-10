import React, { useState } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");        // For input text
  const [tasks, setTasks] = useState([]);      // For storing all tasks

  const handleAddTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);              // Add new task to the list
      setTask("");                             // Clear input field
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAddTask();    // Allow Enter key to add task
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>📝 To-Do List</h2>
      
      <input
        type="text"
        value={task}
        placeholder="Enter a new task..."
        onChange={(e) => setTask(e.target.value)}
        onKeyPress={handleKeyPress}
        style={{ padding: "8px", width: "200px", marginRight: "10px" }}
      />
      
      <button onClick={handleAddTask} style={{ padding: "8px 16px" }}>
        Add
      </button>

      <ul style={{ listStyleType: "none", marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <li key={index} style={{ margin: "6px 0", fontSize: "18px" }}>
            ✅ {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
