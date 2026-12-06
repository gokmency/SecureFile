import { describe, expect, it } from "vitest";
import {
  arrayBufferToBase64,
  base64ToArrayBuffer,
  calculateEntropy,
  decryptFile,
  encryptFile,
} from "./cryptoUtils";

const PASSWORD = "correct horse battery staple";
const BYTES = new Uint8Array([0, 1, 2, 3, 254, 255]);

function combine(salt: ArrayBuffer, iv: ArrayBuffer, ciphertext: ArrayBuffer): ArrayBuffer {
  const combined = new Uint8Array(salt.byteLength + iv.byteLength + ciphertext.byteLength);
  combined.set(new Uint8Array(salt), 0);
  combined.set(new Uint8Array(iv), salt.byteLength);
  combined.set(new Uint8Array(ciphertext), salt.byteLength + iv.byteLength);
  return combined.buffer;
}

async function encryptSample(name = "sample.bin") {
  const file = new File([BYTES], name, { type: "application/octet-stream" });
  return encryptFile(file, PASSWORD);
}

describe("cryptoUtils", () => {
  it("round-trips a file through encrypt/decrypt", async () => {
    const encrypted = await encryptSample();
    const decrypted = await decryptFile(
      combine(encrypted.salt, encrypted.iv, encrypted.ciphertext),
      PASSWORD
    );

    expect(new Uint8Array(decrypted.plaintext)).toEqual(BYTES);
    expect(decrypted.filename).toBe("sample.bin");
  });

  it("rejects a wrong password", async () => {
    const encrypted = await encryptSample();
    const combined = combine(encrypted.salt, encrypted.iv, encrypted.ciphertext);

    await expect(decryptFile(combined, "wrong password")).rejects.toThrow(/Decryption failed/);
  });

  it("rejects corrupted ciphertext", async () => {
    const encrypted = await encryptSample();
    const combined = new Uint8Array(
      combine(encrypted.salt, encrypted.iv, encrypted.ciphertext)
    );
    combined[combined.length - 1] ^= 0xff;

    await expect(decryptFile(combined.buffer, PASSWORD)).rejects.toThrow(/Decryption failed/);
  });

  it("rejects a truncated header", async () => {
    await expect(decryptFile(new ArrayBuffer(8), PASSWORD)).rejects.toThrow(
      /Invalid encrypted file/
    );
  });

  it("calculates password entropy", () => {
    expect(calculateEntropy("")).toBe(0);
    expect(calculateEntropy("abcdef")).toBeCloseTo(6 * Math.log2(26));
    expect(calculateEntropy("abc123!")).toBeGreaterThan(calculateEntropy("abcdef"));
  });

  it("round-trips base64", () => {
    const buffer = new Uint8Array([0, 1, 2, 250, 255]).buffer;
    const base64 = arrayBufferToBase64(buffer);

    expect(new Uint8Array(base64ToArrayBuffer(base64))).toEqual(new Uint8Array(buffer));
  });
});
