/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    transpilePackages: ["geist"],
    images: {
        domains: [
            'lh3.googleusercontent.com',  // Google profile pictures
            'storage.googleapis.com',     // Supabase storage (in case it uses Google Cloud Storage)
        ],
    },
    // Add any domains you need to connect to
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-Frame-Options',
                        value: 'DENY',
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'origin-when-cross-origin',
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
