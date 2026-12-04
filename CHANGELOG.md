# Changelog

All notable changes to this project will be documented in this file.

## [0.5.0] - 2026-12-04

- feat: support SvelteKit 3 ([#129](https://github.com/yutak23/svelte-kit-sessions/pull/129))
  - add `^3.0.0` to the `@sveltejs/kit` peer dependency range (SvelteKit 1 and 2 remain supported)
  - export the `CookieSerializeOptions` type; the type definitions no longer depend on the `cookie` package
- chore: raise the minimum `svelte` peer dependency to `^5.16.0`
- docs: README examples import `Handle` from `@sveltejs/kit/hooks` (SvelteKit 3)
- chore: update dependencies

## [0.4.0] - 2024-11-13

- chore: update dependencies

## [0.3.2] - 2024-08-23

- fix: getTtlMs failing with cookie.expires only

## [0.3.1] - 2024-06-12

- fix: cookies.delete is set to the cookie option passed to sveltekitSessionHandle when destroying

## [0.3.0] - 2024-01-12

- update README
- fix cookie.maxAge in store.touch to milliseconds

## [0.2.0] - 2024-01-10

- update README
- add `@sveltejs/kit` in peerDependencies

## [0.1.1] - 2024-01-09

- update README

## [0.1.0] - 2024-01-09

- First release

[0.5.0]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.3.2...v0.4.0
[0.3.2]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/yutak23/svelte-kit-sessions/compare/v0.1.0...v0.1.1
