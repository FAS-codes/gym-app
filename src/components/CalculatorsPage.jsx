import { useState } from "react";

export default function CalculatorsPage() {
  const [activeCalc, setActiveCalc] = useState("bmi");
  const [bmiData, setBmiData] = useState({ weight: "", height: "" });
  const [calorieData, setCalorieData] = useState({
    age: "",
    gender: "male",
    weight: "",
    height: "",
    activity: "moderate",
  });
  const [macroData, setMacroData] = useState({
    calories: 2000,
    goalType: "balanced",
  });

  const calculateBMI = () => {
    if (!bmiData.weight || !bmiData.height) return null;
    const heightM = bmiData.height / 100;
    return (bmiData.weight / (heightM * heightM)).toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { category: "Underweight", color: "#3b82f6", advice: "Eat more balanced meals" };
    if (bmi < 25) return { category: "Normal", color: "#10b981", advice: "Maintain your current weight" };
    if (bmi < 30) return { category: "Overweight", color: "#f59e0b", advice: "Increase physical activity" };
    return { category: "Obese", color: "#ef4444", advice: "Consult a health professional" };
  };

  const calculateCalories = () => {
    if (!calorieData.age || !calorieData.weight || !calorieData.height) return null;

    let bmr;
    if (calorieData.gender === "male") {
      bmr = 88.362 + 13.397 * calorieData.weight + 4.799 * calorieData.height - 5.677 * calorieData.age;
    } else {
      bmr = 447.593 + 9.247 * calorieData.weight + 3.098 * calorieData.height - 4.33 * calorieData.age;
    }

    const activityFactors = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9 };
    return Math.round(bmr * activityFactors[calorieData.activity]);
  };

  const calculateMacros = () => {
    const calories = parseInt(macroData.calories);
    const goals = {
      balanced: { protein: 0.3, carbs: 0.4, fat: 0.3 },
      lowCarb: { protein: 0.4, carbs: 0.2, fat: 0.4 },
      highProtein: { protein: 0.4, carbs: 0.3, fat: 0.3 },
    };

    const goal = goals[macroData.goalType];
    return {
      protein: Math.round((calories * goal.protein) / 4),
      carbs: Math.round((calories * goal.carbs) / 4),
      fat: Math.round((calories * goal.fat) / 9),
    };
  };

  const bmi = calculateBMI();
  const dailyCalories = calculateCalories();
  const macros = calculateMacros();

  return (
    <div className="calculators-page">
      <div className="section-header">
        <h2>🧮 Health Calculators</h2>
        <p>Calculate BMI, daily calories, and macronutrient distribution</p>
      </div>

      <div className="calc-tabs">
        <button
          className={`calc-tab ${activeCalc === "bmi" ? "active" : ""}`}
          onClick={() => setActiveCalc("bmi")}
        >
          📏 BMI Calculator
        </button>
        <button
          className={`calc-tab ${activeCalc === "calories" ? "active" : ""}`}
          onClick={() => setActiveCalc("calories")}
        >
          🔥 Calorie Calculator
        </button>
        <button
          className={`calc-tab ${activeCalc === "macros" ? "active" : ""}`}
          onClick={() => setActiveCalc("macros")}
        >
          🥘 Macro Calculator
        </button>
      </div>

      {/* BMI Calculator */}
      {activeCalc === "bmi" && (
        <div className="calculator-section">
          <div className="calc-input-grid">
            <div className="calc-input-group">
              <label>Weight (kg)</label>
              <input
                type="number"
                value={bmiData.weight}
                onChange={(e) => setBmiData({ ...bmiData, weight: e.target.value })}
                placeholder="Enter weight"
              />
            </div>
            <div className="calc-input-group">
              <label>Height (cm)</label>
              <input
                type="number"
                value={bmiData.height}
                onChange={(e) => setBmiData({ ...bmiData, height: e.target.value })}
                placeholder="Enter height"
              />
            </div>
          </div>

          {bmi && (
            <div className="calc-result">
              <div className="result-value" style={{ color: getBMICategory(bmi).color }}>
                {bmi}
              </div>
              <div className="result-category">{getBMICategory(bmi).category}</div>
              <div className="result-advice">{getBMICategory(bmi).advice}</div>
              
              <div className="bmi-chart">
                <div className="bmi-scale">
                  <span>Underweight</span>
                  <span>Normal</span>
                  <span>Overweight</span>
                  <span>Obese</span>
                </div>
                <div className="bmi-pointer" style={{ left: `${Math.min((bmi / 40) * 100, 100)}%` }} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Calorie Calculator */}
      {activeCalc === "calories" && (
        <div className="calculator-section">
          <div className="calc-input-grid">
            <div className="calc-input-group">
              <label>Age</label>
              <input
                type="number"
                value={calorieData.age}
                onChange={(e) => setCalorieData({ ...calorieData, age: e.target.value })}
                placeholder="Years"
              />
            </div>
            <div className="calc-input-group">
              <label>Gender</label>
              <select
                value={calorieData.gender}
                onChange={(e) => setCalorieData({ ...calorieData, gender: e.target.value })}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="calc-input-group">
              <label>Weight (kg)</label>
              <input
                type="number"
                value={calorieData.weight}
                onChange={(e) => setCalorieData({ ...calorieData, weight: e.target.value })}
                placeholder="kg"
              />
            </div>
            <div className="calc-input-group">
              <label>Height (cm)</label>
              <input
                type="number"
                value={calorieData.height}
                onChange={(e) => setCalorieData({ ...calorieData, height: e.target.value })}
                placeholder="cm"
              />
            </div>
            <div className="calc-input-group">
              <label>Activity Level</label>
              <select
                value={calorieData.activity}
                onChange={(e) => setCalorieData({ ...calorieData, activity: e.target.value })}
              >
                <option value="sedentary">Sedentary</option>
                <option value="light">Light</option>
                <option value="moderate">Moderate</option>
                <option value="active">Active</option>
                <option value="veryActive">Very Active</option>
              </select>
            </div>
          </div>

          {dailyCalories && (
            <div className="calc-result">
              <div className="result-value" style={{ color: "#667eea" }}>
                {dailyCalories}
              </div>
              <div className="result-category">Daily Calorie Requirement</div>
              <div className="result-advice">Maintain this intake to stay at your current weight</div>
            </div>
          )}
        </div>
      )}

      {/* Macro Calculator */}
      {activeCalc === "macros" && (
        <div className="calculator-section">
          <div className="calc-input-grid">
            <div className="calc-input-group">
              <label>Daily Calories</label>
              <input
                type="number"
                value={macroData.calories}
                onChange={(e) => setMacroData({ ...macroData, calories: e.target.value })}
              />
            </div>
            <div className="calc-input-group">
              <label>Goal Type</label>
              <select
                value={macroData.goalType}
                onChange={(e) => setMacroData({ ...macroData, goalType: e.target.value })}
              >
                <option value="balanced">Balanced (30/40/30)</option>
                <option value="lowCarb">Low Carb (40/20/40)</option>
                <option value="highProtein">High Protein (40/30/30)</option>
              </select>
            </div>
          </div>

          {macros && (
            <div className="macro-result">
              <div className="macro-cards">
                <div className="macro-card protein">
                  <div className="macro-icon">🍗</div>
                  <div className="macro-label">Protein</div>
                  <div className="macro-value">{macros.protein}g</div>
                  <div className="macro-percent">({Math.round((macros.protein * 4 / macroData.calories) * 100)}%)</div>
                </div>
                <div className="macro-card carbs">
                  <div className="macro-icon">🍞</div>
                  <div className="macro-label">Carbs</div>
                  <div className="macro-value">{macros.carbs}g</div>
                  <div className="macro-percent">({Math.round((macros.carbs * 4 / macroData.calories) * 100)}%)</div>
                </div>
                <div className="macro-card fats">
                  <div className="macro-icon">🥑</div>
                  <div className="macro-label">Fats</div>
                  <div className="macro-value">{macros.fat}g</div>
                  <div className="macro-percent">({Math.round((macros.fat * 9 / macroData.calories) * 100)}%)</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
