/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "images.unsplash.com",
      "plus.unsplash.com", // if you use plus.unsplash.com too
      "assets.aceternity.com", // for your MacBook image
    ],
  },
};

module.exports = nextConfig;
