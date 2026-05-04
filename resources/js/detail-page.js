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
    Divider,
    Stack,
    Toolbar,
    Typography,
    ThemeProvider,
} from '@mui/material';
import { appTheme as theme, drawerWidth } from './ui-theme';
import { AppSidebar } from './components/app-sidebar';
import { showLogoutConfirmation } from './libs/sweet-alert-utils';

export function renderDetailPage(config) {
    const {
        rootId,
        data,
        title,
        subtitle,
        activeNav,
        backHref,
        badgeLabel,
        badgeColor = 'primary',
        sections,
        extraActions = [],
    } = config;

    function logout() {
        showLogoutConfirmation();
    }

    function DetailPage() {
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
                React.createElement(AppSidebar, { data, activeKey: activeNav }),
                React.createElement(Box, { component: 'main', sx: { flexGrow: 1, p: { xs: 2, md: 3 } } },
                    React.createElement(Toolbar),
                    React.createElement(Stack, { direction: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, sx: { mb: 2.5 }, spacing: 1 },
                        React.createElement(Box, null,
                            React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, title),
                            React.createElement(Typography, { color: 'text.secondary', sx: { mt: 0.5 } }, subtitle)
                        ),
                        React.createElement(Stack, { direction: 'row', spacing: 1, alignItems: 'center' },
                            badgeLabel ? React.createElement(Chip, { label: badgeLabel, color: badgeColor, variant: 'outlined' }) : null,
                            React.createElement(Button, { component: 'a', href: backHref, variant: 'outlined' }, '← Kembali'),
                            extraActions.map((action, index) => React.createElement(Button, { key: index, component: 'a', href: action.href, variant: action.variant || 'outlined', color: action.color || 'primary' }, action.label))
                        )
                    ),
                    React.createElement(Card, { elevation: 0, sx: { border: '1px solid #e1e8f3', overflow: 'hidden' } },
                        React.createElement(CardContent, { sx: { p: 0 } },
                            sections.map((section, sectionIndex) => React.createElement(Box, { key: sectionIndex, sx: { p: 3 } },
                                React.createElement(Stack, { direction: 'row', alignItems: 'center', spacing: 1, sx: { mb: 2 } },
                                    React.createElement(Box, { sx: { width: 10, height: 10, borderRadius: '50%', backgroundColor: 'primary.main' } }),
                                    React.createElement(Typography, { variant: 'subtitle1', sx: { fontWeight: 700 } }, section.title)
                                ),
                                React.createElement(Box, { sx: { display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2 } },
                                    section.items.map((item, itemIndex) => React.createElement(Box, { key: itemIndex, sx: { border: '1px solid #e8edf5', borderRadius: 2, p: 2, backgroundColor: '#fbfdff' } },
                                        React.createElement(Typography, { variant: 'caption', sx: { color: 'text.secondary', textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 700 } }, item.label),
                                        React.createElement(Typography, { variant: 'body1', sx: { mt: 0.75, fontWeight: 600, color: '#0f172a', whiteSpace: 'pre-wrap' } }, item.value || '-'))
                                    )
                                ),
                                sectionIndex < sections.length - 1 ? React.createElement(Divider, { sx: { mt: 3 } }) : null
                            ))
                        )
                    )
                )
            )
        );
    }

    const root = createRoot(document.getElementById(rootId));
    root.render(React.createElement(DetailPage));
}
