export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className={`task-item ${task.completed ? "done" : ""}`}>
      <div className="task-content" onClick={() => toggleTask(task.id)}>
        <div className="task-header">
          <span className="task-text">{task.text}</span>
          <span className={`badge ${task.type.toLowerCase()}`}>
            {task.type}
          </span>
          <span className="category-badge">{task.category}</span>
        </div>
        <div className="task-details">
          <span className="detail">
            {task.value} {task.unit}
          </span>
          <span className="detail">📅 {task.date}</span>
          <span className="detail">🕐 {task.time}</span>
        </div>
      </div>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        ❌
      </button>
    </div>
  );
}
