import React, { useState } from "react";

function TaskList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2)"
    }}>
      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        width: "350px"
      }}>
        <h1>📝 Task List</h1>

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
          style={{ padding: "10px", width: "70%" }}
        />

        <button onClick={addTask} style={{
          padding: "10px",
          marginLeft: "10px"
        }}>
          Add
        </button>

        <ul>
          {tasks.map((t, i) => (
            <li key={i}>
              {t}
              <button onClick={() => deleteTask(i)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TaskList;