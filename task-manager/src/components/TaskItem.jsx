import React from "react";

function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="task-item">
      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>
      <div className="task-actions">
        <button className="done-btn" onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Done"}
        </button>
        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
