import { renderShareImage, shareImageSize } from "@/lib/share-image";
import { site } from "@/lib/site";

// Share image for the homepage (and any page without its own). See src/lib/share-image.tsx.
export const alt = `${site.name}: ${site.tagline}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderShareImage();
}
