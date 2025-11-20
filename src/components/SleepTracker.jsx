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

export default function SleepTracker({ sleep, setSleep }) {
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')

  function add() {
    if (!start || !end) return
    setSleep(prev => [...prev, { id: Date.now(), start, end }])
    setStart(''); setEnd('')
    alert('Sleep added')
  }

  function remove(id) { setSleep(sleep.filter(s => s.id !== id)) }

  return (
    <div>
      <Typography variant="h6">Sleep Tracker</Typography>
      <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
        <TextField label="Start" type="datetime-local" value={start} onChange={e => setStart(e.target.value)} />
        <TextField label="End" type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} />
        <Button variant="contained" onClick={add}>Add</Button>
      </Stack>
      <Divider />
      <List>
        {sleep.slice().reverse().map(s => (
          <ListItem key={s.id} secondaryAction={<IconButton edge="end" onClick={() => remove(s.id)}><DeleteIcon /></IconButton>}>
            {s.start} → {s.end}
          </ListItem>
        ))}
      </List>
    </div>
  )
}
