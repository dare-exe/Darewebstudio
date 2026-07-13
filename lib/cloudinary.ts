/**
 * Cloudinary image optimization
 */

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

if (!cloudName) {
  console.warn('Cloudinary cloud name not configured');
}

export interface CloudinaryOptions {
  width?: number;
  height?: number;
  quality?: 'auto' | number;
  format?: 'auto' | string;
  crop?: string;
  gravity?: string;
  fetch_format?: string;
}

export function getCloudinaryUrl(
  publicId: string,
  options: CloudinaryOptions = {}
): string {
  if (!cloudName) {
    return publicId;
  }

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'auto',
    gravity = 'auto',
  } = options;

  const transformations = [
    `w_${width}`,
    `h_${height}`,
    `q_${quality}`,
    `f_${format}`,
    `c_${crop}`,
    `g_${gravity}`,
  ]
    .filter((t) => !t.includes('undefined'))
    .join(',');

  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformations}/${publicId}`;
}

export function getOptimizedImageUrl(
  publicId: string,
  size: 'thumbnail' | 'small' | 'medium' | 'large' | 'full' = 'medium'
): string {
  const sizeMap = {
    thumbnail: { width: 150, height: 150 },
    small: { width: 300, height: 300 },
    medium: { width: 600, height: 600 },
    large: { width: 1200, height: 1200 },
    full: { width: 1920, height: 1080 },
  };

  return getCloudinaryUrl(publicId, sizeMap[size]);
}
