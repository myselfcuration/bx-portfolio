import type { CSSProperties } from 'react';

export type Media = {
  src: string;
  smallSrc: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

export function MediaFrame({ media, ratio, zoom = false }: {
  media: Media;
  ratio: '16 / 9' | '4 / 5' | '4 / 3';
  zoom?: boolean;
}) {
  const sizes = {
    '16 / 9': '(min-width: 75rem) min(calc(100vw - 128px), 1440px), (min-width: 48rem) calc(100vw - 64px), calc(100vw - 40px)',
    '4 / 5': '(min-width: 75rem) min(calc(50vw - 76px), 708px), (min-width: 48rem) calc(50vw - 42px), calc(100vw - 40px)',
    '4 / 3': '(min-width: 75rem) min(calc(50vw - 76px), 708px), (min-width: 48rem) calc(100vw - 64px), calc(100vw - 40px)',
  }[ratio];

  return (
    <div className={`media-frame${zoom ? ' media-zoom' : ''}`} style={{ aspectRatio: ratio }}>
      <img
        src={media.src}
        srcSet={`${media.smallSrc} 640w, ${media.src} ${media.width}w`}
        sizes={sizes}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: media.position } satisfies CSSProperties}
      />
    </div>
  );
}
