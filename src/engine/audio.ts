import { Howl } from 'howler';

/** 无扩展名时按 .mp3 解析；若剧本已写 bgm_foo.ogg 等则原样使用 */
function audioPublicPath(subdir: 'bgm' | 'se', name: string): string {
  if (/\.(mp3|m4a|ogg|wav|aac|opus)$/i.test(name)) {
    return `/assets/${subdir}/${name}`;
  }
  return `/assets/${subdir}/${name}.mp3`;
}

let currentBgm: Howl | null = null;
let currentBgmName: string | null = null;

export interface AudioVolumes {
  bgm: number;
  se: number;
  voice: number;
}

let volumes: AudioVolumes = { bgm: 0.7, se: 0.8, voice: 1.0 };

export function setVolumes(v: Partial<AudioVolumes>): void {
  volumes = { ...volumes, ...v };
  if (currentBgm) currentBgm.volume(volumes.bgm);
}

export function playBgm(name: string, fade = 0.5): void {
  if (currentBgmName === name) return;

  const next = new Howl({
    src: [audioPublicPath('bgm', name)],
    loop: true,
    volume: 0,
  });

  next.once('load', () => {
    next.play();
    next.fade(0, volumes.bgm, fade * 1000);
  });

  if (currentBgm) {
    const old = currentBgm;
    old.fade(old.volume(), 0, fade * 1000);
    setTimeout(() => old.unload(), fade * 1000 + 100);
  }

  currentBgm = next;
  currentBgmName = name;
}

export function stopBgm(fade = 0.5): void {
  if (!currentBgm) return;
  const old = currentBgm;
  old.fade(old.volume(), 0, fade * 1000);
  setTimeout(() => old.unload(), fade * 1000 + 100);
  currentBgm = null;
  currentBgmName = null;
}

export function playSe(name: string): void {
  const sound = new Howl({
    src: [audioPublicPath('se', name)],
    volume: volumes.se,
  });
  sound.play();
  sound.once('end', () => sound.unload());
}
