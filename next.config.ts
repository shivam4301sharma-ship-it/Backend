import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export', // plain HTML in out/, so any static host works
  reactStrictMode: true,
  turbopack: { root: import.meta.dirname },
};
export default config;
