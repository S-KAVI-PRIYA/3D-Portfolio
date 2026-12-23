
const isProduction = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  ...(isProduction && {
    basePath: "/3D-Portfolio",
  }),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
