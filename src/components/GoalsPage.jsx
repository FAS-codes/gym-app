import { useState } from "react";

export default function GoalsPage({ goals, setGoals }) {
  const [newGoal, setNewGoal] = useState("");
  const [goalType, setGoalType] = useState("Gym");
  const [goalValue, setGoalValue] = useState("");
  const [goalUnit, setGoalUnit] = useState("min");
  const [timeframe, setTimeframe] = useState("weekly");

  const units = {
    Gym: ["min", "km", "sets", "reps"],
    Diet: ["cal", "g", "l"],
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoal.trim() || !goalValue) return;

    setGoals([
      ...goals,
      {
        id: Date.now(),
        name: newGoal,
        type: goalType,
        target: parseFloat(goalValue),
        unit: goalUnit,
        progress: 0,
        timeframe,
        createdDate: new Date().toLocaleDateString(),
      },
    ]);
    setNewGoal("");
    setGoalValue("");
  };

  const updateProgress = (id, value) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, progress: Math.min(parseFloat(value), goal.target) } : goal
      )
    );
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  const getProgress = (goal) => {
    return ((goal.progress / goal.target) * 100).toFixed(1);
  };

  return (
    <div className="goals-page">
      <div className="section-header">
        <h2>🎯 Set Your Goals</h2>
        <p>Define your fitness and nutrition targets</p>
      </div>

      <form onSubmit={handleAddGoal} className="goal-form">
        <div className="form-grid">
          <input
            type="text"
            placeholder="Goal name (e.g., Run 5km daily)"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
          />

          <select value={goalType} onChange={(e) => setGoalType(e.target.value)}>
            <option value="Gym">💪 Gym</option>
            <option value="Diet">🥗 Diet</option>
          </select>

          <input
            type="number"
            placeholder="Target value"
            value={goalValue}
            onChange={(e) => setGoalValue(e.target.value)}
            step="0.1"
          />

          <select value={goalUnit} onChange={(e) => setGoalUnit(e.target.value)}>
            {units[goalType].map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>

          <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>

          <button type="submit" className="submit-btn">
            Add Goal
          </button>
        </div>
      </form>

      <div className="goals-list">
        {goals.length === 0 ? (
          <p className="empty">No goals set yet. Start by creating your first goal! 🚀</p>
        ) : (
          goals.map((goal) => (
            <div key={goal.id} className="goal-card">
              <div className="goal-header">
                <h3>{goal.name}</h3>
                <button
                  className="delete-btn"
                  onClick={() => deleteGoal(goal.id)}
                >
                  ❌
                </button>
              </div>

              <div className="goal-info">
                <span className={`badge ${goal.type.toLowerCase()}`}>
                  {goal.type}
                </span>
                <span className="timeframe-badge">{goal.timeframe}</span>
              </div>

              <div className="progress-section">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${getProgress(goal)}%` }}
                  />
                </div>
                <div className="progress-text">
                  {goal.progress} / {goal.target} {goal.unit} ({getProgress(goal)}%)
                </div>
              </div>

              <div className="progress-input">
                <input
                  type="number"
                  value={goal.progress}
                  onChange={(e) => updateProgress(goal.id, e.target.value)}
                  step="0.1"
                  max={goal.target}
                  className="progress-input-field"
                />
                <span className="unit-label">{goal.unit}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
