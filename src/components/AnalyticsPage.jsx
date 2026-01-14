import { useState, useMemo } from "react";

export default function AnalyticsPage({ tasks }) {
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  const analytics = useMemo(() => {
    const gymTasks = tasks.filter((t) => t.type === "Gym" && t.completed);
    const dietTasks = tasks.filter((t) => t.type === "Diet" && t.completed);

    const totalGymTime = gymTasks
      .filter((t) => t.unit === "min")
      .reduce((sum, t) => sum + (t.value || 0), 0);

    const totalCalories = dietTasks
      .filter((t) => t.unit === "cal")
      .reduce((sum, t) => sum + (t.value || 0), 0);

    const gymByCategory = {};
    gymTasks.forEach((task) => {
      gymByCategory[task.category] = (gymByCategory[task.category] || 0) + 1;
    });

    const dietByCategory = {};
    dietTasks.forEach((task) => {
      dietByCategory[task.category] = (dietByCategory[task.category] || 0) + 1;
    });

    return {
      totalGymTime,
      totalCalories,
      completedGym: gymTasks.length,
      completedDiet: dietTasks.length,
      gymByCategory,
      dietByCategory,
      totalCompleted: gymTasks.length + dietTasks.length,
    };
  }, [tasks]);

  return (
    <div className="analytics-page">
      <div className="section-header">
        <h2>📈 Analytics & Progress</h2>
        <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="all">All Time</option>
        </select>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card primary">
          <div className="analytics-icon">💪</div>
          <div className="analytics-content">
            <div className="analytics-label">Completed Workouts</div>
            <div className="analytics-value">{analytics.completedGym}</div>
          </div>
        </div>

        <div className="analytics-card primary">
          <div className="analytics-icon">🥗</div>
          <div className="analytics-content">
            <div className="analytics-label">Meals Logged</div>
            <div className="analytics-value">{analytics.completedDiet}</div>
          </div>
        </div>

        <div className="analytics-card secondary">
          <div className="analytics-icon">⏱️</div>
          <div className="analytics-content">
            <div className="analytics-label">Total Gym Time</div>
            <div className="analytics-value">{analytics.totalGymTime} min</div>
          </div>
        </div>

        <div className="analytics-card secondary">
          <div className="analytics-icon">🔥</div>
          <div className="analytics-content">
            <div className="analytics-label">Calories Logged</div>
            <div className="analytics-value">{Math.round(analytics.totalCalories)}</div>
          </div>
        </div>

        <div className="analytics-card accent">
          <div className="analytics-icon">✅</div>
          <div className="analytics-content">
            <div className="analytics-label">Total Completed</div>
            <div className="analytics-value">{analytics.totalCompleted}</div>
          </div>
        </div>

        <div className="analytics-card accent">
          <div className="analytics-icon">📊</div>
          <div className="analytics-content">
            <div className="analytics-label">Completion Rate</div>
            <div className="analytics-value">
              {tasks.length > 0
                ? ((analytics.totalCompleted / tasks.length) * 100).toFixed(0)
                : 0}
              %
            </div>
          </div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-section">
          <h3>💪 Workout Breakdown</h3>
          {Object.keys(analytics.gymByCategory).length > 0 ? (
            <div className="breakdown-chart">
              {Object.entries(analytics.gymByCategory).map(([category, count]) => (
                <div key={category} className="breakdown-item">
                  <span className="breakdown-label">{category}</span>
                  <div className="breakdown-bar">
                    <div
                      className="breakdown-fill"
                      style={{
                        width: `${(count / analytics.completedGym) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="breakdown-value">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No workout data yet</p>
          )}
        </div>

        <div className="chart-section">
          <h3>🥗 Meal Breakdown</h3>
          {Object.keys(analytics.dietByCategory).length > 0 ? (
            <div className="breakdown-chart">
              {Object.entries(analytics.dietByCategory).map(([category, count]) => (
                <div key={category} className="breakdown-item">
                  <span className="breakdown-label">{category}</span>
                  <div className="breakdown-bar">
                    <div
                      className="breakdown-fill"
                      style={{
                        width: `${(count / analytics.completedDiet) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="breakdown-value">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No meal data yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
