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

const data = window.__MUI_PROGRAM_DATA__;

function getExportRows() {
    return data.rows.map((row) => ({
        nama_diklat: row.nama_diklat || '',
        tanggal_mulai: row.tanggal_mulai || '',
        tanggal_selesai: row.tanggal_selesai || '',
    }));
}

function exportProgram() {
    exportToCSV(getExportRows(), `program-diklat-${new Date().toISOString().split('T')[0]}`, ['nama_diklat', 'tanggal_mulai', 'tanggal_selesai']);
}

function exportProgramExcel() {
    exportToExcel(getExportRows(), `program-diklat-${new Date().toISOString().split('T')[0]}`, 'Program Diklat', ['nama_diklat', 'tanggal_mulai', 'tanggal_selesai']);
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
                        React.createElement(Chip, { label: data.user.role, color: 'warning', size: 'small', sx: { textTransform: 'uppercase' } }),
                        React.createElement(Button, { variant: 'outlined', color: 'primary', onClick: logout, sx: { borderColor: 'rgba(25,118,210,0.35)' } }, '↩ Logout')
                    )
                )
            ),
            React.createElement(AppSidebar, { data, activeKey: 'programDiklat' }),
            React.createElement(Box, { component: 'main', sx: { flexGrow: 1, p: { xs: 2, md: 3 } } },
                React.createElement(Toolbar),
                React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2.5 }, spacing: 1 },
                    React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, 'Data Program Diklat'),
                    React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, spacing: 1, alignItems: 'flex-end' },
                        React.createElement(Button, { component: 'a', href: data.links.programCreate, variant: 'contained' }, '＋ Tambah Program Diklat'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportProgram }, '⬇ CSV'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportProgramExcel }, '⬇ Excel')
                    )
                ),
                React.createElement(Typography, { color: 'text.secondary', sx: { mb: 1.5 } }, `Total data: ${data.pagination.total}`),
                React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3' } },
                    React.createElement(CardContent, { sx: { p: 0 } },
                        React.createElement(TableContainer, null,
                            React.createElement(Table, { size: 'small' },
                                React.createElement(TableHead, null, React.createElement(TableRow, null,
                                    React.createElement(TableCell, null, 'Nama Diklat'),
                                    React.createElement(TableCell, null, 'Tanggal Mulai'),
                                    React.createElement(TableCell, null, 'Tanggal Selesai'),
                                    React.createElement(TableCell, { sx: { width: 220, whiteSpace: 'nowrap' } }, 'Aksi')
                                )),
                                React.createElement(TableBody, null,
                                    data.rows.length
                                        ? data.rows.map((row) => React.createElement(TableRow, { key: row.id_diklat },
                                            React.createElement(TableCell, null, row.nama_diklat),
                                            React.createElement(TableCell, null, row.tanggal_mulai),
                                            React.createElement(TableCell, null, row.tanggal_selesai),
                                            React.createElement(TableCell, { sx: { whiteSpace: 'nowrap' } },
                                                React.createElement(Stack, { direction: 'row', spacing: 1 },
                                                    React.createElement(Button, { component: 'a', href: `${data.links.programDiklat}/${row.id_diklat}/edit`, size: 'small', variant: 'outlined' }, '✎ Edit'),
                                                    React.createElement(Button, { size: 'small', color: 'error', variant: 'outlined', onClick: () => destroy(`${data.links.programDiklat}/${row.id_diklat}`, 'Hapus program diklat ini?') }, '🗑 Hapus')
                                                )
                                            )
                                        ))
                                        : React.createElement(TableRow, null,
                                            React.createElement(TableCell, { colSpan: 4, align: 'center', sx: { py: 5 } },
                                                React.createElement(Typography, { variant: 'subtitle2', sx: { fontWeight: 700 } }, 'Belum ada data program diklat'),
                                                React.createElement(Typography, { variant: 'body2', color: 'text.secondary', sx: { mt: 0.5 } }, 'Tambahkan program diklat agar penempatan peserta bisa dikelola.')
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

const root = createRoot(document.getElementById('mui-program-root'));
root.render(React.createElement(App));
