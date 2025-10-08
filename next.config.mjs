/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.fallback = {
      fs: false,
      net: false,
      tls: false,
      dns: false,
      child_process: false,
    };
    return config;
  },
  experimental: {
    esmExternals: false, // ✅ evita errores con paquetes ESM (como firebase)
    serverComponentsExternalPackages: ["firebase"],
  },
};

export default nextConfig;
