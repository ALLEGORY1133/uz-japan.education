/** @type {import('next').NextConfig} */
const nextConfig = {
  // Docker uchun standalone; Netlify o'z Next.js runtime'ini ishlatadi (NETLIFY=true build vaqtida)
  output: process.env.NETLIFY ? undefined : "standalone",
  reactStrictMode: true,
};

export default nextConfig;
