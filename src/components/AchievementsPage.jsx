import { useState, useMemo } from "react";

export default function AchievementsPage({ tasks, goals }) {
  const [filter, setFilter] = useState("all");

  const achievements = useMemo(() => {
    const completedTasks = tasks.filter((t) => t.completed).length;
    const totalTasks = tasks.length;
    const gymTasks = tasks.filter((t) => t.type === "Gym" && t.completed).length;
    const dietTasks = tasks.filter((t) => t.type === "Diet" && t.completed).length;
    const totalWorkoutTime = tasks
      .filter((t) => t.type === "Gym" && t.completed && t.unit === "min")
      .reduce((sum, t) => sum + (t.value || 0), 0);

    const achievementsList = [
      {
        id: "first-task",
        name: "Getting Started",
        description: "Complete your first task",
        icon: "🎯",
        unlocked: completedTasks >= 1,
        progress: Math.min(completedTasks, 1),
        category: "general",
      },
      {
        id: "five-tasks",
        name: "Momentum",
        description: "Complete 5 tasks",
        icon: "⚡",
        unlocked: completedTasks >= 5,
        progress: Math.min(completedTasks, 5),
        category: "general",
      },
      {
        id: "twenty-tasks",
        name: "Consistency",
        description: "Complete 20 tasks",
        icon: "🏆",
        unlocked: completedTasks >= 20,
        progress: Math.min(completedTasks, 20),
        category: "general",
      },
      {
        id: "fifty-tasks",
        name: "Dedicated",
        description: "Complete 50 tasks",
        icon: "👑",
        unlocked: completedTasks >= 50,
        progress: Math.min(completedTasks, 50),
        category: "general",
      },
      {
        id: "first-workout",
        name: "Gym Starter",
        description: "Complete your first gym task",
        icon: "💪",
        unlocked: gymTasks >= 1,
        progress: Math.min(gymTasks, 1),
        category: "gym",
      },
      {
        id: "ten-workouts",
        name: "Strong Body",
        description: "Complete 10 gym tasks",
        icon: "🦾",
        unlocked: gymTasks >= 10,
        progress: Math.min(gymTasks, 10),
        category: "gym",
      },
      {
        id: "one-hour",
        name: "Hour Power",
        description: "60 minutes of gym time",
        icon: "⏱️",
        unlocked: totalWorkoutTime >= 60,
        progress: Math.min(totalWorkoutTime, 60),
        max: 60,
        category: "gym",
      },
      {
        id: "five-hours",
        name: "Fitness Master",
        description: "300 minutes of gym time",
        icon: "🔥",
        unlocked: totalWorkoutTime >= 300,
        progress: Math.min(totalWorkoutTime, 300),
        max: 300,
        category: "gym",
      },
      {
        id: "first-meal",
        name: "Nutrition Starter",
        description: "Log your first meal",
        icon: "🥗",
        unlocked: dietTasks >= 1,
        progress: Math.min(dietTasks, 1),
        category: "diet",
      },
      {
        id: "ten-meals",
        name: "Healthy Eater",
        description: "Log 10 meals",
        icon: "🥘",
        unlocked: dietTasks >= 10,
        progress: Math.min(dietTasks, 10),
        category: "diet",
      },
      {
        id: "balanced",
        name: "Balanced Life",
        description: "Complete both gym and diet tasks",
        icon: "⚖️",
        unlocked: gymTasks >= 1 && dietTasks >= 1,
        progress: gymTasks >= 1 && dietTasks >= 1 ? 2 : gymTasks >= 1 ? 1 : 0,
        max: 2,
        category: "general",
      },
      {
        id: "goal-master",
        name: "Goal Setter",
        description: "Create 5 goals",
        icon: "🎪",
        unlocked: goals.length >= 5,
        progress: Math.min(goals.length, 5),
        category: "goals",
      },
    ];

    return achievementsList;
  }, [tasks, goals]);

  const filteredAchievements = achievements.filter((a) => {
    if (filter === "unlocked") return a.unlocked;
    if (filter === "locked") return !a.unlocked;
    return true;
  });

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;

  return (
    <div className="achievements-page">
      <div className="section-header">
        <h2>🏆 Achievements</h2>
        <p>Unlock badges and track your accomplishments</p>
      </div>

      <div className="achievement-stats">
        <div className="stat-item">
          <div className="stat-number">{unlockedCount}</div>
          <div className="stat-label">Unlocked</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">{totalCount}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">{Math.round((unlockedCount / totalCount) * 100)}%</div>
          <div className="stat-label">Completion</div>
        </div>
      </div>

      <div className="achievement-filters">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === "unlocked" ? "active" : ""}`}
          onClick={() => setFilter("unlocked")}
        >
          Unlocked ✅
        </button>
        <button
          className={`filter-btn ${filter === "locked" ? "active" : ""}`}
          onClick={() => setFilter("locked")}
        >
          Locked 🔒
        </button>
      </div>

      <div className="achievements-grid">
        {filteredAchievements.map((achievement) => (
          <div
            key={achievement.id}
            className={`achievement-card ${achievement.unlocked ? "unlocked" : "locked"}`}
          >
            <div className="achievement-icon">{achievement.icon}</div>
            <h3>{achievement.name}</h3>
            <p>{achievement.description}</p>

            {achievement.max && (
              <div className="achievement-progress">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${(achievement.progress / achievement.max) * 100}%`,
                    }}
                  />
                </div>
                <span className="progress-text">
                  {achievement.progress}/{achievement.max}
                </span>
              </div>
            )}

            {achievement.unlocked && <div className="achievement-badge">✨ Unlocked</div>}
            {!achievement.unlocked && <div className="achievement-locked">🔒 Locked</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
