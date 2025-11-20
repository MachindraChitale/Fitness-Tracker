import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar, ResponsiveContainer } from "recharts";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

const weeklyData = [
  { day: "Mon", calories: 320, steps: 5200 },
  { day: "Tue", calories: 450, steps: 7400 },
  { day: "Wed", calories: 390, steps: 6900 },
  { day: "Thu", calories: 480, steps: 8200 },
  { day: "Fri", calories: 530, steps: 9100 },
  { day: "Sat", calories: 610, steps: 10400 },
  { day: "Sun", calories: 450, steps: 7600 },
];

export default function Dashboard() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Dashboard</Typography>

      <Grid container spacing={2}>
        {[
          { t: 'Calories Burned', v: '530 kcal', bg: '#6B21A8' },
          { t: 'Steps Today', v: '8,200', bg: '#0EA5E9' },
          { t: 'Water Intake', v: '2.3 L', bg: '#0369A1' },
          { t: 'Workouts', v: '4 Sessions', bg: '#BE185D' },
        ].map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.t}>
            <Paper sx={{ p: 2, bgcolor: 'transparent', border: '1px solid rgba(255,255,255,0.04)', height: '100%' }}>
              <Typography variant="subtitle1">{card.t}</Typography>
              <Typography variant="h5" sx={{ mt: 1 }}>{card.v}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>Calories (Weekly)</Typography>
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="calories" stroke="#FF69B4" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>Steps (Weekly)</Typography>
            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="steps" fill="#7DF9FF" />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
