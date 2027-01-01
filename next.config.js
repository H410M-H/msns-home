/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation.
 * This is especially useful for Docker builds.
 */
await import("./src/env.js");

const isDev = process.env.NODE_ENV === "development";

// Only the school's own R2 account may be optimised by next/image; a
// wildcard here would let anyone proxy any public R2 bucket through us.
const DEFAULT_R2_ENDPOINT =
  "https://c678cf5c0fc5ef3806edacc18e6a762d.r2.cloudflarestorage.com";

const r2Hostname = (() => {
  try {
    return new URL(
      process.env.S3_ENDPOINT ??
        process.env.AWS_ENDPOINT_URL ??
        DEFAULT_R2_ENDPOINT,
    ).hostname;
  } catch {
    return new URL(DEFAULT_R2_ENDPOINT).hostname;
  }
})();

/** @type {Array<{ protocol: "https", hostname: string }>} */
const remotePatterns = [
  {
    protocol: "https",
    hostname: "c678cf5c0fc5ef3806edacc18e6a762d.r2.cloudflarestorage.com",
  },
  {
    protocol: "https",
    hostname: "media.msns.edu.pk",
  },
  {
    protocol: "https",
    hostname: "msns.edu.pk",
  },
  {
    protocol: "https",
    hostname: "lms.msns.edu.pk",
  },
];

if (
  r2Hostname &&
  !remotePatterns.some((pattern) => pattern.hostname === r2Hostname)
) {
  remotePatterns.unshift({
    protocol: "https",
    hostname: r2Hostname,
  });
}

/**
 * Content Security Policy. Inline scripts are needed for the gtag and Clarity
 * snippets and Next's hydration data; nonces would force every page to render
 * dynamically, so 'unsafe-inline' is allowed for scripts but sources are pinned.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://*.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' blob: https://media.msns.edu.pk",
  "connect-src 'self' https://www.googleadservices.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.google.com https://*.doubleclick.net https://*.googlesyndication.com https://*.clarity.ms https://c.bing.com",
  "frame-src https://www.google.com https://maps.google.com https://*.doubleclick.net https://www.googletagmanager.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  // No "preload": the domain isn't on the HSTS preload list, and preloading
  // commits every subdomain to HTTPS permanently. Add it only when submitting.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone server bundle for Syncbay runner deployment
  // (.next/standalone/server.js); Vercel ignores this output mode.
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  serverExternalPackages: ["nodemailer"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: "/api/uploads/:path*",
      },
      {
        source: "/documents/:path*",
        destination: "/api/documents/:path*",
      },
    ];
  },
};

export default nextConfig;
