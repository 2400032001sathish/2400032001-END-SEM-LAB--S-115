// src/App.jsx
import "./App.css";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app">
      <h1>KL Student Portal</h1>

      <button className="theme-button" onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <Dashboard />
    </div>
  );
}

function Dashboard() {
  const { theme } = useTheme();
  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Current theme: {theme}</p>
    </div>
  );
}

export default App;
