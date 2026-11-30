import { renderShareImage, shareImageSize } from "@/lib/share-image";
import { site } from "@/lib/site";

export const alt = `Start your enquiry with ${site.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderShareImage("Share your budget. Melissa replies with an exact quote.");
}
