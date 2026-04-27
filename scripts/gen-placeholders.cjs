const fs = require('fs');
const path = require('path');

const bgDir = 'public/assets/bg';
const charaDir = 'public/assets/chara';
const cgDir = 'public/assets/cg';

function makeBgSvg(name, color, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <rect width="1280" height="720" fill="${color}"/>
  <text x="640" y="360" text-anchor="middle" dominant-baseline="middle" fill="#e0d8cc" font-size="24" font-family="serif" opacity="0.6">${label}</text>
</svg>`;
}

function makeCharaSvg(name, color, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="700" viewBox="0 0 400 700">
  <rect width="400" height="700" fill="transparent"/>
  <ellipse cx="200" cy="180" rx="60" ry="70" fill="${color}" opacity="0.7"/>
  <rect x="120" y="250" width="160" height="350" rx="20" fill="${color}" opacity="0.5"/>
  <text x="200" y="660" text-anchor="middle" fill="#e0d8cc" font-size="18" font-family="serif" opacity="0.5">${label}</text>
</svg>`;
}

const bgs = [
  ['apartment_night', '#1a1410', '公寓·夜'],
  ['apartment_morning', '#2a2420', '公寓·晨'],
  ['town_street', '#3d352a', '柳坪镇'],
  ['mountain_path', '#1a2c1a', '古道'],
  ['village_entrance', '#1c2820', '村口'],
  ['village_street_day', '#2a3028', '村庄·日'],
  ['village_street_night', '#0d0f0d', '村庄·夜'],
  ['village_center', '#282c24', '村中心广场'],
  ['shrine_interior', '#1a1c18', '祠堂内部'],
  ['mine_entrance', '#1a1a1a', '矿洞入口'],
  ['hillside_entrance', '#222820', '山坡入口'],
  ['cave_entrance', '#0e0c0a', '矿洞内'],
  ['corridor_first', '#1a0e0e', '回廊'],
  ['corridor_deep', '#0e0808', '回廊深处'],
  ['mine_1999', '#2a2210', '1999年矿洞'],
  ['mine_1999_discovery', '#282010', '磷矿发现'],
  ['mine_1999_expansion', '#1e1810', '扩大开采'],
  ['mine_1999_collapse', '#1a0a0a', '矿难坍塌'],
  ['village_1999_evacuation', '#1a1a10', '强制转移'],
  ['hospital_corridor', '#1a1c1e', '精神病院'],
  ['zhou_mu_house', '#1e1c16', '周暮的屋'],
  ['su_hong_house', '#22201a', '苏红的家'],
  ['dormitory_ruins', '#1a1816', '矿工宿舍'],
  ['zhou_yao_corner', '#14120e', '周遥的角落'],
  ['well_moonlight', '#0a0e14', '井边·月夜'],
  ['city_night', '#14161a', '城市·夜'],
  ['city_street', '#1a1c1e', '城市街道'],
  ['city_rain', '#101214', '城市·雨'],
  ['village_gate', '#1c2820', '渊井村口'],
  ['innkeeper', '#2a2820', '旅馆'],
];

const charas = {
  lin_wan: { color: '#6b5b4a', poses: ['default','serious','shocked','sad','determined','fear'], label: '林晚' },
  zhou_mu: { color: '#4a5a4a', poses: ['default','warning','gentle','grim'], label: '周暮' },
  su_hong: { color: '#8a6a4a', poses: ['default','warm','sad','confused','frightened','shocked'], label: '苏红' },
  chen_mo: { color: '#4a5a6a', poses: ['default','stern','guilty','protective','angry'], label: '陈默' },
  zhou_yao: { color: '#5a7a5a', poses: ['default','curious','hopeful','scared','tired','sad'], label: '周遥' },
  fang_yuan: { color: '#7a6a5a', poses: ['default','nervous','resolute','ashamed'], label: '方远' },
  lin_su: { color: '#8a8070', poses: ['default','gentle','despair','relieved'], label: '林素' },
  han_feng: { color: '#6a4a4a', poses: ['default','calm','threatening','cold'], label: '韩锋' },
  narrator: { color: '#555', poses: ['default'], label: '旁白' },
};

const cgs = [
  ['cg_1999_collapse', '#1a0a0a', 'CG: 1999矿难'],
  ['cg_zhou_yao_room', '#14120e', 'CG: 周遥的角落'],
  ['cg_han_confrontation', '#1a1010', 'CG: 对峙'],
  ['cg_mother_letter', '#1a1810', 'CG: 母亲的信'],
  ['cg_rescue', '#1a2a1a', 'CG: 救援'],
  ['cg_silence', '#0a0a0a', 'CG: 沉默'],
  ['cg_paper_memory', '#1a1a10', 'CG: 纸上记忆'],
];

fs.mkdirSync(bgDir, { recursive: true });
fs.mkdirSync(cgDir, { recursive: true });

bgs.forEach(([name, color, label]) => {
  fs.writeFileSync(path.join(bgDir, `${name}.svg`), makeBgSvg(name, color, label));
});

Object.entries(charas).forEach(([id, { color, poses, label }]) => {
  const dir = path.join(charaDir, id);
  fs.mkdirSync(dir, { recursive: true });
  poses.forEach(pose => {
    fs.writeFileSync(path.join(dir, `${pose}.svg`), makeCharaSvg(id, color, `${label}·${pose}`));
  });
});

cgs.forEach(([name, color, label]) => {
  fs.writeFileSync(path.join(cgDir, `${name}.svg`), makeBgSvg(name, color, label));
});

console.log('Placeholders generated!');
