# Encrypted file format

SecureFile writes a single binary `.enc` file. The format is deliberately small and easy to audit.

```
+----------------+----------------+-------------------------------+
| salt (16 bytes)| IV (12 bytes)  | AES-256-GCM ciphertext (n)    |
+----------------+----------------+-------------------------------+
```

All multi-byte integers inside the encrypted payload are little-endian.

## Header

| Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 16 | Random salt for PBKDF2-HMAC-SHA256 |
| 16 | 12 | Random IV / nonce for AES-GCM |
| 28 | remaining | Ciphertext, including the 16-byte GCM authentication tag |

The salt and IV are not secret. They are required to derive the key and decrypt the payload. Changing either value causes GCM authentication to fail.

## Plaintext payload

The AES-GCM plaintext has this layout:

```
+----------------------+---------------------------+------------------+
| metadata length (4)  | JSON metadata (L bytes)   | file data (n)    |
+----------------------+---------------------------+------------------+
```

| Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 4 | Unsigned 32-bit metadata length `L` (little-endian) |
| 4 | `L` | UTF-8 JSON metadata |
| 4 + L | remaining | Original file bytes |

The metadata object contains:

```json
{
  "iv": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  "salt": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  "originalName": "example.pdf",
  "originalType": "application/pdf",
  "timestamp": 1767225600000
}
```

`iv` and `salt` are duplicated inside the authenticated metadata for future format migrations. Decryption currently uses the header values, not these copies.

## Decryption

1. Require at least 29 bytes (16-byte salt + 12-byte IV + at least 1 byte of ciphertext).
2. Read the salt and IV from the header.
3. Derive the AES-256-GCM key with PBKDF2-HMAC-SHA256, 100,000 iterations.
4. Decrypt and verify the GCM authentication tag.
5. Read the 4-byte metadata length, validate it against the decrypted length, parse the JSON metadata, and return the remaining bytes as the original file.

A wrong password, a modified header, or modified ciphertext produces an authentication error and no plaintext is returned.

## Compatibility

There is no version byte yet. Any future incompatible change will introduce a new magic header and keep a legacy decoder for files produced by version 1.x.
