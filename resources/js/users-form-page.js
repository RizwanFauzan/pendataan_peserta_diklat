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
    MenuItem,
    Stack,
    TextField,
    Toolbar,
    Typography,
    ThemeProvider,
} from '@mui/material';
import { appTheme as theme, drawerWidth } from './ui-theme';
import { AppSidebar } from './components/app-sidebar';
import { showLogoutConfirmation } from './libs/sweet-alert-utils';

const data = window.__MUI_USERS_FORM_DATA__;

if (!data || !data.user || !data.links || !data.form || !data.errors) {
    throw new Error('Users form data payload is missing.');
}

function logout() {
    showLogoutConfirmation();
}

function handleFormSubmit(e) {
    const form = e.target;
    const passwordField = form.querySelector('input[name="password"]');
    const passwordConfirmField = form.querySelector('input[name="password_confirmation"]');
    
    // If password is empty, remove both password fields from submission
    if (!passwordField.value || !passwordField.value.trim()) {
        passwordField.remove();
        if (passwordConfirmField) {
            passwordConfirmField.remove();
        }
    }
}

function App() {
    const isEdit = data.mode === 'edit';
    const pageTitle = isEdit ? 'Edit Akun' : 'Tambah Akun';
    const submitLabel = isEdit ? 'Update' : 'Simpan';
    const submitUrl = isEdit ? data.links.usersUpdate : data.links.usersStore;
    const passwordLabel = isEdit ? 'Password Baru (Opsional)' : 'Password';
    const confirmLabel = isEdit ? 'Konfirmasi Password Baru' : 'Konfirmasi Password';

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
                        zIndex: (themeValue) => themeValue.zIndex.drawer - 1,
                        width: `calc(100% - ${drawerWidth}px)`,
                        ml: `${drawerWidth}px`,
                        background: '#ffffff',
                        color: '#1f2937',
                        boxShadow: '0 1px 0 rgba(15,23,42,0.08)',
                    },
                },
                React.createElement(
                    Toolbar,
                    { sx: { justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', py: 1 } },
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
                React.createElement(
                    Stack,
                    { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2 }, spacing: 1 },
                    React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, pageTitle),
                    React.createElement(Button, { component: 'a', href: data.links.users, variant: 'outlined' }, '← Kembali')
                ),
                React.createElement(
                    Card,
                    { elevation: 0, sx: { border: '1px solid #e1e8f3', maxWidth: 900 } },
                    React.createElement(
                        CardContent,
                        null,
                        React.createElement(
                            'form',
                            { method: 'POST', action: submitUrl, onSubmit: handleFormSubmit },
                            React.createElement('input', { type: 'hidden', name: '_token', value: document.querySelector('meta[name="csrf-token"]').content }),
                            isEdit ? React.createElement('input', { type: 'hidden', name: '_method', value: 'PUT' }) : null,
                            React.createElement(
                                Stack,
                                { spacing: 2 },
                                React.createElement(
                                    Stack,
                                    { direction: { xs: 'column', md: 'row' }, spacing: 2 },
                                    React.createElement(TextField, { label: 'Username', name: 'username', defaultValue: data.form.username || '', error: !!data.errors.username, helperText: data.errors.username || '', fullWidth: true }),
                                    React.createElement(TextField, { label: 'Email', name: 'email', type: 'email', defaultValue: data.form.email || '', error: !!data.errors.email, helperText: data.errors.email || '', fullWidth: true })
                                ),
                                React.createElement(
                                    Stack,
                                    { direction: { xs: 'column', md: 'row' }, spacing: 2 },
                                    React.createElement(TextField, {
                                        select: true,
                                        label: 'Role',
                                        name: 'role',
                                        defaultValue: data.form.role || '',
                                        error: !!data.errors.role,
                                        helperText: data.errors.role || '',
                                        fullWidth: true,
                                        children: [
                                            React.createElement(MenuItem, { key: 'none', value: '' }, '-- Pilih Role --'),
                                            React.createElement(MenuItem, { key: 'admin', value: 'admin' }, 'Admin'),
                                            React.createElement(MenuItem, { key: 'instruktur', value: 'instruktur' }, 'Instruktur'),
                                        ],
                                    }),
                                    React.createElement(TextField, { label: passwordLabel, type: 'password', name: 'password', error: !!data.errors.password, helperText: data.errors.password || '', fullWidth: true })
                                ),
                                React.createElement(TextField, { label: confirmLabel, type: 'password', name: 'password_confirmation' }),
                                React.createElement(
                                    Stack,
                                    { direction: 'row', spacing: 1 },
                                    React.createElement(Button, { type: 'submit', variant: 'contained' }, submitLabel)
                                )
                            )
                        )
                    )
                )
            )
        )
    );
}

const root = createRoot(document.getElementById('mui-users-form-root'));
root.render(React.createElement(App));
