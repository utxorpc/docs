import { remarkMermaid } from "remark-mermaid-nextra";
import nextra from "nextra";

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.jsx',
  mdxOptions: { remarkPlugins: [remarkMermaid] }
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain files, no server: nothing at runtime runs Next.js.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

// Only `next dev` serves requests. In a deployment the ingress routes /grpcui.
if (process.env.NODE_ENV === 'development') {
  const grpcuiUrl = process.env.GRPCUI_URL || 'http://127.0.0.1:8081';
  delete nextConfig.output;
  nextConfig.rewrites = async () => [
    { source: '/grpcui/:path*', destination: `${grpcuiUrl}/:path*` },
  ];
}

export default withNextra(nextConfig)
