import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ApolloProvider } from '@apollo/client';
import client from '../src/apollo-client';
import '../src/styles/globals.css';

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

export default function App({ Component, pageProps }: any) {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </ApolloProvider>
  );
}