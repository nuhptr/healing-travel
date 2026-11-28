import type { NextConfig } from "next"

/**
 * Next.js configuration for the Healing Travel static camping storefront.
 */
const nextConfig: NextConfig = {
    output: "export",
    images: {
        unoptimized: true,
    },
}

export default nextConfig
