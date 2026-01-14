export default function Navigation({ activeTab, setActiveTab, darkMode, setDarkMode }) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "tasks", label: "Tasks", icon: "✅" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "goals", label: "Goals", icon: "🎯" },
    { id: "achievements", label: "Achievements", icon: "🏆" },
    { id: "calculators", label: "Calculators", icon: "🧮" },
    { id: "exercises", label: "Exercises", icon: "💪" },
    { id: "health", label: "Health", icon: "💧" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  return (
    <nav className="navigation">
      <div className="nav-items">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
            title={tab.label}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </div>
      <button
        className="dark-mode-toggle"
        onClick={() => setDarkMode(!darkMode)}
        title="Toggle Dark Mode"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
    </nav>
  );
}
