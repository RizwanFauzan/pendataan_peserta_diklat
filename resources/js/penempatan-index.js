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

const data = window.__MUI_PENEMPATAN_DATA__;

function toDateString(value) {
    if (!value) {
        return '';
    }

    if (typeof value === 'string') {
        return value.slice(0, 10);
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().split('T')[0];
}

function getExportRows() {
    return data.rows.map((row) => ({
        nama_peserta: row.peserta?.nama_peserta || '',
        nama_instruktur: row.instruktur?.nama_instruktur || '',
        nama_program: row.programDiklat?.nama_diklat || row.program_diklat?.nama_diklat || '',
        tanggal_penempatan: toDateString(row.created_at),
    }));
}

function exportPenempatan() {
    exportToCSV(getExportRows(), `penempatan-${new Date().toISOString().split('T')[0]}`, ['nama_peserta', 'nama_instruktur', 'nama_program', 'tanggal_penempatan']);
}

function exportPenempatanExcel() {
    exportToExcel(getExportRows(), `penempatan-${new Date().toISOString().split('T')[0]}`, 'Penempatan', ['nama_peserta', 'nama_instruktur', 'nama_program', 'tanggal_penempatan']);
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
            React.createElement(AppSidebar, { data, activeKey: 'placement' }),
            React.createElement(Box, { component: 'main', sx: { flexGrow: 1, p: { xs: 2, md: 3 } } },
                React.createElement(Toolbar),
                React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2.5 }, spacing: 1 },
                    React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, 'Data Penempatan Peserta'),
                    React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, spacing: 1, alignItems: 'flex-end' },
                        React.createElement(Button, { component: 'a', href: data.links.placementCreate, variant: 'contained' }, '＋ Tambah Penempatan'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportPenempatan }, '⬇ CSV'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportPenempatanExcel }, '⬇ Excel')
                    )
                ),
                React.createElement(Typography, { color: 'text.secondary', sx: { mb: 1.5 } }, `Total data: ${data.pagination.total}`),
                React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3' } },
                    React.createElement(CardContent, { sx: { p: 0 } },
                        React.createElement(TableContainer, null,
                            React.createElement(Table, { size: 'small' },
                                React.createElement(TableHead, null, React.createElement(TableRow, null,
                                    React.createElement(TableCell, null, 'Peserta'),
                                    React.createElement(TableCell, null, 'Program Diklat'),
                                    React.createElement(TableCell, null, 'Instruktur'),
                                    React.createElement(TableCell, { sx: { width: 220, whiteSpace: 'nowrap' } }, 'Aksi')
                                )),
                                React.createElement(TableBody, null,
                                    data.rows.length
                                        ? data.rows.map((row) => React.createElement(TableRow, { key: row.id_penempatan },
                                            React.createElement(TableCell, null, row.peserta?.nama_peserta || '-'),
                                            React.createElement(TableCell, null, row.programDiklat?.nama_diklat || row.program_diklat?.nama_diklat || '-'),
                                            React.createElement(TableCell, null, row.instruktur?.nama_instruktur || '-'),
                                            React.createElement(TableCell, { sx: { whiteSpace: 'nowrap' } },
                                                React.createElement(Stack, { direction: 'row', spacing: 1 },
                                                    React.createElement(Button, { component: 'a', href: `${data.links.placement}/${row.id_penempatan}/edit`, size: 'small', variant: 'outlined' }, '✎ Edit'),
                                                    React.createElement(Button, { size: 'small', color: 'error', variant: 'outlined', onClick: () => destroy(`${data.links.placement}/${row.id_penempatan}`, 'Hapus penempatan ini?') }, '🗑 Hapus')
                                                )
                                            )
                                        ))
                                        : React.createElement(TableRow, null,
                                            React.createElement(TableCell, { colSpan: 4, align: 'center', sx: { py: 5 } },
                                                React.createElement(Typography, { variant: 'subtitle2', sx: { fontWeight: 700 } }, 'Belum ada data penempatan'),
                                                React.createElement(Typography, { variant: 'body2', color: 'text.secondary', sx: { mt: 0.5 } }, 'Tambahkan penempatan untuk menghubungkan peserta, program, dan instruktur.')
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

const root = createRoot(document.getElementById('mui-penempatan-root'));
root.render(React.createElement(App));
