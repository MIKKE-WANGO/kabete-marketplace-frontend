/** @type {import('next').NextConfig} */
const nextConfig = {
    // Produce a fully static site into ./out with `next build`
  output: "export",

  // Ensure <Image> doesn’t require the image optimizer (no server needed)
  images: { unoptimized: true },

  // Helpful for GitHub Pages / S3–style hosting where directories map to index.html
  trailingSlash: true,
  //devIndicators: false,
};

export default nextConfig;
