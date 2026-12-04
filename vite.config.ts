import autoAdapter from '@sveltejs/adapter-auto';
import cloudflareAdapter from '@sveltejs/adapter-cloudflare';
import netlifyAdapter from '@sveltejs/adapter-netlify';
import nodeAdapter from '@sveltejs/adapter-node';
import vercelAdapter from '@sveltejs/adapter-vercel';
import type { Adapter } from '@sveltejs/kit';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';

// The adapter is switched by the ADAPTER env var so that CI can check the build on each platform.
// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
const selectAdapter = (name: string | undefined): Adapter => {
	switch (name) {
		case undefined:
		case '':
		case 'auto':
			return autoAdapter();
		case 'node':
			return nodeAdapter();
		case 'cloudflare':
			return cloudflareAdapter();
		case 'netlify_edge':
			return netlifyAdapter({ edge: true });
		case 'netlify_node':
			return netlifyAdapter({ edge: false });
		case 'vercel_severless':
			return vercelAdapter({ runtime: 'nodejs24.x' });
		default:
			throw new Error(`Unknown ADAPTER: ${name}`);
	}
};

export default defineConfig({
	plugins: [
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations for more information about preprocessors
			preprocess: vitePreprocess(),
			adapter: selectAdapter(process.env.ADAPTER)
		})
	],
	server: { host: '0.0.0.0' },
	test: {
		reporters: ['verbose'],
		include: ['tests/unit/**/*.{test,spec}.{js,ts}']
	},
	define: {
		'import.meta.configPattern': `'${process.env.CONFIG_PATTERN}'`
	}
});
