export type ParsedVideo =
  | { kind: "youtube"; embedUrl: string }
  | { kind: "vimeo"; embedUrl: string }
  | { kind: "file"; url: string };

/**
 * Lets blog authors paste a plain YouTube/Vimeo link or a direct video file
 * URL into data and have it render as the right embed — no per-post wiring.
 */
export function parseVideoUrl(url: string): ParsedVideo {
  const youtubeMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/)([\w-]+)/
  );
  if (youtubeMatch) {
    return { kind: "youtube", embedUrl: `https://www.youtube.com/embed/${youtubeMatch[1]}` };
  }

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return { kind: "vimeo", embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }

  return { kind: "file", url };
}
