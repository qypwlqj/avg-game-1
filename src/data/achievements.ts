export const achievements = {
  first_step: { name: '踏入深渊', desc: '进入渊井村' },
  voice_hearer: { name: '倾听者', desc: '听到井中声音' },
  corridor_walker: { name: '回廊行者', desc: '进入回廊' },
  truth_seeker: { name: '真相追寻者', desc: '看到完整1999年真相' },
  collector_10: { name: '碎片收集者', desc: '收集10枚记忆碎片' },
  collector_all: { name: '完整记忆', desc: '收集全部24枚记忆碎片' },
  true_end: { name: '井底之声', desc: '达成真结局' },
  good_end: { name: '纸上记忆', desc: '达成好结局' },
  bad_end: { name: '沉默的井', desc: '达成坏结局' },
  hidden_end: { name: '回廊之门', desc: '达成隐藏结局' },
  mother_letter: { name: '母亲的话', desc: '获得母亲的信' },
  all_ends: { name: '四路皆通', desc: '达成全部4个结局' },
} as const;

export type AchievementId = keyof typeof achievements;
