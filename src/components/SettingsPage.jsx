import { useState } from "react";

export default function SettingsPage({ settings, setSettings }) {
  const [formData, setFormData] = useState(settings);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    setSettings(formData);
    alert("Settings saved successfully!");
  };

  const handleExportData = (tasks, goals) => {
    const data = {
      tasks,
      goals,
      exportDate: new Date().toLocaleDateString(),
    };
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `gym-diet-planner-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
  };

  return (
    <div className="settings-page">
      <div className="section-header">
        <h2>⚙️ Settings & Preferences</h2>
        <p>Customize your experience</p>
      </div>

      <div className="settings-grid">
        <div className="settings-section">
          <h3>👤 User Profile</h3>
          <div className="setting-item">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="setting-item">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age || ""}
              onChange={handleChange}
              placeholder="Enter your age"
            />
          </div>

          <div className="setting-item">
            <label>Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight || ""}
              onChange={handleChange}
              placeholder="Enter your weight"
            />
          </div>

          <div className="setting-item">
            <label>Height (cm)</label>
            <input
              type="number"
              name="height"
              value={formData.height || ""}
              onChange={handleChange}
              placeholder="Enter your height"
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>🎯 Goals & Preferences</h3>
          <div className="setting-item">
            <label>Daily Calorie Target</label>
            <input
              type="number"
              name="calorieTarget"
              value={formData.calorieTarget || "2000"}
              onChange={handleChange}
            />
          </div>

          <div className="setting-item">
            <label>Weekly Workout Goal (minutes)</label>
            <input
              type="number"
              name="workoutGoal"
              value={formData.workoutGoal || "150"}
              onChange={handleChange}
            />
          </div>

          <div className="setting-item">
            <label>Fitness Level</label>
            <select name="fitnessLevel" value={formData.fitnessLevel || "beginner"} onChange={handleChange}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="setting-item">
            <label>Goal Type</label>
            <select name="goalType" value={formData.goalType || "balanced"} onChange={handleChange}>
              <option value="lose-weight">Lose Weight</option>
              <option value="gain-muscle">Gain Muscle</option>
              <option value="balanced">Balanced Health</option>
              <option value="endurance">Endurance</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h3>📢 Notifications</h3>
          <div className="setting-item checkbox">
            <input
              type="checkbox"
              name="emailNotifications"
              checked={formData.emailNotifications || false}
              onChange={(e) =>
                setFormData({ ...formData, emailNotifications: e.target.checked })
              }
            />
            <label>Email notifications</label>
          </div>

          <div className="setting-item checkbox">
            <input
              type="checkbox"
              name="dailyReminders"
              checked={formData.dailyReminders || false}
              onChange={(e) =>
                setFormData({ ...formData, dailyReminders: e.target.checked })
              }
            />
            <label>Daily reminders</label>
          </div>

          <div className="setting-item checkbox">
            <input
              type="checkbox"
              name="goalAlerts"
              checked={formData.goalAlerts || false}
              onChange={(e) => setFormData({ ...formData, goalAlerts: e.target.checked })}
            />
            <label>Goal achievement alerts</label>
          </div>
        </div>

        <div className="settings-section">
          <h3>📥 Data Management</h3>
          <p className="setting-description">
            Export all your data as JSON for backup or analysis
          </p>
          <button
            className="export-btn"
            onClick={() => {
              const tasks = JSON.parse(localStorage.getItem("gym-diet-tasks") || "[]");
              const goals = JSON.parse(localStorage.getItem("gym-diet-goals") || "[]");
              handleExportData(tasks, goals);
            }}
          >
            📊 Export Data
          </button>

          <button className="delete-btn secondary" onClick={() => {
            if (window.confirm("Are you sure you want to delete all data? This cannot be undone!")) {
              localStorage.removeItem("gym-diet-tasks");
              localStorage.removeItem("gym-diet-goals");
              alert("All data deleted!");
              window.location.reload();
            }
          }}>
            🗑️ Delete All Data
          </button>
        </div>
      </div>

      <div className="settings-actions">
        <button className="save-btn" onClick={handleSave}>
          💾 Save Settings
        </button>
      </div>
    </div>
  );
}
