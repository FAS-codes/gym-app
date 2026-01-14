export default function HealthTracker({ settings, setSettings }) {
  const handleWaterChange = (e) => {
    const newValue = parseInt(e.target.value) || 0;
    setSettings({ ...settings, waterIntake: newValue });
  };

  const handleSleepChange = (e) => {
    const newValue = parseFloat(e.target.value) || 0;
    setSettings({ ...settings, sleepHours: newValue });
  };

  const addWaterGlass = () => {
    const current = settings.waterIntake || 0;
    setSettings({ ...settings, waterIntake: current + 250 });
  };

  const waterGoal = 2000;
  const waterProgress = ((settings.waterIntake || 0) / waterGoal) * 100;
  const sleepGoal = 8;

  return (
    <div className="health-tracker">
      <div className="section-header">
        <h2>💧 Health Tracking</h2>
        <p>Monitor your daily water intake and sleep</p>
      </div>

      <div className="tracker-grid">
        <div className="tracker-card water-card">
          <div className="tracker-icon">💧</div>
          <div className="tracker-content">
            <h3>Water Intake</h3>
            <p className="tracker-value">{settings.waterIntake || 0} ml</p>
            <p className="tracker-goal">Goal: {waterGoal} ml/day</p>
            
            <div className="tracker-bar">
              <div 
                className="tracker-fill water"
                style={{ width: `${Math.min(waterProgress, 100)}%` }}
              />
            </div>

            <div className="tracker-buttons">
              <button 
                className="tracker-btn"
                onClick={addWaterGlass}
              >
                + 250ml
              </button>
              <input
                type="number"
                value={settings.waterIntake || 0}
                onChange={handleWaterChange}
                placeholder="Enter ml"
                className="tracker-input"
              />
            </div>
          </div>
        </div>

        <div className="tracker-card sleep-card">
          <div className="tracker-icon">😴</div>
          <div className="tracker-content">
            <h3>Sleep</h3>
            <p className="tracker-value">{settings.sleepHours || 0} hrs</p>
            <p className="tracker-goal">Goal: {sleepGoal} hrs/day</p>
            
            <div className="tracker-bar">
              <div 
                className="tracker-fill sleep"
                style={{ width: `${Math.min((settings.sleepHours || 0 / sleepGoal) * 100, 100)}%` }}
              />
            </div>

            <input
              type="number"
              value={settings.sleepHours || 0}
              onChange={handleSleepChange}
              placeholder="Hours"
              step="0.5"
              className="tracker-input-full"
            />
          </div>
        </div>
      </div>

      <div className="health-tips">
        <h4>💡 Health Tips</h4>
        <ul>
          <li>🚰 Drink 8-10 glasses of water daily</li>
          <li>😴 Get 7-9 hours of quality sleep</li>
          <li>🌞 Wake up and sleep at consistent times</li>
          <li>📱 Reduce screen time before bed</li>
          <li>🧘 Try meditation for better sleep</li>
        </ul>
      </div>
    </div>
  );
}
