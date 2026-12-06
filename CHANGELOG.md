# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/).

## [1.0.1] - 2026-12-06

### Added

- Live demo at https://gokmency.github.io/SecureFile/.
- GitHub Pages deployment workflow with a `/SecureFile/` base path.

### Changed

- Updated Radix UI, React Router, Tailwind CSS tooling, and other packages through the grouped Dependabot update.
- Upgraded Vite to 8.x and vaul to 1.1.x.
- Dependabot now holds major ESLint and React updates until the plugin ecosystem and UI are ready for them.

### Security

- `npm audit` still reports zero known vulnerabilities.

## [1.0.0] - 2026-12-06

### Added

- Vitest test suite for the crypto layer: round-trip encryption, wrong password, tampered ciphertext, truncated input, entropy, and Base64 helpers.
- `typecheck` script and CI workflow with lint, typecheck, tests, production build, and dependency audit.
- CodeQL analysis and OpenSSF Scorecard workflows.
- Dependabot configuration for npm and GitHub Actions.
- Security policy, contribution guide, code of conduct, issue templates, and pull request template.
- Encrypted file format specification in `docs/FORMAT.md`.
- English README with a Turkish summary, security model, and cryptographic parameters.

### Changed

- Upgraded Vite, Vitest, ESLint, TypeScript ESLint, React Router, and related development tooling.
- Replaced the `tailwindcss-animate` CommonJS `require()` with an ES module import.
- Modernised package metadata: name, version, description, license, repository, keywords, and Node engine.
- Replaced TypeScript `interface` declarations that only extended a supertype with type aliases.
- Translated crypto-layer comments to English and documented the file layout inline.

### Fixed

- Selecting a file no longer clears the file list. Files are only cleared when the user actually switches between encrypt and decrypt mode.
- Decryption now rejects files shorter than the salt and IV header before attempting cryptographic operations.
- Removed the third-party `cdn.gpteng.co` editor script from `index.html`. The app now loads no external scripts and makes no runtime network requests.
- Removed an unused, vulnerable `@tailwindcss/typography` dependency and cleared all `npm audit` findings.
- Removed the stale Bun lockfile; npm is the supported package manager.

### Security

- `npm audit` reports zero known vulnerabilities.
- AES-256-GCM, PBKDF2-HMAC-SHA256 with 100,000 iterations, a random 16-byte salt per file, and a random 12-byte IV per encryption.
- Metadata length is validated before parsing, and all metadata stays inside the authenticated ciphertext.
