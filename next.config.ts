import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      { source: '/post-:id([1-9][0-9]*)', destination: '/posts/:id' },
      { source: '/post-:id([1-9][0-9]*)-comments', destination: '/posts/:id/comments' },
    ];
  },
};

export default config;
