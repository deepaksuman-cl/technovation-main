// Change default test subfolder here or override via NEXT_PUBLIC_BASE_PATH (use "" or "/" for domain root).
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/technovation-next";
const basePath =
    rawBasePath && rawBasePath !== "/"
        ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
        : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "export",
    trailingSlash: true,
    ...(basePath ? { basePath } : {}),
    env: {
        NEXT_PUBLIC_BASE_PATH: basePath,
    },
    images: {
        unoptimized: true,
    },
};

export default nextConfig;
