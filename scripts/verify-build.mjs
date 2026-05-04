import fs from 'node:fs';
import path from 'node:path';

const manifestPath = path.resolve('public', 'build', 'manifest.json');

if (!fs.existsSync(manifestPath)) {
    console.error(`Build verification failed: missing ${manifestPath}`);
    process.exit(1);
}

try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    if (!manifest || Object.keys(manifest).length === 0) {
        console.error('Build verification failed: manifest is empty');
        process.exit(1);
    }

    console.log(`Build verification passed: ${Object.keys(manifest).length} manifest entries found.`);
} catch (error) {
    console.error(`Build verification failed: ${error.message}`);
    process.exit(1);
}