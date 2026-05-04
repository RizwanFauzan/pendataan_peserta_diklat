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

function exportUsers() {
    exportToCSV(data.rows, `kelola-akun-${new Date().toISOString().split('T')[0]}`, ['username', 'email', 'role']);
}

function exportUsersExcel() {
    exportToExcel(data.rows, `kelola-akun-${new Date().toISOString().split('T')[0]}`, 'Akun', ['username', 'email', 'role']);
}

const data = window.__MUI_USERS_DATA__;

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
        React.createElement(
            Box,
            { sx: { display: 'flex', minHeight: '100vh' } },
            React.createElement(
                AppBar,
                {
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
                React.createElement(
                    Toolbar,
                    { sx: { justifyContent: 'space-between' } },
                    React.createElement(Typography, { variant: 'h6', sx: { fontWeight: 700 } }, 'Pendataan Peserta Diklat'),
                    React.createElement(
                        Stack,
                        { direction: 'row', spacing: 1, alignItems: 'center' },
                        React.createElement(Chip, { label: data.user.role, color: 'warning', size: 'small', sx: { textTransform: 'uppercase' } }),
                        React.createElement(Button, { variant: 'outlined', color: 'primary', onClick: logout, sx: { borderColor: 'rgba(25,118,210,0.35)' } }, '↩ Logout')
                    )
                )
            ),
            React.createElement(AppSidebar, { data, activeKey: 'users' }),
            React.createElement(
                Box,
                { component: 'main', sx: { flexGrow: 1, p: { xs: 2, md: 3 } } },
                React.createElement(Toolbar),
                React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2.5 }, spacing: 1 },
                    React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, 'Kelola Akun'),
                    React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, spacing: 1, alignItems: 'flex-end' },
                        React.createElement(Button, { component: 'a', href: data.links.usersCreate, variant: 'contained' }, '＋ Tambah Akun'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportUsers }, '⬇ CSV'),
                        React.createElement(Button, { variant: 'outlined', size: 'small', onClick: exportUsersExcel }, '⬇ Excel')
                    )
                ),
                React.createElement(Typography, { color: 'text.secondary', sx: { mb: 1.5 } }, `Total data: ${data.pagination.total}`),
                React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3' } },
                    React.createElement(CardContent, { sx: { p: 0 } },
                        React.createElement(TableContainer, null,
                            React.createElement(Table, { size: 'small' },
                                React.createElement(TableHead, null, React.createElement(TableRow, null,
                                    React.createElement(TableCell, null, 'Username'),
                                    React.createElement(TableCell, null, 'Email'),
                                    React.createElement(TableCell, null, 'Role'),
                                    React.createElement(TableCell, { sx: { width: 220, whiteSpace: 'nowrap' } }, 'Aksi')
                                )),
                                React.createElement(TableBody, null,
                                    data.rows.length
                                        ? data.rows.map((row) => React.createElement(TableRow, { key: row.id },
                                            React.createElement(TableCell, null, row.username),
                                            React.createElement(TableCell, null, row.email),
                                            React.createElement(TableCell, null, React.createElement(Chip, { size: 'small', label: row.role, color: row.role === 'admin' ? 'warning' : 'success', sx: { textTransform: 'uppercase' } })),
                                            React.createElement(TableCell, { sx: { whiteSpace: 'nowrap' } },
                                                React.createElement(Stack, { direction: 'row', spacing: 1 },
                                                    React.createElement(Button, { component: 'a', href: `${data.links.users}/${row.id}/edit`, size: 'small', variant: 'outlined', disabled: data.user.id === row.id }, '✎ Edit'),
                                                    data.user.id !== row.id
                                                        ? React.createElement(Button, { size: 'small', color: 'error', variant: 'outlined', onClick: () => destroy(`${data.links.users}/${row.id}`, 'Hapus akun ini?') }, '🗑 Hapus')
                                                        : React.createElement(Button, { size: 'small', disabled: true }, 'Akun Aktif')
                                                )
                                            )
                                        ))
                                        : React.createElement(TableRow, null,
                                            React.createElement(TableCell, { colSpan: 4, align: 'center', sx: { py: 5 } },
                                                React.createElement(Typography, { variant: 'subtitle2', sx: { fontWeight: 700 } }, 'Belum ada data akun'),
                                                React.createElement(Typography, { variant: 'body2', color: 'text.secondary', sx: { mt: 0.5 } }, 'Tambahkan akun baru untuk mulai mengelola pengguna.')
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

const root = createRoot(document.getElementById('mui-users-root'));
root.render(React.createElement(App));
