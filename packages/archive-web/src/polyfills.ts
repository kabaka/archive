// readable-stream@2 (crypto-browserify > browserify-sign) reads the global
// `process` while it loads, and webpack 5 no longer provides one. This module
// is imported first in index.tsx so the global exists before that happens.
import process from 'process/browser.js';

if (typeof globalThis.process === 'undefined') {
  globalThis.process = process;
}
