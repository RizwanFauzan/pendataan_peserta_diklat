import React from 'react';
import { createRoot } from 'react-dom/client';
import {
    AppBar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CssBaseline,
    Grid,
    MenuItem,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Toolbar,
    Typography,
    ThemeProvider,
} from '@mui/material';
import { appTheme as theme, drawerWidth } from './ui-theme';
import { AppSidebar } from './components/app-sidebar';

const data = window.__MUI_REPORT_DATA__;

function logout() {
    document.getElementById('logout-form')?.submit();
}

    function App() {
        const [filters, setFilters] = React.useState({
            q: data.filters.q || '',
            id_diklat: data.filters.id_diklat || '',
            id_instruktur: data.filters.id_instruktur || '',
        });
        return React.createElement(
            ThemeProvider,
            { theme },
            React.createElement(CssBaseline),
            React.createElement(Box, { sx: { display: 'flex', minHeight: '100vh' } },
                React.createElement(AppBar, {
                    position: 'fixed',
                    sx: {
                        zIndex: 1300,
                        width: { md: `calc(100% - ${drawerWidth}px)` },
                        ml: { md: `${drawerWidth}px` },
                        background: '#ffffff',
                        color: '#1f2937',
                        boxShadow: '0 1px 0 rgba(15,23,42,0.08)',
                    },
                },
                    React.createElement(Toolbar, { sx: { justifyContent: 'space-between' } },
                        React.createElement(Typography, { variant: 'h6', sx: { fontWeight: 700 } }, 'Pendataan Peserta Diklat'),
                        React.createElement(Stack, { direction: 'row', spacing: 1, alignItems: 'center' },
                            React.createElement(Chip, { label: data.user.role, color: data.user.role === 'admin' ? 'warning' : 'success', size: 'small', sx: { textTransform: 'uppercase', fontWeight: 700 } }),
                            React.createElement(Button, { variant: 'outlined', color: 'primary', onClick: logout, sx: { borderColor: 'rgba(25,118,210,0.35)' } }, '↩ Logout')
                        )
                    )
                ),
                React.createElement(AppSidebar, { data, activeKey: 'laporan' }),
                React.createElement(Box, { component: 'main', sx: { flexGrow: 1, p: { xs: 2, md: 3 } } },
                    React.createElement(Toolbar),
                    React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2.5 }, spacing: 1 },
                        React.createElement(Typography, { variant: 'h5' }, 'Laporan Penempatan Peserta'),
                        React.createElement(Button, { variant: 'contained', component: 'a', href: data.links.exportCsv }, '⬇ Export CSV')
                    ),
                    React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3', mb: 2 } },
                        React.createElement(CardContent, null,
                            React.createElement('form', { method: 'GET', action: data.links.laporan },
                                React.createElement(Grid, { container: true, spacing: 2 },
                                    React.createElement(Grid, { item: true, xs: 12, md: 4 },
                                        React.createElement(TextField, { fullWidth: true, label: 'Cari Nama Peserta', name: 'q', value: filters.q, onChange: (e) => setFilters({ ...filters, q: e.target.value }) })
                                    ),
                                    React.createElement(Grid, { item: true, xs: 12, md: 4 },
                                        React.createElement(TextField, {
                                            fullWidth: true,
                                            select: true,
                                            label: 'Program Diklat',
                                            name: 'id_diklat',
                                            value: filters.id_diklat,
                                            onChange: (e) => setFilters({ ...filters, id_diklat: e.target.value }),
                                            children: [React.createElement(MenuItem, { key: 'all', value: '' }, 'Semua Program'), ...data.programDiklats.map((item) => React.createElement(MenuItem, { key: item.id_diklat, value: item.id_diklat }, item.nama_diklat))],
                                        })
                                    ),
                                    React.createElement(Grid, { item: true, xs: 12, md: 4 },
                                        React.createElement(TextField, {
                                            fullWidth: true,
                                            select: true,
                                            label: 'Instruktur',
                                            name: 'id_instruktur',
                                            value: filters.id_instruktur,
                                            onChange: (e) => setFilters({ ...filters, id_instruktur: e.target.value }),
                                            children: [React.createElement(MenuItem, { key: 'all', value: '' }, 'Semua Instruktur'), ...data.instrukturs.map((item) => React.createElement(MenuItem, { key: item.id_instruktur, value: item.id_instruktur }, item.nama_instruktur))],
                                        })
                                    ),
                                    React.createElement(Grid, { item: true, xs: 12 },
                                        React.createElement(Stack, {
                                            direction: 'row',
                                            spacing: 1,
                                            flexWrap: 'wrap',
                                            sx: {
                                                position: 'sticky',
                                                top: 72,
                                                zIndex: 2,
                                                backgroundColor: '#ffffff',
                                                py: 1,
                                                borderTop: '1px solid #e2e8f0',
                                            }
                                        },
                                            React.createElement(Button, { type: 'submit', variant: 'contained' }, '🔎 Terapkan Filter'),
                                            React.createElement(Button, { component: 'a', href: data.links.laporan, variant: 'outlined' }, '↺ Reset')
                                        )
                                    )
                                )
                            )
                        )
                    ),
                    React.createElement(Typography, { sx: { mb: 1.5 }, color: 'text.secondary' }, `Total data ditemukan: ${data.pagination.total}`),
                    React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3' } },
                        React.createElement(TableContainer, null,
                            React.createElement(Table, { size: 'small' },
                                React.createElement(TableHead, null, React.createElement(TableRow, null,
                                    React.createElement(TableCell, null, 'Peserta'),
                                    React.createElement(TableCell, null, 'Email Peserta'),
                                    React.createElement(TableCell, null, 'Program Diklat'),
                                    React.createElement(TableCell, null, 'Instruktur')
                                )),
                                React.createElement(TableBody, null,
                                    data.rows.length > 0
                                        ? data.rows.map((row, idx) => React.createElement(TableRow, { key: idx },
                                            React.createElement(TableCell, null, row?.peserta?.nama_peserta || '-'),
                                            React.createElement(TableCell, null, row?.peserta?.email || '-'),
                                            React.createElement(TableCell, null, row?.programDiklat?.nama_diklat || '-'),
                                            React.createElement(TableCell, null, row?.instruktur?.nama_instruktur || '-')
                                        ))
                                        : React.createElement(TableRow, null,
                                            React.createElement(TableCell, { colSpan: 4, align: 'center', sx: { py: 5 } },
                                                React.createElement(Typography, { variant: 'subtitle2', sx: { fontWeight: 700 } }, 'Belum ada data laporan'),
                                                React.createElement(Typography, { variant: 'body2', color: 'text.secondary', sx: { mt: 0.5 } }, 'Tidak ada data yang sesuai dengan filter saat ini.')
                                            )
                                        )
                                )
                            )
                        )
                    )
                )
            )
        );
    }
const root = createRoot(document.getElementById('mui-report-root'));
root.render(React.createElement(App));
