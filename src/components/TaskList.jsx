import { useState } from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, toggleTask, deleteTask }) {
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("date");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    return task.type === filter;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.date) - new Date(a.date);
    }
    if (sortBy === "value") {
      return b.value - a.value;
    }
    if (sortBy === "completed") {
      return a.completed - b.completed;
    }
    return 0;
  });

  // Calculate stats
  const totalGymTasks = tasks.filter((t) => t.type === "Gym" && t.completed).length;
  const totalDietTasks = tasks.filter((t) => t.type === "Diet" && t.completed).length;
  const totalCalories = tasks
    .filter((t) => t.type === "Diet" && t.unit === "cal")
    .reduce((sum, t) => sum + (t.value || 0), 0);
  const totalGymTime = tasks
    .filter((t) => t.type === "Gym" && t.unit === "min")
    .reduce((sum, t) => sum + (t.value || 0), 0);

  return (
    <div className="task-list-container">
      {/* Stats Dashboard */}
      <div className="stats-dashboard">
        <div className="stat-card">
          <div className="stat-value">💪</div>
          <div className="stat-content">
            <div className="stat-label">Gym Sessions</div>
            <div className="stat-number">{totalGymTasks}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">🥗</div>
          <div className="stat-content">
            <div className="stat-label">Diet Logged</div>
            <div className="stat-number">{totalDietTasks}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">⏱️</div>
          <div className="stat-content">
            <div className="stat-label">Total Time</div>
            <div className="stat-number">{totalGymTime} min</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-value">🔥</div>
          <div className="stat-content">
            <div className="stat-label">Total Calories</div>
            <div className="stat-number">{Math.round(totalCalories)}</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <div className="filter-group">
          <label>Filter:</label>
          <button
            className={`filter-btn ${filter === "All" ? "active" : ""}`}
            onClick={() => setFilter("All")}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === "Gym" ? "active" : ""}`}
            onClick={() => setFilter("Gym")}
          >
            💪 Gym
          </button>
          <button
            className={`filter-btn ${filter === "Diet" ? "active" : ""}`}
            onClick={() => setFilter("Diet")}
          >
            🥗 Diet
          </button>
        </div>

        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Recent First</option>
            <option value="value">Highest Value</option>
            <option value="completed">Completed First</option>
          </select>
        </div>
      </div>

      {/* Tasks List */}
      {sortedTasks.length === 0 ? (
        <p className="empty">
          {filter === "All"
            ? "No tasks yet 💪🥗"
            : `No ${filter} tasks yet ${filter === "Gym" ? "💪" : "🥗"}`}
        </p>
      ) : (
        <div className="tasks-list">
          {sortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}
