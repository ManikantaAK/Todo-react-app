// import React, { useEffect, useState } from "react";
// import TodoForm from "./TodoForm";
// import TodoList from "./TodoList";
// import "./App.css";

// function App() {
//   const [tasks, setTasks] = useState([]);

//   // Load tasks from localStorage
//   useEffect(() => {
//     const storedTasks = JSON.parse(localStorage.getItem("tasks"));
//     if (storedTasks) setTasks(storedTasks);
//   }, []);

//   // Save tasks to localStorage
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   }, [tasks]);

//   // Add Task
//   const addTask = (taskText) => {
//     if (tasks.some(task => task.text.toLowerCase() === taskText.toLowerCase())) {
//       alert("Task already exists!");
//       return;
//     }

//     setTasks([...tasks, { id: Date.now(), text: taskText, completed: false }]);
//   };

//   // Delete Task
//   const deleteTask = (id) => {
//     setTasks(tasks.filter(task => task.id !== id));
//   };

//   // Toggle Complete
//   const toggleTask = (id) => {
//     setTasks(
//       tasks.map(task =>
//         task.id === id ? { ...task, completed: !task.completed } : task
//       )
//     );
//   };

//   // Clear All Tasks
  // const clearAll = () => {
  //   if (window.confirm("Clear all tasks?")) {
  //     setTasks([]);
  //   }
  // };

//   return (
//     <div className="app">
//       <h1>📝 Todo List</h1>

//       <TodoForm addTask={addTask} />

//       <TodoList
//         tasks={tasks}
//         deleteTask={deleteTask}
//         toggleTask={toggleTask}
//       />

//       {tasks.length > 0 && (
//         <button className="clear-btn" onClick={clearAll}>
//           Clear All
//         </button>
//       )}
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const clearAll = () => {
    if (window.confirm("Clear all tasks?")) {
      setTasks([]);
    }
  };

  return (
    <div className="container">
      <h2>Todo List</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
      {tasks.length > 0 && (
        <button className="clear-btn" onClick={clearAll}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;
