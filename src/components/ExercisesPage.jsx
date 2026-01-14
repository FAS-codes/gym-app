import { useState } from "react";

const EXERCISES_DB = [
  { name: "Push-ups", category: "Strength", sets: "3 sets x 10-15 reps" },
  { name: "Squats", category: "Strength", sets: "3 sets x 12-15 reps" },
  { name: "Running", category: "Cardio", sets: "20-30 min steady state" },
  { name: "Cycling", category: "Cardio", sets: "30-45 min moderate pace" },
  { name: "Swimming", category: "Cardio", sets: "20-30 min continuous" },
  { name: "Planks", category: "Strength", sets: "3 sets x 30-60 sec" },
  { name: "Bench Press", category: "Strength", sets: "3 sets x 8-12 reps" },
  { name: "Deadlifts", category: "Strength", sets: "3 sets x 5-8 reps" },
  { name: "Pull-ups", category: "Strength", sets: "3 sets x 5-10 reps" },
  { name: "Yoga", category: "Flexibility", sets: "45-60 min session" },
  { name: "Stretching", category: "Flexibility", sets: "15-20 min session" },
  { name: "Jump Rope", category: "Cardio", sets: "3 sets x 1-2 min" },
  { name: "Mountain Climbers", category: "Cardio", sets: "3 sets x 30 sec" },
  { name: "Burpees", category: "Cardio", sets: "3 sets x 10 reps" },
  { name: "Boxing", category: "Cardio", sets: "30-45 min session" },
];

const FOODS_DB = [
  { name: "Chicken Breast", category: "Protein", cals: 165 },
  { name: "Brown Rice", category: "Carbs", cals: 111 },
  { name: "Broccoli", category: "Vegetables", cals: 34 },
  { name: "Banana", category: "Fruits", cals: 105 },
  { name: "Salmon", category: "Protein", cals: 208 },
  { name: "Sweet Potato", category: "Carbs", cals: 86 },
  { name: "Almonds", category: "Nuts", cals: 579 },
  { name: "Egg", category: "Protein", cals: 78 },
  { name: "Greek Yogurt", category: "Dairy", cals: 59 },
  { name: "Apple", category: "Fruits", cals: 52 },
  { name: "Spinach", category: "Vegetables", cals: 23 },
  { name: "Oatmeal", category: "Carbs", cals: 389 },
  { name: "Beef Steak", category: "Protein", cals: 271 },
  { name: "Avocado", category: "Fruits", cals: 160 },
  { name: "Olive Oil", category: "Fats", cals: 884 },
];

export default function ExercisesPage({ addTask }) {
  const [searchExercise, setSearchExercise] = useState("");
  const [searchFood, setSearchFood] = useState("");
  const [activeTab, setActiveTab] = useState("exercises");

  const filteredExercises = EXERCISES_DB.filter((ex) =>
    ex.name.toLowerCase().includes(searchExercise.toLowerCase())
  );

  const filteredFoods = FOODS_DB.filter((food) =>
    food.name.toLowerCase().includes(searchFood.toLowerCase())
  );

  const handleAddExercise = (exercise) => {
    addTask({
      text: exercise.name,
      type: "Gym",
      category: exercise.category,
      value: 30,
      unit: "min",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  };

  const handleAddFood = (food) => {
    addTask({
      text: food.name,
      type: "Diet",
      category: food.category,
      value: food.cals,
      unit: "cal",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  };

  return (
    <div className="exercises-page">
      <div className="section-header">
        <h2>💪 Exercise & Food Database</h2>
        <p>Browse and quickly add exercises and foods</p>
      </div>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "exercises" ? "active" : ""}`}
          onClick={() => setActiveTab("exercises")}
        >
          💪 Exercises
        </button>
        <button
          className={`tab-btn ${activeTab === "foods" ? "active" : ""}`}
          onClick={() => setActiveTab("foods")}
        >
          🥗 Foods
        </button>
      </div>

      {activeTab === "exercises" && (
        <div className="database-section">
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchExercise}
            onChange={(e) => setSearchExercise(e.target.value)}
            className="search-input"
          />

          <div className="database-grid">
            {filteredExercises.map((exercise, idx) => (
              <div key={idx} className="database-card">
                <h4>{exercise.name}</h4>
                <p className="db-category">{exercise.category}</p>
                <p className="db-detail">{exercise.sets}</p>
                <button
                  className="add-db-btn"
                  onClick={() => handleAddExercise(exercise)}
                >
                  + Add to Tasks
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "foods" && (
        <div className="database-section">
          <input
            type="text"
            placeholder="Search foods..."
            value={searchFood}
            onChange={(e) => setSearchFood(e.target.value)}
            className="search-input"
          />

          <div className="database-grid">
            {filteredFoods.map((food, idx) => (
              <div key={idx} className="database-card">
                <h4>{food.name}</h4>
                <p className="db-category">{food.category}</p>
                <p className="db-detail">🔥 {food.cals} cal/100g</p>
                <button
                  className="add-db-btn"
                  onClick={() => handleAddFood(food)}
                >
                  + Add to Tasks
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
