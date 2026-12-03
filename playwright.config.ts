import type { PlaywrightTestConfig } from '@playwright/test';
import fs from 'fs';

const configPattern = process.env.CONFIG_PATTERN || 'default';

const isExist = (checkConfigPattern: string): boolean => {
	const directory = './tests/integration';
	const dirents = fs.readdirSync(directory, { withFileTypes: true });
	return dirents
		.filter((dirent) => dirent.isFile())
		.some((dirent) => dirent.name === `${checkConfigPattern}.test.ts`);
};

const port = 4173;
const origin = `http://localhost:${port}`;

const config: PlaywrightTestConfig = {
	webServer: {
		command: `CONFIG_PATTERN=${configPattern} yarn build && yarn preview`,
		port,
		stdout: 'pipe',
		stderr: 'pipe'
	},
	testDir: 'tests',
	// eslint-disable-next-line prefer-regex-literals
	testMatch: isExist(configPattern)
		? new RegExp(`/integration/${configPattern}(.test|.spec).[jt]s`)
		: /default.test.ts/,
	testIgnore: /\/lib\/.*\.test\.ts/,
	reporter: 'list',
	use: {
		baseURL: origin,
		// Browsers send `Origin` on POST requests. Since SvelteKit 3, a POST without `Content-Type`
		// and without a same-origin `Origin` header is rejected as a cross-site request (CSRF protection).
		extraHTTPHeaders: { origin }
	}
};

console.log(config);

export default config;
