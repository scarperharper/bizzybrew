import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
	ssr: {
		// echarts-for-react's ESM build uses extensionless relative imports,
		// which Node can't resolve natively, so let Vite bundle it for SSR.
		noExternal: ['echarts-for-react'],
	},
});
