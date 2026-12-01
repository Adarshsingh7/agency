import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  poweredByHeader: false,
  // Treat every user agent as "HTML-limited" so title, description and social
  // tags are always sent inside <head> instead of being streamed in later.
  htmlLimitedBots: /.*/,
  // Publishes source maps with the production JavaScript (readable by anyone).
  productionBrowserSourceMaps: true,
  async redirects() {
    // Old modal deep links now have their own pages.
    return [
      {
        source: '/cases',
        has: [{type: 'query', key: 'case', value: '(?<slug>koda-coffee|veloce-bikes|nori-health|milo-roasters)'}],
        destination: '/cases/:slug',
        permanent: true,
      },
    ];
  },
  // Allow access to remote image placeholder.
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
