import React from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

const plans = [
  { id: 1, title: 'Quick Cardio', items: [{ type: 'Running', duration: 20, cal: 200 }, { type: 'Cycling', duration: 15, cal: 150 }] },
  { id: 2, title: 'Strength Starter', items: [{ type: 'Strength', duration: 30, cal: 250 }] }
]

export default function Plans({ setWorkouts }) {
  function addPlan(plan) {
    const now = new Date().toISOString()
    const entries = plan.items.map(i => ({ id: Date.now() + Math.random(), type: i.type, duration: i.duration, calories: i.cal, date: now }))
    setWorkouts(prev => [...prev, ...entries])
    alert('Plan added')
  }

  return (
    <div>
      <Typography variant="subtitle1">Workout Plans</Typography>
      <Stack spacing={1} sx={{ mt: 1 }}>
        {plans.map(p => (
          <Stack key={p.id} direction="row" justifyContent="space-between" alignItems="center">
            <div>
              <strong>{p.title}</strong>
              <div style={{ fontSize: 12, color: '#9ca3af' }}>{p.items.map(i => `${i.type} ${i.duration}min`).join(' · ')}</div>
            </div>
            <Button variant="contained" onClick={() => addPlan(p)}>Add</Button>
          </Stack>
        ))}
      </Stack>
    </div>
  )
}
