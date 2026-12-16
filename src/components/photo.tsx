import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { ImageIcon } from "lucide-react";

type PhotoProps = {
  /** Path inside /public without worrying about the extension, e.g. "/images/hero-1.jpg" */
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Shown when no photo file exists, e.g. a vector illustration */
  fallback?: ReactNode;
};

const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

/** Finds the image whatever its extension (hero-1.jpg, hero-1.png, hero-1.webp…). */
export function resolve(src: string) {
  const base = src.replace(/\.(jpe?g|png|webp)$/i, "");
  for (const ext of EXTENSIONS) {
    const candidate = base + ext;
    if (existsSync(join(process.cwd(), "public", candidate))) return candidate;
  }
  return null;
}

/**
 * An image slot. Renders the photo when the file exists in /public/images;
 * otherwise a plain placeholder that shows which file name to add
 * (see docs/image-prompts.md). Rebuild or restart to swap images in.
 */
export function Photo({ src, alt, sizes = "50vw", priority, className = "", fallback }: PhotoProps) {
  const found = resolve(src);
  const slot = src.split("/").pop()?.replace(/\.(jpe?g|png|webp)$/i, "");

  return (
    <div className={`relative overflow-hidden bg-latte/70 ${className}`}>
      {found ? (
        <Image src={found} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : fallback ? (
        <div role="img" aria-label={alt} className="absolute inset-0">
          {fallback}
        </div>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-taupe"
        >
          <ImageIcon className="size-7 opacity-60" strokeWidth={1.4} />
          <span className="text-xs font-semibold tracking-wide opacity-80">{slot}</span>
        </div>
      )}
    </div>
  );
}
