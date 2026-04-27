import prologue from './prologue.avg.md?raw';
import chapter01 from './chapter-01.avg.md?raw';
import chapter02 from './chapter-02.avg.md?raw';
import chapter03 from './chapter-03.avg.md?raw';
import chapter04 from './chapter-04.avg.md?raw';
import chapter05 from './chapter-05.avg.md?raw';
import chapter06a from './chapter-06a.avg.md?raw';
import chapter06b from './chapter-06b.avg.md?raw';

export const scripts: Record<string, string> = {
  'prologue': prologue,
  'chapter-01': chapter01,
  'chapter-02': chapter02,
  'chapter-03': chapter03,
  'chapter-04': chapter04,
  'chapter-05': chapter05,
  'chapter-06a': chapter06a,
  'chapter-06b': chapter06b,
};

export const chapterOrder = [
  'prologue',
  'chapter-01',
  'chapter-02',
  'chapter-03',
  'chapter-04',
  'chapter-05',
  'chapter-06a',
  'chapter-06b',
] as const;
