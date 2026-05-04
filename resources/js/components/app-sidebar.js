import React from 'react';
import {
    Box,
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Typography,
} from '@mui/material';
import { defaultAppAssets } from '../app-assets';
import { drawerWidth } from '../ui-theme';

export function buildNavItems(data, activeKey) {
    const items = [
        { key: 'dashboard', label: 'Dashboard', icon: 'dashboard-grid', href: data.links.dashboard },
        { key: 'peserta', label: 'Peserta', icon: 'peserta-group', href: data.links.peserta },
    ];

    if (data.user.role === 'admin') {
        items.splice(
            2,
            0,
            { key: 'users', label: 'Kelola Akun', icon: 'akun-gear', href: data.links.users },
            { key: 'programDiklat', label: 'Program Diklat', icon: 'program-diklat-image', href: data.links.programDiklat },
            { key: 'trainer', label: 'Instruktur', icon: 'instruktur-image', href: data.links.trainer },
            { key: 'placement', label: 'Penempatan', icon: 'penempatan-image', href: data.links.placement }
        );
    }

    return items.map((item) => ({ ...item, selected: item.key === activeKey }));
}

export function AppSidebar({ data, activeKey, logoSrc }) {
    const navItems = buildNavItems(data, activeKey);
    const assets = { ...defaultAppAssets, ...(data.assets || {}) };

    function renderIconFrame(content) {
        return React.createElement(
            Box,
            {
                sx: {
                    width: 22,
                    height: 22,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    lineHeight: 0,
                },
            },
            content
        );
    }

    function renderImageIconWithFallback(src, alt, fallbackNode) {
        return renderIconFrame(
            React.createElement(
                Box,
                {
                    sx: {
                        width: 22,
                        height: 22,
                        position: 'relative',
                    },
                },
                React.createElement('img', {
                    src,
                    alt,
                    style: {
                        width: '22px',
                        height: '22px',
                        objectFit: 'contain',
                        display: 'block',
                    },
                    onError: (event) => {
                        const imageNode = event.currentTarget;
                        imageNode.style.display = 'none';
                        const fallbackNodeElement = imageNode.nextElementSibling;
                        if (fallbackNodeElement) {
                            fallbackNodeElement.style.display = 'block';
                        }
                    },
                }),
                React.createElement(
                    Box,
                    {
                        sx: {
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: 22,
                            height: 22,
                            display: 'none',
                        },
                    },
                    fallbackNode
                )
            )
        );
    }

    function renderIcon(item) {
        if (item.icon === 'dashboard-grid') {
            return renderIconFrame(React.createElement(
                Box,
                {
                    sx: {
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gridTemplateRows: 'repeat(2, 1fr)',
                        gap: '3px',
                        width: '100%',
                        height: '100%',
                    },
                },
                React.createElement(Box, { sx: { borderRadius: '5px', backgroundColor: 'currentColor' } }),
                React.createElement(Box, { sx: { borderRadius: '5px', backgroundColor: 'currentColor' } }),
                React.createElement(Box, { sx: { borderRadius: '5px', backgroundColor: 'currentColor' } }),
                React.createElement(Box, { sx: { borderRadius: '5px', backgroundColor: 'currentColor' } })
            ));
        }

        if (item.icon === 'peserta-group') {
            return renderIconFrame(React.createElement('svg', {
                width: '22',
                height: '22',
                viewBox: '0 0 64 64',
                fill: 'currentColor',
                xmlns: 'http://www.w3.org/2000/svg',
            },
                React.createElement('circle', { cx: '32', cy: '16', r: '10', fill: 'currentColor' }),
                React.createElement('circle', { cx: '12', cy: '22', r: '7', fill: 'currentColor', opacity: '0.7' }),
                React.createElement('circle', { cx: '52', cy: '22', r: '7', fill: 'currentColor', opacity: '0.7' }),
                React.createElement('path', { d: 'M 32 28 Q 20 32 12 40 L 12 56 Q 12 58 14 58 L 50 58 Q 52 58 52 56 L 52 40 Q 44 32 32 28 Z', fill: 'currentColor' }),
                React.createElement('path', { d: 'M 4 44 Q 4 48 8 48 L 8 56 Q 8 58 10 58 L 4 58 Q 2 58 2 56 L 2 44 Z', fill: 'currentColor', opacity: '0.6' }),
                React.createElement('path', { d: 'M 60 44 Q 60 48 56 48 L 56 56 Q 56 58 54 58 L 60 58 Q 62 58 62 56 L 62 44 Z', fill: 'currentColor', opacity: '0.6' })
            ));
        }

        if (item.icon === 'akun-gear') {
            return renderIconFrame(React.createElement('svg', {
                width: '22',
                height: '22',
                viewBox: '0 0 64 64',
                fill: 'currentColor',
                xmlns: 'http://www.w3.org/2000/svg',
            },
                React.createElement('circle', { cx: '28', cy: '18', r: '12', fill: 'currentColor' }),
                React.createElement('path', {
                    d: 'M 6 58 C 6 40 16 28 30 28 C 36 28 40 29 45 31 C 39 36 36 42 36 49 C 36 52 37 55 38 58 Z',
                    fill: 'currentColor',
                }),
                React.createElement('g', { transform: 'translate(37 28)' },
                    React.createElement('circle', { cx: '13', cy: '13', r: '10', fill: 'currentColor' }),
                    React.createElement('circle', { cx: '13', cy: '13', r: '4.5', fill: '#ffffff' }),
                    React.createElement('rect', { x: '11.5', y: '-1', width: '3', height: '6', rx: '1.2', fill: 'currentColor' }),
                    React.createElement('rect', { x: '11.5', y: '21', width: '3', height: '6', rx: '1.2', fill: 'currentColor' }),
                    React.createElement('rect', { x: '-1', y: '11.5', width: '6', height: '3', rx: '1.2', fill: 'currentColor' }),
                    React.createElement('rect', { x: '21', y: '11.5', width: '6', height: '3', rx: '1.2', fill: 'currentColor' }),
                    React.createElement('rect', { x: '3', y: '3', width: '5', height: '5', rx: '1.1', transform: 'rotate(45 5.5 5.5)', fill: 'currentColor' }),
                    React.createElement('rect', { x: '18', y: '3', width: '5', height: '5', rx: '1.1', transform: 'rotate(45 20.5 5.5)', fill: 'currentColor' }),
                    React.createElement('rect', { x: '3', y: '18', width: '5', height: '5', rx: '1.1', transform: 'rotate(45 5.5 20.5)', fill: 'currentColor' }),
                    React.createElement('rect', { x: '18', y: '18', width: '5', height: '5', rx: '1.1', transform: 'rotate(45 20.5 20.5)', fill: 'currentColor' })
                )
            ));
        }

        if (item.icon === 'program-diklat-image') {
            return renderImageIconWithFallback(
                assets.programDiklatIcon,
                'Icon Program Diklat',
                React.createElement(
                'svg',
                {
                    width: '22',
                    height: '22',
                    viewBox: '0 0 64 64',
                    fill: 'currentColor',
                    xmlns: 'http://www.w3.org/2000/svg',
                },
                React.createElement('path', {
                    d: 'M 10 14 C 10 10 13 8 17 8 H 47 C 51 8 54 10 54 14 V 50 C 54 54 51 56 47 56 H 17 C 13 56 10 54 10 50 Z',
                    fill: 'currentColor',
                }),
                React.createElement('path', {
                    d: 'M 17 14 H 45 C 47 14 48 15 48 17 V 48 C 48 50 47 51 45 51 H 17 C 15 51 14 50 14 48 V 17 C 14 15 15 14 17 14 Z',
                    fill: '#ffffff',
                }),
                React.createElement('rect', { x: '20', y: '20', width: '24', height: '4', rx: '2', fill: 'currentColor' }),
                React.createElement('rect', { x: '20', y: '28', width: '18', height: '4', rx: '2', fill: 'currentColor' }),
                React.createElement('rect', { x: '20', y: '36', width: '22', height: '4', rx: '2', fill: 'currentColor' }),
                React.createElement('circle', { cx: '46', cy: '42', r: '5', fill: 'currentColor' }),
                React.createElement('rect', { x: '44.5', y: '33', width: '3', height: '7', rx: '1.2', fill: 'currentColor' }),
                React.createElement('rect', { x: '44.5', y: '44', width: '3', height: '7', rx: '1.2', fill: 'currentColor' }),
                React.createElement('rect', { x: '39', y: '40.5', width: '7', height: '3', rx: '1.2', fill: 'currentColor' }),
                React.createElement('rect', { x: '48', y: '40.5', width: '7', height: '3', rx: '1.2', fill: 'currentColor' })
                )
            );
        }

        if (item.icon === 'instruktur-image') {
            return renderImageIconWithFallback(
                assets.instrukturIcon,
                'Icon Instruktur',
                React.createElement(
                'svg',
                {
                    width: '22',
                    height: '22',
                    viewBox: '0 0 64 64',
                    fill: 'currentColor',
                    xmlns: 'http://www.w3.org/2000/svg',
                },
                React.createElement('rect', { x: '6', y: '8', width: '38', height: '24', rx: '3', fill: 'currentColor' }),
                React.createElement('rect', { x: '10', y: '12', width: '30', height: '16', rx: '2', fill: '#ffffff' }),
                React.createElement('rect', { x: '20', y: '33', width: '10', height: '4', rx: '2', fill: 'currentColor' }),
                React.createElement('rect', { x: '16', y: '37', width: '18', height: '3', rx: '1.5', fill: 'currentColor' }),
                React.createElement('circle', { cx: '49', cy: '24', r: '8', fill: 'currentColor' }),
                React.createElement('path', { d: 'M 39 50 C 39 42 44 36 49 36 C 54 36 59 42 59 50 V 56 H 39 Z', fill: 'currentColor' })
                )
            );
        }

        if (item.icon === 'penempatan-image') {
            return renderImageIconWithFallback(
                assets.penempatanIcon,
                'Icon Penempatan',
                React.createElement(
                'svg',
                {
                    width: '22',
                    height: '22',
                    viewBox: '0 0 64 64',
                    fill: 'currentColor',
                    xmlns: 'http://www.w3.org/2000/svg',
                },
                React.createElement('path', {
                    d: 'M 32 4 C 20 4 10 14 10 26 C 10 37 18 47 32 60 C 46 47 54 37 54 26 C 54 14 44 4 32 4 Z',
                    fill: 'currentColor',
                }),
                React.createElement('circle', { cx: '32', cy: '26', r: '9', fill: '#ffffff' })
                )
            );
        }

        return React.createElement(
            Box,
            {
                sx: {
                    width: 22,
                    height: 22,
                    borderRadius: '6px',
                    border: '1px solid #c9d8ec',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    lineHeight: 1,
                    color: 'inherit',
                    backgroundColor: '#f7fbff',
                    flexShrink: 0,
                },
            },
            item.icon
        );
    }

    return React.createElement(
        Drawer,
        {
            variant: 'permanent',
            sx: {
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    borderRight: '1px solid #e5eaf3',
                    background: '#ffffff',
                },
            },
        },
        React.createElement(
            Box,
            {
                sx: {
                    px: 1.5,
                    py: 0.6,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                },
            },
            React.createElement(
                Box,
                {
                    sx: {
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        width: '100%',
                        py: 0.35,
                    },
                },
                React.createElement('img', {
                    src: logoSrc || assets.logoBmti,
                    alt: 'Logo BBPPMPV BMTI',
                    style: {
                        width: '96px',
                        height: '96px',
                        objectFit: 'contain',
                    },
                })
            ),
            React.createElement(
                Typography,
                { variant: 'subtitle2', color: 'text.secondary', sx: { lineHeight: 1.1, mt: 0.1 } },
                `${(data.user.role || '-').toUpperCase()}`
            ),
            React.createElement(Typography, { variant: 'body2', sx: { mt: 0.25 } }, `Halo, ${data.user.username}`)
        ),
        React.createElement(Divider),
        React.createElement(
            List,
            null,
            navItems.map((item) =>
                React.createElement(
                    ListItemButton,
                    {
                        key: item.key,
                        component: 'a',
                        href: item.href,
                        selected: !!item.selected,
                        sx: {
                            mx: 1,
                            my: 0.35,
                            borderRadius: 2,
                            '&.Mui-selected': {
                                backgroundColor: '#e9f3ff',
                                color: '#0b5cad',
                            },
                        },
                    },
                    React.createElement(ListItemText, {
                        primary: React.createElement(
                            Box,
                            { sx: { display: 'flex', alignItems: 'center', gap: 1.2 } },
                            renderIcon(item),
                            React.createElement(Box, { component: 'span' }, item.label)
                        ),
                    })
                )
            )
        )
    );
}
