/**
 * 背景图 URL 候选顺序。剧本中若写 @bg xxx.svg，则优先尝试同名 .png（便于在 public/assets/bg
 * 放位图而剧本仍用 .svg 后缀），再回退到原文件名。
 */
export function bgImageUrlCandidates(filename: string): string[] {
  const m = filename.match(/^(.*?)\.([^.]+)$/i);
  if (!m) {
    return [`/assets/bg/${filename}`];
  }
  const base = m[1];
  const ext = m[2].toLowerCase();

  if (ext === 'svg') {
    return [`/assets/bg/${base}.png`, `/assets/bg/${filename}`];
  }

  return [`/assets/bg/${filename}`];
}
