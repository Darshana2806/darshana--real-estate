import Image from "next/image";
import type { BlogBlock } from "@/data/blog/types";
import { parseVideoUrl } from "@/lib/blog/parseVideoUrl";
import styles from "./BlogContent.module.css";

export default function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <div key={index} className={styles.block}>
          {block.type === "text" && (
            <>
              {block.heading && <h2 className={styles.heading}>{block.heading}</h2>}
              {block.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </>
          )}

          {block.type === "image" && (
            <>
              <div className={styles.mediaWrap}>
                <Image src={block.src} alt={block.alt} fill sizes="100vw" />
              </div>
              {block.caption && <p className={styles.caption}>{block.caption}</p>}
            </>
          )}

          {block.type === "video" && <VideoBlock url={block.url} caption={block.caption} />}
        </div>
      ))}
    </>
  );
}

function VideoBlock({ url, caption }: { url: string; caption?: string }) {
  const video = parseVideoUrl(url);

  return (
    <>
      <div className={styles.mediaWrap}>
        {video.kind === "file" ? (
          <video src={video.url} controls preload="metadata" />
        ) : (
          <iframe
            src={video.embedUrl}
            title={caption ?? "Blog video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
      {caption && <p className={styles.caption}>{caption}</p>}
    </>
  );
}
