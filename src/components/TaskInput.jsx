import { useState } from "react";

export default function TaskInput({ addTask }) {
  const [text, setText] = useState("");
  const [type, setType] = useState("Gym");
  const [category, setCategory] = useState("Cardio");
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("min");
  const [showForm, setShowForm] = useState(false);

  const gymCategories = ["Cardio", "Strength", "Flexibility", "Sports"];
  const dietCategories = ["Breakfast", "Lunch", "Dinner", "Snack"];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTask({
      text,
      type,
      category,
      value: value ? parseFloat(value) : 0,
      unit,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
    setText("");
    setValue("");
    setShowForm(false);
  };

  const categories = type === "Gym" ? gymCategories : dietCategories;
  const units = type === "Gym" ? ["min", "sets", "reps"] : ["cal", "g", "ml"];

  return (
    <div className="task-input-container">
      {!showForm ? (
        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add New Task
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-row">
            <input
              type="text"
              placeholder="Task name..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-row">
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="Gym">💪 Gym</option>
              <option value="Diet">🥗 Diet</option>
            </select>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <input
              type="number"
              placeholder="Value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              step="0.1"
            />
            <select value={unit} onChange={(e) => setUnit(e.target.value)}>
              {units.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">Add Task</button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
