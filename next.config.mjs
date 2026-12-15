/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Images déjà converties en WebP (npm run images) : pas d'optimisation Vercel
  images: { unoptimized: true },
};

export default nextConfig;
