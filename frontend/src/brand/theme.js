import { alpha, createTheme } from '@mui/material/styles';

// LSMS brand colours. Slate Blue leads (navigation, primary actions), Teal marks progress and success,
// Cool Gray is the canvas. Text and borders use the matching slate greys so nothing competes with the data.
export const BRAND = {
  primary: '#1D4ED8',
  primaryDark: '#1E3A8A',
  primaryLight: '#3B82F6',
  secondary: '#0D9488',
  secondaryDark: '#0F766E',
  secondaryLight: '#5EEAD4',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  ink: '#0F172A',
  muted: '#475569',
  border: '#E2E8F0',
  subtle: '#F1F5F9',
};

const FONT = ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(',');

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: BRAND.primary, dark: BRAND.primaryDark, light: BRAND.primaryLight, contrastText: '#FFFFFF' },
    secondary: { main: BRAND.secondary, dark: BRAND.secondaryDark, light: BRAND.secondaryLight, contrastText: '#FFFFFF' },
    success: { main: '#15803D' },
    warning: { main: '#B45309' },
    error: { main: '#B91C1C' },
    info: { main: BRAND.primary },
    background: { default: BRAND.background, paper: BRAND.surface },
    text: { primary: BRAND.ink, secondary: BRAND.muted },
    divider: BRAND.border,
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: FONT,
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontWeight: 700, letterSpacing: '-0.015em' },
    h4: { fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    button: { fontWeight: 600, textTransform: 'none' },
    overline: { fontWeight: 600, letterSpacing: '0.08em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' } },
    },
    MuiAppBar: {
      defaultProps: { color: 'inherit', elevation: 0 },
      styleOverrides: { root: { backgroundColor: BRAND.surface, borderBottom: `1px solid ${BRAND.border}` } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 8 } },
    },
    // Flat, bordered surfaces read calmer than drop shadows on a grey canvas.
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
        elevation1: { boxShadow: '0 1px 2px rgba(15, 23, 42, 0.06)', border: `1px solid ${BRAND.border}` },
        elevation2: { boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)', border: `1px solid ${BRAND.border}` },
        elevation3: { boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)', border: `1px solid ${BRAND.border}` },
        outlined: { borderColor: BRAND.border },
      },
    },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            backgroundColor: BRAND.subtle,
            color: BRAND.muted,
            fontWeight: 600,
            fontSize: '0.8125rem',
          },
        },
      },
    },
    MuiTableCell: { styleOverrides: { root: { borderColor: BRAND.border } } },
    MuiTableRow: {
      styleOverrides: { root: { '&.MuiTableRow-hover:hover': { backgroundColor: alpha(BRAND.primary, 0.04) } } },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 500 } } },
    MuiTextField: { defaultProps: { size: 'medium' } },
    MuiOutlinedInput: { styleOverrides: { notchedOutline: { borderColor: '#CBD5E1' } } },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    MuiMenuItem: {
      styleOverrides: {
        root: { '&.Mui-selected': { backgroundColor: alpha(BRAND.primary, 0.08), color: BRAND.primary, fontWeight: 600 } },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: { '&.Mui-selected': { backgroundColor: alpha(BRAND.primary, 0.08), color: BRAND.primary } },
      },
    },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 4 } } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: BRAND.ink } } },
  },
});

export default theme;
