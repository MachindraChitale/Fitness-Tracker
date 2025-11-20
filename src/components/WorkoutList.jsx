import React from 'react';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemSecondaryAction from '@mui/material/ListItemSecondaryAction';
import Divider from '@mui/material/Divider';

export default function WorkoutList({ workouts, setWorkouts }) {
  function remove(id) { setWorkouts(workouts.filter(w => w.id !== id)) }

  return (
    <div>
      <Typography variant="h6" sx={{ mb: 1 }}>Workout History</Typography>
      <List>
        {workouts.length === 0 && <Typography color="text.secondary">No workouts yet — add your first workout.</Typography>}
        {workouts.slice().reverse().map(w => (
          <div key={w.id}>
            <ListItem>
              <ListItemText
                primary={`${w.type} — ${w.duration} min — ${w.calories} kcal`}
                secondary={`${new Date(w.date).toLocaleString()}${w.note ? ' · ' + w.note : ''}`}
              />
              <ListItemSecondaryAction>
                <IconButton edge="end" onClick={() => remove(w.id)}>
                  <DeleteIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </div>
  )
}
