import React from "react";

function TodoItem({ task, deleteTask, toggleTask }) {
  return (
    <div className="todo-item">
      <span
        onClick={() => toggleTask(task.id)}
        className={task.completed ? "completed" : ""}
      >
        {task.text}
      </span>

      <button onClick={() => deleteTask(task.id)}>❌</button>
    </div>
  );
}

export default TodoItem;
