import Image from "next/image";
import { sitePath } from "@/lib/site-path";

export default function BrandLogo({ size, alt = "Мебельный салон «Уют», Казань" }: { size: number; alt?: string }) {
  return (
    <Image
      className="brand-logo"
      src={sitePath("/media/uyt-logo.webp")}
      alt={alt}
      width={size}
      height={size}
      unoptimized
    />
  );
}
