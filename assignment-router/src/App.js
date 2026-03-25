import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import WeatherDashboard from "./WeatherDashboard";
import TaskList from "./TaskList";
import SignupForm from "./SignupForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<WeatherDashboard />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/signup" element={<SignupForm />} />
      </Routes>
    </Router>
  );
}

export default App;