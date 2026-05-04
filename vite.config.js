import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/js/app.js',
                'resources/js/dashboard.js',
                'resources/js/peserta-index.js',
                'resources/js/peserta-show.js',
                'resources/js/peserta-create.js',
                'resources/js/peserta-edit.js',
                'resources/js/users-index.js',
                'resources/js/users-form-page.js',
                'resources/js/program-index.js',
                'resources/js/program-create.js',
                'resources/js/program-edit.js',
                'resources/js/instruktur-index.js',
                'resources/js/instruktur-show.js',
                'resources/js/instruktur-create.js',
                'resources/js/instruktur-edit.js',
                'resources/js/penempatan-index.js',
                'resources/js/penempatan-create.js',
                'resources/js/penempatan-edit.js',
            ],
            refresh: true,
        }),
        tailwindcss(),
    ],
});
