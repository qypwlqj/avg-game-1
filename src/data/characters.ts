export const characters = {
  lin_wan: {
    name: '林晚',
    nameColor: '#c4b5a0',
    defaultPose: 'serious',
    defaultPosition: 'center',
    ext: 'svg',
    description:
      'young woman, age 28, short black hair, dark eyes, small mole under left eye, ' +
      'wearing a dark trench coat, slender build, tired but determined expression, ' +
      'portrait shot, upper body visible',
    poses: {
      default: 'neutral calm expression, looking at viewer',
      serious: 'focused determined look, slightly furrowed brow',
      shocked: 'wide eyes, mouth slightly open, startled',
      sad: 'downcast eyes, slight frown, vulnerable',
      determined: 'jaw set, eyes blazing with resolve',
      fear: 'pale, wide eyes, tense expression',
    },
  },
  zhou_mu: {
    name: '周暮',
    nameColor: '#7a8b7a',
    defaultPose: 'default',
    defaultPosition: 'left',
    ext: 'svg',
    description:
      'old man, age appears 60+, very thin, wearing faded blue zhongshan suit, ' +
      'pale white fingers, gaunt face, deep wrinkles, mysterious but gentle demeanor',
    poses: {
      default: 'calm inscrutable expression, hands at sides',
      warning: 'raised hand, urgent look in eyes',
      gentle: 'faint kind smile, eyes crinkling',
      grim: 'tight-lipped, shadowed eyes, heavy expression',
    },
  },
  su_hong: {
    name: '苏红',
    nameColor: '#d4a574',
    defaultPose: 'warm',
    defaultPosition: 'center',
    ext: 'svg',
    description:
      'woman, age appears 30 but should be 45, long hair in braid, wearing floral cotton jacket, ' +
      'burn scar on hands, warm maternal presence, portrait shot',
    poses: {
      default: 'gentle neutral expression',
      warm: 'kind smile, soft eyes, inviting',
      sad: 'eyes glistening, wistful smile',
      confused: 'distant look, slightly tilted head, lost in thought',
      frightened: 'wide eyes, hands raised protectively',
    },
  },
  chen_mo: {
    name: '陈默',
    nameColor: '#6b7b8d',
    defaultPose: 'stern',
    defaultPosition: 'right',
    ext: 'svg',
    description:
      'man, age 35, tall and solidly built, buzz cut, slight limp on left leg, ' +
      'wearing camo work clothes, military bearing, portrait shot',
    poses: {
      default: 'alert neutral stance',
      stern: 'hard expression, crossed arms, authoritative',
      guilty: 'eyes averted, jaw clenched, pained',
      protective: 'standing guard, hand raised, shielding',
      angry: 'scowling, fists clenched',
    },
  },
  zhou_yao: {
    name: '周遥',
    nameColor: '#a8c8a8',
    defaultPose: 'curious',
    defaultPosition: 'center',
    ext: 'svg',
    description:
      'boy, appears 15 but actually 38, small and thin, wearing old school uniform, ' +
      'carrying a backpack, innocent face with occasional weary eyes, portrait shot',
    poses: {
      default: 'quiet neutral, looking up at viewer',
      curious: 'bright eyes, head tilted, eager',
      hopeful: 'wide genuine smile, eyes shining',
      scared: 'flinching, hugging backpack',
      tired: 'drooping eyelids, pale, exhausted',
    },
  },
  fang_yuan: {
    name: '方远',
    nameColor: '#b8a090',
    defaultPose: 'nervous',
    defaultPosition: 'left',
    ext: 'svg',
    description:
      'man, age 52, round face, gold-rimmed glasses, wearing old suit, ' +
      'looks more like a retired teacher than official, portrait shot',
    poses: {
      default: 'cautious expression, glasses slightly askew',
      nervous: 'fidgeting, eyes darting, sweating',
      resolute: 'jaw set, standing straighter, determined',
      ashamed: 'head bowed, unable to meet eyes',
    },
  },
  lin_su: {
    name: '林素',
    nameColor: '#e8ddd0',
    defaultPose: 'gentle',
    defaultPosition: 'center',
    ext: 'svg',
    description:
      'woman, age frozen at 32, looks very similar to Lin Wan, long hair, ' +
      'wearing white dress, ethereal and fragile beauty, portrait shot',
    poses: {
      default: 'serene distant expression',
      gentle: 'soft loving smile, reaching out',
      despair: 'tearful, hunched, broken',
      relieved: 'eyes closed, peaceful, at rest',
    },
  },
  han_feng: {
    name: '韩锋',
    nameColor: '#8b6b6b',
    defaultPose: 'calm',
    defaultPosition: 'right',
    ext: 'svg',
    description:
      'man, age 58, slightly plump, white hair combed perfectly, ' +
      'wearing administrative jacket, surface warmth concealing coldness, portrait shot',
    poses: {
      default: 'polite measured smile',
      calm: 'completely still, unreadable, in control',
      threatening: 'leaning forward, voice low, menacing gaze',
      cold: 'expressionless, eyes like stone',
    },
  },
  narrator: {
    name: '（心声）',
    nameColor: '#8a8070',
    defaultPose: 'default',
    defaultPosition: 'center',
    ext: 'svg',
  },
} as const;

export type CharacterId = keyof typeof characters;

export function getCharacterPrompt(id: CharacterId, pose: string): string | null {
  const c = characters[id] as any;
  if (!c.description) return null;
  const poseDesc = c.poses?.[pose];
  if (!poseDesc) return c.description;
  return `${c.description}. Expression / pose: ${poseDesc}`;
}
