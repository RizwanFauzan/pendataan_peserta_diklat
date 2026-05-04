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
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Toolbar,
    Typography,
    ThemeProvider,
} from '@mui/material';
import { appTheme as theme, drawerWidth } from './ui-theme';
import { AppSidebar } from './components/app-sidebar';
import { showLogoutConfirmation, showDeleteConfirmation } from './libs/sweet-alert-utils';
import { exportToCSV, exportToExcel } from './libs/export-utils';

const data = window.__MUI_PESERTA_DATA__;

function getExportRows() {
    return data.rows.map((row) => ({
        nama: row.nama_peserta || '',
        email: row.email || '',
        instansi: row.instansi || '',
    }));
}

function exportPeserta() {
    exportToCSV(getExportRows(), `peserta-${new Date().toISOString().split('T')[0]}`, ['nama', 'email', 'instansi']);
}

function exportPesertaExcel() {
    exportToExcel(getExportRows(), `peserta-${new Date().toISOString().split('T')[0]}`, 'Peserta', ['nama', 'email', 'instansi']);
}

function logout() {
    showLogoutConfirmation();
}

function destroy(url, msg) {
    showDeleteConfirmation(url, msg);
}

function App() {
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
                        React.createElement(Chip, { label: data.user.role, color: data.user.role === 'admin' ? 'warning' : 'success', size: 'small', sx: { textTransform: 'uppercase' } }),
                        React.createElement(Button, { variant: 'outlined', color: 'primary', onClick: logout, sx: { borderColor: 'rgba(25,118,210,0.35)' } }, '↩ Logout')
                    )
                )
            ),
            React.createElement(AppSidebar, { data, activeKey: 'peserta' }),
            React.createElement(Box, { component: 'main', sx: { flexGrow: 1, p: { xs: 2, md: 3 } } },
                React.createElement(Toolbar),
                React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2.5 }, spacing: 1 },
                    React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, 'Data Peserta'),
                    React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, spacing: 1, alignItems: 'flex-end' },
                        data.user.role === 'admin' ? React.createElement(Button, { component: 'a', href: data.links.pesertaCreate, variant: 'contained' }, '＋ Tambah Peserta') : null,
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportPeserta }, '⬇ CSV'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportPesertaExcel }, '⬇ Excel')
                    )
                ),
                React.createElement(Typography, { color: 'text.secondary', sx: { mb: 1.5 } }, `Total data: ${data.pagination.total}`),
                React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3' } },
                    React.createElement(CardContent, { sx: { p: 0 } },
                        React.createElement(TableContainer, null,
                            React.createElement(Table, { size: 'small' },
                                React.createElement(TableHead, null, React.createElement(TableRow, null,
                                    React.createElement(TableCell, null, 'Nama'),
                                    React.createElement(TableCell, null, 'Email'),
                                    React.createElement(TableCell, null, 'Instansi'),
                                    React.createElement(TableCell, { sx: { width: 280, whiteSpace: 'nowrap' } }, 'Aksi')
                                )),
                                React.createElement(TableBody, null,
                                    data.rows.length
                                        ? data.rows.map((row) => React.createElement(TableRow, { key: row.id_peserta },
                                            React.createElement(TableCell, null, row.nama_peserta),
                                            React.createElement(TableCell, null, row.email),
                                            React.createElement(TableCell, null, row.instansi),
                                            React.createElement(TableCell, { sx: { whiteSpace: 'nowrap' } },
                                                React.createElement(Stack, { direction: 'row', spacing: 1 },
                                                    React.createElement(
                                                        Button,
                                                        {
                                                            component: 'a',
                                                            href: `${data.links.peserta}/${row.id_peserta}`,
                                                            size: 'small',
                                                            variant: 'outlined',
                                                            title: 'Detail',
                                                            'aria-label': 'Detail peserta',
                                                            sx: { minWidth: 92 },
                                                        },
                                                        React.createElement(Box, { component: 'span', sx: { mr: 0.75 } }, '👁'),
                                                        React.createElement(Box, { component: 'span' }, 'Detail')
                                                    ),
                                                    data.user.role === 'admin' ? React.createElement(Button, { component: 'a', href: `${data.links.peserta}/${row.id_peserta}/edit`, size: 'small', variant: 'outlined' }, '✎ Edit') : null,
                                                    data.user.role === 'admin' ? React.createElement(Button, { size: 'small', color: 'error', variant: 'outlined', onClick: () => destroy(`${data.links.peserta}/${row.id_peserta}`, 'Hapus data peserta ini?') }, '🗑 Hapus') : null
                                                )
                                            )
                                        ))
                                        : React.createElement(TableRow, null,
                                            React.createElement(TableCell, { colSpan: 4, align: 'center', sx: { py: 5 } },
                                                React.createElement(
                                                    Stack,
                                                    { spacing: 1, alignItems: 'center' },
                                                    React.createElement(
                                                        Typography,
                                                        { variant: 'subtitle1', sx: { fontWeight: 700, color: '#0f172a' } },
                                                        '📋 Belum ada data peserta'
                                                    ),
                                                    React.createElement(Typography, { variant: 'body2', color: 'text.secondary' }, 'Tambahkan peserta baru untuk memulai proses penempatan ke program diklat.')
                                                )
                                            )
                                        )
                                )
                            )
                        )
                    )
                ),
                React.createElement(Stack, { direction: 'row', justifyContent: 'space-between', sx: { mt: 2 } },
                    React.createElement(Button, { component: 'a', href: data.pagination.prevUrl || '#', disabled: !data.pagination.prevUrl, variant: 'outlined' }, 'Sebelumnya'),
                    React.createElement(Typography, { color: 'text.secondary', sx: { alignSelf: 'center' } }, `Halaman ${data.pagination.currentPage} dari ${data.pagination.lastPage}`),
                    React.createElement(Button, { component: 'a', href: data.pagination.nextUrl || '#', disabled: !data.pagination.nextUrl, variant: 'outlined' }, 'Berikutnya')
                )
            )
        )
    );
}

const root = createRoot(document.getElementById('mui-peserta-root'));
root.render(React.createElement(App));
