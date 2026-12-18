import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  size?: "sm" | "md";
  priority?: boolean;
}

export function BrandLogo({ size = "md", priority = false }: BrandLogoProps) {
  const px = size === "sm" ? 32 : 36;
  const sizeClass = size === "sm" ? "h-8 w-8" : "h-8 w-8 sm:h-9 sm:w-9";

  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center ${sizeClass}`}>
      <Image
        src="/logo.png"
        alt={`${siteConfig.brandName} logo`}
        width={px}
        height={px}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
