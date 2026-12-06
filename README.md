# SecureFile

**Client-side file encryption that never uploads your files.**

[**Live demo**](https://gokmency.github.io/SecureFile/) · [Source code](https://github.com/gokmency/SecureFile) · [v1.0.0 release](https://github.com/gokmency/SecureFile/releases/tag/v1.0.0)

SecureFile encrypts and decrypts files entirely in the browser with the Web Crypto API. No server, no account, no telemetry, no third-party scripts.

[![CI](https://github.com/gokmency/SecureFile/actions/workflows/ci.yml/badge.svg)](https://github.com/gokmency/SecureFile/actions/workflows/ci.yml)
[![CodeQL](https://github.com/gokmency/SecureFile/actions/workflows/codeql.yml/badge.svg)](https://github.com/gokmency/SecureFile/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/gokmency/SecureFile/badge)](https://securityscorecards.dev/viewer/?uri=github.com/gokmency/SecureFile)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Why

Most "encrypt your files online" tools upload your files to a server, which defeats the point. SecureFile does the cryptography where the data already is: your browser. The encrypted `.enc` file is created locally and downloaded directly from memory.

## Features

- **AES-256-GCM** authenticated encryption
- **PBKDF2-HMAC-SHA256** key derivation with a random 16-byte salt per file
- **Random 12-byte IV** for every encryption
- Original filename and MIME type are stored **inside** the encrypted payload
- Drag and drop, multi-file batches, progress indicators, and an operation log
- Dark, responsive UI built with React, TypeScript, Tailwind CSS, and shadcn/ui
- **No network requests at runtime** — no uploads, analytics, fonts, or CDN scripts
- **Offline capable** once the app is loaded

## Security model

### What it protects

- Files at rest and in transit as `.enc` files (for example, in cloud storage or email)
- File contents and original filenames from anyone who does not know the password
- Integrity: GCM authentication fails if the ciphertext, salt, IV, or metadata is modified

### What it does not protect

- A compromised device, browser, or malicious extension
- An attacker who knows or guesses the password
- A weak password (use a long, unique passphrase)
- Denial of service, such as deleting or corrupting the encrypted file

The password is never stored. There is no recovery mechanism: **if you lose the password, the file cannot be decrypted.**

The app requires a secure browser context (HTTPS or `localhost`) because the Web Crypto API is only available there.

## Cryptographic parameters

| Parameter | Value |
| --- | --- |
| Cipher | AES-256-GCM |
| Key derivation | PBKDF2-HMAC-SHA256 |
| PBKDF2 iterations | 100,000 |
| Salt | 16 random bytes per file |
| IV / nonce | 12 random bytes per encryption |
| Auth tag | 128 bits (GCM default) |

The encrypted file layout is documented in [docs/FORMAT.md](docs/FORMAT.md). The first 16 bytes are the salt, the next 12 are the IV, and the rest is the authenticated ciphertext. Salt and IV are public by design; they are not secret.

## Development

Requirements: Node.js 20 or newer.

```bash
npm ci
npm run dev        # http://localhost:8080
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm audit
```

The test suite uses Vitest with jsdom and Node's Web Crypto implementation. It covers encryption/decryption round-trips, wrong passwords, tampered ciphertext, entropy calculation, and Base64 helpers.

## Project structure

```
src/
  components/        UI components (shadcn/ui based)
  pages/Index.tsx    main encrypt/decrypt workflow
  utils/cryptoUtils.ts
                     AES-GCM + PBKDF2 implementation and file format
  utils/cryptoUtils.test.ts
                     crypto regression tests
docs/FORMAT.md       encrypted file format specification
```

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. For security reports, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## License

[MIT](LICENSE) © 2026 Burak Gökmen Çelik (gokmency)

---

## Türkçe

**SecureFile**, dosyalarınızı tarayıcınızda AES-256-GCM ile şifreler. Dosyalar hiçbir sunucuya yüklenmez; şifreleme ve çözme işlemleri tamamen cihazınızda gerçekleşir. Hesap, takip kodu veya üçüncü taraf betiği yoktur.

- AES-256-GCM ile kimliği doğrulanmış şifreleme
- PBKDF2-HMAC-SHA256 ile anahtar türetme (100.000 tur, dosya başına rastgele 16 bayt tuz)
- Her şifrelemede rastgele 12 bayt IV
- Orijinal dosya adı ve türü şifreli paketin içinde saklanır
- Çoklu dosya, sürükle-bırak, ilerleme göstergesi ve işlem günlüğü
- Çalışma anında ağ isteği yok

Şifre hiçbir yerde saklanmaz. **Şifrenizi kaybederseniz dosya kurtarılamaz.** Güvenli bağlam (HTTPS veya `localhost`) gerekir.

Geliştirme: `npm ci && npm run dev`. Testler: `npm test`.
