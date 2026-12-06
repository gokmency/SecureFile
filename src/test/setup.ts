import { webcrypto } from "node:crypto";

// jsdom does not implement the Web Crypto API. Use Node's implementation,
// which is the same API browsers expose.
if (!globalThis.crypto || !globalThis.crypto.subtle) {
  Object.defineProperty(globalThis, "crypto", {
    value: webcrypto,
    configurable: true,
  });
}

if (typeof window !== "undefined" && (!window.crypto || !window.crypto.subtle)) {
  Object.defineProperty(window, "crypto", {
    value: webcrypto,
    configurable: true,
  });
}

// jsdom does not implement object URLs.
if (typeof URL.createObjectURL !== "function") {
  Object.defineProperty(URL, "createObjectURL", {
    value: () => "blob:vitest",
    configurable: true,
  });
}

if (typeof URL.revokeObjectURL !== "function") {
  Object.defineProperty(URL, "revokeObjectURL", {
    value: () => undefined,
    configurable: true,
  });
}
