import React from 'react';
import { createRoot } from 'react-dom/client';
import {
    AppBar,
    Avatar,
    Box,
    Button,
    Chip,
    Container,
    CssBaseline,
    Stack,
    Toolbar,
    Typography,
    ThemeProvider,
} from '@mui/material';
import { appTheme as theme, drawerWidth } from './ui-theme';
import { AppSidebar } from './components/app-sidebar';
import { showLogoutConfirmation } from './libs/sweet-alert-utils';

const data = window.__MUI_DASHBOARD_DATA__;

if (!data || !data.user || !data.links) {
    throw new Error('Dashboard data payload is missing.');
}

const isAdmin = data.user.role === 'admin';
const cardItems = isAdmin
    ? [
        ['Jumlah Peserta Diklat', data.stats?.total_peserta || 0, 'Data master peserta'],
        ['Jumlah Instruktur', data.stats?.total_instruktur || 0, 'Data master instruktur'],
        ['Jumlah Program Diklat', data.stats?.total_diklat || 0, 'Program terdaftar'],
        ['Total Penempatan', data.stats?.total_penempatan || 0, 'Riwayat penempatan'],
        ['Peserta Sudah Ditempatkan', data.stats?.total_peserta_ditempatkan || 0, 'Peserta aktif di program'],
        ['Peserta Belum Ditempatkan', data.stats?.total_peserta_belum_ditempatkan || 0, 'Perlu tindak lanjut'],
        ['Instruktur Aktif', data.stats?.total_instruktur_aktif || 0, 'Memiliki penempatan'],
        ['Penempatan Bulan Ini', data.stats?.total_penempatan_bulan_ini || 0, 'Update bulan berjalan'],
        ['Total Akun Pengguna', data.stats?.total_akun || 0, 'Admin dan instruktur'],
    ]
    : [
        ['Total Penempatan', data.stats?.total_penempatan || 0, 'Riwayat penempatan'],
        ['Peserta Ditangani', data.stats?.total_peserta_ditempatkan || 0, 'Peserta yang dibimbing'],
        ['Program Aktif', data.stats?.total_program_aktif || 0, 'Program yang berjalan'],
        ['Penempatan Bulan Ini', data.stats?.total_penempatan_bulan_ini || 0, 'Update bulan berjalan'],
        ['Instruktur Aktif', data.stats?.total_instruktur_aktif || 0, 'Instruktur dengan penempatan'],
    ];

function logout() {
    showLogoutConfirmation();
}

