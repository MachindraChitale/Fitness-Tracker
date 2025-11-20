import React, { useState } from 'react'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import IconButton from '@mui/material/IconButton'
import CheckIcon from '@mui/icons-material/Check'
import DeleteIcon from '@mui/icons-material/Delete'

export default function Goals({ goals, setGoals, profile, setProfile }) {
  const [title, setTitle] = useState('Run 50 km')
  const [target, setTarget] = useState(50)

  function add() {
    setGoals(prev => [...prev, { id: Date.now(), title, target: Number(target), progress: 0 }])
    alert('Goal added')
  }

  function remove(id) { setGoals(goals.filter(g => g.id !== id)) }

  function updateProgress(id) {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, progress: Math.min(g.target, g.progress + Math.round(g.target * 0.1)) } : g))
  }

  return (
    <div>
      <Typography variant="h6">Goals</Typography>
      <Stack spacing={1} sx={{ mt: 1 }}>
        <TextField label="Goal title" value={title} onChange={e => setTitle(e.target.value)} />
        <TextField label="Target" type="number" value={target} onChange={e => setTarget(e.target.value)} />
        <Button variant="contained" onClick={add}>Add Goal</Button>
      </Stack>

      <List>
        {goals.map(g => (
          <ListItem key={g.id}
            secondaryAction={
              <Stack direction="row" spacing={1}>
                <IconButton onClick={() => updateProgress(g.id)}><CheckIcon /></IconButton>
                <IconButton onClick={() => remove(g.id)}><DeleteIcon /></IconButton>
              </Stack>
            }>
            <div>
              <strong>{g.title}</strong>
              <div style={{ fontSize: 12, color: '#9ca3af' }}>{g.progress} / {g.target}</div>
            </div>
          </ListItem>
        ))}
      </List>
    </div>
  )
}
