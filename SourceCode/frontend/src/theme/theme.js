import { createTheme } from '@mui/material/styles';

export const colors = {
  ink: '#110F0E',
  coal: '#1A1716',
  smoke: '#2B2523',
  bone: '#EDE3D1',
  blood: '#9B201E',
  bloodLight: '#C8342F',
  brass: '#B8923A',
  muted: '#9A9088',
};

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: colors.ink,
      paper: colors.coal,
    },
    primary: {
      main: colors.blood,
      light: colors.bloodLight,
      contrastText: colors.bone,
    },
    secondary: {
      main: colors.brass,
      contrastText: colors.ink,
    },
    text: {
      primary: colors.bone,
      secondary: colors.muted,
    },
    divider: colors.smoke,
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' },
    h2: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' },
    h3: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' },
    h4: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' },
    h5: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' },
    h6: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' },
    button: { fontFamily: '"Anton", sans-serif', textTransform: 'uppercase', letterSpacing: '0.04em' },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        a: {
          color: colors.bone,
          textDecoration: 'none',
        },
        'a:visited': {
          color: 'inherit',
        },
        'a:hover': {
          color: colors.bloodLight,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.coal,
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },
  },
});

export default theme;
