import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

import Header from "./components/Header";
import Footer from "./components/Footer";

import Dashboard from "./components/Dashboard";
import AddWorkout from "./components/AddWorkout";
import WorkoutList from "./components/WorkoutList";
import Stats from "./components/Stats";
import BMI from "./components/BMI";
import Nutrition from "./components/Nutrition";
import WaterTracker from "./components/WaterTracker";
import SleepTracker from "./components/SleepTracker";
import Plans from "./components/Plans";
import Timer from "./components/Timer";
import Goals from "./components/Goals";

import { load, save } from "./utils/storage";

export default function App() {
  // Load initial state from localStorage
  const initial = load();

  const [workouts, setWorkouts] = useState(initial.workouts || []);
  const [nutrition, setNutrition] = useState(initial.nutrition || []);
  const [water, setWater] = useState(initial.water || []);
  const [sleep, setSleep] = useState(initial.sleep || []);
  const [goals, setGoals] = useState(initial.goals || []);
  const [profile, setProfile] = useState(initial.profile || { weight: null, height: null, age: null, sex: 'male', steps: 0 });

  // Persist on change
  useEffect(() => {
    save({ workouts, nutrition, water, sleep, goals, profile });
  }, [workouts, nutrition, water, sleep, goals, profile]);

  // Data for export
  const exportData = { workouts, nutrition, water, sleep, goals, profile };

  // Simple sync: reload from localStorage (placeholder for real cloud sync)
  function handleSync() {
    const fresh = load();
    setWorkouts(fresh.workouts || []);
    setNutrition(fresh.nutrition || []);
    setWater(fresh.water || []);
    setSleep(fresh.sleep || []);
    setGoals(fresh.goals || []);
    setProfile(fresh.profile || { weight: null, height: null, age: null, sex: 'male', steps: 0 });
    // small UI feedback
    // eslint-disable-next-line no-alert
    alert('Synced from localStorage');
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        data={exportData}
        onSync={handleSync}
        profile={profile}
      />

      <Container sx={{ py: 3, flex: 1 }} maxWidth="lg">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/add-workout" element={<AddWorkout setWorkouts={setWorkouts} />} />
          <Route path="/workouts" element={<WorkoutList workouts={workouts} setWorkouts={setWorkouts} />} />

          <Route path="/stats" element={<Stats workouts={workouts} nutrition={nutrition} water={water} sleep={sleep} />} />
          <Route path="/bmi" element={<BMI profile={profile} setProfile={setProfile} />} />
          <Route path="/nutrition" element={<Nutrition nutrition={nutrition} setNutrition={setNutrition} />} />
          <Route path="/water" element={<WaterTracker water={water} setWater={setWater} />} />
          <Route path="/sleep" element={<SleepTracker sleep={sleep} setSleep={setSleep} />} />
          <Route path="/plans" element={<Plans setWorkouts={setWorkouts} />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/goals" element={<Goals goals={goals} setGoals={setGoals} />} />
        </Routes>
      </Container>

      <Footer />
    </Box>
  );
}
