// Maps short image keys (stored in backend) to local generated image paths
const IMAGE_KEY_MAP: Record<string, string> = {
  potato: "/assets/generated/potato-fresh.dim_400x400.jpg",
  tomato: "/assets/generated/tomato-fresh.dim_400x400.jpg",
  onion: "/assets/generated/onion-fresh.dim_400x400.jpg",
};

/**
 * Resolves a product imageUrl to a displayable src.
 * If the imageUrl is a short key (e.g. "potato"), returns the local generated image.
 * Otherwise returns the url as-is.
 */
export function resolveProductImage(imageUrl: string): string {
  if (!imageUrl) return "";
  return IMAGE_KEY_MAP[imageUrl] ?? imageUrl;
}
