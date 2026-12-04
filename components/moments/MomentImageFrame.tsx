import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { MomentAspectRatio, MomentImage } from "@/content/moments";

type MomentImageFrameProps = {
  image: MomentImage;
  className?: string;
  sizes?: string;
};

const aspectRatios: Record<MomentAspectRatio, string> = {
  wide: "16 / 9",
  landscape: "4 / 3",
  square: "1 / 1",
  portrait: "4 / 5",
};

export default function MomentImageFrame({
  image,
  className = "",
  sizes = "100vw",
}: MomentImageFrameProps) {
  return (
    <figure
      className={`moment-image-frame ${className}`.trim()}
      style={{ aspectRatio: aspectRatios[image.aspectRatio] }}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="moment-image-asset"
        />
      ) : (
        <div
          className="moment-image-placeholder"
          role="img"
          aria-label={`Photo placeholder: ${image.alt}`}
        >
          <ImageIcon size={20} strokeWidth={1.4} aria-hidden="true" />
          <span>Photograph to be added</span>
        </div>
      )}
      {image.caption && (
        <figcaption className="moment-image-caption">{image.caption}</figcaption>
      )}
    </figure>
  );
}
