import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00D9FF' },
    secondary: { main: '#FF6B9D' },
    background: {
      default: '#0a0a0f',
      paper: '#121218',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
  },
});

export default function Home() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div style={{ padding: '2rem' }}>
        <h1>BodySculptClip</h1>
        <p>Faceless AI video generator for body sculptors & wellness centers</p>
      </div>
    </ThemeProvider>
  );
}