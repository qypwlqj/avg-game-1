import type { Chapter } from './types';
import { bgImageUrlCandidates } from './bgAssets';

const cache = new Map<string, HTMLImageElement>();

export function preloadImage(src: string): Promise<void> {
  if (cache.has(src)) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      cache.set(src, img);
      resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function preloadNext(
  chapter: Chapter,
  cursor: number,
  depth = 5,
): void {
  const end = Math.min(cursor + depth, chapter.instructions.length);
  for (let i = cursor; i < end; i++) {
    const ins = chapter.instructions[i];
    if (ins.kind === 'bg') {
      for (const u of bgImageUrlCandidates(ins.image)) {
        void preloadImage(u);
      }
    } else if (ins.kind === 'show') {
      const pose = ins.pose ?? 'default';
      preloadImage(`/assets/chara/${ins.charaId}/${pose}.svg`);
    } else if (ins.kind === 'cg' && ins.image !== 'hide') {
      preloadImage(`/assets/cg/${ins.image}`);
    }
  }
}
