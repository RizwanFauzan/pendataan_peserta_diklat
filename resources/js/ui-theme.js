import { createTheme, responsiveFontSizes } from '@mui/material/styles';

export const drawerWidth = 260;

const baseTheme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#1976d2' },
        background: { default: '#f5f7fb', paper: '#ffffff' },
        text: { primary: '#0f172a', secondary: '#334155' },
    },
    shape: { borderRadius: 12 },
    typography: {
        fontFamily: '"Plus Jakarta Sans", "Roboto", "Helvetica", "Arial", sans-serif',
        h4: { fontWeight: 700, fontSize: '1.8rem', lineHeight: 1.25 },
        h5: { fontWeight: 700, fontSize: '1.35rem', lineHeight: 1.3 },
        h6: { fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.35 },
        subtitle1: { fontWeight: 700 },
        body2: { lineHeight: 1.45 },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 10,
                },
                sizeSmall: {
                    minHeight: 30,
                    padding: '4px 10px',
                    fontSize: '0.78rem',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    border: '1px solid #d9e4f2',
                    boxShadow: '0 14px 34px rgba(15, 23, 42, 0.06)',
                    backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,251,255,1))',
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
                    borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    margin: '3px 8px',
                    borderRadius: 12,
                    '&.Mui-selected': {
                        backgroundColor: '#dceeff',
                        color: '#0a4a8a',
                    },
                    '&.Mui-selected .MuiListItemIcon-root': {
                        color: '#0a4a8a',
                    },
                },
            },
        },
        MuiListItemIcon: {
            styleOverrides: {
                root: {
                    minWidth: 38,
                    color: '#5f7188',
                },
            },
        },
        MuiListItemText: {
            styleOverrides: {
                primary: {
                    fontWeight: 600,
                },
            },
        },
        MuiTextField: {
            defaultProps: {
                size: 'small',
                variant: 'outlined',
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    backgroundColor: '#ffffff',
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    paddingTop: 11,
                    paddingBottom: 11,
                    borderBottomColor: '#e8edf5',
                },
                head: {
                    fontWeight: 700,
                    color: '#1e293b',
                    backgroundColor: '#f8fafc',
                },
            },
        },
        MuiTable: {
            defaultProps: {
                stickyHeader: true,
            },
        },
        MuiTableContainer: {
            styleOverrides: {
                root: {
                    maxHeight: '60vh',
                },
            },
        },
        MuiToolbar: {
            styleOverrides: {
                root: {
                    paddingLeft: 24,
                    paddingRight: 24,
                },
            },
        },
        MuiTableBody: {
            styleOverrides: {
                root: {
                    '& .MuiTableRow-root:nth-of-type(odd)': {
                        backgroundColor: '#fcfdff',
                    },
                    '& .MuiTableRow-root:hover': {
                        backgroundColor: '#eef6ff',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    fontWeight: 600,
                    borderRadius: 999,
                },
            },
        },
    },
});

export const appTheme = responsiveFontSizes(baseTheme);
