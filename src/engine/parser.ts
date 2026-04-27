import type { Chapter, ChoiceOption, Instruction, CharPosition } from './types';

export class ParseError extends Error {
  line: number;
  constructor(line: number, message: string) {
    super(`[line ${line}] ${message}`);
    this.line = line;
  }
}

export function parse(source: string, id: string): Chapter {
  const instructions: Instruction[] = [];
  const scenes: Record<string, number> = {};
  const lines = source.split(/\r?\n/);
  let inFrontmatter = false;
  let title: string | undefined;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    const lineNo = i + 1;

    if (i === 0 && line === '---') {
      inFrontmatter = true;
      continue;
    }
    if (inFrontmatter) {
      if (line === '---') {
        inFrontmatter = false;
        continue;
      }
      const m = line.match(/^title:\s*(.+)$/);
      if (m) title = m[1].trim();
      continue;
    }

    if (!line || line.startsWith('<!--') || line.startsWith('#')) continue;

    if (line.startsWith('@scene ')) {
      const label = line.slice(7).trim();
      if (!label) throw new ParseError(lineNo, '@scene needs a label');
      if (scenes[label] !== undefined) {
        throw new ParseError(lineNo, `Duplicate scene label: ${label}`);
      }
      scenes[label] = instructions.length;
      continue;
    }

    if (line === '@choice') {
      const options: ChoiceOption[] = [];
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith('- ')) {
        i++;
        const optLine = lines[i].trim().slice(2);
        options.push(parseChoiceOption(optLine, i + 1));
      }
      if (options.length === 0) {
        throw new ParseError(lineNo, '@choice must have at least one option');
      }
      instructions.push({ kind: 'choice', options });
      continue;
    }

    if (line.startsWith('->')) {
      const target = line.slice(2).trim();
      if (!target) throw new ParseError(lineNo, '-> needs a scene label');
      instructions.push({ kind: 'jump', target });
      continue;
    }

    if (line.startsWith('@') || line.startsWith('?')) {
      const ins = parseAtCommand(line, lineNo);
      if (ins) instructions.push(ins);
      continue;
    }

    if (line.startsWith(':')) {
      instructions.push({
        kind: 'say',
        charaId: null,
        text: line.slice(1).trim(),
        inner: false,
      });
      continue;
    }
  }

  return { id, title, instructions, scenes };
}

function parseChoiceOption(raw: string, lineNo: number): ChoiceOption {
  const arrowIdx = raw.lastIndexOf('->');
  if (arrowIdx < 0) {
    throw new ParseError(lineNo, `Option must contain '-> label': ${raw}`);
  }
  const text = raw.slice(0, arrowIdx).trim();
  let rest = raw.slice(arrowIdx + 2).trim();

  let ifFlag: string | undefined;
  const ifMatch = rest.match(/\s+@if\s+(\w+)\s*$/);
  if (ifMatch) {
    ifFlag = ifMatch[1];
    rest = rest.slice(0, ifMatch.index).trim();
  }

  return { text, target: rest, ifFlag };
}

function parseAtCommand(line: string, lineNo: number): Instruction | null {
  const sayMatch = line.match(/^(@|\?)(\w+)(?:\s+(\w+))?\s*:\s*(.+)$/);
  if (sayMatch && !isReservedCommand(sayMatch[2])) {
    return {
      kind: 'say',
      charaId: sayMatch[2],
      pose: sayMatch[3],
      text: sayMatch[4].trim(),
      inner: sayMatch[1] === '?',
    };
  }

  const body = line.slice(1);
  const [cmd, ...rest] = body.split(/\s+/);
  const args = rest.join(' ');

  switch (cmd) {
    case 'bg': {
      const { image, fade } = parseBgArgs(args, lineNo);
      return { kind: 'bg', image, fade };
    }
    case 'bgm': {
      if (args.startsWith('stop')) {
        const fade = parseFloat(args.slice(4).trim()) || undefined;
        return { kind: 'bgm', track: 'stop', fade };
      }
      return { kind: 'bgm', track: args.trim() };
    }
    case 'se':
      return { kind: 'se', track: args.trim() };

    case 'show': {
      const parsed = parseShowArgs(args, lineNo);
      return { kind: 'show', ...parsed };
    }
    case 'hide': {
      const parts = args.split(/\s+/);
      const charaId = parts[0];
      return { kind: 'hide', charaId: charaId as any };
    }
    case 'cg':
      return { kind: 'cg', image: args.trim() };

    case 'set':
      return parseSet(args, lineNo);

    case 'if':
    case 'ifnot': {
      const m = args.match(/^(.+?)\s*->\s*(\w+)$/);
      if (!m) throw new ParseError(lineNo, `@${cmd} needs '<expr> -> <label>'`);
      return { kind: 'if', expr: m[1].trim(), target: m[2], negate: cmd === 'ifnot' };
    }

    case 'unlock_cg':
      return { kind: 'unlockCg', id: args.trim() };

    case 'unlock_achievement':
      return { kind: 'unlockAchievement', id: args.trim() };

    case 'checkpoint':
      return { kind: 'checkpoint' };

    case 'end': {
      const m = args.match(/^->\s*(\S+)/);
      return { kind: 'end', nextChapter: m?.[1] };
    }

    default:
      throw new ParseError(lineNo, `Unknown command @${cmd}`);
  }
}

function isReservedCommand(word: string): boolean {
  return [
    'scene', 'bg', 'bgm', 'se', 'show', 'hide', 'cg',
    'choice', 'set', 'if', 'ifnot', 'unlock_cg',
    'unlock_achievement', 'checkpoint', 'end',
  ].includes(word);
}

function parseBgArgs(args: string, lineNo: number): { image: string; fade?: number } {
  const parts = args.split(/\s+/);
  const image = parts[0];
  if (!image) throw new ParseError(lineNo, '@bg needs an image filename');
  let fade: number | undefined;
  for (const p of parts.slice(1)) {
    const m = p.match(/^fade[=:]?([\d.]+)$/);
    if (m) fade = parseFloat(m[1]);
    else if (/^[\d.]+$/.test(p)) fade = parseFloat(p);
  }
  return { image, fade };
}

function parseShowArgs(args: string, lineNo: number) {
  const parts = args.split(/\s+/);
  const charaId = parts[0];
  if (!charaId) throw new ParseError(lineNo, '@show needs a character id');
  let pose: string | undefined;
  let pos: CharPosition | undefined;
  let fade: number | undefined;
  for (const p of parts.slice(1)) {
    const m = p.match(/^(\w+)[=:](\S+)$/);
    if (!m) continue;
    if (m[1] === 'pose') pose = m[2];
    else if (m[1] === 'pos') pos = m[2] as CharPosition;
    else if (m[1] === 'fade') fade = parseFloat(m[2]);
  }
  return { charaId, pose, pos, fade };
}

function parseSet(args: string, lineNo: number): Instruction {
  const m = args.match(/^(\w+)\s*(\+=|-=|=)\s*(.+)$/);
  if (!m) throw new ParseError(lineNo, `@set syntax error: ${args}`);
  const [, name, op, rawVal] = m;
  let value: string | number | boolean;
  if (rawVal === 'true') value = true;
  else if (rawVal === 'false') value = false;
  else if (/^-?\d+(\.\d+)?$/.test(rawVal)) value = parseFloat(rawVal);
  else value = rawVal.replace(/^['"]|['"]$/g, '');
  return { kind: 'set', name, op: op as any, value };
}
