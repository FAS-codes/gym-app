import { useMemo } from "react";

export default function DashboardPage({ tasks, goals, settings }) {
  const stats = useMemo(() => {
    const today = new Date().toLocaleDateString();
    const todayTasks = tasks.filter((t) => t.date === today);
    const completedToday = todayTasks.filter((t) => t.completed).length;

    const gymTasks = todayTasks.filter((t) => t.type === "Gym");
    const dietTasks = todayTasks.filter((t) => t.type === "Diet");

    const gymTime = gymTasks
      .filter((t) => t.unit === "min")
      .reduce((sum, t) => sum + (t.value || 0), 0);

    const caloriesConsumed = dietTasks
      .filter((t) => t.unit === "cal")
      .reduce((sum, t) => sum + (t.value || 0), 0);

    const activeGoals = goals.filter((g) => g.progress < g.target);

    return {
      todayTasks: todayTasks.length,
      completedToday,
      gymTime,
      caloriesConsumed,
      activeGoals,
      gymTasks: gymTasks.length,
      dietTasks: dietTasks.length,
    };
  }, [tasks, goals]);

  const getStreak = () => {
    const today = new Date();
    let streak = 0;
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString();
      const dayTasks = tasks.filter(
        (t) => t.date === dateStr && t.completed
      );
      if (dayTasks.length > 0) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2>Welcome back! 👋</h2>
          <p>{settings.name ? `Hi ${settings.name}` : "Let's track your progress today"}</p>
        </div>
        <div className="streak-badge">
          <div className="streak-fire">🔥</div>
          <div className="streak-info">
            <div className="streak-label">Current Streak</div>
            <div className="streak-count">{getStreak()} days</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-box primary">
          <div className="stat-icon">✅</div>
          <div className="stat-details">
            <span className="stat-label">Today's Progress</span>
            <span className="stat-value">
              {stats.completedToday}/{stats.todayTasks}
            </span>
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-icon">💪</div>
          <div className="stat-details">
            <span className="stat-label">Gym Time Today</span>
            <span className="stat-value">{stats.gymTime} min</span>
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-icon">🔥</div>
          <div className="stat-details">
            <span className="stat-label">Calories</span>
            <span className="stat-value">{Math.round(stats.caloriesConsumed)}</span>
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-icon">🎯</div>
          <div className="stat-details">
            <span className="stat-label">Active Goals</span>
            <span className="stat-value">{stats.activeGoals.length}</span>
          </div>
        </div>
      </div>

      {/* Goal Progress */}
      {stats.activeGoals.length > 0 && (
        <div className="dashboard-section">
          <h3>🎯 Goal Progress</h3>
          <div className="goals-progress">
            {stats.activeGoals.slice(0, 3).map((goal) => {
              const progress = ((goal.progress / goal.target) * 100).toFixed(0);
              return (
                <div key={goal.id} className="goal-progress-item">
                  <div className="goal-name">{goal.name}</div>
                  <div className="goal-progress-bar">
                    <div
                      className="goal-progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="goal-progress-text">
                    {goal.progress}/{goal.target} {goal.unit}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Today's Tasks */}
      <div className="dashboard-section">
        <h3>📋 Today's Tasks</h3>
        {stats.todayTasks === 0 ? (
          <p className="empty-section">
            No tasks for today. Start by adding a task! 🚀
          </p>
        ) : (
          <div className="today-summary">
            <p>💪 {stats.gymTasks} Gym tasks</p>
            <p>🥗 {stats.dietTasks} Diet tasks</p>
            <p className="completion">
              ✅ {((stats.completedToday / stats.todayTasks) * 100).toFixed(0)}% complete
            </p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <p className="quick-actions-label">⚡ Quick Tips</p>
        <ul className="tips-list">
          <li>💧 Stay hydrated throughout the day</li>
          <li>🏃 Try to exercise for at least 30 minutes daily</li>
          <li>🥗 Track your meals for better nutrition insight</li>
          <li>😴 Get 7-9 hours of quality sleep</li>
          <li>📊 Review your progress weekly</li>
        </ul>
      </div>
    </div>
  );
}
