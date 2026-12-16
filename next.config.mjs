/** @type {import('next').NextConfig} */
const nextConfig = {
  // Old CV link keeps working
  async redirects() {
    return [{ source: "/cv.pdf", destination: "/Hussein_Khamis_CV.pdf", permanent: true }];
  },
};

export default nextConfig;
