/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // required for GitHub Pages
  images: {
    unoptimized: true,       // required because next/image can't optimize on GitHub Pages
  },
  trailingSlash: true        // optional but fixes broken paths on GitHub Pages
};

module.exports = nextConfig;
