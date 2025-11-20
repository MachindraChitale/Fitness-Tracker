import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#5eead4' },
    secondary: { main: '#60a5fa' },
    background: { default: '#071024', paper: '#0f1724' }
  },
  typography: { fontFamily: 'Inter, Roboto, Arial, sans-serif' },
  components: {
    MuiPaper: { styleOverrides: { root: { borderRadius: 12 } } }
  }
})

export default theme
