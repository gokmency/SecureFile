# Contributing

Thanks for taking the time to improve SecureFile.

## Setup

```bash
npm ci
npm run dev
```

Node.js 20 or newer is required. The app runs at http://localhost:8080.

## Before opening a pull request

Run the full check suite:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit
```

All five must pass. CI runs the same commands on every pull request.

## Guidelines

- Keep changes focused. One bug fix or feature per pull request.
- Add or update tests for behaviour changes, especially anything in `src/utils/cryptoUtils.ts`.
- Do not change cryptographic parameters or the file format without a written rationale and a compatibility plan. Existing `.enc` files must keep working.
- Do not add analytics, telemetry, remote fonts, CDN scripts, or any runtime network request. The app must stay fully client-side.
- Do not commit secrets, personal data, or encrypted test fixtures that contain real files.
- Match the existing TypeScript and React style. Prefer small, readable functions over clever abstractions.
- Update `README.md` or `docs/FORMAT.md` when behaviour or the format changes.

## Commit messages

Use a short imperative subject, optionally with a conventional prefix:

```
fix: keep selected files when the mode has not changed
docs: document the encrypted file layout
test: cover truncated ciphertext
```

## Security issues

Do not open a public issue. Follow [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contribution is licensed under the MIT License.
