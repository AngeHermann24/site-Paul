import { Fragment, type ReactNode } from 'react';
import { VideoBlock } from '@/components/sections/VideoBlock/VideoBlock';
import { isDirectVideo, videoEmbedUrl } from '@/utils/format';
import { cx } from '@/utils/cx';
import styles from './RichText.module.css';

interface RichTextProps {
  /** Texte éditorial saisi dans l'admin (markdown allégé, jamais de HTML brut). */
  text: string;
  className?: string;
}

const isSafeUrl = (url: string) => /^(https?:\/\/|mailto:)/i.test(url.trim());
const isVideoUrl = (url: string) => isDirectVideo(url) || videoEmbedUrl(url) !== null;
const MEDIA_BLOCK = /^!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)$/;
const BARE_URL = /^https?:\/\/\S+$/;
const IMAGE_URL = /\.(png|jpe?g|webp|avif|gif)([?#].*)?$/i;

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^(www|m)\./, '');
  } catch {
    return '';
  }
};

const fileLabel = (url: string) => {
  try {
    return decodeURIComponent(new URL(url).pathname.split('/').pop() ?? '')
      .replace(/\.[a-z0-9]+$/i, '')
      .replace(/[-_]+/g, ' ');
  } catch {
    return '';
  }
};

/** Rendu inline : `**gras**`, `*italique*`, `[label](url)` — tout en nœuds React, aucun innerHTML. */
function inline(text: string, keyPrefix: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g;
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part, i) => {
      const key = `${keyPrefix}-${i}`;
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={key}>{part.slice(2, -2)}</strong>;
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={key}>{part.slice(1, -1)}</em>;
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link && link[1] && link[2] && isSafeUrl(link[2])) {
        const external = /^https?:\/\//i.test(link[2]);
        return (
          <a key={key} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {link[1]}
          </a>
        );
      }
      return <Fragment key={key}>{part}</Fragment>;
    });
}

/**
 * Rendu du texte enrichi de l'admin — sous-ensemble volontairement limité :
 * paragraphes (lignes vides), `##`/`###` titres, listes `- `, citations `> `,
 * marques inline `**gras**`/`*italique*`/`[label](url)`, et multimédia :
 * `![légende](url)` ou une URL média seule sur sa ligne (image, YouTube,
 * Vimeo, Facebook, MP4/WebM). Aucune balise n'est interprétée.
 */
export function RichText({ text, className }: RichTextProps) {
  const blocks = text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className={cx(styles.rich, className)}>
      {blocks.map((block, i) => {
        const key = `b${i}`;
        // Multimédia seul sur un bloc : `![légende](url)` → image ou lecteur vidéo,
        // et une URL vidéo/image seule sur sa ligne → média (sinon lien cliquable).
        const media = block.match(MEDIA_BLOCK);
        if (media) {
          const [, altText = '', url = ''] = media;
          if (isVideoUrl(url)) return <VideoBlock key={key} url={url} title={altText || hostOf(url)} />;
          return (
            <figure key={key} className={styles.figure}>
              <img src={url} alt={altText} loading="lazy" decoding="async" />
            </figure>
          );
        }
        const bare = block.match(BARE_URL);
        if (bare) {
          const url = bare[0];
          if (isVideoUrl(url)) return <VideoBlock key={key} url={url} title={hostOf(url)} />;
          if (IMAGE_URL.test(url)) {
            return (
              <figure key={key} className={styles.figure}>
                <img src={url} alt={fileLabel(url)} loading="lazy" decoding="async" />
              </figure>
            );
          }
          return (
            <p key={key}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {url}
              </a>
            </p>
          );
        }
        if (block.startsWith('### ')) return <h3 key={key}>{inline(block.slice(4), key)}</h3>;
        if (block.startsWith('## ')) return <h2 key={key}>{inline(block.slice(3), key)}</h2>;
        if (block.startsWith('> ')) return <blockquote key={key}>{inline(block.slice(2), key)}</blockquote>;
        const lines = block.split('\n').map((l) => l.trim());
        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={key}>
              {lines.map((l, j) => (
                <li key={`${key}-${j}`}>{inline(l.slice(2), `${key}-${j}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={key}>
            {lines.map((l, j) => (
              <Fragment key={`${key}-${j}`}>
                {j > 0 && <br />}
                {inline(l, `${key}-${j}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