function App() {
    const chartItems = cardItems.map(([label, value]) => ({
        label,
        value: Number(value) || 0,
    }));
    const maxValue = chartItems.reduce((max, item) => Math.max(max, item.value), 0) || 1;
    const pageTitle = 'Dashboard';
    const pageSubtitle = isAdmin
        ? `Selamat datang, ${data.user.username}. Pantau ringkasan seluruh data dari satu layar.`
        : `Selamat datang, ${data.user.username}. Berikut ringkasan penempatan yang Anda tangani.`;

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
                        zIndex: (theme) => theme.zIndex.drawer - 1,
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
                    React.createElement(
                        Stack,
                        { spacing: 0.35, sx: { minWidth: 0 } },
                        React.createElement(Typography, { variant: 'h6', sx: { fontWeight: 700, whiteSpace: 'nowrap', lineHeight: 1.2 } }, pageTitle),
                        React.createElement(Typography, { variant: 'caption', color: 'text.secondary' }, pageSubtitle)
                    ),
                    React.createElement(
                        Stack,
                        {
                            direction: 'row',
                            spacing: 1,
                            alignItems: 'center',
                            sx: {
                                width: { xs: '100%', sm: 'auto' },
                                justifyContent: { xs: 'space-between', sm: 'flex-end' },
                            },
                        },
                        React.createElement(Chip, {
                            label: data.user.role,
                            color: isAdmin ? 'warning' : 'success',
                            size: 'small',
                            sx: { textTransform: 'uppercase', fontWeight: 700 },
                        }),
                        React.createElement(
                            Avatar,
                            { sx: { width: 30, height: 30, bgcolor: 'primary.main' } },
                            (data.user.username || 'U').slice(0, 1).toUpperCase()
                        ),
                        React.createElement(
                            Button,
                            {
                                variant: 'outlined',
                                color: 'primary',
                                onClick: logout,
                                sx: { borderColor: 'rgba(25,118,210,0.35)' },
                            },
                            '↩ Logout'
                        )
                    )
                )
            ),
            React.createElement(AppSidebar, { data, activeKey: 'dashboard' }),
            React.createElement(
                Box,
                {
                    component: 'main',
                    sx: {
                        flexGrow: 1,
                        px: { xs: 2, md: 3 },
                        py: { xs: 2, md: 3 },
                        background: 'radial-gradient(circle at 100% 0%, rgba(33,150,243,0.08), transparent 42%)',
                    },
                },
                React.createElement(Toolbar),
                React.createElement(
                    Container,
                    {
                        maxWidth: false,
                        disableGutters: true,
                        sx: { width: '100%', maxWidth: 'none', mx: 0 },
                    },
                    React.createElement(
                        Stack,
                        { spacing: 0.8, sx: { mb: 2.5 } },
                        React.createElement(Typography, { variant: 'h4', sx: { fontWeight: 700 } }, 'Dashboard'),
                        React.createElement(Typography, { variant: 'body2', color: 'text.secondary' }, 'Total data ditampilkan dalam satu chart bar agar lebih mudah dibaca.')
                    ),
                    React.createElement(
                        Box,
                        {
                            sx: {
                                border: '1px solid #d8e3f1',
                                borderRadius: 3,
                                bgcolor: '#ffffff',
                                p: { xs: 2, md: 2.5 },
                                boxShadow: '0 10px 24px rgba(15,23,42,0.05)',
                            },
                        },
                        React.createElement(Typography, { variant: 'subtitle1', sx: { fontWeight: 700, mb: 2 } }, 'Chart Total Data'),
                        React.createElement(
                            Box,
                            {
                                sx: {
                                    width: '100%',
                                    pb: 0.5,
                                },
                            },
                            React.createElement(
                                Box,
                                {
                                    sx: {
                                        width: '100%',
                                        minHeight: 330,
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        gap: { xs: 0.8, md: 1.2 },
                                        borderBottom: '2px solid #d4e1f2',
                                        borderLeft: '2px solid #d4e1f2',
                                        px: 1,
                                        pt: 1,
                                    },
                                },
                            chartItems.map((item) =>
                                React.createElement(
                                    Box,
                                    {
                                        key: item.label,
                                        sx: {
                                            flex: 1,
                                            minWidth: 70,
                                            textAlign: 'center',
                                        },
                                    },
                                    React.createElement(
                                        Typography,
                                        {
                                            variant: 'subtitle2',
                                            sx: { fontWeight: 700, color: '#0f4c92', mb: 0.6 },
                                        },
                                        String(item.value)
                                    ),
                                    React.createElement(
                                        Box,
                                        {
                                            sx: {
                                                height: 220,
                                                display: 'flex',
                                                alignItems: 'flex-end',
                                                justifyContent: 'center',
                                                px: 0.8,
                                            },
                                        },
                                        React.createElement(Box, {
                                            sx: {
                                                width: '100%',
                                                borderTopLeftRadius: 10,
                                                borderTopRightRadius: 10,
                                                height: `${Math.max((item.value / maxValue) * 100, item.value > 0 ? 6 : 0)}%`,
                                                background: 'linear-gradient(180deg, #47a2ff, #0f4c92)',
                                                transition: 'height .35s ease',
                                            },
                                        })
                                    ),
                                    React.createElement(
                                        Typography,
                                        {
                                            variant: 'caption',
                                            sx: {
                                                mt: 0.8,
                                                color: '#334155',
                                                fontWeight: 600,
                                                lineHeight: 1.25,
                                                display: '-webkit-box',
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: 'vertical',
                                                overflow: 'hidden',
                                                minHeight: 32,
                                            },
                                        },
                                        item.label
                                    )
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

const rootEl = document.getElementById('mui-dashboard-root');
if (rootEl) {
    const root = createRoot(rootEl);
    root.render(React.createElement(App));
}