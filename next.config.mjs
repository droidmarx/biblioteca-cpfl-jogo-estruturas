/** @type {import('next').NextConfig} */
const nextConfig = {
  // Inclui os áudios em base64 no bundle da rota que os serve.
  outputFileTracingIncludes: {
    "/audios/[ep]": ["./app/audios/dados/*.b64.txt"],
  },
};

export default nextConfig;
