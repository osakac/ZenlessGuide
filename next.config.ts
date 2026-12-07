import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Портреты агентов уже подготовлены в WebP и отдаются напрямую через
    // unoptimized в Portrait. Эти ширины нужны остальным растровым иконкам:
    // небольшой набор не даёт формировать лишние варианты и копии в кэше.
    deviceSizes: [640],
    imageSizes: [128, 256, 384],
  },
  experimental: {
    // `radix-ui` — монопакет, реэкспортирующий все примитивы. В список
    // оптимизируемых по умолчанию он не входит (в отличие от lucide-react),
    // а без этого сборщик разбирает весь barrel ради пяти примитивов.
    optimizePackageImports: ["radix-ui"],
  },
};

export default nextConfig;
