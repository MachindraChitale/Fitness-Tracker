import React, { useMemo } from 'react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function Stats({ workouts, nutrition, water, sleep }) {
  const totalMin = workouts.reduce((s, w) => s + (w.duration || 0), 0)
  const totalCal = workouts.reduce((s, w) => s + (w.calories || 0), 0)
  const waterTotal = water.reduce((s, w) => s + (w.amount || 0), 0)
  const sleepTotal = sleep.reduce((s, sItem) => s + ((sItem.end && sItem.start) ? (new Date(sItem.end) - new Date(sItem.start)) / 3600000 : 0), 0)

  const byDay = useMemo(() => {
    const map = {}
    workouts.forEach(w => {
      const d = new Date(w.date).toISOString().slice(0, 10)
      if (!map[d]) map[d] = { date: d, min: 0, cal: 0, water: 0 }
      map[d].min += w.duration
      map[d].cal += w.calories
    })
    water.forEach(w => {
      const d = new Date(w.date).toISOString().slice(0, 10)
      if (!map[d]) map[d] = map[d] || { date: d, min: 0, cal: 0, water: 0 }
      map[d].water += w.amount
    })
    return Object.values(map).sort((a, b) => a.date.localeCompare(b.date))
  }, [workouts, water])

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <Typography variant="h6">Totals</Typography>
          <Typography><strong>{totalMin}</strong> min</Typography>
          <Typography><strong>{totalCal}</strong> kcal</Typography>
          <Typography><strong>{waterTotal}</strong> ml water</Typography>
          <Typography><strong>{sleepTotal.toFixed(1)}</strong> hrs sleep</Typography>
        </Grid>

        <Grid item xs={12} sm={8}>
          <Typography variant="h6">Trends</Typography>
          <Box sx={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={byDay}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="min" stroke="#5eead4" strokeWidth={2} />
                <Line type="monotone" dataKey="cal" stroke="#60a5fa" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ height: 180, mt: 2 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={byDay}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="water" fill="#60a5fa" />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  )
}
