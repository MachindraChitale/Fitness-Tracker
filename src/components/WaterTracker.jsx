import React, { useState } from 'react'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

export default function WaterTracker({ water, setWater }) {
  const [amount, setAmount] = useState('250')

  function add() {
    setWater(prev => [...prev, { id: Date.now(), amount: Number(amount), date: new Date().toISOString() }])
  }

  const total = water.reduce((s, w) => s + (w.amount || 0), 0)

  return (
    <div>
      <Typography variant="subtitle1">Water</Typography>
      <Stack direction="row" spacing={1}>
        <TextField value={amount} onChange={e => setAmount(e.target.value)} label="ml" type="number" />
        <Button variant="contained" onClick={add}>Add</Button>
      </Stack>
      <Typography sx={{ mt: 1 }}>Today: <strong>{total}</strong> ml</Typography>
    </div>
  )
}
