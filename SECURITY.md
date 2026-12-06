# Security policy

## Supported versions

The latest commit on `main` and the latest 1.x release receive security fixes.

| Version | Supported |
| --- | --- |
| 1.x | Yes |
| < 1.0 | No |

## Reporting a vulnerability

Please **do not open a public issue** for a security problem.

Use GitHub's private vulnerability reporting:

https://github.com/gokmency/SecureFile/security/advisories/new

Include:

- a description of the issue and its impact
- steps to reproduce, or a proof of concept
- the browser and version you tested
- any suggested fix, if you have one

You can expect an acknowledgement within 72 hours and an initial assessment within 7 days. Please give me a reasonable window to ship a fix before publishing details.

There is no bug bounty. Credit will be given in the advisory and release notes unless you prefer to stay anonymous.

## Scope

In scope:

- the cryptography and file format in `src/utils/cryptoUtils.ts`
- handling of untrusted `.enc` files (parsing, length checks, memory safety)
- XSS or code execution in the application
- accidental network requests, storage, or telemetry
- supply-chain issues in the build or release process

Out of scope:

- weak passwords chosen by the user
- a compromised device, browser, or extension
- denial of service by deleting or corrupting a user's own file
- issues that require physical access to an unlocked device
- vulnerabilities in browser implementations of Web Crypto

## Design notes

- AES-256-GCM provides confidentiality and integrity.
- PBKDF2-HMAC-SHA256 uses 100,000 iterations and a random 16-byte salt per file.
- The password is never persisted.
- The app makes no network requests at runtime and loads no third-party scripts.
- The encrypted format is documented in [docs/FORMAT.md](docs/FORMAT.md).
