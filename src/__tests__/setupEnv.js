import { TextEncoder, TextDecoder } from 'util';

globalThis.TextEncoder = TextEncoder;
globalThis.TextDecoder = TextDecoder;

// Polyfill import.meta.env for Jest (Vite provides this at build time)
if (typeof process !== 'undefined') {
  process.env.VITE_API_URL = process.env.VITE_API_URL || 'http://localhost:3001/api';
}
