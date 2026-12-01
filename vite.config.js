import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { libInjectCss } from 'vite-plugin-lib-inject-css';

export default defineConfig({
	plugins: [react(), libInjectCss()],
	build: {
		lib: {
			entry: fileURLToPath(
				new URL(
					'./src/components/Truncated/index.tsx',
					import.meta.url,
				),
			),
			formats: ['es', 'cjs'],
			fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
		},
		minify: false,
		rollupOptions: {
			external: (id) => /^react(?:\/|$)/.test(id),
			output: {
				exports: 'named',
				assetFileNames: 'style[extname]',
			},
		},
	},
});
