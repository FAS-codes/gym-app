import { useState } from "react";
import Navigation from "./components/Navigation";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import DashboardPage from "./components/DashboardPage";
import GoalsPage from "./components/GoalsPage";
import AnalyticsPage from "./components/AnalyticsPage";
import ExercisesPage from "./components/ExercisesPage";
import AchievementsPage from "./components/AchievementsPage";
import CalculatorsPage from "./components/CalculatorsPage";
import HealthTracker from "./components/HealthTracker";
import SettingsPage from "./components/SettingsPage";
import { useLocalStorage } from "./hooks/useLocalStorage";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [tasks, setTasks] = useLocalStorage("gym-diet-tasks", []);
  const [goals, setGoals] = useLocalStorage("gym-diet-goals", []);
  const [settings, setSettings] = useLocalStorage("gym-diet-settings", {
    name: "",
    age: "",
    weight: "",
    height: "",
    calorieTarget: 2000,
    workoutGoal: 150,
    fitnessLevel: "beginner",
    goalType: "balanced",
    waterIntake: 0,
    sleepHours: 0,
  });

  const addTask = (taskData) => {
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        ...taskData,
        completed: false,
      },
    ]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className={`app-wrapper ${darkMode ? "dark-mode" : ""}`}>
      <div className="header">
        <h1>💪 Gym & Diet Planner 🥗</h1>
        <p className="subtitle">Your personal fitness and nutrition companion</p>
      </div>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="container">
        {activeTab === "dashboard" && (
          <DashboardPage tasks={tasks} goals={goals} settings={settings} />
        )}

        {activeTab === "tasks" && (
          <>
            <div className="section-header">
              <h2>📋 My Tasks</h2>
              <p>Track your daily fitness and nutrition activities</p>
            </div>
            <TaskInput addTask={addTask} />
            <TaskList
              tasks={tasks}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          </>
        )}

        {activeTab === "analytics" && <AnalyticsPage tasks={tasks} />}

        {activeTab === "goals" && (
          <GoalsPage goals={goals} setGoals={setGoals} />
        )}

        {activeTab === "achievements" && (
          <AchievementsPage tasks={tasks} goals={goals} />
        )}

        {activeTab === "calculators" && <CalculatorsPage />}

        {activeTab === "exercises" && <ExercisesPage addTask={addTask} />}

        {activeTab === "health" && (
          <HealthTracker settings={settings} setSettings={setSettings} />
        )}

        {activeTab === "settings" && (
          <SettingsPage settings={settings} setSettings={setSettings} />
        )}
      </div>

      <footer className="app-footer">
        <p>Stay consistent, stay healthy! 🎯 | v3.0 - Advanced Features</p>
      </footer>
    </div>
  );
}
