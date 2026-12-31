import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import offline from './sw-plugin.js';

export default defineConfig({ plugins: [react(), offline()] });
