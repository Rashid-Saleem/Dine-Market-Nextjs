/** @type {import('next').NextConfig} */
const nextConfig = {
  // This line is crucial for using the `app` directory inside `src`
  experimental: {
    appDir: true,
  },
  // Add this to resolve modules from the src directory
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': require('path').join(__dirname, 'src'),
    };
    return config;
  },
    reactStrictMode: true,
    images: {
       domains: ['https://www.limelight.pk','cdn.sanity.io','assets.myntassets.com']
    }

    // images: {
    //     domains: ['assets.myntassets.com','cdn.sanity.io'],
    //   },


};

module.exports = nextConfig;


// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     reactStrictMode: true,
//     images: {
//        domains: ['https://www.limelight.pk','cdn.sanity.io','assets.myntassets.com']
//     }

//     // images: {
//     //     domains: ['assets.myntassets.com','cdn.sanity.io'],
//     //   },
// }

// module.exports = nextConfig

