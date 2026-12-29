/**
 * The site's pictures and videos are served by Cloudinary, which resizes and compresses
 * them for each visitor. Code keeps using paths such as "/images/home/hero-domestic-ro.jpg";
 * the file name without its ending is the name on Cloudinary.
 *
 * Folders are not part of a Cloudinary name, so every file name must be unique across
 * all folders: a second upload with the same name replaces, or loses to, the first.
 */
const CLOUD_NAME = "azh1gc2w";
export const CLOUDINARY_ORIGIN = "https://res.cloudinary.com";

export function isOnCloudinary(src: string) {
  return src.startsWith("/images/");
}

function publicId(src: string) {
  return encodeURIComponent(src.slice(src.lastIndexOf("/") + 1).replace(/\.[^.]+$/, ""));
}

function resized(format: string, src: string, width: number) {
  // "eco" is noticeably smaller than plain q_auto and looks the same here
  return `${CLOUDINARY_ORIGIN}/${CLOUD_NAME}/image/upload/${format},c_limit,w_${width},q_auto:eco/${publicId(src)}`;
}

/** Loader for next/image: Cloudinary picks a format that the visitor's browser can show. */
export function cloudinaryLoader({ src, width }: { src: string; width: number }) {
  return resized("f_auto", src, width);
}

/** Always AVIF, about a third smaller again. Only for browsers known to support it. */
export function avifLoader({ src, width }: { src: string; width: number }) {
  return resized("f_avif", src, width);
}

/** Full JPG address for link previews and search engines, which may not read newer formats. */
export function shareImageUrl(src: string) {
  return isOnCloudinary(src)
    ? `${CLOUDINARY_ORIGIN}/${CLOUD_NAME}/image/upload/f_jpg,c_limit,w_1200,q_auto/${publicId(src)}`
    : src;
}

export function videoUrl(file: string) {
  return `${CLOUDINARY_ORIGIN}/${CLOUD_NAME}/video/upload/${file}`;
}
