import React, { useState } from 'react'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/Delete'
import Divider from '@mui/material/Divider'

export default function Nutrition({ nutrition, setNutrition }) {
  const [name, setName] = useState('')
  const [cal, setCal] = useState('')
  const [protein, setProtein] = useState('')

  function add() {
    if (!name || !cal) return
    setNutrition(prev => [...prev, { id: Date.now(), name, cal: Number(cal), protein: Number(protein || 0), date: new Date().toISOString() }])
    setName(''); setCal(''); setProtein('')
  }

  function remove(id) { setNutrition(nutrition.filter(n => n.id !== id)) }

  const totalCal = nutrition.reduce((s, n) => s + (n.cal || 0), 0)
  const totalProtein = nutrition.reduce((s, n) => s + (n.protein || 0), 0)

  return (
    <div>
      <Typography variant="subtitle1">Nutrition</Typography>
      <Stack spacing={1}>
        <TextField label="Meal name" value={name} onChange={e => setName(e.target.value)} />
        <TextField label="Calories" type="number" value={cal} onChange={e => setCal(e.target.value)} />
        <TextField label="Protein (g)" type="number" value={protein} onChange={e => setProtein(e.target.value)} />
        <Button variant="contained" onClick={add}>Add Meal</Button>
      </Stack>

      <Divider sx={{ my: 1 }} />
      <Typography>Total: {totalCal} kcal · Protein: {totalProtein} g</Typography>

      <List>
        {nutrition.slice().reverse().map(n => (
          <ListItem key={n.id}
            secondaryAction={
              <IconButton edge="end" onClick={() => remove(n.id)}><DeleteIcon /></IconButton>
            }>
            {n.name} — {n.cal} kcal {n.protein ? `· ${n.protein}g protein` : ''}
          </ListItem>
        ))}
      </List>
    </div>
  )
}
