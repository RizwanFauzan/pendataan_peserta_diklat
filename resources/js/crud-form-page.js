import React from 'react';
import { createRoot } from 'react-dom/client';
import {
    Alert,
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

function logout() {
    showLogoutConfirmation();
}

function fieldNode(field, data) {
    const error = data.errors?.[field.name] || '';
    const value = data.form?.[field.name] ?? '';
    const isDateField = field.type === 'date';
    
    const common = {
        label: field.label,
        name: field.name,
        type: field.type || 'text',
        defaultValue: value,
        error: !!error,
        helperText: error || field.hint,
        fullWidth: field.fullWidth !== false,
        required: field.required !== false,
        disabled: !!field.disabled,
    };

    // Add InputLabelProps shrink for date fields
    if (isDateField) {
        common.InputLabelProps = { shrink: true };
        common.inputProps = { placeholder: 'YYYY-MM-DD' };
    }

    if (field.select) {
        return React.createElement(TextField, {
            ...common,
            select: true,
            children: (field.options || []).map((opt) => React.createElement(MenuItem, { key: `${field.name}-${opt.value}`, value: String(opt.value) }, opt.label)),
        });
    }

    return React.createElement(TextField, common);
}

function renderSection(title, icon, fields, data) {
    const fieldNodes = [];
    fields.forEach((row, idx) => {
        const rowFields = Array.isArray(row) ? row : [row];
        fieldNodes.push(
            React.createElement(
                Stack,
                {
                    key: `section-row-${idx}`,
                    direction: { xs: 'column', md: rowFields.length > 1 ? 'row' : 'column' },
                    spacing: 2,
                },
                ...rowFields.map((field) => fieldNode(field, data))
            )
        );
    });

    return React.createElement(
        Box,
        { sx: { mb: 3 } },
        React.createElement(
            Typography,
            { variant: 'subtitle1', sx: { fontWeight: 700, color: '#123e72', mb: 2 } },
            icon || '▸ ',
            title
        ),
        React.createElement(Stack, { spacing: 2 }, ...fieldNodes)
    );
}

export function renderCrudFormPage(config) {
    const {
        rootId,
        data,
        title,
        subtitle,
        activeNav,
        backHref,
        formAction,
        formMethod,
        fields,
        submitLabel,
        submitDisabled,
        warningText,
    } = config;

    const submitIcon = submitLabel === 'Update' ? '💾 ' : '✓ ';
    let formNodes = [];

    if (config.sections && Array.isArray(config.sections)) {
        formNodes = config.sections.map((section) =>
            renderSection(section.title, section.icon, section.fields, data)
        );
    } else if (fields) {
        fields.forEach((row, idx) => {
            const rowFields = Array.isArray(row) ? row : [row];
            formNodes.push(
                React.createElement(
                    Stack,
                    {
                        key: `row-${idx}`,
                        direction: { xs: 'column', md: rowFields.length > 1 ? 'row' : 'column' },
                        spacing: 2,
                    },
                    ...rowFields.map((field) => fieldNode(field, data))
                )
            );
        });
    }

    formNodes.push(
        React.createElement(
            Box,
            { key: 'actions', sx: { mt: 4, pt: 3, borderTop: '1px solid #dfe8f3' } },
            React.createElement(
                Stack,
                { direction: 'row', spacing: 1 },
                React.createElement(Button, { type: 'submit', variant: 'contained', disabled: !!submitDisabled, size: 'large' }, submitIcon + submitLabel)
            )
        )
    );

    const app = React.createElement(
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
                    React.createElement(Stack, { spacing: 0.5 },
                        React.createElement(Typography, { variant: 'h5', sx: { fontWeight: 700 } }, title),
                        subtitle ? React.createElement(Typography, { variant: 'body2', color: 'text.secondary' }, subtitle) : null
                    ),
                    React.createElement(Button, { component: 'a', href: backHref, variant: 'outlined' }, '← Kembali')
                ),
                React.createElement(Card, { elevation: 0, sx: { border: '1px solid #d9e4f2', maxWidth: 940, background: 'linear-gradient(180deg,#ffffff,#f8fbff)' } },
                    React.createElement(CardContent, null,
                        warningText ? React.createElement(Alert, { severity: 'warning', sx: { mb: 2 } }, warningText) : null,
                        React.createElement('form', { method: 'POST', action: formAction },
                            React.createElement('input', { type: 'hidden', name: '_token', value: document.querySelector('meta[name="csrf-token"]')?.content || '' }),
                            formMethod ? React.createElement('input', { type: 'hidden', name: '_method', value: formMethod }) : null,
                            React.createElement(Stack, { spacing: 2 }, ...formNodes)
                        )
                    )
                )
            )
        )
    );

    const root = createRoot(document.getElementById(rootId));
    root.render(app);
}
