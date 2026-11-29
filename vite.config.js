import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/pengelompokan-kelas-siswa-smk-dengan-fcm/',
});