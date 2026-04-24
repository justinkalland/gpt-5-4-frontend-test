import type { ReactNode } from "react";

import { SceneArt } from "@/components/scene-art";
import type { SceneKey } from "@/data/content";
import { cn } from "@/lib/cn";

type ImageFrameProps = {
  scene: SceneKey;
  alt: string;
  className?: string;
  children?: ReactNode;
};

export function ImageFrame({
  scene,
  alt,
  className,
  children,
}: ImageFrameProps) {
  return (
    <div
      aria-label={alt}
      className={cn(
        "group relative overflow-hidden rounded-[30px] border border-white/10 bg-[#15110f] rich-shadow",
        className,
      )}
      role="img"
    >
      <div className="absolute inset-0 scale-[1.01] transition duration-700 ease-out group-hover:scale-[1.05]">
        <SceneArt scene={scene} />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,4,4,0.02)_0%,rgba(5,4,4,0.18)_48%,rgba(5,4,4,0.76)_100%)]" />
      <div className="image-noise absolute inset-0 opacity-[0.16] mix-blend-overlay" />
      {children}
    </div>
  );
}
