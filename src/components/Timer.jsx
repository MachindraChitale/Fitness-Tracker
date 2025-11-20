import React, { useState, useRef } from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

export default function Timer() {
  const [seconds, setSeconds] = useState(60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  function start() {
    if (running) return
    setRunning(true)
    intervalRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) { clearInterval(intervalRef.current); setRunning(false); return 0 }
        return s - 1
      })
    }, 1000)
  }

  function stop() {
    clearInterval(intervalRef.current)
    setRunning(false)
  }

  function reset() {
    stop()
    setSeconds(60)
  }

  return (
    <div>
      <Typography variant="subtitle1">Timer</Typography>
      <Stack direction="row" spacing={1} alignItems="center">
        <TextField type="number" value={seconds} onChange={e => setSeconds(Number(e.target.value))} size="small" />
        <Button variant="contained" onClick={start}>Start</Button>
        <Button variant="outlined" onClick={stop}>Stop</Button>
        <Button onClick={reset}>Reset</Button>
      </Stack>
      <Typography sx={{ mt: 1 }}>Time left: <strong>{seconds}s</strong></Typography>
    </div>
  )
}
