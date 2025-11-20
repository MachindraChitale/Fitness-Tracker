import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';

const types = ['Running', 'Cycling', 'Walking', 'Strength', 'Yoga'];

export default function AddWorkout({ setWorkouts }) {
  const [type, setType] = useState(types[0]);
  const [duration, setDuration] = useState('30');
  const [calories, setCalories] = useState('250');
  const [note, setNote] = useState('');

  function submit(e) {
    e.preventDefault();
    const w = { id: Date.now(), type, duration: Number(duration), calories: Number(calories), note, date: new Date().toISOString() };
    setWorkouts(prev => [...prev, w]);
    setNote('');
    alert('Workout added');
  }

  return (
    <form onSubmit={submit}>
      <Stack spacing={2}>
        <TextField select label="Type" value={type} onChange={e => setType(e.target.value)}>
          {types.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
        </TextField>
        <Stack direction="row" spacing={1}>
          <TextField label="Duration (min)" type="number" value={duration} onChange={e => setDuration(e.target.value)} />
          <TextField label="Calories" type="number" value={calories} onChange={e => setCalories(e.target.value)} />
        </Stack>
        <TextField label="Note" value={note} onChange={e => setNote(e.target.value)} multiline rows={2} />
        <Divider />
        <Button type="submit" variant="contained" fullWidth>Add Workout</Button>
      </Stack>
    </form>
  );
}
