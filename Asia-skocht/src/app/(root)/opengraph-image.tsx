import { ogImage, ogSize } from "../_shell/shell";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Asia Scotch";

export default function OgImage() {
  return ogImage("uz");
}
