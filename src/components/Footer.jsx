import React from 'react'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

export default function Footer() {
  return (
    <Box sx={{ mt: 4, textAlign: 'center', py: 2 }}>
      <Typography color="text.secondary">© {new Date().getFullYear()} FitPro</Typography>
    </Box>
  )
}
