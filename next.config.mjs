/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // https://images.unsplash.com/photo-1777997829706-9a493e3da02e
  //https://store.fifa.com/cdn/shop/files/image_7454d1c1-cfcc-43d5-a838-b4667fe2a983.jpg
  reactCompiler: true,
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '**',
        search: '',
      },
    ],
  },
};

export default nextConfig;
