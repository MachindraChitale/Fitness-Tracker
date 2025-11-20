
import React, { useState } from 'react'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

export default function BMI({ profile, setProfile }) {
  const [weight, setWeight] = useState(profile.weight || '')
  const [height, setHeight] = useState(profile.height || '')
  const [age, setAge] = useState(profile.age || '')

  function save() {
    setProfile(prev => ({ ...prev, weight: Number(weight), height: Number(height), age: Number(age) }))
  }

  const bmi = weight && height ? (Number(weight) / ((Number(height) / 100) ** 2)).toFixed(1) : null

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle1">Profile & BMI</Typography>
      <TextField label="Weight (kg)" value={weight} onChange={e => setWeight(e.target.value)} />
      <TextField label="Height (cm)" value={height} onChange={e => setHeight(e.target.value)} />
      <TextField label="Age" value={age} onChange={e => setAge(e.target.value)} />
      <Button variant="contained" onClick={save}>Save Profile</Button>
      {bmi && <Typography>BMI: <strong>{bmi}</strong></Typography>}
    </Stack>
  )
}
