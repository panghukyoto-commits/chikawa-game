const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const ASSETS = {
  bunny: "assets/characters/bunny-run-cutout.png",
  bear: "assets/characters/bear-umbrella-cutout.png",
  cat: "assets/characters/cat-cheer-cutout.png",
  dumpling: "assets/characters/dumpling-cutout.png",
  bunnyRun: "assets/characters/bunny-run-cutout.png",
  bearRun: "assets/characters/bear-umbrella-cutout.png",
  catRun: "assets/characters/cat-cheer-cutout.png",
  arena: "assets/ai-dessert-lab.png",
  normalJelly: "assets/enemies/normal-jelly-cutout.png",
  normalCrumb: "assets/enemies/normal-crumb-cutout.png",
  eliteCharger: "assets/enemies/elite-charger-cutout.png",
  eliteSplitter: "assets/enemies/elite-splitter-cutout.png",
  bossCake: "assets/enemies/boss-cake-cutout.png",
  bossPudding: "assets/enemies/boss-pudding-cutout.png",
  materialCrystal: "assets/godot-replacements/imported/items/material_ui.webp",
  itemHealth: "assets/godot-replacements/imported/ui/medikit_icon.webp",
  itemDamage: "assets/godot-replacements/imported/ui/injection_icon.webp",
  itemAttackSpeed: "assets/godot-replacements/imported/ui/coffee_icon.webp",
  itemSpeed: "assets/godot-replacements/imported/ui/jetpack_icon.webp",
  itemArmor: "assets/godot-replacements/imported/ui/metal_plate_icon.webp",
  itemMagnet: "assets/godot-replacements/imported/ui/metal_detector_icon.webp",
  itemCrit: "assets/godot-replacements/imported/ui/scope_icon.webp",
  itemRegen: "assets/godot-replacements/imported/ui/plant_icon.webp",
  itemEconomy: "assets/godot-replacements/imported/ui/material_bag_icon.webp",
  itemLuck: "assets/godot-replacements/imported/ui/lucky_coin_icon.webp",
  itemPiggyBank: "assets/items/piggy-bank.png",
  itemRisk: "assets/godot-replacements/imported/ui/poisonous_tonic_icon.webp",
  itemAllround: "assets/godot-replacements/imported/ui/anvil_icon.webp",
  menuBgm: "assets/audio/menu-bgm.mp3",
  importedSplash: "assets/godot-replacements/imported/maps/splash_art_brotato.webp",
  importedMistBack: "assets/godot-replacements/imported/maps/splash_art_mist_back.webp",
  importedMistMid: "assets/godot-replacements/imported/maps/splash_art_mist_mid.webp",
  importedMistFront: "assets/godot-replacements/imported/maps/splash_art_mist_front.webp",
  importedEnemyJelly: "assets/godot-replacements/imported/enemies/alien_baby.webp",
  importedEnemyCrumb: "assets/godot-replacements/imported/enemies/alien_worm.webp",
  importedEnemyCharger: "assets/godot-replacements/imported/enemies/alien_tongue.webp",
  importedEnemySplitter: "assets/godot-replacements/imported/enemies/alien_magic.webp",
  importedEnemySpitter: "assets/godot-replacements/imported/enemies/alien_eyes.webp",
  importedEnemyBulwark: "assets/godot-replacements/imported/enemies/cyclops_worm.webp",
  importedEnemyMedic: "assets/godot-replacements/imported/enemies/gentle_alien.webp",
  importedEnemyBoss: "assets/godot-replacements/imported/enemies/pillar_enemy.webp",
  importedTileA: "assets/godot-replacements/imported/maps/tiles_1.webp",
  importedTileB: "assets/godot-replacements/imported/maps/tiles_2.webp",
  importedTileC: "assets/godot-replacements/imported/maps/tiles_3.webp",
  importedTile1: "assets/godot-replacements/imported/maps/tiles_1.webp",
  importedTile2: "assets/godot-replacements/imported/maps/tiles_2.webp",
  importedTile3: "assets/godot-replacements/imported/maps/tiles_3.webp",
  importedTile4: "assets/godot-replacements/imported/maps/tiles_4.webp",
  importedTile5: "assets/godot-replacements/imported/maps/tiles_5.webp",
  importedTile6: "assets/godot-replacements/imported/maps/tiles_6.webp",
  importedShopBg: "assets/godot-replacements/imported/maps/shop_background.webp",
  importedItemBox: "assets/godot-replacements/imported/items/item_box.webp",
  importedLegendBox: "assets/godot-replacements/imported/items/legendary_item_box.webp",
  importedMaterialShard: "assets/godot-replacements/imported/items/material_0005.webp",
  importedBullet: "assets/godot-replacements/imported/effects/bullet_enemy.webp",
  importedBulletLong: "assets/godot-replacements/imported/effects/bullet_enemy_long.webp",
  importedBulletLaser: "assets/godot-replacements/imported/effects/bullet_laser_0000.webp",
  importedBulletFlame: "assets/godot-replacements/imported/effects/bullet_flame_0003.webp",
  importedBulletBolt: "assets/godot-replacements/imported/effects/bullet_taser_0000.webp",
  importedBulletArrow: "assets/godot-replacements/imported/effects/crossbow_projectile.webp",
  sfxButton: "assets/godot-replacements/imported/audio/button_press.wav",
  sfxFocus: "assets/godot-replacements/imported/audio/button_focus.wav",
  sfxBuy: "assets/godot-replacements/imported/audio/buy.wav",
  sfxPickup: "assets/godot-replacements/imported/audio/item_box_pickup.wav",
  sfxCoin: "assets/godot-replacements/imported/audio/coin_bag_ring_gemstone_item_01.wav",
  sfxHit: "assets/godot-replacements/imported/audio/bullet_impact_body_flesh_05.wav",
  sfxGun: "assets/godot-replacements/imported/audio/gun_pistol_shot_01.wav",
  sfxSmg: "assets/godot-replacements/imported/audio/gun_submachine_auto_shot_01.wav",
};

const GODOT_ASSET_OVERRIDES = window.GODOT_ASSET_OVERRIDES || {};
const RAW_APK_GAME_DATA = window.RAW_APK_GAME_DATA || { weapons: [], enemies: [], waves: [] };
Object.assign(ASSETS, GODOT_ASSET_OVERRIDES.assets || {});
Object.assign(ASSETS, {
  arena: "assets/ai-dessert-lab.png",
  normalJelly: "assets/enemies/normal-jelly-cutout.png",
  normalCrumb: "assets/enemies/normal-crumb-cutout.png",
  eliteCharger: "assets/enemies/elite-charger-cutout.png",
  eliteSplitter: "assets/enemies/elite-splitter-cutout.png",
  bossCake: "assets/enemies/boss-cake-cutout.png",
  bossPudding: "assets/enemies/boss-pudding-cutout.png",
});

const images = {};
for (const [key, src] of Object.entries(ASSETS)) {
  if (/\.(mp3|ogg|wav)(\?|$)/i.test(src)) continue;
  images[key] = new Image();
  images[key].src = src;
}

const itemIconByTag = [
  { tag: "生命", image: ASSETS.itemHealth },
  { tag: "生存", image: ASSETS.itemHealth },
  { tag: "攻击", image: ASSETS.itemDamage },
  { tag: "伤害", image: ASSETS.itemDamage },
  { tag: "近战", image: ASSETS.itemDamage },
  { tag: "远程", image: ASSETS.itemDamage },
  { tag: "元素", image: ASSETS.itemDamage },
  { tag: "工程", image: ASSETS.itemDamage },
  { tag: "攻速", image: ASSETS.itemAttackSpeed },
  { tag: "速度", image: ASSETS.itemSpeed },
  { tag: "护甲", image: ASSETS.itemArmor },
  { tag: "拾取", image: ASSETS.itemMagnet },
  { tag: "暴击", image: ASSETS.itemCrit },
  { tag: "回复", image: ASSETS.itemRegen },
  { tag: "经济", image: ASSETS.itemEconomy },
  { tag: "幸运", image: ASSETS.itemLuck },
  { tag: "风险", image: ASSETS.itemRisk },
  { tag: "全能", image: ASSETS.itemAllround },
  { tag: "成长", image: ASSETS.itemAllround },
];

const chars = [
  {
    id: "bunny",
    name: "乌萨奇",
    role: "除草证",
    img: "bunny",
    playImg: "bunnyRun",
    desc: "除草证持有者。适合近战、原始和爆炸流，时间拖得越久越会进入状态。",
    stats: { hp: 7, speed: 3, dmg: 2, fireRate: 2, armor: 2, regen: 0, crit: 1, luck: 2, magnet: 2 },
    buffs: ["三级除草证：每关存活每 5 秒，本关攻击 +10%", "原始/爆炸武器更容易成型"],
    debuffs: ["进入下一关后攻击层数清零", "远程精准属性一般，前期需要拉扯"],
    starterWeapons: ["fist", "stick", "club", "cactusClub", "stone", "spear", "hatchet"],
    passive: (g) => {
      g.player.coinBonus += 0.12;
    },
  },
  {
    id: "bear",
    name: "吉伊",
    role: "伞鼠型",
    img: "bear",
    playImg: "bearRun",
    desc: "谨慎的小老鼠。适合护甲、工程、工具和吸血路线，靠伞挡危险。",
    stats: { hp: 7, speed: 5, dmg: 1, fireRate: 2, armor: 2, regen: 0, crit: 1, luck: 4, magnet: 3 },
    buffs: ["雨伞格挡：每 8 秒抵消下一次碰撞伤害", "工程/护甲武器收益更稳定", "幸运 4，商店和掉落更稳定"],
    debuffs: ["生命 7，不能连续吃伤害", "基础攻击 1，输出依赖构筑"],
    starterWeapons: ["stone", "brick", "spikedShield", "screwdriver", "wrench", "scissors", "hammer"],
    passive: (g) => {
      g.player.luck += 0.02;
    },
  },
  {
    id: "cat",
    name: "蓝结小猫",
    role: "灵巧型",
    img: "cat",
    playImg: "catRun",
    desc: "应援型爆发角色。适合刀刃、投掷和高暴击武器，收割越多节奏越快。",
    stats: { hp: 7, speed: 6, dmg: 2, fireRate: 4, armor: 0, regen: 0, crit: 5, luck: 1, magnet: 2 },
    buffs: ["应援热潮：每击败 10 个怪，攻速 +35%、暴击 +8%，持续 4 秒", "刀刃/投掷武器爆发更强"],
    debuffs: ["生命 7 且护甲薄，被围住很危险", "没有击杀时只有基础身板"],
    starterWeapons: ["knife", "scissors", "throwingKnife", "shuriken", "katana", "bloodDagger", "crossbow"],
    passive: () => {},
  },
  {
    id: "dumpling",
    name: "星糖团子",
    role: "原创 AI",
    img: "dumpling",
    playImg: "dumpling",
    desc: "收纳型原创角色。适合远程、元素和控制流，越会捡材料越舒服。",
    stats: { hp: 7, speed: 4, dmg: 2, fireRate: 3, armor: 1, regen: 0, crit: 2, luck: 3, magnet: 5 },
    buffs: ["星糖收纳：本关每拾取 6 材料，拾取范围 +12 并恢复 1 生命", "远程/元素武器选择更丰富"],
    debuffs: ["进入下一关后收纳层数清零", "护甲和近战能力不突出"],
    starterWeapons: ["pistol", "smg", "rifle", "slingshot", "taser", "flute", "iceShard"],
    passive: (g) => {
      g.player.magnet += 35;
    },
  },
];

const weaponInfo = {};

function bw(name, image, category, tags, damage, baseCd, critMult, critRate, range, knockback, special, template, extra = {}) {
  const colors = {
    原始: "#8e8580",
    徒手: "#d8dce3",
    刀刃: "#55606f",
    钝器: "#9b8b70",
    枪械: "#50a7ff",
    投掷: "#7b8cff",
    元素: "#ff873d",
    爆炸: "#ff725c",
    工程: "#b58a5c",
  };
  return {
    name,
    image,
    category,
    tags,
    damage,
    baseCd,
    critRate,
    critMult,
    range,
    knockback,
    price: Math.max(14, Math.round(12 + damage * 1.25 + range / 24 + baseCd * 6)),
    max: 6,
    color: colors[category] || "#50a7ff",
    special,
    template,
    ...extra,
  };
}

const brotatoWeaponInfo = {
  fist: bw("拳头", "assets/godot-replacements/imported/weapons/thunder_sword_icon.webp", "徒手", ["近战", "徒手"], 8, 0.76, 1.5, 0.01, 150, 15, "高击退，暴击倍率较低。", "melee", { scaling: { melee: 1 }, arc: 0.92 }),
  stick: bw("树枝", "assets/godot-replacements/imported/weapons/bat_icon.webp", "原始", ["近战", "原始"], 8, 1.25, 2, 0.03, 175, 0, "每多持 1 根树枝，基础伤害提高。", "melee", { scaling: { melee: 1 }, perSameDamage: 4 }),
  club: bw("短木棍", "assets/godot-replacements/imported/weapons/bat_icon.webp", "原始", ["近战", "经验"], 10, 1.42, 2, 0.03, 180, 3, "交替戳刺/横扫，经验获取 +2%。", "melee", { scaling: { melee: 0.5, level: 0.75 }, arc: 0.95 }),
  cactusClub: bw("仙人掌棒", "assets/godot-replacements/imported/weapons/flamethrower_icon.webp", "原始", ["近战", "弹片"], 10, 1.66, 2, 0.03, 200, 8, "命中分裂 3 发弹丸，造成 50% 伤害。", "melee", { scaling: { melee: 0.8 }, onHitShards: 3 }),
  stone: bw("石头", "assets/godot-replacements/imported/weapons/rock_icon.webp", "原始", ["近战", "护甲"], 30, 1.39, 1.5, 0.03, 150, 5, "+1 护甲，+2 最大生命，低概率击碎掉落材料。", "melee", { scaling: { melee: 0.5, armor: 0.5 }, armorBonus: 1, hpBonus: 2 }),
  spear: bw("长矛", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "原始", ["近战", "长柄"], 15, 1.34, 2, 0.03, 350, 0, "直线戳刺，近战顶尖射程。", "melee", { scaling: { melee: 1 }, arc: 0.36 }),
  hatchet: bw("手斧", "assets/godot-replacements/imported/weapons/thunder_sword_icon.webp", "原始", ["近战", "快速"], 14, 0.68, 2, 0.03, 160, 5, "高攻速原始近战，横扫攻击。", "melee", { scaling: { melee: 1 } }),
  ghostAxe: bw("幽魂斧", "assets/godot-replacements/imported/weapons/thunder_sword_icon.webp", "原始", ["近战", "成长"], 12, 1.74, 2, 0.03, 200, 2, "每波内每击杀 20 名敌人，伤害成长。", "melee", { scaling: { melee: 1 }, killDamageGrowth: 20 }),
  knife: bw("小刀", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "刀刃", ["近战", "暴击"], 6, 0.85, 2.5, 0.2, 150, 2, "最高基础暴击率，暴击倍率极高。", "melee", { scaling: { melee: 1 }, arc: 0.82 }),
  scissors: bw("剪刀", "assets/godot-replacements/imported/weapons/circular_saw_icon.webp", "刀刃", ["近战", "吸血"], 5, 1.01, 2, 0.1, 150, 2, "40% 生命窃取，近战吸血核心。", "melee", { scaling: { melee: 0.8 }, lifesteal: 0.4 }),
  chopper: bw("菜刀", "assets/godot-replacements/imported/weapons/bat_icon.webp", "刀刃", ["近战", "生命"], 6, 0.99, 2, 0.1, 135, 2, "消耗品回血增强，生命上限加成伤害。", "melee", { scaling: { melee: 0.5, maxHp: 0.15 } }),
  circularSaw: bw("圆锯", "assets/godot-replacements/imported/weapons/circular_saw_icon.webp", "刀刃", ["近战", "吸血"], 10, 0.72, 2, 0.05, 175, 0, "45% 生命窃取，持续贴脸输出。", "melee", { scaling: { melee: 1 }, lifesteal: 0.45 }),
  saber: bw("军刀", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "刀刃", ["近战"], 12, 1.05, 2, 0.05, 180, 3, "均衡型通用刀刃武器。", "melee", { scaling: { melee: 1 } }),
  sword: bw("长剑", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "刀刃", ["近战", "范围"], 18, 1.2, 2, 0.03, 200, 5, "大范围横扫攻击。", "melee", { scaling: { melee: 1 }, arc: 1.45 }),
  katana: bw("武士刀", "assets/godot-replacements/imported/weapons/thunder_sword_icon.webp", "刀刃", ["近战", "暴击"], 16, 0.9, 2, 0.08, 190, 3, "高攻速高暴击，拔刀流核心。", "melee", { scaling: { melee: 1 } }),
  bloodDagger: bw("血匕首", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "刀刃", ["近战", "暴击", "经济"], 8, 0.8, 2, 0.15, 140, 1, "暴击击杀有概率掉落材料。", "melee", { scaling: { melee: 0.8 }, critMoney: true }),
  hammer: bw("锤子", "assets/godot-replacements/imported/weapons/hammer_icon.webp", "钝器", ["近战", "击退"], 20, 1.5, 2, 0.03, 180, 30, "高额击退，强制拉开敌人距离。", "melee", { scaling: { melee: 1 }, arc: 1.15 }),
  warhammer: bw("战锤", "assets/godot-replacements/imported/weapons/plasma_sledgehammer_icon.webp", "钝器", ["近战", "工程"], 35, 2, 2, 0.03, 200, 40, "攻击时重置炮台冷却。", "melee", { scaling: { melee: 1 }, resetTurrets: true }),
  spikedShield: bw("刺盾", "assets/godot-replacements/imported/weapons/spiky_shield_icon.webp", "钝器", ["近战", "护甲"], 10, 1.16, 2, 0.03, 170, 0, "提供护甲，持续减速周围敌人。", "melee", { scaling: { melee: 1 }, armorBonus: 2, slowAura: true }),
  brick: bw("砖头", "assets/godot-replacements/imported/weapons/rock_icon.webp", "钝器", ["近战", "护甲"], 30, 1.39, 1.5, 0.03, 150, 5, "+1 护甲，+2 最大生命，低概率掉落 10 材料。", "melee", { scaling: { melee: 0.5, armor: 0.5 }, armorBonus: 1, hpBonus: 2 }),
  anchor: bw("船锚", "assets/godot-replacements/imported/weapons/spiky_shield_icon.webp", "钝器", ["近战", "护甲", "DLC"], 45, 1.92, 1.5, 0.03, 175, 10, "重型海军武器，高护甲加成。", "melee", { scaling: { melee: 1, armor: 0.65 } }),
  pistol: bw("手枪", "assets/godot-replacements/imported/weapons/medical_gun_icon.webp", "枪械", ["远程", "枪械"], 12, 1.2, 2, 0.05, 400, 15, "穿透 1 个敌人，穿透伤害减半。", "projectile", { scaling: { ranged: 1 }, speed: 580, pierce: 2 }),
  smg: bw("冲锋枪", "assets/godot-replacements/imported/weapons/smg_icon.webp", "枪械", ["远程", "枪械", "快速"], 3, 0.17, 2, 0.03, 260, 3, "最快攻速，高频输出，但初始射程较短。", "projectile", { scaling: { ranged: 0.5 }, speed: 660, rangeGrowth: 22 }),
  rifle: bw("步枪", "assets/godot-replacements/imported/weapons/laser_gun_icon.webp", "枪械", ["远程", "枪械"], 18, 1.1, 2, 0.05, 600, 10, "均衡型通用远程枪械。", "projectile", { scaling: { ranged: 1 }, speed: 720 }),
  revolver: bw("左轮", "assets/godot-replacements/imported/weapons/medical_gun_icon.webp", "枪械", ["远程", "枪械", "爆发"], 25, 1.2, 2, 0.08, 500, 12, "每 6 发有一发强力弹。", "projectile", { scaling: { ranged: 1 }, speed: 650, everyNth: { n: 6, damage: 1.85 } }),
  sniperRifle: bw("狙击枪", "assets/godot-replacements/imported/weapons/laser_gun_icon.webp", "枪械", ["远程", "暴击"], 50, 2.5, 3, 0.2, 1000, 20, "超远射程，单发爆发天花板。", "projectile", { scaling: { ranged: 1 }, speed: 980, pierce: 2 }),
  doubleBarrelShotgun: bw("双管霰弹枪", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "枪械", ["远程", "散射"], 7, 1.5, 2, 0.03, 250, 12, "6 发扇形散射，贴脸满伤极高。", "projectile", { scaling: { ranged: 0.6 }, speed: 560, pellets: 6, spread: 0.7 }),
  shotgun: bw("霰弹枪", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "枪械", ["远程", "散射"], 6, 1.3, 2, 0.03, 220, 10, "8 发弹片，更近射程。", "projectile", { scaling: { ranged: 0.65 }, speed: 540, pellets: 8, spread: 0.82 }),
  gatling: bw("加特林", "assets/godot-replacements/imported/weapons/smg_icon.webp", "枪械", ["远程", "快速"], 4, 0.12, 2, 0.03, 500, 2, "每 100 发触发长冷却，持续扫射。", "projectile", { scaling: { ranged: 0.6 }, speed: 720, overheatEvery: 100 }),
  slingshot: bw("弹弓", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "投掷", ["远程", "弹射"], 10, 1.22, 2, 0.03, 300, 5, "弹射 1 次，弹射伤害不衰减。", "projectile", { scaling: { ranged: 0.8 }, speed: 520, bounce: 1 }),
  crossbow: bw("弩", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "投掷", ["远程", "暴击"], 10, 1.4, 2, 0.08, 600, 8, "暴击时可穿透多个敌人。", "projectile", { scaling: { ranged: 0.9 }, speed: 760, pierce: 1 }),
  arbalest: bw("十字弩", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "投掷", ["远程", "暴击"], 22, 1.13, 2.5, 0.1, 700, 10, "暴击穿透次数更多，精准流核心。", "projectile", { scaling: { ranged: 1 }, speed: 820, pierce: 2 }),
  javelin: bw("标枪", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "投掷", ["近战", "投掷"], 14, 1.2, 2, 0.05, 500, 5, "每 5 发必暴击，可穿透敌人。", "projectile", { scaling: { melee: 1 }, speed: 700, pierce: 2, everyNthCrit: 5 }),
  throwingKnife: bw("飞刀", "assets/godot-replacements/imported/weapons/dagger_icon.webp", "投掷", ["近战", "快速"], 4, 0.6, 2, 0.1, 350, 1, "高攻速投掷，可弹射。", "projectile", { scaling: { melee: 0.8 }, speed: 680, bounce: 1 }),
  shuriken: bw("手里剑", "assets/godot-replacements/imported/weapons/thunder_sword_icon.webp", "投掷", ["近战", "穿透"], 5, 0.8, 2, 0.08, 300, 0, "穿透 3 个敌人，伤害逐次递减。", "projectile", { scaling: { melee: 0.7 }, speed: 680, pierce: 4 }),
  boomerang: bw("回旋镖", "assets/godot-replacements/imported/weapons/circular_saw_icon.webp", "投掷", ["近战", "回旋"], 8, 1.1, 2, 0.03, 400, 2, "飞出后返回，往返均可造成伤害。", "projectile", { scaling: { melee: 0.9 }, speed: 520, pierce: 2, wave: true }),
  potatoThrower: bw("土豆投掷器", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "投掷", ["远程", "弹射"], 12, 1.3, 2, 0.03, 300, 5, "子弹弹跳 1 次，伤害不衰减。", "projectile", { scaling: { ranged: 0.7 }, speed: 520, bounce: 1 }),
  harpoonGun: bw("鱼叉枪", "assets/godot-replacements/imported/weapons/medical_gun_icon.webp", "投掷", ["远程", "近战", "DLC"], 18, 1.3, 2, 0.03, 550, -5, "减速敌人，负击退会拉扯敌人。", "projectile", { scaling: { ranged: 0.9, melee: 0.3 }, speed: 700, slow: true }),
  taser: bw("电击枪", "assets/godot-replacements/imported/weapons/laser_gun_icon.webp", "元素", ["元素", "连锁"], 6, 0.95, 2, 0.03, 200, 0, "命中连锁电击，附带减速和恐惧。", "projectile", { scaling: { elemental: 0.8 }, speed: 580, chain: 2, slow: true }),
  flamethrower: bw("火焰喷射器", "assets/godot-replacements/imported/weapons/flamethrower_icon.webp", "元素", ["元素", "燃烧"], 1, 0.05, 2, 0, 250, 1, "持续多段灼烧，群体挂燃烧。", "flame", { scaling: { elemental: 0.1 } }),
  laserGun: bw("激光枪", "assets/godot-replacements/imported/weapons/laser_gun_icon.webp", "元素", ["元素", "穿透"], 4, 0.95, 2, 0.03, 500, 0, "直线穿透所有敌人。", "projectile", { scaling: { elemental: 0.9 }, speed: 900, pierce: 99 }),
  iceShard: bw("冰锥", "assets/godot-replacements/imported/weapons/taser_icon.webp", "元素", ["元素", "暴击"], 12, 1.1, 3, 0.2, 450, 5, "穿透 1 个敌人，高暴击倍率。", "projectile", { scaling: { elemental: 1 }, speed: 640, pierce: 2, slow: true }),
  fireball: bw("火球术", "assets/godot-replacements/imported/weapons/flamethrower_icon.webp", "元素", ["元素", "爆炸", "燃烧"], 15, 1.4, 2, 0.03, 400, 3, "命中爆炸，附带范围燃烧。", "projectile", { scaling: { elemental: 1 }, speed: 520, explodeRadius: 95, burn: true }),
  flute: bw("长笛", "assets/godot-replacements/imported/weapons/taser_icon.webp", "元素", ["元素", "控制"], 8, 1.2, 2, 0.03, 350, 0, "命中低血量敌人有概率魅惑。", "projectile", { scaling: { elemental: 0.8 }, speed: 500, charm: true }),
  particleAccelerator: bw("粒子加速器", "assets/godot-replacements/imported/weapons/laser_gun_icon.webp", "元素", ["元素", "射线"], 8, 1, 2, 0.03, 600, 0, "8 段持续射线，穿透全敌。", "projectile", { scaling: { elemental: 1 }, speed: 940, pellets: 8, spread: 0.05, pierce: 99 }),
  rocketLauncher: bw("火箭筒", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "爆炸", ["远程", "爆炸"], 30, 2.2, 2, 0.03, 700, 25, "命中爆炸，大范围 AOE。", "projectile", { scaling: { ranged: 0.8, explosive: 0.8 }, speed: 520, explodeRadius: 170 }),
  grenadeLauncher: bw("榴弹发射器", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "爆炸", ["远程", "爆炸"], 20, 1.8, 2, 0.03, 500, 15, "子弹弹跳 1 次，命中爆炸。", "projectile", { scaling: { ranged: 0.7, explosive: 0.7 }, speed: 470, explodeRadius: 135, bounce: 1 }),
  nukeLauncher: bw("核弹发射器", "assets/godot-replacements/imported/weapons/rocket_launcher_icon.webp", "爆炸", ["爆炸", "重型"], 80, 3.5, 2, 0.03, 800, 50, "超大范围爆炸，清屏级伤害。", "projectile", { scaling: { explosive: 1 }, speed: 420, explodeRadius: 260 }),
  plasmaHammer: bw("等离子锤", "assets/godot-replacements/imported/weapons/plasma_sledgehammer_icon.webp", "爆炸", ["近战", "元素", "爆炸"], 25, 1.6, 2, 0.03, 180, 15, "50% 概率命中爆炸，近战元素双加成。", "melee", { scaling: { melee: 0.8, elemental: 0.8 }, explodeChance: 0.5 }),
  screwdriver: bw("螺丝刀", "assets/godot-replacements/imported/weapons/wrench_icon.webp", "工程", ["工程", "地雷"], 10, 1.3, 2, 0.03, 300, 4, "每 12 秒生成 1 颗地雷。", "mine", { scaling: { engineering: 1 }, mineRadius: 120 }),
  wrench: bw("扳手", "assets/godot-replacements/imported/weapons/wrench_icon.webp", "工程", ["工程", "炮台"], 12, 1.7, 2, 0.03, 175, 10, "命中概率生成炮台，工程流核心。", "turret", { scaling: { engineering: 0.8 } }),
  chainsaw: bw("电锯", "assets/godot-replacements/imported/weapons/circular_saw_icon.webp", "工程", ["近战", "工程", "吸血", "DLC"], 10, 0.53, 1.5, 0.03, 175, 0, "15% 生命窃取，按敌人当前血量附加伤害。", "melee", { scaling: { melee: 0.75, engineering: 0.75 }, lifesteal: 0.15, currentHpDamage: 0.02 }),
};

for (const id of Object.keys(weaponInfo)) delete weaponInfo[id];
Object.assign(weaponInfo, brotatoWeaponInfo);

for (const [id, image] of Object.entries(GODOT_ASSET_OVERRIDES.weapons || {})) {
  if (weaponInfo[id]) weaponInfo[id].image = image;
}

applyRawApkWeaponData();

function addWeaponTags(id, tags) {
  const weapon = weaponInfo[id];
  if (!weapon) return;
  weapon.tags = [...new Set([...(weapon.tags || []), ...tags])];
}

function applyRawApkWeaponData() {
  for (const raw of RAW_APK_GAME_DATA.weapons || []) {
    if (!raw?.id) continue;
    const existing = weaponInfo[raw.id];
    const merged = {
      ...(existing || {}),
      ...raw,
      name: raw.name || existing?.name || raw.id,
      image: raw.image || existing?.image || ASSETS.itemDamage,
      category: raw.category || existing?.category || "武器",
      tags: [...new Set([...(existing?.tags || []), ...(raw.tags || [])])],
      damage: raw.damage ?? existing?.damage ?? 1,
      baseCd: raw.baseCd ?? existing?.baseCd ?? 1,
      critRate: raw.critRate ?? existing?.critRate ?? 0.03,
      critMult: raw.critMult ?? existing?.critMult ?? 2,
      range: raw.range ?? existing?.range ?? 220,
      knockback: raw.knockback ?? existing?.knockback ?? 0,
      price: raw.price ?? existing?.price ?? 20,
      max: raw.max ?? existing?.max ?? 6,
      color: raw.color || existing?.color || "#50a7ff",
      special: raw.special || existing?.special || "APK 原始武器",
      template: raw.template || existing?.template || "projectile",
      scaling: raw.scaling && Object.keys(raw.scaling).length ? raw.scaling : existing?.scaling || {},
      rawSource: "apk",
    };
    if (raw.pellets && raw.pellets > 1) merged.pellets = raw.pellets;
    if (raw.spread) merged.spread = raw.spread;
    if (raw.speed) merged.speed = raw.speed;
    if (raw.pierce) merged.pierce = raw.pierce;
    if (raw.bounce) merged.bounce = raw.bounce;
    if (raw.lifesteal) merged.lifesteal = raw.lifesteal;
    if (raw.tierStats) merged.tierStats = raw.tierStats;
    if (raw.priceTiers) merged.priceTiers = raw.priceTiers;
    weaponInfo[raw.id] = merged;
  }
}

[
  "knife", "bloodDagger", "throwingKnife", "crossbow", "arbalest", "javelin", "sniperRifle", "iceShard",
].forEach((id) => addWeaponTags(id, ["精准"]));
[
  "fist", "stick", "club", "cactusClub", "stone", "spear", "hatchet", "ghostAxe", "slingshot", "potatoThrower", "torch",
].forEach((id) => addWeaponTags(id, ["原始"]));
[
  "scissors", "chopper", "circularSaw",
].forEach((id) => addWeaponTags(id, ["医疗"]));
[
  "club", "sword", "spikedShield", "spear", "hammer", "warhammer",
].forEach((id) => addWeaponTags(id, ["中世纪"]));

Object.assign(weaponInfo.stick, {
  tierStats: {
    damage: [8, 8, 12, 20],
    cooldown: [1.25, 1.19, 1.1, 1.04],
    perSameDamage: [4, 6, 8, 10],
  },
  priceTiers: [10, 22, 45, 91],
});

applyRawApkWeaponData();

function weaponCutoutPath(src) {
  const clean = String(src || "").split("?")[0];
  if (clean.includes("/weapon-cutouts/")) return clean;
  if (clean.includes("assets/godot-replacements/imported/weapons/") || clean.includes("assets/weapons/")) {
    const file = clean.split("/").pop() || "";
    const stem = file.replace(/\.[^.]+$/, "");
    return `assets/weapon-cutouts/${stem}.png`;
  }
  return clean;
}

const WEAPON_ICON_VERSION = "20260708-weapon-cutouts";
for (const weapon of Object.values(weaponInfo)) {
  weapon.image = `${weaponCutoutPath(weapon.image)}?v=${WEAPON_ICON_VERSION}`;
}

const weaponSprites = {};
for (const [id, weapon] of Object.entries(weaponInfo)) {
  weaponSprites[id] = new Image();
  weaponSprites[id].src = weapon.image;
}

const WEAPON_SLOT_LIMIT = 6;
const advancedWeaponTypes = new Set(["sniperRifle", "gatling", "rocketLauncher", "grenadeLauncher", "nukeLauncher", "particleAccelerator", "plasmaHammer", "anchor", "chainsaw"]);
const weaponTiers = [
  { name: "普通", rarity: "common", color: "#f7f7f3", damage: 1, price: 1, cooldown: 1, suffix: "I" },
  { name: "精良", rarity: "uncommon", color: "#46c76f", damage: 1, price: 2, cooldown: 1, suffix: "II" },
  { name: "史诗", rarity: "epic", color: "#b16cff", damage: 1, price: 4, cooldown: 1, suffix: "III" },
  { name: "传说", rarity: "legendary", color: "#ff4f61", damage: 1, price: 8, cooldown: 1, suffix: "IV" },
];

const attributeTiers = {
  common: { name: "普通", color: "#f7f7f3" },
  uncommon: { name: "精良", color: "#46c76f" },
  epic: { name: "史诗", color: "#b16cff" },
  legendary: { name: "传说", color: "#ff4f61" },
};

const attributeRewardDefs = [
  { id: "maxHp", name: "最大生命值", tags: ["生命"], values: { common: 3, uncommon: 6, epic: 9, legendary: 12 }, apply: (g, v) => { g.player.maxHp += v; healPlayer(g, v); } },
  { id: "regen", name: "生命再生", tags: ["回复"], values: { common: 1, uncommon: 2, epic: 3, legendary: 5 }, apply: (g, v) => { g.player.regen += v; } },
  { id: "armor", name: "护甲", tags: ["护甲"], values: { common: 1, uncommon: 2, epic: 3, legendary: 4 }, apply: (g, v) => addArmor(g, v) },
  { id: "attack", name: "攻击", tags: ["攻击"], values: { common: 1, uncommon: 2, epic: 3, legendary: 4 }, apply: (g, v) => { g.player.attack += v; } },
  { id: "meleeDamage", name: "近战伤害", tags: ["近战"], values: { common: 1, uncommon: 2, epic: 3, legendary: 4 }, apply: (g, v) => { g.player.meleeDamage += v; } },
  { id: "rangedDamage", name: "远程伤害", tags: ["远程"], values: { common: 1, uncommon: 2, epic: 3, legendary: 4 }, apply: (g, v) => { g.player.rangedDamage += v; } },
  { id: "elementalDamage", name: "元素伤害", tags: ["元素"], values: { common: 1, uncommon: 2, epic: 3, legendary: 4 }, apply: (g, v) => { g.player.elementalDamage += v; } },
  { id: "engineeringDamage", name: "工程伤害", tags: ["工程"], values: { common: 1, uncommon: 2, epic: 3, legendary: 4 }, apply: (g, v) => { g.player.engineeringDamage += v; } },
  { id: "pickup", name: "收获", tags: ["拾取"], values: { common: 5, uncommon: 10, epic: 15, legendary: 20 }, apply: (g, v) => { g.player.magnet += v; } },
  { id: "luck", name: "幸运", tags: ["幸运"], values: { common: 3, uncommon: 6, epic: 9, legendary: 12 }, apply: (g, v) => { g.player.luck += v / 100; } },
  { id: "range", name: "范围", tags: ["范围"], values: { common: 4, uncommon: 8, epic: 12, legendary: 16 }, apply: (g, v) => { g.player.rangeBonus += v; } },
  { id: "knockback", name: "击退", tags: ["击退"], values: { common: 2, uncommon: 4, epic: 6, legendary: 8 }, apply: (g, v) => { g.player.knockbackBonus += v; } },
];

const itemPool = [
  { id: "cream_heart", name: "奶油护心", rarity: "common", tags: ["生命", "回复"], icon: "+", desc: "最大生命 +22，并恢复 18 生命。", effect: (g) => { g.player.maxHp += 22; healPlayer(g, 18); } },
  { id: "double_frosting", name: "双倍糖霜", rarity: "common", tags: ["伤害"], icon: "x", desc: "所有伤害 +14%。", effect: (g) => (g.player.dmg *= 1.14) },
  { id: "turbo_mixer", name: "高速搅拌器", rarity: "common", tags: ["攻速"], icon: "↻", desc: "攻击频率 +13%。", effect: (g) => (g.player.fireRate *= 1.13) },
  { id: "mint_step", name: "薄荷滑步", rarity: "common", tags: ["速度"], icon: "→", desc: "移动速度 +30。", effect: (g) => { g.player.speed += 30; } },
  { id: "cookie_shell", name: "饼干甲壳", rarity: "common", tags: ["护甲"], icon: "■", desc: "护甲 +3。", effect: (g) => addArmor(g, 3) },
  { id: "sugar_magnet", name: "星糖磁铁", rarity: "common", tags: ["拾取"], icon: "◎", desc: "拾取范围 +70。", effect: (g) => (g.player.magnet += 70) },
  { id: "caramel_crit", name: "焦糖暴击", rarity: "common", tags: ["暴击"], icon: "!", desc: "暴击率 +9%，暴击伤害 +18%。", effect: (g) => { g.player.crit += 0.09; g.player.critPower += 0.18; } },
  { id: "hot_milk", name: "热牛奶回复", rarity: "common", tags: ["回复"], icon: "+", desc: "每 5 秒恢复量 +4。", effect: (g) => (g.player.regen += 4) },
  { id: "pocket_coin", name: "水晶零钱包", rarity: "common", tags: ["经济"], icon: "$", desc: "立即获得 12 本局材料。", effect: (g) => { g.sugar += 12; pulseText(g, g.player.x, g.player.y - 80, "材料 +12", "#40c7a7"); } },
  { id: "piggy_bank", name: "猪猪存钱罐", rarity: "rare", tags: ["经济"], icon: "$", desc: "波次结束时，按当前材料存入额外材料。可叠加。", image: ASSETS.itemPiggyBank, effect: () => {} },
  { id: "small_bandage", name: "草莓创可贴", rarity: "common", tags: ["回复"], icon: "+", desc: "立即恢复 35% 已损生命。", effect: (g) => healPlayer(g, (g.player.maxHp - g.player.hp) * 0.35) },
  { id: "hard_sprinkle", name: "硬糖彩针", rarity: "common", tags: ["伤害", "护甲"], icon: "^", desc: "伤害 +8%，护甲 +1。", effect: (g) => { g.player.dmg *= 1.08; addArmor(g, 1); } },
  { id: "soft_marshmallow", name: "软棉花糖", rarity: "common", tags: ["生命", "速度"], icon: "□", desc: "最大生命 +34，但速度 -10。", effect: (g) => { g.player.maxHp += 34; healPlayer(g, 34); g.player.speed = Math.max(120, g.player.speed - 10); } },
  { id: "pistol_kit", name: "手枪组件", rarity: "uncommon", tags: ["武器", "远程"], weapon: "pistol", desc: "获得或强化手枪。", effect: (g) => addWeapon(g, "pistol") },
  { id: "smg_kit", name: "冲锋枪组件", rarity: "uncommon", tags: ["武器", "远程", "快速"], weapon: "smg", desc: "获得或强化冲锋枪。", effect: (g) => addWeapon(g, "smg") },
  { id: "knife_kit", name: "小刀组件", rarity: "uncommon", tags: ["武器", "近战", "暴击"], weapon: "knife", desc: "获得或强化小刀。", effect: (g) => addWeapon(g, "knife") },
  { id: "spear_kit", name: "长矛组件", rarity: "uncommon", tags: ["武器", "近战", "范围"], weapon: "spear", desc: "获得或强化长矛。", effect: (g) => addWeapon(g, "spear") },
  { id: "screwdriver_kit", name: "螺丝刀组件", rarity: "uncommon", tags: ["武器", "工程"], weapon: "screwdriver", desc: "获得或强化螺丝刀。", effect: (g) => addWeapon(g, "screwdriver") },
  { id: "taser_kit", name: "电击枪组件", rarity: "uncommon", tags: ["武器", "元素", "控制"], weapon: "taser", desc: "获得或强化电击枪。", effect: (g) => addWeapon(g, "taser") },
  { id: "espresso_shot", name: "浓缩咖啡", rarity: "uncommon", tags: ["攻速", "速度"], icon: "»", desc: "攻速 +10%，速度 +18。", effect: (g) => { g.player.fireRate *= 1.1; g.player.speed += 18; } },
  { id: "wafer_boots", name: "威化跑鞋", rarity: "uncommon", tags: ["速度"], icon: "↠", desc: "速度 +48。", effect: (g) => { g.player.speed += 48; } },
  { id: "blueberry_scope", name: "蓝莓瞄具", rarity: "uncommon", tags: ["暴击", "远程"], icon: "⌾", desc: "暴击率 +12%。", effect: (g) => (g.player.crit += 0.12) },
  { id: "honey_glaze", name: "蜂蜜糖衣", rarity: "uncommon", tags: ["护甲", "回复"], icon: "◒", desc: "护甲 +2，立即恢复 20 生命。", effect: (g) => { addArmor(g, 2); healPlayer(g, 20); } },
  { id: "lucky_straw", name: "幸运吸管", rarity: "uncommon", tags: ["幸运", "经济"], icon: "?", desc: "幸运 +8%，本局材料 +6。", effect: (g) => { g.player.luck += 0.08; g.sugar += 6; } },
  { id: "tiny_crown", name: "迷你糖冠", rarity: "uncommon", tags: ["全能"], icon: "♢", desc: "生命 +12，伤害 +6%，攻速 +6%。", effect: (g) => { g.player.maxHp += 12; healPlayer(g, 12); g.player.dmg *= 1.06; g.player.fireRate *= 1.06; } },
  { id: "glass_beaker", name: "玻璃烧杯", rarity: "uncommon", tags: ["伤害", "风险"], icon: "△", desc: "伤害 +20%，最大生命 -10。", effect: (g) => { g.player.dmg *= 1.2; g.player.maxHp = Math.max(30, g.player.maxHp - 10); g.player.hp = Math.min(g.player.hp, g.player.maxHp); } },
  { id: "cotton_cloud", name: "棉花糖云", rarity: "uncommon", tags: ["闪避", "速度"], icon: "~", desc: "速度 +24，受伤后无敌时间更稳。", effect: (g) => { g.player.speed += 24; g.player.invuln = Math.max(g.player.invuln, 0.45); } },
  { id: "syrup_engine", name: "糖浆引擎", rarity: "rare", tags: ["攻速", "伤害"], icon: "*", desc: "攻速 +18%，伤害 +10%。", effect: (g) => { g.player.fireRate *= 1.18; g.player.dmg *= 1.1; } },
  { id: "birthday_plate", name: "生日餐盘", rarity: "rare", tags: ["生命", "护甲"], icon: "⬡", desc: "最大生命 +45，护甲 +2。", effect: (g) => { g.player.maxHp += 45; healPlayer(g, 45); addArmor(g, 2); } },
  { id: "peppermint_core", name: "薄荷核心", rarity: "rare", tags: ["速度", "伤害"], icon: "◆", desc: "速度 +35，伤害 +12%。", effect: (g) => { g.player.speed += 35; g.player.dmg *= 1.12; } },
  { id: "golden_sprinkle", name: "金色彩针", rarity: "rare", tags: ["幸运", "暴击"], icon: "✦", desc: "幸运 +15%，暴击率 +6%。", effect: (g) => { g.player.luck += 0.15; g.player.crit += 0.06; } },
  { id: "giant_magnet", name: "巨型磁铁", rarity: "rare", tags: ["拾取", "经济"], icon: "◎", desc: "拾取范围 +130，本局材料 +8。", effect: (g) => { g.player.magnet += 130; g.sugar += 8; } },
  { id: "crystal_armor", name: "水晶铠甲", rarity: "rare", tags: ["护甲"], icon: "▣", desc: "护甲 +6，速度 -8。", effect: (g) => { addArmor(g, 6); g.player.speed = Math.max(130, g.player.speed - 8); } },
  { id: "jam_heart", name: "果酱心脏", rarity: "rare", tags: ["生命", "回复"], icon: "♥", desc: "最大生命 +28，回复量 +3。", effect: (g) => { g.player.maxHp += 28; healPlayer(g, 28); g.player.regen += 3; } },
  { id: "cocoa_rage", name: "可可怒火", rarity: "rare", tags: ["伤害", "风险"], icon: "!", desc: "伤害 +28%，护甲 -2。", effect: (g) => { g.player.dmg *= 1.28; g.player.armor = Math.max(0, g.player.armor - 2); } },
  { id: "blade_fan", name: "刀刃扇叶", rarity: "rare", tags: ["近战", "武器"], weapon: "katana", desc: "强化武士刀，并额外攻速 +8%。", effect: (g) => { addWeapon(g, "katana"); g.player.fireRate *= 1.08; } },
  { id: "grenade_pack", name: "榴弹组件包", rarity: "rare", tags: ["爆炸", "武器"], weapon: "grenadeLauncher", desc: "强化榴弹发射器，并额外伤害 +8%。", effect: (g) => { addWeapon(g, "grenadeLauncher"); g.player.dmg *= 1.08; } },
  { id: "warm_blanket", name: "烤棉被", rarity: "rare", tags: ["回复", "护甲"], icon: "▤", desc: "回复量 +1，护甲 +1。", effect: (g) => { g.player.regen += 1; addArmor(g, 1); } },
  { id: "star_coupon", name: "星星优惠券", rarity: "rare", tags: ["经济"], icon: "$", desc: "立即获得 28 本局材料。", effect: (g) => { g.sugar += 28; pulseText(g, g.player.x, g.player.y - 80, "材料 +28", "#40c7a7"); } },
  { id: "soda_burst", name: "汽水爆珠", rarity: "rare", tags: ["速度"], icon: "↯", desc: "速度 +34，受伤后的短暂无敌略长。", effect: (g) => { g.player.speed += 34; g.player.invuln = Math.max(g.player.invuln, 0.22); } },
  { id: "monster_manual", name: "怪物手册", rarity: "rare", tags: ["成长"], icon: "≡", desc: "当前房间每有 1 个剩余敌人，伤害 +2%。", effect: (g) => (g.player.dmg *= 1 + g.enemies.length * 0.02) },
  { id: "boss_sticker", name: "Boss 贴纸", rarity: "epic", tags: ["伤害", "Boss"], icon: "★", desc: "伤害 +18%，暴击伤害 +35%。", effect: (g) => { g.player.dmg *= 1.18; g.player.critPower += 0.35; } },
  { id: "moon_cake", name: "月亮蛋糕", rarity: "epic", tags: ["生命", "攻速"], icon: "◐", desc: "最大生命 +60，攻速 +10%。", effect: (g) => { g.player.maxHp += 60; healPlayer(g, 60); g.player.fireRate *= 1.1; } },
  { id: "storm_sugar", name: "风暴砂糖", rarity: "epic", tags: ["攻速", "暴击"], icon: "※", desc: "攻速 +24%，暴击率 +10%。", effect: (g) => { g.player.fireRate *= 1.24; g.player.crit += 0.1; } },
  { id: "royal_pudding", name: "皇家布丁", rarity: "epic", tags: ["全能"], icon: "♛", desc: "生命 +30，伤害 +12%，幸运 +10%。", effect: (g) => { g.player.maxHp += 30; healPlayer(g, 30); g.player.dmg *= 1.12; g.player.luck += 0.1; } },
  { id: "laser_core", name: "激光核心", rarity: "epic", tags: ["武器", "元素"], weapon: "laserGun", desc: "强化激光枪两次。", effect: (g) => { addWeapon(g, "laserGun"); addWeapon(g, "laserGun"); } },
  { id: "black_blade", name: "黑刃磨石", rarity: "epic", tags: ["近战", "暴击"], weapon: "bloodDagger", desc: "强化血匕首，暴击率 +8%。", effect: (g) => { addWeapon(g, "bloodDagger"); g.player.crit += 0.08; } },
  { id: "mine_factory", name: "地雷工厂", rarity: "epic", tags: ["爆炸", "工程", "武器"], weapon: "screwdriver", desc: "强化螺丝刀两次，但速度 -12。", effect: (g) => { addWeapon(g, "screwdriver"); addWeapon(g, "screwdriver"); g.player.speed = Math.max(130, g.player.speed - 12); } },
  { id: "angel_cup", name: "天使纸杯", rarity: "epic", tags: ["生存", "回复"], icon: "✚", desc: "立即回满生命，回复量 +2。", effect: (g) => { healPlayer(g, g.player.maxHp); g.player.regen += 2; } },
  { id: "glass_cannon_cake", name: "玻璃炮蛋糕", rarity: "epic", tags: ["伤害", "风险"], icon: "△", desc: "伤害 +45%，最大生命 -25。", effect: (g) => { g.player.dmg *= 1.45; g.player.maxHp = Math.max(35, g.player.maxHp - 25); g.player.hp = Math.min(g.player.hp, g.player.maxHp); } },
  { id: "rainbow_contract", name: "彩虹契约", rarity: "legendary", tags: ["全能"], icon: "∞", desc: "伤害、攻速、速度、生命全面提升。", effect: (g) => { g.player.dmg *= 1.18; g.player.fireRate *= 1.18; g.player.speed += 28; g.player.maxHp += 36; healPlayer(g, 36); } },
  { id: "infinite_boba", name: "无限珍珠", rarity: "legendary", tags: ["经济", "拾取"], icon: "●", desc: "拾取范围 +220，本局材料 +40。", effect: (g) => { g.player.magnet += 220; g.sugar += 40; } },
  { id: "meteor_candle", name: "流星蜡烛", rarity: "legendary", tags: ["暴击", "伤害"], icon: "✹", desc: "暴击率 +18%，暴击伤害 +60%。", effect: (g) => { g.player.crit += 0.18; g.player.critPower += 0.6; } },
  { id: "six_weapon_feast", name: "六系武器宴", rarity: "legendary", tags: ["武器"], icon: "✦", desc: "随机强化 3 把不同武器。", effect: (g) => shuffle(["pistol", "smg", "knife", "spear", "taser", "screwdriver", "rocketLauncher", "katana"]).slice(0, 3).forEach((w) => addWeapon(g, w)) },
  { id: "final_recipe", name: "终极配方", rarity: "legendary", tags: ["成长", "全能"], icon: "★", desc: "等级 +2，最大生命 +25，伤害 +10%。", effect: (g) => { g.level += 2; g.player.maxHp += 25; healPlayer(g, 25); g.player.dmg *= 1.1; } },
];

const importedItemFlavor = {
  cream_heart: { name: "急救包", image: ASSETS.itemHealth },
  double_frosting: { name: "力量注射器", image: ASSETS.itemDamage },
  turbo_mixer: { name: "攻速齿轮", image: ASSETS.itemAttackSpeed },
  mint_step: { name: "轻量鞋", image: ASSETS.itemSpeed },
  cookie_shell: { name: "金属板", image: ASSETS.itemArmor },
  sugar_magnet: { name: "拾取磁铁", image: ASSETS.itemMagnet },
  caramel_crit: { name: "瞄准镜", image: ASSETS.itemCrit },
  hot_milk: { name: "再生药剂", image: ASSETS.itemRegen },
  pocket_coin: { name: "材料袋", image: ASSETS.importedMaterialShard },
  hard_sprinkle: { name: "磨刀石", image: ASSETS.importedItemBox },
  soft_marshmallow: { name: "护身垫甲", image: ASSETS.itemArmor },
  espresso_shot: { name: "咖啡因芯片", image: ASSETS.itemAttackSpeed },
  wafer_boots: { name: "疾跑靴", image: ASSETS.itemSpeed },
  blueberry_scope: { name: "精准镜片", image: ASSETS.itemCrit },
  honey_glaze: { name: "蜂蜜护甲", image: ASSETS.itemArmor },
  lucky_straw: { name: "幸运硬币", image: ASSETS.itemLuck },
  tiny_crown: { name: "全能徽章", image: ASSETS.importedItemBox },
  glass_beaker: { name: "危险药瓶", image: ASSETS.itemRisk },
  cotton_cloud: { name: "轻盈披风", image: ASSETS.itemSpeed },
  syrup_engine: { name: "小型引擎", image: ASSETS.itemAttackSpeed },
  birthday_plate: { name: "生命装甲", image: ASSETS.itemHealth },
  peppermint_core: { name: "速度核心", image: ASSETS.itemSpeed },
  golden_sprinkle: { name: "幸运草", image: ASSETS.itemLuck },
  giant_magnet: { name: "大型磁铁", image: ASSETS.itemMagnet },
  crystal_armor: { name: "合金胸甲", image: ASSETS.itemArmor },
  jam_heart: { name: "再生心脏", image: ASSETS.itemRegen },
  cocoa_rage: { name: "狂暴药剂", image: ASSETS.itemDamage },
  warm_blanket: { name: "保温护具", image: ASSETS.itemArmor },
  star_coupon: { name: "商店优惠券", image: ASSETS.importedMaterialShard },
  soda_burst: { name: "推进器", image: ASSETS.itemSpeed },
  monster_manual: { name: "怪物图鉴", image: ASSETS.importedItemBox },
  boss_sticker: { name: "首领战术贴", image: ASSETS.importedLegendBox },
  moon_cake: { name: "生命蛋糕", image: ASSETS.itemHealth },
  storm_sugar: { name: "风暴核心", image: ASSETS.itemAttackSpeed },
  royal_pudding: { name: "全能补给箱", image: ASSETS.importedLegendBox },
  angel_cup: { name: "医疗站蓝图", image: ASSETS.itemRegen },
  glass_cannon_cake: { name: "玻璃大炮模块", image: ASSETS.itemRisk },
  rainbow_contract: { name: "传说契约箱", image: ASSETS.importedLegendBox },
  infinite_boba: { name: "巨型材料包", image: ASSETS.importedMaterialShard },
  meteor_candle: { name: "陨星瞄具", image: ASSETS.itemCrit },
  six_weapon_feast: { name: "武器补给箱", image: ASSETS.importedLegendBox },
  final_recipe: { name: "铁砧终端", image: ASSETS.importedLegendBox },
};

for (const item of itemPool) Object.assign(item, importedItemFlavor[item.id] || {});

itemPool.push(
  ...Object.entries(weaponInfo)
    .filter(([id]) => !itemPool.some((item) => item.weapon === id))
    .map(([id, weapon]) => ({
      id: `weapon_${id}`,
      name: weapon.name,
      rarity: weaponRarity(weapon),
      tags: ["武器", weapon.category, ...weapon.tags.slice(0, 1)],
      weapon: id,
      desc: `获得或强化${weapon.name}。${weapon.special}`,
      effect: (g) => addWeapon(g, id),
    })),
);

const META_KEY = "sweetBreakoutMeta";
const SETTINGS_KEY = "sweetBreakoutSettings";
const CANVAS_MODE_KEY = "sweetBreakoutCanvasMode";
const defaultMeta = {
  currency: 0,
  upgrades: { hp: 0, damage: 0, armor: 0, magnet: 0 },
  dangerUnlocks: [],
};

const defaultSettings = {
  difficulty: "2",
  shake: true,
  damageText: true,
  motion: true,
  miniMap: true,
  music: true,
  sfx: true,
  musicVolume: 0.42,
  sfxVolume: 0.58,
};

const difficultyInfo = {
  1: { name: "难度 1", enemyHp: 1, enemyDmg: 1, material: 1, eliteWindows: [], bossCount: 1, bossHp: 1, unlock: "公牛" },
  2: { name: "难度 2", enemyHp: 1, enemyDmg: 1, material: 1, eliteWindows: [[11, 12]], bossCount: 1, bossHp: 1, unlock: "士兵" },
  3: { name: "难度 3", enemyHp: 1.12, enemyDmg: 1.12, material: 1, eliteWindows: [[11, 12]], bossCount: 1, bossHp: 1, unlock: "受虐狂" },
  4: { name: "难度 4", enemyHp: 1.26, enemyDmg: 1.26, material: 1, eliteWindows: [[11, 12], [14, 15], [17, 18]], bossCount: 1, bossHp: 1, unlock: "骑士" },
  5: { name: "难度 5", enemyHp: 1.4, enemyDmg: 1.4, material: 1, eliteWindows: [[11, 12], [14, 15], [17, 18]], bossCount: 2, bossHp: 0.75, unlock: "恶魔" },
};

const metaUpgrades = [
  { id: "hp", name: "生命配方", desc: "每级生命 +1", cost: (lv) => 18 + lv * 16, max: 8 },
  { id: "damage", name: "精准火力", desc: "每级攻击 +0.3", cost: (lv) => 22 + lv * 18, max: 8 },
  { id: "armor", name: "护甲训练", desc: "每 2 级护甲 +1", cost: (lv) => 16 + lv * 14, max: 8 },
  { id: "magnet", name: "水晶磁吸", desc: "每级拾取 +1", cost: (lv) => 14 + lv * 12, max: 8 },
];

const gameModes = {
  timed: { id: "timed", name: "限时模式", totalRooms: 20, firstWave: 20, extraTime: 1, maxWave: 60, endless: false },
  endless: { id: "endless", name: "无尽模式", totalRooms: 36, firstWave: 20, extraTime: 4, endless: true },
};

const removeBlockingObstacles = true;

const enemyTypes = {
  jelly: {
    name: "草莓果冻",
    rank: "normal",
    element: "软体",
    weak: ["刀刃", "爆炸", "燃烧"],
    resist: ["钝器"],
    armor: 0,
    img: "normalJelly",
    r: 24,
    hp: 4,
    speed: 66,
    dmg: 0.75,
    color: "#ff8ead",
    xp: 2,
    coin: 1,
  },
  crumb: {
    name: "可可饼干碎",
    rank: "normal",
    element: "硬壳",
    weak: ["钝器", "爆炸", "工程"],
    resist: ["枪械", "投掷"],
    armor: 1,
    img: "normalCrumb",
    r: 23,
    hp: 5,
    speed: 58,
    dmg: 0.9,
    color: "#8a5a35",
    xp: 3,
    coin: 1,
  },
  charger: {
    name: "蓝莓冲锋手",
    rank: "elite",
    element: "冲锋",
    weak: ["远程", "控制", "减速"],
    resist: ["近战", "徒手"],
    armor: 2,
    img: "eliteCharger",
    r: 32,
    hp: 12,
    speed: 102,
    dmg: 1.35,
    color: "#50a7ff",
    xp: 7,
    coin: 3,
  },
  splitter: {
    name: "薄荷分裂怪",
    rank: "elite",
    element: "分裂",
    weak: ["爆炸", "元素", "射线"],
    resist: ["吸血", "快速"],
    armor: 1,
    img: "eliteSplitter",
    r: 34,
    hp: 13,
    speed: 66,
    dmg: 1.25,
    color: "#40c7a7",
    xp: 8,
    coin: 3,
  },
  spitter: {
    name: "糖刺射手",
    rank: "normal",
    element: "远程",
    weak: ["快速", "投掷", "穿透"],
    resist: ["爆炸"],
    armor: 0,
    behavior: "shooter",
    img: "normalJelly",
    r: 22,
    hp: 5,
    speed: 50,
    dmg: 0.8,
    color: "#b16cff",
    xp: 3,
    coin: 1,
    attackRange: 460,
    attackCd: 2.15,
    projectileSpeed: 360,
  },
  bulwark: {
    name: "威化盾兽",
    rank: "normal",
    element: "重甲",
    weak: ["钝器", "爆炸", "护甲"],
    resist: ["快速", "枪械"],
    armor: 3,
    behavior: "tank",
    img: "normalCrumb",
    r: 31,
    hp: 9,
    speed: 42,
    dmg: 1.1,
    color: "#8f7558",
    xp: 5,
    coin: 2,
  },
  medicElite: {
    name: "糖浆祭司",
    rank: "elite",
    element: "支援",
    weak: ["精准", "远程", "爆炸"],
    resist: ["元素", "燃烧"],
    armor: 1,
    behavior: "support",
    img: "eliteSplitter",
    r: 32,
    hp: 15,
    speed: 56,
    dmg: 1.1,
    color: "#46c76f",
    xp: 9,
    coin: 4,
    healRange: 230,
    attackRange: 390,
    attackCd: 2.8,
    projectileSpeed: 320,
  },
  cakeBoss: {
    name: "生日蛋糕暴君",
    rank: "boss",
    element: "厚甲",
    weak: ["爆炸", "护甲", "重型"],
    resist: ["快速", "枪械"],
    armor: 4,
    img: "bossCake",
    r: 72,
    hp: 120,
    speed: 50,
    dmg: 2.35,
    color: "#ff4f61",
    xp: 22,
    coin: 14,
  },
  puddingBoss: {
    name: "布丁实验守卫",
    rank: "boss",
    element: "实验",
    weak: ["元素", "工程", "穿透"],
    resist: ["投掷", "燃烧"],
    armor: 3,
    img: "bossPudding",
    r: 76,
    hp: 135,
    speed: 46,
    dmg: 2.55,
    color: "#ff9d55",
    xp: 24,
    coin: 16,
  },
};

applyRawApkEnemyData();
const rawEnemyPools = buildRawEnemyPools();

function applyRawApkEnemyData() {
  for (const raw of RAW_APK_GAME_DATA.enemies || []) {
    if (!raw?.id) continue;
    enemyTypes[raw.id] = {
      name: raw.name || raw.id,
      rank: raw.rank || "normal",
      element: "APK",
      weak: [],
      resist: [],
      armor: raw.armor || 0,
      img: raw.img || "importedEnemyJelly",
      r: raw.r || 24,
      hp: Math.max(2, raw.hp || 5),
      hpGrowth: raw.hpGrowth || 0,
      speed: raw.speed || 70,
      speedRandomization: raw.speedRandomization || 0,
      dmg: raw.dmg || 1,
      dmgGrowth: raw.dmgGrowth || 0,
      color: raw.color || "#ff8ead",
      xp: raw.xp || 1,
      coin: raw.coin || 1,
      knockbackResist: raw.knockbackResist || 0,
      behavior: raw.behavior || "chase",
      rawSource: "apk",
      attackRange: raw.behavior === "shooter" ? 430 : 0,
      attackCd: raw.behavior === "shooter" ? 2.1 : 0,
      projectileSpeed: raw.behavior === "shooter" ? 340 : 0,
    };
  }
}

function buildRawEnemyPools() {
  return { normal: [], elite: [], shooter: [] };
}

function rawEnemyFromPool(pool, fallback) {
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : fallback;
}

const DIRS = {
  N: { dx: 0, dy: -1, opposite: "S" },
  E: { dx: 1, dy: 0, opposite: "W" },
  S: { dx: 0, dy: 1, opposite: "N" },
  W: { dx: -1, dy: 0, opposite: "E" },
};

const bigMapBlueprints = [
  {
    id: "dessert-lab",
    name: "甜点实验区",
    desc: "均衡路线，普通房和精英房交替出现。",
    length: 8,
    start: "sugar-square",
    boss: "candle-stage",
    stages: [
      ["sugar-square", "cookie-cross", "pudding-lab"],
      ["mint-lane", "caramel-corners", "sprinkle-storage"],
      ["donut-ring", "boba-vats", "wafer-bridge"],
    ],
  },
  {
    id: "mint-corridor",
    name: "薄荷回廊",
    desc: "狭长地形更多，走位压力更高。",
    length: 8,
    start: "mint-lane",
    boss: "candle-stage",
    stages: [
      ["mint-lane", "wafer-bridge", "cookie-cross"],
      ["pudding-lab", "boba-vats", "sprinkle-storage"],
      ["donut-ring", "caramel-corners", "wafer-bridge"],
    ],
  },
  {
    id: "caramel-warehouse",
    name: "焦糖仓库",
    desc: "障碍物更多，适合环绕和爆炸武器发挥。",
    length: 8,
    start: "sprinkle-storage",
    boss: "candle-stage",
    stages: [
      ["sprinkle-storage", "caramel-corners", "sugar-square"],
      ["boba-vats", "cookie-cross", "pudding-lab"],
      ["donut-ring", "wafer-bridge", "caramel-corners"],
    ],
  },
];

const roomTemplates = [
  {
    id: "sugar-square",
    name: "糖霜广场",
    exits: ["N", "E", "S", "W"],
    obstacles: [
      { type: "rect", x: 0.22, y: 0.2, w: 0.12, h: 0.08 },
      { type: "rect", x: 0.66, y: 0.72, w: 0.12, h: 0.08 },
      { type: "circle", x: 0.5, y: 0.25, r: 0.05 },
    ],
    spawns: [{ x: 0.22, y: 0.68 }, { x: 0.78, y: 0.32 }, { x: 0.72, y: 0.72 }, { x: 0.28, y: 0.28 }],
  },
  {
    id: "cookie-cross",
    name: "曲奇十字路",
    exits: ["N", "S", "E"],
    obstacles: [
      { type: "rect", x: 0.44, y: 0.18, w: 0.12, h: 0.2 },
      { type: "rect", x: 0.44, y: 0.62, w: 0.12, h: 0.2 },
      { type: "circle", x: 0.18, y: 0.5, r: 0.06 },
    ],
    spawns: [{ x: 0.18, y: 0.22 }, { x: 0.82, y: 0.5 }, { x: 0.24, y: 0.78 }, { x: 0.7, y: 0.25 }],
  },
  {
    id: "mint-lane",
    name: "薄荷长廊",
    exits: ["E", "W"],
    obstacles: [
      { type: "rect", x: 0.25, y: 0.18, w: 0.5, h: 0.07 },
      { type: "rect", x: 0.25, y: 0.75, w: 0.5, h: 0.07 },
      { type: "circle", x: 0.5, y: 0.5, r: 0.075 },
    ],
    spawns: [{ x: 0.16, y: 0.36 }, { x: 0.84, y: 0.64 }, { x: 0.5, y: 0.34 }, { x: 0.5, y: 0.66 }],
  },
  {
    id: "pudding-lab",
    name: "布丁实验室",
    exits: ["N", "E", "W"],
    obstacles: [
      { type: "rect", x: 0.16, y: 0.18, w: 0.16, h: 0.12 },
      { type: "rect", x: 0.68, y: 0.18, w: 0.16, h: 0.12 },
      { type: "rect", x: 0.42, y: 0.66, w: 0.16, h: 0.12 },
    ],
    spawns: [{ x: 0.18, y: 0.72 }, { x: 0.82, y: 0.72 }, { x: 0.5, y: 0.2 }, { x: 0.5, y: 0.5 }],
  },
  {
    id: "caramel-corners",
    name: "焦糖四角",
    exits: ["N", "S", "W"],
    obstacles: [
      { type: "circle", x: 0.22, y: 0.22, r: 0.065 },
      { type: "circle", x: 0.78, y: 0.22, r: 0.065 },
      { type: "circle", x: 0.22, y: 0.78, r: 0.065 },
      { type: "circle", x: 0.78, y: 0.78, r: 0.065 },
    ],
    spawns: [{ x: 0.5, y: 0.2 }, { x: 0.5, y: 0.8 }, { x: 0.22, y: 0.5 }, { x: 0.78, y: 0.5 }],
  },
  {
    id: "donut-ring",
    name: "甜甜圈环场",
    exits: ["N", "E", "S", "W"],
    obstacles: [
      { type: "circle", x: 0.5, y: 0.5, r: 0.13 },
      { type: "rect", x: 0.18, y: 0.46, w: 0.12, h: 0.08 },
      { type: "rect", x: 0.7, y: 0.46, w: 0.12, h: 0.08 },
    ],
    spawns: [{ x: 0.2, y: 0.25 }, { x: 0.8, y: 0.25 }, { x: 0.2, y: 0.75 }, { x: 0.8, y: 0.75 }],
  },
  {
    id: "boba-vats",
    name: "珍珠糖浆池",
    exits: ["E", "S"],
    obstacles: [
      { type: "circle", x: 0.34, y: 0.38, r: 0.09 },
      { type: "circle", x: 0.66, y: 0.62, r: 0.09 },
      { type: "rect", x: 0.43, y: 0.18, w: 0.14, h: 0.12 },
    ],
    spawns: [{ x: 0.18, y: 0.72 }, { x: 0.82, y: 0.28 }, { x: 0.5, y: 0.78 }, { x: 0.5, y: 0.42 }],
  },
  {
    id: "wafer-bridge",
    name: "威化桥",
    exits: ["N", "S"],
    obstacles: [
      { type: "rect", x: 0.16, y: 0.18, w: 0.18, h: 0.64 },
      { type: "rect", x: 0.66, y: 0.18, w: 0.18, h: 0.64 },
    ],
    spawns: [{ x: 0.5, y: 0.2 }, { x: 0.5, y: 0.8 }, { x: 0.43, y: 0.5 }, { x: 0.57, y: 0.5 }],
  },
  {
    id: "sprinkle-storage",
    name: "彩针仓库",
    exits: ["E", "W", "S"],
    obstacles: [
      { type: "rect", x: 0.2, y: 0.24, w: 0.13, h: 0.13 },
      { type: "rect", x: 0.43, y: 0.43, w: 0.14, h: 0.14 },
      { type: "rect", x: 0.68, y: 0.62, w: 0.13, h: 0.13 },
    ],
    spawns: [{ x: 0.78, y: 0.24 }, { x: 0.22, y: 0.76 }, { x: 0.7, y: 0.42 }, { x: 0.3, y: 0.58 }],
  },
  {
    id: "candle-stage",
    name: "蜡烛舞台",
    exits: ["N", "E", "S", "W"],
    boss: true,
    obstacles: [
      { type: "circle", x: 0.18, y: 0.18, r: 0.055 },
      { type: "circle", x: 0.82, y: 0.18, r: 0.055 },
      { type: "circle", x: 0.18, y: 0.82, r: 0.055 },
      { type: "circle", x: 0.82, y: 0.82, r: 0.055 },
    ],
    spawns: [{ x: 0.5, y: 0.5 }, { x: 0.26, y: 0.5 }, { x: 0.74, y: 0.5 }, { x: 0.5, y: 0.26 }, { x: 0.5, y: 0.74 }],
  },
];

bigMapBlueprints.push(
  {
    id: "apk-gridfield-study",
    name: "战术网格场",
    desc: "参考 APK 中常见的开放竞技场节奏，少障碍、远刷新、怪物从边缘推进。",
    length: 8,
    start: "open-gridfield",
    boss: "core-arena",
    stages: [
      ["open-gridfield", "split-lane", "four-gates"],
      ["spiral-yard", "crossfire-court", "hollow-square"],
      ["four-gates", "open-gridfield", "core-arena"],
    ],
  },
  {
    id: "apk-crossfire-study",
    name: "交火回路",
    desc: "更强调远程怪和怪潮切换，适合测试武器浮动瞄准和子弹表现。",
    length: 8,
    start: "crossfire-court",
    boss: "core-arena",
    stages: [
      ["crossfire-court", "split-lane", "hollow-square"],
      ["spiral-yard", "four-gates", "open-gridfield"],
      ["hollow-square", "crossfire-court", "core-arena"],
    ],
  },
);

roomTemplates.push(
  {
    id: "open-gridfield",
    name: "开阔网格场",
    exits: ["N", "E", "S", "W"],
    obstacles: [
      { type: "circle", x: 0.25, y: 0.25, r: 0.035 },
      { type: "circle", x: 0.75, y: 0.25, r: 0.035 },
      { type: "circle", x: 0.25, y: 0.75, r: 0.035 },
      { type: "circle", x: 0.75, y: 0.75, r: 0.035 },
    ],
    spawns: [{ x: 0.12, y: 0.18 }, { x: 0.88, y: 0.18 }, { x: 0.12, y: 0.82 }, { x: 0.88, y: 0.82 }, { x: 0.5, y: 0.12 }, { x: 0.5, y: 0.88 }],
  },
  {
    id: "split-lane",
    name: "分流夹道",
    exits: ["E", "W", "S"],
    obstacles: [
      { type: "rect", x: 0.3, y: 0.18, w: 0.08, h: 0.28 },
      { type: "rect", x: 0.62, y: 0.54, w: 0.08, h: 0.28 },
      { type: "circle", x: 0.5, y: 0.5, r: 0.045 },
    ],
    spawns: [{ x: 0.12, y: 0.3 }, { x: 0.88, y: 0.7 }, { x: 0.5, y: 0.16 }, { x: 0.5, y: 0.84 }],
  },
  {
    id: "crossfire-court",
    name: "交火庭院",
    exits: ["N", "E", "S", "W"],
    obstacles: [
      { type: "rect", x: 0.18, y: 0.46, w: 0.18, h: 0.08 },
      { type: "rect", x: 0.64, y: 0.46, w: 0.18, h: 0.08 },
      { type: "rect", x: 0.46, y: 0.18, w: 0.08, h: 0.18 },
      { type: "rect", x: 0.46, y: 0.64, w: 0.08, h: 0.18 },
    ],
    spawns: [{ x: 0.14, y: 0.14 }, { x: 0.86, y: 0.14 }, { x: 0.14, y: 0.86 }, { x: 0.86, y: 0.86 }],
  },
  {
    id: "hollow-square",
    name: "空心方阵",
    exits: ["N", "S", "W"],
    obstacles: [
      { type: "rect", x: 0.39, y: 0.34, w: 0.22, h: 0.07 },
      { type: "rect", x: 0.39, y: 0.59, w: 0.22, h: 0.07 },
      { type: "rect", x: 0.34, y: 0.39, w: 0.07, h: 0.22 },
      { type: "rect", x: 0.59, y: 0.39, w: 0.07, h: 0.22 },
    ],
    spawns: [{ x: 0.2, y: 0.5 }, { x: 0.8, y: 0.5 }, { x: 0.5, y: 0.2 }, { x: 0.5, y: 0.8 }],
  },
  {
    id: "spiral-yard",
    name: "螺旋小场",
    exits: ["N", "E", "W"],
    obstacles: [
      { type: "rect", x: 0.28, y: 0.26, w: 0.34, h: 0.07 },
      { type: "rect", x: 0.59, y: 0.26, w: 0.07, h: 0.32 },
      { type: "rect", x: 0.38, y: 0.58, w: 0.28, h: 0.07 },
      { type: "rect", x: 0.34, y: 0.42, w: 0.07, h: 0.23 },
    ],
    spawns: [{ x: 0.16, y: 0.16 }, { x: 0.84, y: 0.16 }, { x: 0.16, y: 0.84 }, { x: 0.84, y: 0.84 }],
  },
  {
    id: "four-gates",
    name: "四门围场",
    exits: ["N", "E", "S", "W"],
    obstacles: [
      { type: "rect", x: 0.18, y: 0.18, w: 0.14, h: 0.14 },
      { type: "rect", x: 0.68, y: 0.18, w: 0.14, h: 0.14 },
      { type: "rect", x: 0.18, y: 0.68, w: 0.14, h: 0.14 },
      { type: "rect", x: 0.68, y: 0.68, w: 0.14, h: 0.14 },
    ],
    spawns: [{ x: 0.5, y: 0.1 }, { x: 0.9, y: 0.5 }, { x: 0.5, y: 0.9 }, { x: 0.1, y: 0.5 }],
  },
  {
    id: "core-arena",
    name: "核心竞技场",
    exits: ["N", "E", "S", "W"],
    boss: true,
    obstacles: [
      { type: "circle", x: 0.5, y: 0.5, r: 0.075 },
      { type: "circle", x: 0.25, y: 0.25, r: 0.04 },
      { type: "circle", x: 0.75, y: 0.25, r: 0.04 },
      { type: "circle", x: 0.25, y: 0.75, r: 0.04 },
      { type: "circle", x: 0.75, y: 0.75, r: 0.04 },
    ],
    spawns: [{ x: 0.5, y: 0.5 }, { x: 0.18, y: 0.18 }, { x: 0.82, y: 0.18 }, { x: 0.18, y: 0.82 }, { x: 0.82, y: 0.82 }],
  },
);


let selected = chars[0];
let selectedWeapon = "pistol";
let selectedMode = "timed";
let selectedDifficulty = "2";
let setupStep = "character";
let characterDetailOpen = false;
let last = performance.now();
let game = null;
let paused = false;
let meta = loadMeta();
let settings = loadSettings();
let canvasMode = loadCanvasMode();
let settingsOpenedDuringRun = false;
let settingsPreviousPauseState = false;
const audio = {
  ctx: null,
  musicGain: null,
  sfxGain: null,
  musicTimer: null,
  menuMusic: null,
  musicStep: 0,
  lastHitAt: 0,
  lastUiAt: 0,
  lastShootAt: 0,
  sampleLastAt: {},
  samples: {},
};

const keys = new Set();
const pointer = { active: false, id: null, sx: 0, sy: 0, x: 0, y: 0 };

function isMobileDevice() {
  const coarse = window.matchMedia?.("(pointer: coarse)")?.matches;
  const touch = navigator.maxTouchPoints > 0 || "ontouchstart" in window;
  const phoneUa = /Android|iPhone|iPod|Mobile|Windows Phone/i.test(navigator.userAgent || "");
  return Boolean(touch && (coarse || phoneUa));
}

function updateDeviceOrientationDataset() {
  const mobile = isMobileDevice();
  const viewport = window.visualViewport || window;
  const width = viewport.width || window.innerWidth || 1280;
  const height = viewport.height || window.innerHeight || 720;
  document.documentElement.dataset.device = mobile ? "mobile" : "desktop";
  document.documentElement.dataset.orientation = width < height ? "portrait" : "landscape";
}

function responsiveViewport() {
  updateDeviceOrientationDataset();
  const viewport = window.visualViewport || window;
  const rawW = Math.max(320, Math.floor(viewport.width || window.innerWidth || 1280));
  const rawH = Math.max(320, Math.floor(viewport.height || window.innerHeight || 720));
  return { width: rawW, height: rawH };
}

const ui = {
  menu: document.getElementById("menu"),
  hud: document.getElementById("hud"),
  setupPanel: document.getElementById("setupPanel"),
  savePanel: document.getElementById("savePanel"),
  settingsPanel: document.getElementById("settingsPanel"),
  authorPanel: document.getElementById("authorPanel"),
  sharePanel: document.getElementById("sharePanel"),
  waveSummaryPanel: document.getElementById("waveSummaryPanel"),
  levelPanel: document.getElementById("levelPanel"),
  shopPanel: document.getElementById("shopPanel"),
  continuePanel: document.getElementById("continuePanel"),
  helpPanel: document.getElementById("helpPanel"),
  gameOver: document.getElementById("gameOver"),
  characterGrid: document.getElementById("characterGrid"),
  characterDetail: document.getElementById("characterDetail"),
  starterWeaponGrid: document.getElementById("starterWeaponGrid"),
  setupKicker: document.getElementById("setupKicker"),
  setupTitle: document.getElementById("setupTitle"),
  setupCharacterStep: document.getElementById("setupCharacterStep"),
  setupLoadoutStep: document.getElementById("setupLoadoutStep"),
  setupDifficultyStep: document.getElementById("setupDifficultyStep"),
  modeChoiceGrid: document.getElementById("modeChoiceGrid"),
  difficultyGrid: document.getElementById("difficultyGrid"),
  setupModeBtn: document.getElementById("setupModeBtn"),
  setupBackBtn: document.getElementById("setupBackBtn"),
  closeSetupBtn: document.getElementById("closeSetupBtn"),
  saveSummary: document.getElementById("saveSummary"),
  loadSaveBtn: document.getElementById("loadSaveBtn"),
  settingsBtn: document.getElementById("settingsBtn"),
  hudSettingsBtn: document.getElementById("hudSettingsBtn"),
  fitCanvasBtn: document.getElementById("fitCanvasBtn"),
  shareBtn: document.getElementById("shareBtn"),
  loadSaveConfirmBtn: document.getElementById("loadSaveConfirmBtn"),
  closeSaveBtn: document.getElementById("closeSaveBtn"),
  settingDifficulty: document.getElementById("settingDifficulty"),
  settingShake: document.getElementById("settingShake"),
  settingDamageText: document.getElementById("settingDamageText"),
  settingMotion: document.getElementById("settingMotion"),
  settingMiniMap: document.getElementById("settingMiniMap"),
  settingMusic: document.getElementById("settingMusic"),
  settingSfx: document.getElementById("settingSfx"),
  settingMusicVolume: document.getElementById("settingMusicVolume"),
  settingSfxVolume: document.getElementById("settingSfxVolume"),
  saveSettingsBtn: document.getElementById("saveSettingsBtn"),
  closeSettingsBtn: document.getElementById("closeSettingsBtn"),
  contactAuthorBtn: document.getElementById("contactAuthorBtn"),
  closeAuthorBtn: document.getElementById("closeAuthorBtn"),
  shareMessage: document.getElementById("shareMessage"),
  closeShareBtn: document.getElementById("closeShareBtn"),
  waveSummaryStats: document.getElementById("waveSummaryStats"),
  waveSummaryNextBtn: document.getElementById("waveSummaryNextBtn"),
  upgradeGrid: document.getElementById("upgradeGrid"),
  rerollUpgradeBtn: document.getElementById("rerollUpgradeBtn"),
  shopGrid: document.getElementById("shopGrid"),
  shopInventory: document.getElementById("shopInventory"),
  shopWallet: document.getElementById("shopWallet"),
  shopSummary: document.getElementById("shopSummary"),
  rerollShopBtn: document.getElementById("rerollShopBtn"),
  lockShopBtn: document.getElementById("lockShopBtn"),
  buyShopBtn: document.getElementById("buyShopBtn"),
  nextWaveBtn: document.getElementById("nextWaveBtn"),
  pauseInventory: document.getElementById("pauseInventory"),
  continueEndlessBtn: document.getElementById("continueEndlessBtn"),
  finishTimedBtn: document.getElementById("finishTimedBtn"),
  hpBar: document.getElementById("hpBar"),
  hpText: document.getElementById("hpText"),
  armorText: document.getElementById("armorText"),
  xpBar: document.getElementById("xpBar"),
  waveText: document.getElementById("waveText"),
  timeText: document.getElementById("timeText"),
  killText: document.getElementById("killText"),
  coinText: document.getElementById("coinText"),
  enemyText: document.getElementById("enemyText"),
  weaponHud: document.getElementById("weaponHud"),
  materialSweep: document.getElementById("materialSweep"),
  sceneTransition: document.getElementById("sceneTransition"),
  sceneTransitionText: document.getElementById("sceneTransitionText"),
  resultTitle: document.getElementById("resultTitle"),
  resultStats: document.getElementById("resultStats"),
};

let sceneTransitionTimer = null;

function playSceneTransition(label = "", tone = "room") {
  const layer = ui.sceneTransition;
  if (!layer) return;
  window.clearTimeout(sceneTransitionTimer);
  const text = ui.sceneTransitionText;
  if (text) text.textContent = label;
  layer.className = `scene-transition tone-${tone} hidden`;
  void layer.offsetWidth;
  layer.classList.remove("hidden");
  layer.classList.add("is-playing");
  sceneTransitionTimer = window.setTimeout(() => {
    layer.classList.add("hidden");
    layer.classList.remove("is-playing");
  }, 780);
}

function boot() {
  resizeCanvasToViewport();
  selectedDifficulty = normalizeDifficultyId(settings.difficulty);
  renderCharacterCards();
  renderStarterWeapons();
  renderModeChoices();
  renderDifficultyChoices();
  renderSetupStep("character");
  renderSettingsPanel();
  updateDebugDataset();
  setupMenuMusic();
  warmSetupAssets();
  window.setTimeout(startMenuMusic, 0);
  document.addEventListener("pointerdown", startMenuMusic, { once: true });
  document.addEventListener("keydown", startMenuMusic, { once: true });
  document.getElementById("startBtn").addEventListener("click", () => {
    playUiSound("open");
    startMenuMusic();
    openSetupPanel();
  });
  ui.setupModeBtn.addEventListener("click", () => {
    playUiSound("open");
    advanceSetupStep();
  });
  ui.setupBackBtn?.addEventListener("click", () => {
    playUiSound("toggle");
    retreatSetupStep();
  });
  ui.closeSetupBtn.addEventListener("click", () => {
    playUiSound("toggle");
    ui.setupPanel.classList.add("hidden");
  });
  ui.loadSaveBtn.addEventListener("click", () => {
    renderSavePanel();
    ui.savePanel.classList.remove("hidden");
  });
  ui.closeSaveBtn.addEventListener("click", () => ui.savePanel.classList.add("hidden"));
  ui.loadSaveConfirmBtn.addEventListener("click", loadSaveFromStorage);
  ui.settingsBtn.addEventListener("click", () => openSettingsPanel(false));
  ui.hudSettingsBtn?.addEventListener("click", () => openSettingsPanel(true));
  ui.fitCanvasBtn?.addEventListener("click", toggleCanvasMode);
  ui.shareBtn?.addEventListener("click", shareGame);
  ui.closeSettingsBtn.addEventListener("click", closeSettingsPanel);
  ui.contactAuthorBtn?.addEventListener("click", () => {
    ui.authorPanel.classList.remove("hidden");
  });
  ui.closeAuthorBtn?.addEventListener("click", () => ui.authorPanel.classList.add("hidden"));
  ui.closeShareBtn?.addEventListener("click", () => ui.sharePanel.classList.add("hidden"));
  ui.saveSettingsBtn.addEventListener("click", saveSettingsFromPanel);
  document.getElementById("retryBtn").addEventListener("click", () => {
    ui.gameOver.classList.add("hidden");
    ui.menu.classList.remove("hidden");
    ui.setupPanel.classList.add("hidden");
    ui.savePanel.classList.add("hidden");
    closeSettingsPanel();
    ui.authorPanel.classList.add("hidden");
    ui.sharePanel.classList.add("hidden");
    ui.continuePanel.classList.add("hidden");
    ui.waveSummaryPanel?.classList.add("hidden");
    renderCharacterCards();
    renderStarterWeapons();
    startMenuMusic();
    playSceneTransition("回到首页", "summary");
  });
  ui.rerollShopBtn.addEventListener("click", rerollShop);
  ui.lockShopBtn.addEventListener("click", toggleShopLock);
  ui.buyShopBtn?.addEventListener("click", buySelectedShopItem);
  ui.nextWaveBtn.addEventListener("click", enterNextRoom);
  ui.rerollUpgradeBtn?.addEventListener("click", rerollUpgradeChoices);
  ui.waveSummaryNextBtn?.addEventListener("click", continueAfterWaveSummary);
  ui.continueEndlessBtn?.addEventListener("click", convertTimedRunToEndless);
  ui.finishTimedBtn?.addEventListener("click", () => endRun(true));
  document.getElementById("howBtn").addEventListener("click", () => ui.helpPanel.classList.remove("hidden"));
  document.getElementById("closeHelp").addEventListener("click", () => ui.helpPanel.classList.add("hidden"));
  document.addEventListener("click", spawnClickBurst, true);
  window.addEventListener("resize", resizeCanvasToViewport);
  window.addEventListener("orientationchange", () => {
    window.setTimeout(() => {
      resizeCanvasToViewport();
    }, 80);
  });
  addInput();
  requestAnimationFrame(loop);
}

function spawnClickBurst(event) {
  const button = event.target?.closest?.("button");
  if (!button || button.disabled) return;
  const burst = document.createElement("span");
  burst.className = "click-burst";
  burst.style.left = `${event.clientX}px`;
  burst.style.top = `${event.clientY}px`;
  document.body.appendChild(burst);
  window.setTimeout(() => burst.remove(), 420);
}

function resizeCanvasToViewport() {
  const viewport = responsiveViewport();
  const viewW = viewport.width;
  const viewH = viewport.height;
  const fit = canvasMode === "fit";
  const mobilePortrait = document.documentElement.dataset.device === "mobile" && viewH >= viewW;
  const width = fit ? mobilePortrait ? 720 : 1280 : viewW;
  const height = fit ? mobilePortrait ? 1280 : 720 : viewH;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  if (fit) {
    const scale = Math.min(viewW / width, viewH / height);
    const cssW = Math.max(1, Math.floor(width * scale));
    const cssH = Math.max(1, Math.floor(height * scale));
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    canvas.style.left = `${Math.floor((viewW - cssW) / 2)}px`;
    canvas.style.top = `${Math.floor((viewH - cssH) / 2)}px`;
  } else {
    canvas.style.width = `${viewW}px`;
    canvas.style.height = `${viewH}px`;
    canvas.style.left = "0px";
    canvas.style.top = "0px";
  }
  document.documentElement.dataset.canvasMode = canvasMode;
  updateCanvasModeButton();
  if (game?.player) {
    game.camera.x = clamp(game.player.x - canvas.width / 2, 0, Math.max(0, game.world.w - canvas.width));
    game.camera.y = clamp(game.player.y - canvas.height / 2, 0, Math.max(0, game.world.h - canvas.height));
  }
}

function loadCanvasMode() {
  if (isMobileDevice()) return "fill";
  const stored = localStorage.getItem(CANVAS_MODE_KEY);
  if (stored === "fit" || stored === "fill") return stored;
  return "fill";
}

function toggleCanvasMode() {
  canvasMode = canvasMode === "fit" ? "fill" : "fit";
  localStorage.setItem(CANVAS_MODE_KEY, canvasMode);
  resizeCanvasToViewport();
}

function updateCanvasModeButton() {
  if (!ui.fitCanvasBtn) return;
  const mobile = document.documentElement.dataset.device === "mobile";
  ui.fitCanvasBtn.textContent = canvasMode === "fit"
    ? mobile ? "画布：竖屏压缩" : "画布：压缩进屏幕"
    : "画布：铺满屏幕";
}

async function shareGame() {
  const title = "鸡卡瓦：超凡三小只";
  const text = "来试试这个萌系俯视角肉鸽小游戏，选角色、配武器、打怪潮。";
  const url = location.href;
  const isLocalPreview = /^(file:|https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(?::|\/))/i.test(url);
  if (isLocalPreview) {
    showShareMessage("现在是本地预览链接，微信好友打不开。请先上传到 Netlify 或 GitHub Pages，再打开公网 HTTPS 链接点转发。");
    return;
  }
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return;
    }
    await navigator.clipboard?.writeText(url);
    showShareMessage("公网链接已复制，可以发给微信好友。");
  } catch {
    showShareMessage("请复制浏览器地址转发");
  }
}

function showShareMessage(message) {
  if (!ui.sharePanel || !ui.shareMessage) return;
  ui.shareMessage.textContent = message;
  ui.sharePanel.classList.remove("hidden");
}

function loadMeta() {
  try {
    const stored = JSON.parse(localStorage.getItem(META_KEY) || "null");
    return {
      currency: Number(stored?.currency || 0),
      upgrades: { ...defaultMeta.upgrades, ...(stored?.upgrades || {}) },
      dangerUnlocks: Array.isArray(stored?.dangerUnlocks) ? stored.dangerUnlocks : [],
    };
  } catch {
    return JSON.parse(JSON.stringify(defaultMeta));
  }
}

function saveMeta() {
  localStorage.setItem(META_KEY, JSON.stringify(meta));
}

function loadSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    const difficulty = normalizeDifficultyId(stored?.difficulty);
    return {
      ...defaultSettings,
      ...(stored || {}),
      difficulty,
    };
  } catch {
    return { ...defaultSettings };
  }
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function currentDifficulty() {
  return difficultyInfo[normalizeDifficultyId(settings.difficulty)] || difficultyInfo[defaultSettings.difficulty];
}

function normalizeDifficultyId(value) {
  const legacy = { easy: "1", normal: "2", hard: "4", nightmare: "5" };
  const id = legacy[value] || String(value || defaultSettings.difficulty);
  return difficultyInfo[id] ? id : defaultSettings.difficulty;
}

function ensureAudio() {
  if (audio.ctx) return audio.ctx;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  audio.ctx = new AudioContext();
  audio.musicGain = audio.ctx.createGain();
  audio.sfxGain = audio.ctx.createGain();
  audio.musicGain.connect(audio.ctx.destination);
  audio.sfxGain.connect(audio.ctx.destination);
  updateAudioSettings();
  return audio.ctx;
}

function updateAudioSettings() {
  if (audio.menuMusic) {
    audio.menuMusic.volume = settings.music ? settings.musicVolume * 0.72 : 0;
    audio.menuMusic.muted = !settings.music;
  }
  if (!audio.ctx) return;
  audio.musicGain.gain.setTargetAtTime(settings.music ? settings.musicVolume * 0.28 : 0, audio.ctx.currentTime, 0.04);
  audio.sfxGain.gain.setTargetAtTime(settings.sfx ? settings.sfxVolume * 0.5 : 0, audio.ctx.currentTime, 0.02);
}

const importedSampleMap = {
  ui: "sfxButton",
  open: "sfxFocus",
  character: "sfxFocus",
  weapon: "sfxButton",
  toggle: "sfxButton",
  buy: "sfxBuy",
  pickup: "sfxPickup",
  coin: "sfxCoin",
  hit: "sfxHit",
  gun: "sfxGun",
  smg: "sfxSmg",
};

function playImportedSample(type, volume = 0.65, throttle = 0.04) {
  if (!settings.sfx) return false;
  const key = importedSampleMap[type] || importedSampleMap.ui;
  const src = ASSETS[key];
  if (!src) return false;
  const now = performance.now() / 1000;
  if (audio.sampleLastAt[type] && now - audio.sampleLastAt[type] < throttle) return true;
  audio.sampleLastAt[type] = now;
  const base = audio.samples[type] || new Audio(src);
  audio.samples[type] = base;
  const sound = base.cloneNode();
  sound.volume = clamp(settings.sfxVolume * volume, 0, 1);
  sound.play().catch(() => {});
  return true;
}

function setupMenuMusic() {
  if (audio.menuMusic) return audio.menuMusic;
  audio.menuMusic = new Audio(ASSETS.menuBgm);
  audio.menuMusic.loop = true;
  audio.menuMusic.preload = "auto";
  audio.menuMusic.volume = settings.music ? settings.musicVolume * 0.72 : 0;
  audio.menuMusic.muted = !settings.music;
  return audio.menuMusic;
}

function startMenuMusic() {
  if (!settings.music || (game && game.state === "playing")) return;
  const track = setupMenuMusic();
  if (!track.paused) return;
  track.play().catch(() => {});
}

function stopMenuMusic(reset = false) {
  if (!audio.menuMusic) return;
  audio.menuMusic.pause();
  if (reset) audio.menuMusic.currentTime = 0;
}

function startMusic() {
  if (!settings.music || audio.musicTimer) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  ctx.resume?.();
  updateAudioSettings();
  playMusicStep();
  audio.musicTimer = window.setInterval(playMusicStep, 420);
}

function stopMusic() {
  if (!audio.musicTimer) return;
  window.clearInterval(audio.musicTimer);
  audio.musicTimer = null;
}

function playMusicStep() {
  if (!settings.music || !audio.ctx || !audio.musicGain) return;
  const ctx = audio.ctx;
  const notes = [261.63, 329.63, 392, 493.88, 440, 392, 329.63, 293.66, 349.23, 440, 523.25, 392];
  const freq = notes[audio.musicStep % notes.length];
  audio.musicStep += 1;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.16, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
  osc.connect(gain);
  gain.connect(audio.musicGain);
  osc.start(now);
  osc.stop(now + 0.42);
}

function playHitSound(power = 1) {
  if (!settings.sfx) return;
  if (playImportedSample("hit", Math.min(0.9, 0.42 + power * 0.1), 0.035)) return;
  const ctx = ensureAudio();
  if (!ctx || !audio.sfxGain) return;
  ctx.resume?.();
  const now = ctx.currentTime;
  if (now - audio.lastHitAt < 0.035) return;
  audio.lastHitAt = now;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(220 + Math.min(260, power * 70), now);
  osc.frequency.exponentialRampToValueAtTime(90, now + 0.07);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
  osc.connect(gain);
  gain.connect(audio.sfxGain);
  osc.start(now);
  osc.stop(now + 0.09);
}

function playPickupSound() {
  if (!settings.sfx) return;
  if (playImportedSample("pickup", 0.58, 0.035)) return;
  const ctx = ensureAudio();
  if (!ctx || !audio.sfxGain) return;
  ctx.resume?.();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  osc.connect(gain);
  gain.connect(audio.sfxGain);
  osc.start(now);
  osc.stop(now + 0.14);
}

function playUiSound(type = "select") {
  if (!settings.sfx) return;
  if (playImportedSample(type, type === "buy" ? 0.72 : 0.46, 0.045)) return;
  const ctx = ensureAudio();
  if (!ctx || !audio.sfxGain) return;
  ctx.resume?.();
  const now = ctx.currentTime;
  if (now - audio.lastUiAt < 0.045) return;
  audio.lastUiAt = now;
  const profiles = {
    open: { a: 360, b: 540, dur: 0.12, gain: 0.055 },
    character: { a: 420, b: 640, dur: 0.11, gain: 0.06 },
    weapon: { a: 520, b: 760, dur: 0.1, gain: 0.065 },
    toggle: { a: 300, b: 460, dur: 0.09, gain: 0.045 },
  };
  const profile = profiles[type] || profiles.character;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(profile.a, now);
  osc.frequency.exponentialRampToValueAtTime(profile.b, now + profile.dur * 0.72);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(profile.gain, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + profile.dur);
  osc.connect(gain);
  gain.connect(audio.sfxGain);
  osc.start(now);
  osc.stop(now + profile.dur + 0.02);
}

function decodeAsset(src) {
  if (!src) return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  img.decode?.().catch(() => {});
}

function warmSetupAssets() {
  const run = () => {
    chars.forEach((char) => decodeAsset(ASSETS[char.img]));
    starterWeaponIds(selected).forEach((id) => decodeAsset(weaponInfo[id]?.image));
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 700 });
  else window.setTimeout(run, 80);
}

function openSetupPanel() {
  selectedDifficulty = normalizeDifficultyId(settings.difficulty);
  characterDetailOpen = false;
  renderSetupStep("character");
  warmSetupAssets();
  window.requestAnimationFrame(() => {
    ui.setupPanel.classList.remove("hidden");
    playSceneTransition("选择角色", "summary");
  });
}

function renderSavePanel() {
  ensureSelectedStarterWeapon();
  const best = Number(localStorage.getItem("sweetBreakoutBest") || 0);
  const presetWeapon = weaponInfo[selectedWeapon] || weaponInfo[starterWeaponIds(selected)[0]];
  ui.saveSummary.innerHTML = `
    <div class="save-line"><strong>累计水晶</strong><span>${crystalMarkup(meta.currency)}</span></div>
    <div class="save-line"><strong>最高评分</strong><span>${best || "暂无记录"}</span></div>
    <div class="save-line"><strong>当前预设</strong><span>${selected.name} · ${presetWeapon.name} · ${gameModes[selectedMode].name} · ${currentDifficulty().name}</span></div>
  `;
}

function loadSaveFromStorage() {
  meta = loadMeta();
  settings = loadSettings();
  selectedDifficulty = normalizeDifficultyId(settings.difficulty);
  renderCharacterCards();
  renderStarterWeapons();
  renderModeChoices();
  renderDifficultyChoices();
  renderSetupStep(setupStep);
  renderSettingsPanel();
  renderSavePanel();
  ui.savePanel.classList.add("hidden");
}

function renderSettingsPanel() {
  ui.settingDifficulty.value = normalizeDifficultyId(settings.difficulty);
  ui.settingShake.checked = settings.shake;
  ui.settingDamageText.checked = settings.damageText;
  ui.settingMotion.checked = settings.motion;
  ui.settingMiniMap.checked = settings.miniMap;
  ui.settingMusic.checked = settings.music;
  ui.settingSfx.checked = settings.sfx;
  ui.settingMusicVolume.value = Math.round(settings.musicVolume * 100);
  ui.settingSfxVolume.value = Math.round(settings.sfxVolume * 100);
}

function openSettingsPanel(fromRun = false) {
  renderSettingsPanel();
  settingsOpenedDuringRun = Boolean(fromRun && game && game.state === "playing");
  if (settingsOpenedDuringRun) {
    settingsPreviousPauseState = paused;
    paused = true;
  }
  ui.settingsPanel.classList.remove("hidden");
}

function closeSettingsPanel() {
  ui.settingsPanel.classList.add("hidden");
  if (settingsOpenedDuringRun) {
    paused = settingsPreviousPauseState;
  }
  settingsOpenedDuringRun = false;
}

function saveSettingsFromPanel() {
  settings = {
    difficulty: normalizeDifficultyId(ui.settingDifficulty.value),
    shake: ui.settingShake.checked,
    damageText: ui.settingDamageText.checked,
    motion: ui.settingMotion.checked,
    miniMap: ui.settingMiniMap.checked,
    music: ui.settingMusic.checked,
    sfx: ui.settingSfx.checked,
    musicVolume: Number(ui.settingMusicVolume.value) / 100,
    sfxVolume: Number(ui.settingSfxVolume.value) / 100,
  };
  selectedDifficulty = settings.difficulty;
  saveSettings();
  updateAudioSettings();
  if (game && game.state === "playing") {
    if (settings.music) startMusic();
    else stopMusic();
    stopMenuMusic(true);
  } else if (settings.music) {
    startMenuMusic();
  } else {
    stopMenuMusic();
  }
  closeSettingsPanel();
  updateDebugDataset();
}

function renderMetaShop() {
}

function applyMetaStats(stats) {
  return { ...stats };
}

function toRuntimeStats(stats) {
  return {
    maxHp: stats.hp,
    speed: 150 + stats.speed * 18,
    dmg: 0.76 + stats.dmg * 0.08,
    fireRate: 0.82 + stats.fireRate * 0.055,
    maxArmor: 5 + (stats.armor || 0),
    regen: stats.regen || 0,
    crit: stats.crit / 100,
    luck: stats.luck / 100,
    magnet: 68 + stats.magnet * 13,
  };
}

function roundStat(value) {
  return Math.round(value * 10) / 10;
}

function createCharacterTrait(id) {
  if (id === "bunny") return { roomTime: 0, mowerStacks: 0, nextMowerTick: 5 };
  if (id === "bear") return { umbrellaReady: true, umbrellaCooldown: 0, umbrellaHaste: 0 };
  if (id === "cat") return { cheerKills: 0, cheerTimer: 0 };
  if (id === "dumpling") return { collectProgress: 0, collectStacks: 0 };
  return {};
}

function resetCharacterRoomTrait(g) {
  g.trait = createCharacterTrait(g.char.id);
  if (g.char.id === "bunny") pulseText(g, g.player.x, g.player.y - 116, "三级除草证：重新计时", "#2b2224");
  if (g.char.id === "bear") pulseText(g, g.player.x, g.player.y - 116, "雨伞已撑开", "#50a7ff");
  if (g.char.id === "dumpling") pulseText(g, g.player.x, g.player.y - 116, "星糖收纳：本关重置", "#40c7a7");
}

function updateCharacterTrait(g, dt) {
  const t = g.trait;
  if (!t || g.roomState !== "combat") return;
  if (g.char.id === "bunny") {
    t.roomTime += dt;
    while (t.roomTime >= t.nextMowerTick) {
      t.mowerStacks += 1;
      t.nextMowerTick += 5;
      pulseText(g, g.player.x, g.player.y - 92, `除草证 +${t.mowerStacks * 10}% 攻击`, "#ff9d55");
    }
  }
  if (g.char.id === "bear") {
    t.umbrellaHaste = Math.max(0, (t.umbrellaHaste || 0) - dt);
    if (!t.umbrellaReady) {
      t.umbrellaCooldown = Math.max(0, (t.umbrellaCooldown || 0) - dt);
      if (t.umbrellaCooldown <= 0) {
        t.umbrellaReady = true;
        pulseText(g, g.player.x, g.player.y - 84, "雨伞准备好了", "#50a7ff");
      }
    }
  }
  if (g.char.id === "cat") t.cheerTimer = Math.max(0, (t.cheerTimer || 0) - dt);
}

function characterDamageMultiplier(g = game) {
  if (!g?.trait) return 1;
  if (g.char.id === "bunny") return 1 + (g.trait.mowerStacks || 0) * 0.1;
  return 1;
}

function characterFireRateMultiplier(g = game) {
  if (!g?.trait) return 1;
  if (g.char.id === "cat" && g.trait.cheerTimer > 0) return 1.35;
  return 1;
}

function characterCritBonus(g = game) {
  if (!g?.trait) return 0;
  if (g.char.id === "cat" && g.trait.cheerTimer > 0) return 0.08;
  return 0;
}

function characterSpeedMultiplier(g = game) {
  if (!g?.trait) return 1;
  if (g.char.id === "bear" && g.trait.umbrellaHaste > 0) return 1.25;
  return 1;
}

function characterMagnetBonus(g = game) {
  if (!g?.trait) return 0;
  if (g.char.id === "dumpling") return (g.trait.collectStacks || 0) * 12;
  return 0;
}

function pickBigMapBlueprint() {
  return bigMapBlueprints[Math.floor(Math.random() * bigMapBlueprints.length)];
}

function generateMap(mode = gameModes.timed, blueprint = pickBigMapBlueprint()) {
  if (blueprint?.rawSource === "apk") return generateRawApkMap(mode, blueprint);
  const length = mode.totalRooms || blueprint.length;
  const rooms = [];
  const occupied = new Set(["0,0"]);
  const startTemplate = getRoomTemplate(blueprint.start) || roomTemplates[0];
  rooms.push({ index: 0, x: 0, y: 0, template: startTemplate, entrance: null, exit: null, cleared: false });

  for (let i = 1; i < length; i++) {
    const previous = rooms[i - 1];
    const wantBoss = i === length - 1;
    const stageIndex = Math.min(blueprint.stages.length - 1, Math.floor((i - 1) / Math.ceil((length - 2) / blueprint.stages.length)));
    const pool = wantBoss ? [blueprint.boss] : blueprint.stages[stageIndex];
    const candidates = [];
    for (const exit of previous.template.exits) {
      const dir = DIRS[exit];
      const x = previous.x + dir.dx;
      const y = previous.y + dir.dy;
      if (occupied.has(`${x},${y}`)) continue;
      const entrance = dir.opposite;
      const templatePool = pool
        .map(getRoomTemplate)
        .filter(Boolean)
        .filter((template) => template.exits.includes(entrance));
      const fallbackPool = roomTemplates.filter((template) => {
        if (wantBoss && !template.boss) return false;
        if (!wantBoss && template.boss) return false;
        return template.exits.includes(entrance);
      });
      for (const template of templatePool.length ? templatePool : fallbackPool) {
        candidates.push({ x, y, entrance, prevExit: exit, template });
      }
    }

    if (!candidates.length) return generateMap(mode, pickBigMapBlueprint());
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    previous.exit = picked.prevExit;
    occupied.add(`${picked.x},${picked.y}`);
    rooms.push({
      index: i,
      x: picked.x,
      y: picked.y,
      template: picked.template,
      entrance: picked.entrance,
      exit: null,
      cleared: false,
    });
  }

  return { id: blueprint.id, name: blueprint.name, desc: blueprint.desc, rooms, currentIndex: 0, length, fixed: true };
}

function pickRawApkZone() {
  const zones = (RAW_APK_GAME_DATA.zones || []).filter((zone) => (zone.rooms || []).length);
  const zone = zones.length ? zones[Math.floor(Math.random() * zones.length)] : null;
  if (!zone) return bigMapBlueprints[Math.floor(Math.random() * bigMapBlueprints.length)];
  return { ...zone, rawSource: "apk" };
}

function generateRawApkMap(mode = gameModes.timed, zone = pickRawApkZone()) {
  const sourceRooms = (zone.rooms || []).length ? zone.rooms : [{ room: 1, wave: 1, duration: mode.firstWave, maxEnemies: 100 }];
  const length = mode.endless
    ? Math.max(mode.totalRooms || 36, sourceRooms.length)
    : (mode.totalRooms || sourceRooms.length || 20);
  const rooms = [];
  for (let i = 0; i < length; i++) {
    const wave = sourceRooms[i % sourceRooms.length];
    const coord = rawApkRoomCoord(i, zone.width || 32);
    rooms.push({
      index: i,
      x: coord.x,
      y: coord.y,
      template: rawApkRoomTemplate(zone, wave, i, i === length - 1 && !mode.endless),
      entrance: i === 0 ? null : rawApkEntrance(i),
      exit: i === length - 1 ? null : rawApkExit(i),
      cleared: false,
      rawWave: wave,
      rawZone: zone,
    });
  }
  return {
    id: `apk-${zone.rawId || zone.id}`,
    name: zone.name || `APK 区域 ${zone.id || 1}`,
    desc: `来自 APK 的 zone 数据：${zone.width || 32}x${zone.height || 24}，按 wave 生成房间。`,
    rooms,
    currentIndex: 0,
    length,
    fixed: true,
    rawSource: "apk",
    zone,
  };
}

function worldForMap(map) {
  const zone = map?.zone;
  if (map?.rawSource === "apk" && zone) {
    const zoneW = Math.max(24, Number(zone.width || 32));
    const zoneH = Math.max(18, Number(zone.height || 24));
    const ratio = clamp(zoneW / zoneH, 1.35, 1.78);
    const baseH = clamp(zoneH * 52, 1080, 1360);
    const baseW = clamp(baseH * ratio, 1760, 2320);
    return { w: Math.round(baseW), h: Math.round(baseH) };
  }
  return { w: 2200, h: 1360 };
}

function rawApkRoomTemplate(zone, wave, index, boss = false) {
  const tileKey = zone.tileKey || `importedTile${((zone.id || 1) - 1) % 6 + 1}`;
  const id = `apk-zone-${zone.id || 1}-wave-${wave.room || index + 1}`;
  const exits = index === 0 ? ["E", "S", "W", "N"] : ["E", "W", "N", "S"];
  return {
    id,
    name: `${zone.name || "APK 区域"} · 第 ${index + 1} 波`,
    exits,
    boss,
    tileKey,
    rawWave: wave,
    rawZoneId: zone.id,
    obstacles: [],
    spawns: [
      { x: 0.08, y: 0.16 }, { x: 0.92, y: 0.16 }, { x: 0.08, y: 0.84 }, { x: 0.92, y: 0.84 },
      { x: 0.5, y: 0.08 }, { x: 0.5, y: 0.92 }, { x: 0.16, y: 0.5 }, { x: 0.84, y: 0.5 },
    ],
  };
}

function rawApkRoomCoord(index, zoneWidth = 32) {
  const columns = Math.max(5, Math.min(8, Math.round(zoneWidth / 4)));
  const row = Math.floor(index / columns);
  const colInRow = index % columns;
  const col = row % 2 === 0 ? colInRow : columns - 1 - colInRow;
  return { x: col, y: row };
}

function rawApkExit(index) {
  const current = rawApkRoomCoord(index);
  const next = rawApkRoomCoord(index + 1);
  if (next.x > current.x) return "E";
  if (next.x < current.x) return "W";
  if (next.y > current.y) return "S";
  return "N";
}

function rawApkEntrance(index) {
  const previousExit = rawApkExit(index - 1);
  return DIRS[previousExit]?.opposite || "W";
}

function getRoomTemplate(id) {
  return roomTemplates.find((room) => room.id === id);
}

function currentRoom(g = game) {
  return g.map.rooms[g.map.currentIndex];
}

function roomPoint(template, point) {
  return {
    x: point.x * game.world.w,
    y: point.y * game.world.h,
  };
}

function roomObstacleToWorld(obstacle) {
  if (obstacle.type === "circle") {
    return {
      type: "circle",
      x: obstacle.x * game.world.w,
      y: obstacle.y * game.world.h,
      r: obstacle.r * Math.min(game.world.w, game.world.h),
    };
  }
  return {
    type: "rect",
    x: obstacle.x * game.world.w,
    y: obstacle.y * game.world.h,
    w: obstacle.w * game.world.w,
    h: obstacle.h * game.world.h,
  };
}

function roomObstacles(room = currentRoom()) {
  return removeBlockingObstacles ? [] : room.template.obstacles;
}

function findSafePlayerSpawn(g, room) {
  const entranceSpawns = {
    N: [{ x: 0.5, y: 0.16 }, { x: 0.42, y: 0.22 }, { x: 0.58, y: 0.22 }],
    S: [{ x: 0.5, y: 0.84 }, { x: 0.42, y: 0.78 }, { x: 0.58, y: 0.78 }],
    E: [{ x: 0.84, y: 0.5 }, { x: 0.78, y: 0.42 }, { x: 0.78, y: 0.58 }],
    W: [{ x: 0.16, y: 0.5 }, { x: 0.22, y: 0.42 }, { x: 0.22, y: 0.58 }],
  };
  const fallback = [
    { x: 0.5, y: 0.5 },
    { x: 0.5, y: 0.72 },
    { x: 0.5, y: 0.28 },
    { x: 0.28, y: 0.5 },
    { x: 0.72, y: 0.5 },
  ];
  const candidates = [...(entranceSpawns[room.entrance] || []), ...fallback];
  return candidates
    .map((point) => ({ x: point.x * g.world.w, y: point.y * g.world.h }))
    .find((point) => isPointClearForActor(point.x, point.y, g.player.r, room)) || { x: g.world.w / 2, y: g.world.h / 2 };
}

function isPointClearForActor(x, y, r, room) {
  for (const obstacle of roomObstacles(room).map(roomObstacleToWorld)) {
    if (obstacle.type === "circle") {
      if (Math.hypot(x - obstacle.x, y - obstacle.y) < r + obstacle.r + 12) return false;
    } else {
      const nearestX = clamp(x, obstacle.x, obstacle.x + obstacle.w);
      const nearestY = clamp(y, obstacle.y, obstacle.y + obstacle.h);
      if (Math.hypot(x - nearestX, y - nearestY) < r + 12) return false;
    }
  }
  return true;
}

function enterRoom(g, index) {
  g.map.currentIndex = index;
  g.room = index + 1;
  const room = currentRoom(g);
  g.roomState = "combat";
  g.waveDuration = waveDurationFor(g, index);
  g.waveTimer = g.waveDuration;
  g.encounter = encounterFor(g, index, room);
  g.enemyCap = g.encounter.cap;
  g.spawn = g.encounter.initialDelay;
  g.projectiles.length = 0;
  g.enemies.length = 0;
  g.gems.length = 0;
  g.coins.length = 0;
  g.orbitHits.clear();
  g.roomKills = 0;
  g.roomBanner = 1.5;
  const spawn = findSafePlayerSpawn(g, room);
  g.player.x = spawn.x;
  g.player.y = spawn.y;
  resetCharacterRoomTrait(g);
  spawnRoomEnemies(g, room);
  pulseText(g, g.player.x, g.player.y - 86, `${room.template.name}`, "#2b2224");
  playSceneTransition(`${g.encounter.label} · ${room.template.name}`, g.encounter.type === "boss" ? "danger" : "room");
  updateDebugDataset();
}

function spawnRoomEnemies(g, room) {
  const index = room.index + 1;
  const isBoss = g.encounter?.type === "boss";
  const spawnList = [];

  if (isBoss) {
    const bossCount = finalBossCountFor(g);
    for (let i = 0; i < bossCount; i++) {
      spawnList.push(i % 2 === 0 ? "puddingBoss" : "cakeBoss");
    }
    spawnList.push(
      rawEnemyFromPool(rawEnemyPools.normal, "jelly"),
      rawEnemyFromPool(rawEnemyPools.normal, "crumb"),
    );
  } else {
    for (let i = 0; i < initialEnemyCountFor(g, index); i++) spawnList.push(pickEnemyType(index, g.encounter));
  }

  g.roomEnemyTotal = 0;
  spawnList.forEach((type, i) => spawnEnemyInRoom(g, room, type, index, i));
}

function waveDurationFor(g, index) {
  if (currentRoom(g).template.boss && g.mode.endless) return 90 + index * 2;
  const rawDuration = currentRoom(g).rawWave?.duration;
  if (rawDuration) {
    const playableDuration = Math.max(g.mode.firstWave || 45, rawDuration + Math.min(index, 20));
    return g.mode.maxWave ? Math.min(g.mode.maxWave, playableDuration) : playableDuration;
  }
  const duration = g.mode.firstWave + index * g.mode.extraTime;
  return g.mode.maxWave ? Math.min(g.mode.maxWave, duration) : duration;
}

function enemyCapFor(g, index) {
  const rawMax = currentRoom(g)?.rawWave?.maxEnemies;
  if (rawMax) {
    const cap = Math.round(Math.min(rawMax, 10 + index * (g.mode.endless ? 1.9 : 1.28)));
    return Math.min(g.mode.endless ? 72 : 48, Math.max(index === 0 ? 7 : 8, cap));
  }
  const base = g.mode.endless ? 10 : 8;
  const growth = g.mode.endless ? 1.85 : 1.22;
  return Math.min(g.mode.endless ? 64 : 40, Math.round(base + index * growth));
}

function encounterFor(g, index, room) {
  const wave = index + 1;
  const difficulty = currentDifficulty();
  const difficultyEvent = difficultyEventFor(g, wave);
  const boss = (room.template.boss && g.mode.endless) || (!g.mode.endless && wave === g.map.length);
  let type = "normal";
  let label = "普通关";
  let capMult = 1;
  let spawnDelay = Math.max(0.76, 1.24 - index * 0.035);
  let initialRatio = 0.42;
  let batch = 1;
  let eliteBonus = 0;

  if (boss || (!g.mode.endless && wave === g.map.length)) {
    type = "boss";
    label = (!g.mode.endless && wave === g.map.length && (difficulty.bossCount || 1) > 1) ? "双首领关" : "首领关";
    capMult = 0.8;
    spawnDelay = 1.1;
    initialRatio = 0.35;
    eliteBonus = 0.28;
  } else if (difficultyEvent?.type === "elite") {
    type = "elite";
    label = "精英怪关卡";
    capMult = 0.82;
    spawnDelay = Math.max(0.7, 1.05 - index * 0.02);
    initialRatio = 0.38;
    eliteBonus = 0.42;
  } else if (difficultyEvent?.type === "swarm") {
    type = "swarm";
    label = "怪潮关卡";
    capMult = 1.34;
    spawnDelay = Math.max(0.4, 0.72 - index * 0.014);
    initialRatio = 0.28;
    batch = wave >= 12 ? 3 : 2;
  }

  if (wave <= 2) {
    spawnDelay += 0.22;
    initialRatio = 0.34;
  }

  const cap = clamp(Math.round(enemyCapFor(g, index) * capMult), wave === 1 ? 7 : 8, g.mode.endless ? 72 : 48);
  return {
    type,
    label,
    cap,
    spawnDelay,
    initialDelay: wave === 1 ? 1.05 : Math.min(0.9, spawnDelay * 0.75),
    initialRatio,
    batch,
    eliteBonus,
  };
}

function difficultyLevel() {
  return Number(normalizeDifficultyId(settings.difficulty)) || 1;
}

function planDifficultyEvents(difficulty) {
  return (difficulty.eliteWindows || []).map(([start, end], index) => {
    const wave = start + Math.floor(Math.random() * Math.max(1, end - start + 1));
    const type = Math.random() < (index % 2 === 0 ? 0.58 : 0.5) ? "elite" : "swarm";
    return { wave, type };
  });
}

function difficultyEventFor(g, wave) {
  return (g.difficultyEvents || []).find((event) => event.wave === wave) || null;
}

function finalBossCountFor(g) {
  const difficulty = currentDifficulty();
  if (g.mode.endless) return 1;
  return g.room === g.map.length ? (difficulty.bossCount || 1) : 1;
}

function initialEnemyCountFor(g, index) {
  if (g.encounter?.type === "boss") return Math.max(5, Math.round(g.enemyCap * 0.45));
  if (index === 0) return Math.min(4, g.enemyCap);
  const count = Math.round(g.enemyCap * (g.encounter?.initialRatio || 0.42));
  return clamp(count, 4, Math.max(4, Math.floor(g.enemyCap * 0.58)));
}

function spawnDelayFor(g, index) {
  const base = g.encounter?.spawnDelay || Math.max(0.72, 1.12 - index * 0.03);
  return base + rand(-0.08, 0.12);
}

function pickEnemyType(index, encounter = null) {
  const level = difficultyLevel();
  if (encounter?.type === "boss") {
    const bossChance = index >= 19 ? 0.08 : 0;
    if (Math.random() < bossChance) return index % 2 === 0 ? "puddingBoss" : "cakeBoss";
  }
  if (encounter?.type === "swarm") {
    if (level >= 3 && index >= 8 && Math.random() < 0.12) return rawEnemyFromPool(rawEnemyPools.shooter, "spitter");
    if (level >= 4 && index >= 10 && Math.random() < 0.1) return rawEnemyFromPool(rawEnemyPools.elite, "bulwark");
    return basicEnemyType();
  }
  const eliteChance = encounter?.type === "elite" ? Math.min(0.48, 0.05 + index * 0.012 + (encounter?.eliteBonus || 0)) : 0;
  if (level >= 2 && Math.random() < eliteChance) {
    if (level >= 4 && index >= 13 && Math.random() < 0.22) return "medicElite";
    return rawEnemyFromPool(rawEnemyPools.elite, Math.random() < 0.5 ? "charger" : "splitter");
  }
  if (level >= 4 && index >= 7 && Math.random() < 0.14) return rawEnemyFromPool(rawEnemyPools.elite, "bulwark");
  if (level >= 3 && index >= 4 && Math.random() < 0.18) return rawEnemyFromPool(rawEnemyPools.shooter, "spitter");
  return basicEnemyType();
}

function basicEnemyType() {
  return rawEnemyFromPool(rawEnemyPools.normal, Math.random() < 0.55 ? "jelly" : "crumb");
}

function spawnEnemyInRoom(g, room, type, roomLevel, order = 0) {
  const template = room.template;
  const minPlayerDistance = roomLevel <= 2 ? 580 : g.encounter?.type === "swarm" ? 470 : 520;
  const minEnemyDistance = roomLevel <= 2 ? 135 : 92;
  for (let tryIndex = 0; tryIndex < 18; tryIndex++) {
    const point = template.spawns[(order + tryIndex) % template.spawns.length];
    const base = roomPoint(template, point);
    const x = clamp(base.x + rand(-190, 190), 45, g.world.w - 45);
    const y = clamp(base.y + rand(-150, 150), 45, g.world.h - 45);
    if (!isPointClearForActor(x, y, enemyTypes[type].r, room)) continue;
    if (Math.hypot(x - g.player.x, y - g.player.y) < minPlayerDistance) continue;
    if (g.enemies.some((enemy) => Math.hypot(x - enemy.x, y - enemy.y) < minEnemyDistance)) continue;
    spawnEnemy(type, x, y, roomLevel);
    g.roomEnemyTotal += 1;
    return;
  }
  const point = template.spawns[order % template.spawns.length];
  const base = roomPoint(template, point);
  spawnEnemy(type, clamp(base.x + rand(-210, 210), 45, g.world.w - 45), clamp(base.y + rand(-170, 170), 45, g.world.h - 45), roomLevel);
  g.roomEnemyTotal += 1;
}

function checkRoomClear(g) {
  g.enemies = g.enemies.filter((e) => e.hp > 0);
  const room = currentRoom(g);
  if (g.roomState !== "combat") return;
  if (room.template.boss && g.mode.endless) {
    if (g.enemies.length > 0) return;
  } else {
    if (g.waveTimer > 0) return;
    g.enemies.length = 0;
  }
  g.roomState = "cleared";
  room.cleared = true;
  g.roomsCleared += 1;
  if (g.map.currentIndex >= g.map.length - 1) {
    if (g.mode.endless) {
      extendCurrentMap(g, 12);
      if (g.map.currentIndex >= g.map.length - 1) {
        endRun(true);
      } else {
        finishWaveAndOpenShop(g);
      }
    } else if (!g.offeredEndless) {
      g.awaitingEndlessChoice = true;
      finishWaveAndOpenShop(g);
    } else {
      endRun(true);
    }
    return;
  }
  finishWaveAndOpenShop(g);
}

function enterNextRoom() {
  if (!game) return;
  if (game.awaitingEndlessChoice) {
    openContinuePanel();
    return;
  }
  if (game.map.currentIndex >= game.map.length - 1) {
    if (game.mode.endless) {
      extendCurrentMap(game, 12);
      if (game.map.currentIndex >= game.map.length - 1) {
        endRun(true);
        return;
      }
    } else {
      endRun(true);
      return;
    }
  }
  game.state = "playing";
  ui.shopPanel.classList.add("hidden");
  ui.levelPanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  ui.materialSweep?.classList.add("hidden");
  ui.sharePanel?.classList.add("hidden");
  enterRoom(game, game.map.currentIndex + 1);
}

function openContinuePanel() {
  if (!game) return;
  game.state = "continue-choice";
  ui.shopPanel.classList.add("hidden");
  ui.levelPanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  ui.continuePanel.classList.remove("hidden");
  playSceneTransition("限时通关", "summary");
}

function convertTimedRunToEndless() {
  if (!game) return;
  game.awaitingEndlessChoice = false;
  game.offeredEndless = true;
  game.mode = {
    ...gameModes.endless,
    name: "无尽模式",
    totalRooms: game.room + 16,
  };
  extendCurrentMap(game, 16);
  game.state = "playing";
  ui.continuePanel.classList.add("hidden");
  ui.shopPanel.classList.add("hidden");
  ui.levelPanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  pulseText(game, game.player.x, game.player.y - 90, "进入无尽模式", "#ff9d55");
  enterRoom(game, game.map.currentIndex + 1);
}

function extendCurrentMap(g, extraRooms = 16) {
  if (g.map.rawSource === "apk") {
    extendRawApkMap(g, extraRooms);
    return;
  }
  const blueprint = pickBigMapBlueprint();
  const occupied = new Set(g.map.rooms.map((room) => `${room.x},${room.y}`));
  const totalTarget = g.map.rooms.length + extraRooms;
  while (g.map.rooms.length < totalTarget) {
    const previous = g.map.rooms[g.map.rooms.length - 1];
    const nextIndex = g.map.rooms.length;
    const makeBoss = nextIndex > 0 && (nextIndex + 1) % 10 === 0;
    const pool = makeBoss
      ? [blueprint.boss]
      : blueprint.stages[Math.min(blueprint.stages.length - 1, Math.floor(Math.random() * blueprint.stages.length))];
    const candidates = [];
    for (const exit of previous.template.exits) {
      const dir = DIRS[exit];
      const x = previous.x + dir.dx;
      const y = previous.y + dir.dy;
      if (occupied.has(`${x},${y}`)) continue;
      const entrance = dir.opposite;
      const templatePool = pool
        .map(getRoomTemplate)
        .filter(Boolean)
        .filter((template) => template.exits.includes(entrance));
      const fallbackPool = roomTemplates.filter((template) => {
        if (makeBoss && !template.boss) return false;
        if (!makeBoss && template.boss) return false;
        return template.exits.includes(entrance);
      });
      for (const template of templatePool.length ? templatePool : fallbackPool) {
        candidates.push({ x, y, entrance, prevExit: exit, template });
      }
    }
    if (!candidates.length) {
      for (const [exit, dir] of Object.entries(DIRS)) {
        const x = previous.x + dir.dx;
        const y = previous.y + dir.dy;
        if (occupied.has(`${x},${y}`)) continue;
        const entrance = dir.opposite;
        const fallback = roomTemplates.find((template) => !template.boss && template.exits.includes(entrance));
        if (fallback) candidates.push({ x, y, entrance, prevExit: exit, template: fallback });
      }
    }
    if (!candidates.length) break;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    previous.exit = picked.prevExit;
    occupied.add(`${picked.x},${picked.y}`);
    g.map.rooms.push({
      index: nextIndex,
      x: picked.x,
      y: picked.y,
      template: picked.template,
      entrance: picked.entrance,
      exit: null,
      cleared: false,
    });
  }
  g.map.length = g.map.rooms.length;
  g.map.fixed = true;
}

function extendRawApkMap(g, extraRooms = 16) {
  const zone = g.map.zone || pickRawApkZone();
  const sourceRooms = (zone.rooms || []).length ? zone.rooms : [{ room: 1, wave: 1, duration: g.mode.firstWave, maxEnemies: 100 }];
  const totalTarget = g.map.rooms.length + extraRooms;
  while (g.map.rooms.length < totalTarget) {
    const index = g.map.rooms.length;
    const wave = sourceRooms[index % sourceRooms.length];
    const coord = rawApkRoomCoord(index, zone.width || 32);
    const previous = g.map.rooms[index - 1];
    if (previous) previous.exit = rawApkExit(index - 1);
    g.map.rooms.push({
      index,
      x: coord.x,
      y: coord.y,
      template: rawApkRoomTemplate(zone, wave, index, (index + 1) % 10 === 0),
      entrance: index === 0 ? null : rawApkEntrance(index),
      exit: null,
      cleared: false,
      rawWave: wave,
      rawZone: zone,
    });
  }
  g.map.length = g.map.rooms.length;
  g.map.fixed = true;
}

function finishWaveAndOpenShop(g) {
  const reward = Math.round((8 + g.room * 4 + Math.floor(g.roomKills * 0.35)) * currentDifficulty().material);
  const piggyCount = countOwnedItems(g, "piggy_bank");
  const piggyBonus = piggyCount ? Math.min(20 * piggyCount, Math.floor(g.sugar * 0.1 * piggyCount)) : 0;
  const lost = sweepUncollectedMaterials(g);
  g.shop.lastPiggy = piggyBonus;
  g.shop.lastReward = reward;
  g.waveSummary = { reward, piggy: piggyBonus, lost };
  g.sugar += reward + piggyBonus;
  updateHud();
  g.shop.rerolls = 0;
  g.shop.rerollCost = 3 + Math.floor(g.room * 0.75);
  g.shop.selected = null;
  g.upgradeRerolls = 0;
  g.upgradeRerollCost = 4 + Math.floor(g.room * 0.5);
  pulseText(g, g.player.x, g.player.y - 96, `材料 +${reward}${piggyBonus ? `  存钱罐 +${piggyBonus}` : ""}`, "#40c7a7");
  prepareShopItems(g);
  g.queuedShopAfterRewards = true;
  openWaveSummaryPanel(g);
}

function sweepUncollectedMaterials(g) {
  let lost = 0;
  const remaining = [];
  const lostCoins = [];
  for (const coin of g.coins) {
    if (coin.type === "fruit") {
      remaining.push(coin);
      continue;
    }
    lost += coin.value || 0;
    lostCoins.push({ x: coin.x, y: coin.y, value: coin.value || 0 });
  }
  g.coins = remaining;
  showMaterialSweep(lost, lostCoins);
  return lost;
}

function showMaterialSweep(amount, lostCoins = []) {
  if (!ui.materialSweep) return;
  if (amount <= 0) {
    ui.materialSweep.classList.add("hidden");
    return;
  }
  ui.materialSweep.innerHTML = `<b>0</b><img src="${ASSETS.materialCrystal}" alt="丢失材料" />`;
  ui.materialSweep.classList.remove("hidden");
  animateLostCounter(amount);
  createLostMaterialFlight(lostCoins);
  window.clearTimeout(showMaterialSweep.timer);
  showMaterialSweep.timer = window.setTimeout(() => {
    ui.materialSweep?.classList.add("hidden");
  }, 4200);
}

function animateLostCounter(amount) {
  const target = ui.materialSweep?.querySelector("b");
  if (!target) return;
  const duration = 900;
  const start = performance.now();
  const tick = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    target.textContent = Math.round(amount * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function createLostMaterialFlight(lostCoins = []) {
  if (!ui.materialSweep || !lostCoins.length) return;
  const appRect = document.getElementById("app").getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();
  const targetRect = ui.materialSweep.getBoundingClientRect();
  const targetX = targetRect.left - appRect.left + targetRect.width * 0.5;
  const targetY = targetRect.top - appRect.top + targetRect.height * 0.5;
  const samples = lostCoins.slice(0, 18);
  samples.forEach((coin, index) => {
    const startX = canvasRect.left - appRect.left + ((coin.x - game.camera.x) / canvas.width) * canvasRect.width;
    const startY = canvasRect.top - appRect.top + ((coin.y - game.camera.y) / canvas.height) * canvasRect.height;
    const fly = document.createElement("span");
    fly.className = "lost-material-fly";
    fly.style.left = `${startX}px`;
    fly.style.top = `${startY}px`;
    fly.style.setProperty("--dx", `${targetX - startX}px`);
    fly.style.setProperty("--dy", `${targetY - startY}px`);
    fly.style.animationDelay = `${index * 35}ms`;
    document.getElementById("app").appendChild(fly);
    window.setTimeout(() => fly.remove(), 1200 + index * 35);
  });
}

function openWaveSummaryPanel(g) {
  g.state = "wave-summary";
  ui.shopPanel.classList.add("hidden");
  ui.levelPanel.classList.add("hidden");
  ui.waveSummaryStats.innerHTML = `
    <div class="save-line"><strong>波次奖励</strong><span>${crystalMarkup(`+${g.waveSummary.reward}`)}</span></div>
    ${g.waveSummary.piggy ? `<div class="save-line"><strong>猪猪存钱罐</strong><span>${crystalMarkup(`+${g.waveSummary.piggy}`)}</span></div>` : ""}
    <div class="save-line"><strong>丢失材料</strong><span>${crystalMarkup(g.waveSummary.lost)}</span></div>
    <div class="save-line"><strong>待选属性点</strong><span>${g.pendingStatRewards || 0}</span></div>
  `;
  ui.waveSummaryPanel.classList.remove("hidden");
  playSceneTransition("波次结算", "summary");
}

function continueAfterWaveSummary() {
  if (!game || game.state !== "wave-summary") return;
  ui.waveSummaryPanel.classList.add("hidden");
  if (game.pendingStatRewards > 0) {
    openStatRewardPanel(game);
    return;
  }
  openShopPanel(game);
}

function openShopPanel(g) {
  g.state = "shop";
  g.queuedShopAfterRewards = false;
  ui.levelPanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  renderShop();
  ui.shopPanel.classList.remove("hidden");
  playSceneTransition("波次商店", "shop");
}

function prepareShopItems(g) {
  const previous = g.shop.items || [];
  g.shop.items = Array.from({ length: 4 }, (_, index) => {
    const slot = previous[index];
    if (slot?.locked && !slot.sold) return { ...slot, carried: true };
    return makeShopSlot();
  });
  g.shop.locked = false;
  g.shop.selected = null;
}

function makeShopSlot() {
  const luck = game?.player?.luck || 0;
  const wantsWeapon = Math.random() < 0.46;
  const item = wantsWeapon ? rollWeaponShopItem(luck) : rollItem(luck);
  return {
    id: `${item.id}-${Date.now()}-${Math.random()}`,
    item,
    price: itemPrice(item),
    sold: false,
    carried: false,
    locked: false,
  };
}

function rollWeaponTier(luck = 0) {
  const lucky = clamp(luck, 0, 0.6);
  const room = game?.room || 1;
  const maxTier = room >= 12 ? 3 : room >= 7 ? 2 : room >= 3 ? 1 : 0;
  const roll = Math.random();
  let tier = 0;
  if (roll < 0.68 - lucky * 0.22) tier = 0;
  else if (roll < 0.91 - lucky * 0.12) tier = 1;
  else if (roll < 0.985 - lucky * 0.03) tier = 2;
  else tier = 3;
  return Math.min(tier, maxTier);
}

function canRollWeaponTypeInShop(type) {
  const weapon = weaponInfo[type];
  const room = game?.room || 1;
  if (!weapon) return false;
  if (advancedWeaponTypes.has(type)) return room >= 4;
  if (weapon.price >= 80) return room >= 6;
  if (weapon.price >= 40) return room >= 3;
  return true;
}

function rollWeaponShopItem(luck = 0) {
  const starter = game?.starterWeapon;
  if (starter && Math.random() < 0.35) {
    for (let tries = 0; tries < 4; tries++) {
      const tier = rollWeaponTier(luck);
      if (canAcceptWeapon(game, starter, tier)) return makeWeaponShopItem(starter, tier, true);
    }
  }
  const keys = shuffle(Object.keys(weaponInfo).filter(canRollWeaponTypeInShop));
  for (const type of keys) {
    const tier = rollWeaponTier(luck);
    if (!game || canAcceptWeapon(game, type, tier)) return makeWeaponShopItem(type, tier);
  }
  return rollItem(luck);
}

function makeWeaponShopItem(type, tier = 0, starterFavored = false) {
  const weapon = weaponInfo[type];
  const tierInfo = weaponTierInfo(tier);
  const tierBonus = weaponTierBonusText(weapon, tier);
  return {
    id: `weapon_${type}_${tierInfo.rarity}`,
    name: weaponDisplayName(type, tier),
    rarity: tierInfo.rarity,
    tags: ["武器", tierInfo.name, weapon.category],
    weapon: type,
    weaponTier: tier,
    desc: `${starterFavored ? "首发武器加权出现。" : ""}${weapon.special}。${tierBonus ? `${tierBonus}。` : ""}可在商店把两把同名同品质手动合成高一阶。`,
    effect: (g) => addWeapon(g, type, tier),
  };
}

function itemPrice(item) {
  if (item.weapon) {
    const weapon = weaponInfo[item.weapon];
    const tierInfo = weaponTierInfo(item.weaponTier || 0);
    if (weapon.priceTiers?.[item.weaponTier || 0]) return weapon.priceTiers[item.weaponTier || 0];
    const base = 8 + weapon.price * 0.24 + game.room * 1.15;
    return Math.max(6, Math.round(base * tierInfo.price));
  }
  const base = { common: 14, uncommon: 22, rare: 38, epic: 65, legendary: 100 }[item.rarity] || 20;
  return Math.max(4, Math.round(base + game.room * 1.6));
}

function renderShop() {
  const g = game;
  ui.shopWallet.innerHTML = crystalMarkup(g.sugar, "材料");
  ui.shopSummary.innerHTML = `
    <span>波次结算 ${crystalMarkup(`+${g.shop.lastReward}`)}</span>
    ${g.shop.lastPiggy ? `<span>猪猪存钱罐 ${crystalMarkup(`+${g.shop.lastPiggy}`)}</span>` : ""}
    <span>武器槽 ${g.weapons.length}/${WEAPON_SLOT_LIMIT}，商店右侧可手动合成，同名同品质两把升一阶</span>
  `;
  renderInventoryPanel(ui.shopInventory, { allowMerge: true });
  ui.shopGrid.innerHTML = "";
  g.shop.items.forEach((slot, index) => {
    const item = slot.item;
    const weapon = item.weapon ? weaponInfo[item.weapon] : null;
    const maxed = Boolean(weapon && !canAcceptWeapon(g, item.weapon, item.weaponTier || 0));
    const iconMarkup = weapon ? `<img src="${weapon.image}" alt="${item.name}" />` : itemIconMarkup(item);
    const affordable = g.sugar >= slot.price;
    const card = document.createElement("div");
    const selected = g.shop.selected === index;
    card.className = `shop-card rarity-${item.rarity}${weapon ? " weapon-upgrade" : ""}${selected ? " selected" : ""}${slot.sold ? " sold" : ""}${maxed ? " disabled" : ""}${slot.locked ? " locked" : ""}`;
    card.tabIndex = slot.sold || maxed ? -1 : 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.name}${slot.locked ? "，已锁定" : ""}`);
    card.innerHTML = `
      <div class="shop-icon">${iconMarkup}</div>
      <div class="shop-line-main">
        <div class="item-meta"><span class="rarity-pill rarity-${item.rarity}">${rarityLabel(item.rarity)}</span><span>${item.tags.join(" / ")}</span></div>
        <h3>${item.name}</h3>
        <p>${shopItemDesc(item)}</p>
      </div>
      <div class="shop-line-actions">
        <div class="shop-buy">${slot.sold ? "已购买" : maxed ? "槽位已满，先合成" : `${selected ? "已选 · " : ""}${crystalMarkup(slot.price)}${!affordable ? " · 材料不足" : ""}${slot.locked ? " · 已锁定" : ""}`}</div>
        <button class="shop-slot-lock${slot.locked ? " active" : ""}" type="button" ${slot.sold ? "disabled" : ""}>${slot.locked ? "解锁" : "锁定"}</button>
      </div>
    `;
    card.addEventListener("click", () => selectShopItem(index));
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      selectShopItem(index);
    });
    card.querySelector(".shop-slot-lock")?.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleShopSlotLock(index);
    });
    ui.shopGrid.appendChild(card);
  });
  ui.rerollShopBtn.innerHTML = `刷新 ${crystalMarkup(g.shop.rerollCost)}`;
  ui.rerollShopBtn.disabled = g.sugar < g.shop.rerollCost;
  const hasLocked = g.shop.items.some((slot) => slot.locked && !slot.sold);
  ui.lockShopBtn.textContent = hasLocked ? "清除锁定" : "锁定所选";
  ui.lockShopBtn.disabled = !hasLocked && !Number.isInteger(g.shop.selected);
  ui.lockShopBtn.classList.toggle("active", hasLocked);
  const selectedSlot = Number.isInteger(g.shop.selected) ? g.shop.items[g.shop.selected] : null;
  const selectedWeapon = selectedSlot?.item?.weapon ? weaponInfo[selectedSlot.item.weapon] : null;
  const selectedMaxed = Boolean(selectedWeapon && !canAcceptWeapon(g, selectedSlot.item.weapon, selectedSlot.item.weaponTier || 0));
  ui.buyShopBtn.disabled = !selectedSlot || selectedSlot.sold || selectedMaxed || g.sugar < selectedSlot.price;
  ui.buyShopBtn.innerHTML = selectedSlot ? `购买所选 ${crystalMarkup(selectedSlot.price)}` : "购买所选";
  ui.nextWaveBtn.textContent = g.awaitingEndlessChoice ? "通关选择" : "进入下一波";
}

function shopItemDesc(item) {
  if (!item.weapon) return item.desc;
  const weapon = weaponInfo[item.weapon];
  const tier = item.weaponTier || 0;
  const same = game.weapons.filter((w) => w.type === item.weapon && weaponTierIndex(w) === tier).length;
  const slotText = same ? `已有同品质 ${same} 把，购买后不会自动合成。` : `占用 1 个武器槽，当前 ${game.weapons.length}/${WEAPON_SLOT_LIMIT}。`;
  const tierBonus = weaponTierBonusText(weapon, tier);
  return `${slotText}伤害 ${weaponDamageAtTier(weapon, tier)}，冷却 ${roundStat(weaponCooldownAtTier(weapon, tier))}s。${tierBonus ? `${tierBonus}。` : ""}${weapon.special}`;
}

function weaponInspectKey(type, tier = 0) {
  return `${type}:${clamp(Math.round(tier || 0), 0, weaponTiers.length - 1)}`;
}

function renderInventoryPanel(container, options = {}) {
  if (!container || !game) return;
  const allowMerge = Boolean(options.allowMerge && game.state === "shop");
  const weaponSlots = Array.from({ length: WEAPON_SLOT_LIMIT }, (_, index) => game.weapons[index] || null);
  const selectedKey = game.shop?.inspectWeaponKey || "";
  const selectedWeapon = selectedKey ? game.weapons.find((w) => weaponInspectKey(w.type, weaponTierIndex(w)) === selectedKey) : null;
  const itemCounts = new Map();
  for (const id of game.items || []) itemCounts.set(id, (itemCounts.get(id) || 0) + 1);
  const itemCards = [...itemCounts.entries()].map(([id, count]) => {
    const item = itemPool.find((entry) => entry.id === id);
    if (!item) return "";
    const rarity = item.rarity || "common";
    const icon = item.image ? `<img src="${item.image}" alt="${item.name}" />` : `<span>${item.icon || "?"}</span>`;
    return `
      <div class="inventory-slot rarity-${rarity}">
        ${icon}
        <b class="inventory-count">x${count}</b>
        <div class="inventory-tooltip">
          <strong>${item.name}</strong>
          <span>${rarityLabel(rarity)} · ${(item.tags || []).join(" / ")}</span>
          <p>${item.desc}</p>
        </div>
      </div>
    `;
  });
  container.innerHTML = `
    <section>
      <p class="inventory-section-title">武器 ${game.weapons.length}/${WEAPON_SLOT_LIMIT}</p>
      <div class="inventory-slots weapon-inventory-slots">
        ${weaponSlots.map((w) => {
          if (!w) return `<div class="inventory-slot empty">空</div>`;
          const tier = weaponTierIndex(w);
          const tierInfo = weaponTierInfo(tier);
          const info = weaponInfo[w.type];
          const mergeable = allowMerge && canMergeWeapon(game, w.type, tier);
          const inspectKey = weaponInspectKey(w.type, tier);
          const selected = selectedKey === inspectKey;
          return `
            <div class="inventory-slot inventory-weapon-slot rarity-${tierInfo.rarity}${selected ? " selected" : ""}" role="button" tabindex="0" data-inspect-weapon="${w.type}" data-inspect-tier="${tier}">
              <img src="${info.image}" alt="${weaponDisplayName(w.type, tier)}" />
              <b class="inventory-count">${tierInfo.suffix}</b>
              <div class="inventory-tooltip">
                <strong>${weaponDisplayName(w.type, tier)}</strong>
                <span>${info.category} · ${tierInfo.name}</span>
                <p>伤害 ${weaponDamageAtTier(info, tier)}，冷却 ${roundStat(weaponCooldownAtTier(info, tier))}s。${mergeable ? "可在商店合成。" : info.special}</p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      ${selectedWeapon ? inventoryWeaponDetail(selectedWeapon, allowMerge) : `<div class="inventory-detail muted">点击武器查看属性和合成</div>`}
    </section>
    <section>
      <p class="inventory-section-title">道具</p>
      <div class="inventory-slots item-inventory-slots">
        ${itemCards.length ? itemCards.join("") : `<div class="inventory-slot empty">无</div>`}
      </div>
    </section>
  `;
  container.querySelectorAll("[data-inspect-weapon]").forEach((slot) => {
    const inspect = () => {
      if (!game?.shop) return;
      game.shop.inspectWeaponKey = weaponInspectKey(slot.dataset.inspectWeapon, Number(slot.dataset.inspectTier || 0));
      renderInventoryPanel(container, options);
    };
    slot.addEventListener("click", inspect);
    slot.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      inspect();
    });
  });
  container.querySelectorAll("[data-merge-weapon]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      manualMergeWeapon(button.dataset.mergeWeapon, Number(button.dataset.mergeTier || 0));
    });
  });
}

function inventoryWeaponDetail(w, allowMerge = false) {
  const tier = weaponTierIndex(w);
  const info = weaponInfo[w.type];
  const tierInfo = weaponTierInfo(tier);
  const sameTierCount = game.weapons.filter((owned) => owned.type === w.type && weaponTierIndex(owned) === tier).length;
  const sameTypeCount = game.weapons.filter((owned) => owned.type === w.type).length;
  const mergeable = allowMerge && canMergeWeapon(game, w.type, tier);
  const nextName = tier < weaponTiers.length - 1 ? weaponDisplayName(w.type, tier + 1) : "最高品质";
  return `
    <div class="inventory-detail rarity-${tierInfo.rarity}">
      <div class="inventory-detail-head">
        <img src="${info.image}" alt="${weaponDisplayName(w.type, tier)}" />
        <div>
          <strong>${weaponDisplayName(w.type, tier)}</strong>
          <span>${info.category} · ${tierInfo.name} · 同品质 ${sameTierCount} 把 / 同名 ${sameTypeCount} 把</span>
        </div>
      </div>
      <div class="inventory-detail-stats">
        <span>伤害 ${weaponDamageAtTier(info, tier)}</span>
        <span>冷却 ${roundStat(weaponCooldownAtTier(info, tier))}s</span>
        <span>暴击 ${Math.round(((info.critRate || 0) + weaponCritBonusForTier(info, tier)) * 100)}%</span>
        <span>倍率 x${info.critMult || 1.5}</span>
        <span>范围 ${Math.round((info.range || 0) + tier * (info.rangeGrowth || 0))}</span>
        <span>击退 ${Math.round(info.knockback || 0)}</span>
      </div>
      <p>${mergeable ? `可合成为 ${nextName}` : tier >= weaponTiers.length - 1 ? "已经是最高品质。" : "需要两把同名同品质武器才能合成。"}</p>
      ${mergeable ? `<button class="inventory-detail-merge" type="button" data-merge-weapon="${w.type}" data-merge-tier="${tier}">合成 ${nextName}</button>` : ""}
    </div>
  `;
}

function selectShopItem(index) {
  if (!game || game.state !== "shop") return;
  const slot = game.shop.items[index];
  if (!slot || slot.sold) return;
  if (slot.item.weapon && !canAcceptWeapon(game, slot.item.weapon, slot.item.weaponTier || 0)) return;
  game.shop.selected = index;
  renderShop();
}

function buySelectedShopItem() {
  if (!game || game.state !== "shop") return;
  if (!Number.isInteger(game.shop.selected)) return;
  buyShopItem(game.shop.selected);
}

function buyShopItem(index) {
  const slot = game.shop.items[index];
  if (!slot || slot.sold || game.sugar < slot.price) return;
  if (slot.item.weapon && !canAcceptWeapon(game, slot.item.weapon, slot.item.weaponTier || 0)) return;
  game.sugar -= slot.price;
  playUiSound("buy");
  slot.sold = true;
  slot.locked = false;
  game.shop.selected = null;
  applyItem(game, slot.item);
  renderShop();
  updateHud();
}

function rerollShop() {
  if (!game || game.state !== "shop" || game.sugar < game.shop.rerollCost) return;
  game.sugar -= game.shop.rerollCost;
  game.shop.rerolls += 1;
  game.shop.rerollCost += 2 + Math.floor(game.shop.rerolls / 3);
  game.shop.locked = false;
  game.shop.selected = null;
  game.shop.items = game.shop.items.map((slot) => {
    if (slot?.locked && !slot.sold) return { ...slot, carried: true };
    return makeShopSlot();
  });
  renderShop();
  updateHud();
}

function toggleShopLock() {
  if (!game || game.state !== "shop") return;
  const locked = game.shop.items.some((slot) => slot.locked && !slot.sold);
  if (locked) {
    game.shop.items.forEach((slot) => {
      if (slot) {
        slot.locked = false;
        slot.carried = false;
      }
    });
  } else if (Number.isInteger(game.shop.selected)) {
    toggleShopSlotLock(game.shop.selected);
    return;
  }
  game.shop.locked = false;
  renderShop();
}

function toggleShopSlotLock(index) {
  if (!game || game.state !== "shop") return;
  const slot = game.shop.items[index];
  if (!slot || slot.sold) return;
  slot.locked = !slot.locked;
  if (!slot.locked) slot.carried = false;
  renderShop();
}

function crystalMarkup(value, label = "") {
  return `<span class="crystal-count">${label ? `<span>${label}</span>` : ""}<b>${value}</b><img src="${ASSETS.materialCrystal}" alt="材料" /></span>`;
}

function itemIconMarkup(item) {
  if (item.image) return `<img src="${item.image}" alt="${item.name}" />`;
  const match = itemIconByTag.find((entry) => item.tags.includes(entry.tag));
  const src = match?.image || ASSETS.itemAllround;
  return `<img src="${src}" alt="${item.name}" />`;
}

function renderSetupStep(step = setupStep) {
  setupStep = step;
  const meta = {
    character: { kicker: "Step 1 / 3", title: "选择角色", next: "下一步：武器和模式" },
    loadout: { kicker: "Step 2 / 3", title: "选择专属武器与模式", next: "下一步：选择难度" },
    difficulty: { kicker: "Step 3 / 3", title: "选择难度", next: "开始游戏" },
  }[setupStep] || { kicker: "Step 1 / 3", title: "选择角色", next: "下一步" };
  if (ui.setupKicker) ui.setupKicker.textContent = meta.kicker;
  if (ui.setupTitle) ui.setupTitle.textContent = meta.title;
  ui.setupCharacterStep?.classList.toggle("hidden", setupStep !== "character");
  ui.setupLoadoutStep?.classList.toggle("hidden", setupStep !== "loadout");
  ui.setupDifficultyStep?.classList.toggle("hidden", setupStep !== "difficulty");
  if (ui.setupBackBtn) ui.setupBackBtn.classList.toggle("hidden", setupStep === "character");
  if (ui.setupModeBtn) ui.setupModeBtn.textContent = meta.next;
  if (setupStep === "character") renderCharacterCards();
  if (setupStep === "loadout") {
    renderModeChoices();
    renderStarterWeapons();
  }
  if (setupStep === "difficulty") renderDifficultyChoices();
}

function advanceSetupStep() {
  if (setupStep === "character") {
    ensureSelectedStarterWeapon();
    renderSetupStep("loadout");
    playSceneTransition("选择武器与模式", "summary");
    return;
  }
  if (setupStep === "loadout") {
    ensureSelectedStarterWeapon();
    renderSetupStep("difficulty");
    playSceneTransition("选择难度", "summary");
    return;
  }
  settings = { ...settings, difficulty: normalizeDifficultyId(selectedDifficulty) };
  saveSettings();
  startRun(selected, selectedMode);
}

function retreatSetupStep() {
  if (setupStep === "difficulty") {
    renderSetupStep("loadout");
    return;
  }
  if (setupStep === "loadout") {
    renderSetupStep("character");
  }
}

function renderModeChoices() {
  if (!ui.modeChoiceGrid) return;
  ui.modeChoiceGrid.innerHTML = "";
  Object.values(gameModes).forEach((mode) => {
    const button = document.createElement("button");
    button.className = `mode-choice${selectedMode === mode.id ? " selected" : ""}`;
    button.innerHTML = `
      <strong>${mode.name}</strong>
      <span>${mode.endless ? "无限推进，怪物持续成长" : `20 关通关，首关 ${mode.firstWave}s，最高 ${mode.maxWave}s`}</span>
      <em>${mode.endless ? "适合刷构筑和挑战极限" : "适合完整通关体验"}</em>
    `;
    button.addEventListener("click", () => {
      playUiSound("toggle");
      selectedMode = mode.id;
      renderModeChoices();
    });
    ui.modeChoiceGrid.appendChild(button);
  });
}

function renderDifficultyChoices() {
  if (!ui.difficultyGrid) return;
  selectedDifficulty = normalizeDifficultyId(selectedDifficulty || settings.difficulty);
  ui.difficultyGrid.innerHTML = "";
  Object.entries(difficultyInfo).forEach(([id, info]) => {
    const button = document.createElement("button");
    button.className = `difficulty-card${selectedDifficulty === id ? " selected" : ""}`;
    button.innerHTML = `
      <strong>${info.name}</strong>
    `;
    button.addEventListener("click", () => {
      playUiSound("toggle");
      selectedDifficulty = id;
      renderDifficultyChoices();
    });
    ui.difficultyGrid.appendChild(button);
  });
}

function renderCharacterCards() {
  ui.characterGrid.innerHTML = "";
  ui.setupCharacterStep?.classList.remove("detail-open");
  const fragment = document.createDocumentFragment();
  chars.forEach((char) => {
    const isSelected = char === selected;
    const showCardDetail = isSelected && characterDetailOpen;
    const card = document.createElement("button");
    card.className = `character-card avatar-only${isSelected ? " selected" : ""}${showCardDetail ? " detail-visible" : ""}`;
    card.setAttribute("aria-label", char.name);
    card.innerHTML = `
      <div class="portrait-wrap"><img src="${ASSETS[char.img]}" alt="${char.name}" decoding="async" /></div>
      <strong>${char.name}</strong>
      <span>${char.role}</span>
      ${showCardDetail ? characterCardDetailMarkup(char) : ""}
    `;
    card.addEventListener("click", () => {
      const changed = selected !== char;
      playUiSound("character");
      selected = char;
      characterDetailOpen = !changed;
      ensureSelectedStarterWeapon();
      warmSetupAssets();
      renderCharacterCards();
      renderStarterWeapons();
    });
    fragment.appendChild(card);
  });
  ui.characterGrid.appendChild(fragment);
  ui.characterDetail.classList.add("hidden");
  ui.characterDetail.innerHTML = "";
}

function characterCardDetailMarkup(char) {
  const stats = applyMetaStats(char.stats);
  const miniStats = [
    ["血", stats.hp],
    ["攻", stats.dmg],
    ["甲", 5 + (stats.armor || 0)],
    ["速", stats.speed],
    ["攻速", stats.fireRate],
    ["暴", stats.crit],
  ].map(([label, value]) => `<b>${label}${value}</b>`).join("");
  const [traitName, traitText = ""] = (char.buffs?.[0] || "特性：暂无").split("：");
  const debuff = (char.debuffs?.[0] || "").replace("，", " ");
  return `
    <div class="character-card-detail">
      <img class="detail-mini-portrait" src="${ASSETS[char.img]}" alt="${char.name}" decoding="async" />
      <strong>${char.name}</strong>
      <span class="trait-main">${traitName}${traitText ? `：${traitText}` : ""}</span>
      <span class="trait-weak">弱点：${debuff}</span>
      <em>${starterWeaponCategoryText(char)}</em>
      <div>${miniStats}</div>
    </div>
  `;
}

function starterWeaponIds(char = selected) {
  return (char.starterWeapons || []).filter((id) => weaponInfo[id]);
}

function ensureSelectedStarterWeapon() {
  const allowed = starterWeaponIds(selected);
  if (!allowed.includes(selectedWeapon)) selectedWeapon = allowed[0] || Object.keys(weaponInfo)[0];
}

function starterWeaponCategoryText(char = selected) {
  const categories = [...new Set(starterWeaponIds(char).map((id) => weaponInfo[id].category))];
  return categories.join(" / ");
}

function renderCharacterDetail(char = selected) {
  ui.characterDetail.classList.remove("hidden");
  const shownStats = applyMetaStats(char.stats);
  const portrait = ASSETS[char.playImg || char.img] || ASSETS[char.img];
  const statRows = [
    ["生命", shownStats.hp],
    ["攻击", shownStats.dmg],
    ["护甲", 5 + (shownStats.armor || 0)],
    ["生命再生", shownStats.regen || 0],
    ["速度", shownStats.speed],
    ["攻速", shownStats.fireRate],
    ["暴击", shownStats.crit],
    ["幸运", shownStats.luck],
  ].map(([label, value]) => `<span><b>${label}</b><em>${value}</em></span>`).join("");
  ui.characterDetail.innerHTML = `
    <div class="detail-portrait compact-detail-head">
      <img src="${portrait}" alt="${char.name}" decoding="async" />
      <div>
        <p class="kicker">Operator File</p>
        <h3>${char.name}</h3>
        <span>${char.role}</span>
      </div>
    </div>
    <div class="character-info-rows">
      <div class="detail-row"><b>定位</b><span>${char.desc}</span></div>
      <div class="detail-row"><b>特性</b><span>${char.buffs.join(" / ")}</span></div>
      <div class="detail-row"><b>弱点</b><span>${char.debuffs.join(" / ")}</span></div>
      <div class="detail-row"><b>武器</b><span>${starterWeaponCategoryText(char)} · ${WEAPON_SLOT_LIMIT} 槽</span></div>
    </div>
    <div class="stats compact-stats">
      ${statRows}
    </div>
  `;
}

function renderStarterWeapons() {
  ensureSelectedStarterWeapon();
  ui.starterWeaponGrid.innerHTML = "";
  const fragment = document.createDocumentFragment();
  starterWeaponIds(selected).forEach((id) => {
    const weapon = weaponInfo[id];
    const crit = Math.round((weapon.critRate || 0) * 100);
    const button = document.createElement("button");
    button.className = `starter-weapon${selectedWeapon === id ? " selected" : ""}`;
    button.innerHTML = `
      <img src="${weapon.image}" alt="${weapon.name}" decoding="async" />
      <strong>${weapon.name}</strong>
      <span>${weapon.category} · ${weapon.tags.slice(0, 3).join("/")}</span>
      <em>伤害 ${weapon.damage} · 冷却 ${weapon.baseCd}s · 暴击 ${crit}%</em>
    `;
    button.addEventListener("click", () => {
      playUiSound("weapon");
      selectedWeapon = id;
      renderStarterWeapons();
    });
    fragment.appendChild(button);
  });
  ui.starterWeaponGrid.appendChild(fragment);
}

function addInput() {
  window.addEventListener("keydown", (e) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "p", "P"].includes(e.key)) e.preventDefault();
    keys.add(e.key.toLowerCase());
    if ((e.key === "p" || e.key === "P") && game?.state === "playing") paused = !paused;
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    e.preventDefault();
    const point = eventCanvasPoint(e);
    pointer.active = true;
    pointer.id = e.pointerId;
    pointer.sx = pointer.x = point.x;
    pointer.sy = pointer.y = point.y;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointer.active || e.pointerId !== pointer.id) return;
    e.preventDefault();
    const point = eventCanvasPoint(e);
    pointer.x = point.x;
    pointer.y = point.y;
  });
  canvas.addEventListener("pointerup", (e) => {
    if (e.pointerId !== pointer.id) return;
    pointer.active = false;
    pointer.id = null;
  });
  canvas.addEventListener("pointercancel", (e) => {
    if (e.pointerId !== pointer.id) return;
    pointer.active = false;
    pointer.id = null;
  });
}

function eventCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / Math.max(1, rect.width);
  const scaleY = canvas.height / Math.max(1, rect.height);
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function startRun(char, modeId = "timed") {
  stopMenuMusic(true);
  ensureSelectedStarterWeapon();
  const starterWeapon = selectedWeapon;
  const mode = gameModes[modeId] || gameModes.timed;
  const stats = applyMetaStats(char.stats);
  const runtime = toRuntimeStats(stats);
  const runMap = generateMap(mode);
  const runWorld = worldForMap(runMap);
  game = {
    state: "playing",
    mode,
    char,
    starterWeapon,
    map: runMap,
    room: 1,
    roomsCleared: 0,
    roomState: "entering",
    difficultyEvents: planDifficultyEvents(currentDifficulty()),
    world: runWorld,
    camera: { x: 0, y: 0 },
    player: {
      x: runWorld.w / 2,
      y: runWorld.h / 2,
      r: 35,
      hp: runtime.maxHp,
      maxHp: runtime.maxHp,
      speed: runtime.speed,
      dmg: runtime.dmg,
      fireRate: runtime.fireRate,
      armor: runtime.maxArmor,
      maxArmor: runtime.maxArmor,
      lastDamageAt: -999,
      armorRecoverDelay: 5,
      armorRecoverRate: 0.7,
      luck: runtime.luck,
      magnet: runtime.magnet,
      crit: runtime.crit,
      dodge: 0,
      critPower: 1.75,
      regen: runtime.regen,
      attack: 0,
      meleeDamage: 0,
      rangedDamage: 0,
      elementalDamage: 0,
      engineeringDamage: 0,
      rangeBonus: 0,
      knockbackBonus: 0,
      damageTaken: 1,
      coinBonus: 0,
      invuln: 0,
      vx: 0,
      vy: 0,
      facing: 1,
    },
    weapons: [],
    items: [],
    enemies: [],
    projectiles: [],
    gems: [],
    coins: [],
    effects: [],
    orbitHits: new Map(),
    trait: createCharacterTrait(char.id),
    shake: 0,
    time: 0,
    kills: 0,
    sugar: 0,
    level: 1,
    xp: 0,
    xpNeed: 30,
    spawn: 0,
    enemyCap: 14,
    waveDuration: mode.firstWave,
    waveTimer: mode.firstWave,
    hurtTimer: 0,
    regenTick: 0,
    pendingChoices: [],
    pendingStatRewards: 0,
    queuedShopAfterRewards: false,
    waveSummary: { reward: 0, piggy: 0, lost: 0 },
    upgradeRerolls: 0,
    upgradeRerollCost: 4,
    shop: { items: [], locked: false, selected: null, rerollCost: 3, rerolls: 0, lastPiggy: 0, lastReward: 0 },
    roomEnemyTotal: 0,
    roomKills: 0,
    roomBanner: 1.4,
  };
  char.passive?.(game);
  addWeapon(game, starterWeapon);
  enterRoom(game, 0);
  ui.menu.classList.add("hidden");
  ui.setupPanel.classList.add("hidden");
  ui.authorPanel.classList.add("hidden");
  ui.continuePanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  ui.materialSweep?.classList.add("hidden");
  ui.sharePanel?.classList.add("hidden");
  ui.hud.classList.remove("hidden");
  startMusic();
  updateDebugDataset();
  paused = false;
}

function weaponTierInfo(tier = 0) {
  return weaponTiers[clamp(Math.round(tier || 0), 0, weaponTiers.length - 1)] || weaponTiers[0];
}

function weaponTierIndex(w = {}) {
  return clamp(Math.round(w.tier ?? Math.max(0, (w.level || 1) - 1)), 0, weaponTiers.length - 1);
}

function weaponDamageFinalMultiplier(info = {}) {
  const base = info.damage || 1;
  if (base <= 1) return 1;
  let final = base <= 5 ? 3.45 : base <= 10 ? 3.1 : base <= 20 ? 2.8 : base <= 40 ? 2.55 : 2.35;
  if ((info.tags || []).includes("快速")) final += 0.18;
  if ((info.tags || []).includes("爆炸")) final -= 0.1;
  if ((info.tags || []).includes("重型")) final -= 0.16;
  return clamp(final, 2.25, 3.55);
}

function weaponDamageMultiplier(info = {}, tier = 0) {
  const curve = [0, 0.34, 0.62, 1][clamp(tier, 0, 3)] || 0;
  return 1 + (weaponDamageFinalMultiplier(info) - 1) * curve;
}

function weaponDamageAtTier(info = {}, tier = 0, base = info.damage || 1) {
  const exact = info.tierStats?.damage?.[tier];
  if (typeof exact === "number" && base === info.damage) return exact;
  if (base <= 1) return base;
  return Math.max(1, Math.round(base * weaponDamageMultiplier(info, tier)));
}

function weaponCooldownAtTier(info = {}, tier = 0, baseCd = info.baseCd || 1) {
  const exact = info.tierStats?.cooldown?.[tier];
  if (typeof exact === "number") return exact;
  const mult = [1, 0.95, 0.9, 0.84][clamp(tier, 0, 3)] || 1;
  return Math.max(0.04, baseCd * mult);
}

function weaponCritBonusForTier(info = {}, tier = 0) {
  const exact = info.tierStats?.critRate?.[tier];
  if (typeof exact === "number") return Math.max(0, exact - (info.critRate || 0));
  return 0;
}

function weaponPerSameDamage(info = {}, tier = 0) {
  const exact = info.tierStats?.perSameDamage?.[tier];
  if (typeof exact === "number") return exact;
  return (info.perSameDamage || 0) * (1 + tier * 0.5);
}

function weaponDamageValue(w, base) {
  return weaponDamageAtTier(weaponInfo[w.type], weaponTierIndex(w), base);
}

function weaponCooldownValue(w, baseCd) {
  return weaponCooldownAtTier(weaponInfo[w.type], weaponTierIndex(w), baseCd);
}

function weaponRangeValue(base) {
  return base + (game?.player?.rangeBonus || 0);
}

function weaponAimRange(w) {
  const info = weaponInfo[w.type];
  const tier = weaponTierIndex(w);
  if (!info) return 0;
  if (w.type === "aura") return weaponRangeValue(info.range + tier * 18);
  if (info.template === "melee" || ["rogueDagger", "crusher", "torch", "plank", "shield", "rock", "spikedShield", "thunderKnife", "circularSaw"].includes(w.type)) {
    return weaponRangeValue(info.range + tier * 8);
  }
  if (info.template === "mine" || w.type === "mine") return weaponRangeValue(260 + tier * 20);
  if (info.template === "turret" || w.type === "wrench" || w.type === "medicalTurret") return weaponRangeValue(360 + tier * 24);
  return weaponRangeValue(info.range + tier * (info.rangeGrowth || 0));
}

function projectileTravelRange(w, info = weaponInfo[w?.type]) {
  if (!w || !info) return weaponRangeValue(info?.range || 0);
  return weaponRangeValue((info.range || 0) + weaponTierIndex(w) * (info.rangeGrowth || 0));
}

function isMeleeWeaponInfo(info = {}, type = "") {
  const tags = info.tags || [];
  const projectileSpeed = Number(info.raw?.projectileSpeed || 0);
  const rangedLike = tags.includes("远程") || tags.includes("枪械") || tags.includes("投掷") || info.category === "投掷";
  const meleeFamily = ["徒手", "刀刃", "钝器", "原始"].includes(info.category) || tags.includes("近战") || tags.includes("刀刃") || tags.includes("钝器");
  if (info.template === "melee") return true;
  if (rangedLike && projectileSpeed > 0) return false;
  if (["spear", "hatchet", "ghostAxe", "knife", "chopper", "circularSaw", "hammer", "stone", "fist", "stick", "club", "cactusClub", "sword", "katana", "scissors", "spikedShield"].includes(type)) return true;
  return meleeFamily && projectileSpeed <= 0;
}

function meleeMotionStyle(info = {}, type = "") {
  const name = info.name || "";
  if (["hatchet", "ghostAxe"].includes(type) || /斧/.test(name)) return "slash";
  return "thrust";
}

function weaponTarget(w) {
  const p = game.player;
  return nearestEnemyFrom(p.x, p.y, weaponAimRange(w));
}

function meleeAttackRadius(w, info = weaponInfo[w?.type]) {
  if (!w || !info) return 0;
  return weaponRangeValue((info.range || 150) + weaponTierIndex(w) * 8);
}

function weaponDisplayName(type, tier = 0) {
  const info = weaponInfo[type];
  const tierInfo = weaponTierInfo(tier);
  return `${tierInfo.name}${info?.name || "未知武器"}`;
}

function canAcceptWeapon(g, type, tier = 0) {
  return g.weapons.length < WEAPON_SLOT_LIMIT;
}

function createWeaponInstance(type, tier = 0) {
  return {
    type,
    tier,
    level: tier + 1,
    cooldown: 0,
    angle: Math.random() * Math.PI * 2,
    aimAngle: 0,
    drawAim: 0,
    recoil: 0,
    kick: 0,
    swing: 0,
    thrust: 0,
    fireFlash: 0,
  };
}

function addWeapon(g, type, tier = 0, grantPassive = true) {
  const info = weaponInfo[type];
  if (!info) return;
  const nextTier = clamp(Math.round(tier || 0), 0, weaponTiers.length - 1);
  if (g.weapons.length >= WEAPON_SLOT_LIMIT) {
    pulseText(g, g.player.x, g.player.y - 62, "武器槽已满，请在商店手动合成", "#7d4455");
    return;
  }
  g.weapons.push(createWeaponInstance(type, nextTier));
  if (grantPassive) applyWeaponPassive(g, type, nextTier);
  pulseText(g, g.player.x, g.player.y - 62, `获得 ${weaponDisplayName(type, nextTier)}`, weaponTierInfo(nextTier).color);
}

function weaponTierBonus(info = {}, tier = 0) {
  const tags = info.tags || [];
  const bonus = { hp: 0, regen: 0, armor: 0, dodge: 0, crit: 0 };
  if (tier <= 0) return bonus;
  if (tags.includes("精准")) bonus.crit += tier * 0.03;
  if (tags.includes("原始")) bonus.hp += tier * 3;
  if (tags.includes("医疗")) bonus.regen += tier;
  if (tags.includes("中世纪")) {
    bonus.armor += tier;
    bonus.dodge += tier === 2 ? 0.03 : tier >= 3 ? 0.06 : 0;
  }
  return bonus;
}

function weaponTierBonusText(info = {}, tier = 0) {
  const bonus = weaponTierBonus(info, tier);
  const parts = [];
  if (bonus.crit) parts.push(`精准 +${Math.round(bonus.crit * 100)}% 暴击率`);
  if (bonus.hp) parts.push(`原始 +${bonus.hp} 最大生命`);
  if (bonus.regen) parts.push(`医疗 +${bonus.regen} 生命再生`);
  if (bonus.armor) parts.push(`中世纪 +${bonus.armor} 护甲`);
  if (bonus.dodge) parts.push(`+${Math.round(bonus.dodge * 100)}% 闪避`);
  return parts.join("，");
}

function applyWeaponTierBonus(g, type, toTier = 0, fromTier = -1) {
  const info = weaponInfo[type];
  if (!info) return;
  const next = weaponTierBonus(info, toTier);
  const prev = fromTier >= 0 ? weaponTierBonus(info, fromTier) : { hp: 0, regen: 0, armor: 0, dodge: 0, crit: 0 };
  const hp = next.hp - prev.hp;
  const regen = next.regen - prev.regen;
  const armor = next.armor - prev.armor;
  const dodge = next.dodge - prev.dodge;
  const crit = next.crit - prev.crit;
  if (hp > 0) {
    g.player.maxHp += hp;
    healPlayer(g, hp);
  }
  if (regen) g.player.regen += regen;
  if (armor > 0) addArmor(g, armor);
  if (dodge) g.player.dodge = Math.max(0, (g.player.dodge || 0) + dodge);
  if (crit) g.player.crit += crit;
}

function applyWeaponPassive(g, type, tier = 0) {
  const info = weaponInfo[type];
  const power = weaponDamageMultiplier(info, tier);
  applyWeaponTierBonus(g, type, tier);
  if (info?.armorBonus) addArmor(g, Math.max(1, Math.round(info.armorBonus * power)));
  if (info?.hpBonus) {
    const hp = Math.max(1, Math.round(info.hpBonus * power));
    g.player.maxHp += hp;
    healPlayer(g, hp);
  }
  if (type === "shield") {
    addArmor(g, 3 + Math.round(power * 3));
    g.player.speed = Math.max(120, g.player.speed * 0.95);
  }
  if (type === "spikedShield") addArmor(g, 1 + Math.round(power * 2));
}

function weaponPassiveValues(type, tier = 0) {
  const info = weaponInfo[type];
  if (!info) return { hp: 0, regen: 0, armor: 0, dodge: 0, crit: 0, speedDivisor: 1 };
  const power = weaponDamageMultiplier(info, tier);
  const values = { ...weaponTierBonus(info, tier), speedDivisor: 1 };
  if (info.armorBonus) values.armor += Math.max(1, Math.round(info.armorBonus * power));
  if (info.hpBonus) values.hp += Math.max(1, Math.round(info.hpBonus * power));
  if (type === "shield") {
    values.armor += 3 + Math.round(power * 3);
    values.speedDivisor = 0.95;
  }
  if (type === "spikedShield") values.armor += 1 + Math.round(power * 2);
  return values;
}

function removeArmor(g, amount) {
  if (!amount) return;
  g.player.maxArmor = Math.max(0, g.player.maxArmor - amount);
  g.player.armor = Math.min(g.player.armor, g.player.maxArmor);
}

function removeWeaponPassive(g, type, tier = 0) {
  const values = weaponPassiveValues(type, tier);
  if (values.hp) {
    g.player.maxHp = Math.max(1, g.player.maxHp - values.hp);
    g.player.hp = Math.min(g.player.hp, g.player.maxHp);
  }
  if (values.regen) g.player.regen = Math.max(0, g.player.regen - values.regen);
  if (values.armor) removeArmor(g, values.armor);
  if (values.dodge) g.player.dodge = Math.max(0, (g.player.dodge || 0) - values.dodge);
  if (values.crit) g.player.crit = Math.max(0, g.player.crit - values.crit);
  if (values.speedDivisor !== 1) g.player.speed /= values.speedDivisor;
}

function canMergeWeapon(g, type, tier = 0) {
  if (!g || tier >= weaponTiers.length - 1) return false;
  return g.weapons.filter((w) => w.type === type && weaponTierIndex(w) === tier).length >= 2;
}

function manualMergeWeapon(type, tier = 0) {
  if (!game || game.state !== "shop") return;
  const nextTier = clamp(Math.round(tier || 0), 0, weaponTiers.length - 1);
  if (!canMergeWeapon(game, type, nextTier)) return;
  const matches = game.weapons
    .map((w, index) => ({ w, index }))
    .filter(({ w }) => w.type === type && weaponTierIndex(w) === nextTier)
    .slice(0, 2);
  matches
    .map(({ index }) => index)
    .sort((a, b) => b - a)
    .forEach((index) => {
      const [removed] = game.weapons.splice(index, 1);
      removeWeaponPassive(game, removed.type, weaponTierIndex(removed));
    });
  const upgradedTier = nextTier + 1;
  game.weapons.push(createWeaponInstance(type, upgradedTier));
  applyWeaponPassive(game, type, upgradedTier);
  if (game.shop) game.shop.inspectWeaponKey = weaponInspectKey(type, upgradedTier);
  pulseText(game, game.player.x, game.player.y - 62, `合成 ${weaponDisplayName(type, upgradedTier)}`, weaponTierInfo(upgradedTier).color);
  playUiSound("buy");
  renderShop();
  updateHud();
}

function loop(now) {
  const dt = Math.min(0.033, (now - last) / 1000);
  last = now;
  if (game && game.state === "playing" && !paused) update(dt);
  draw();
  requestAnimationFrame(loop);
}

function update(dt) {
  const g = game;
  g.time += dt;
  g.roomBanner = Math.max(0, g.roomBanner - dt);
  updateCharacterTrait(g, dt);
  updatePlayer(dt);
  updateWeapons(dt);
  updateWave(dt);
  updateEnemies(dt);
  updateProjectiles(dt);
  updateDrops(dt);
  if (g.state === "playing" && g.roomState === "combat" && g.waveTimer > 0) queueEarnedStatRewards(g);
  updateEffects(dt);
  collectCollisions(dt);
  checkRoomClear(g);
  updateHud();
  if (g.player.hp <= 0) endRun(false);
}

function updatePlayer(dt) {
  const p = game.player;
  let mx = 0;
  let my = 0;
  if (keys.has("w") || keys.has("arrowup")) my -= 1;
  if (keys.has("s") || keys.has("arrowdown")) my += 1;
  if (keys.has("a") || keys.has("arrowleft")) mx -= 1;
  if (keys.has("d") || keys.has("arrowright")) mx += 1;
  if (pointer.active) {
    const dx = pointer.x - pointer.sx;
    const dy = pointer.y - pointer.sy;
    const len = Math.hypot(dx, dy);
    if (len > 8) {
      mx += dx / Math.max(70, len);
      my += dy / Math.max(70, len);
    }
  }
  const len = Math.hypot(mx, my) || 1;
  const traitSpeed = characterSpeedMultiplier(game);
  p.vx = (mx / len) * p.speed * traitSpeed;
  p.vy = (my / len) * p.speed * traitSpeed;
  if (Math.abs(p.vx) > 8) p.facing = p.vx < 0 ? -1 : 1;
  p.x = clamp(p.x + p.vx * dt, p.r, game.world.w - p.r);
  p.y = clamp(p.y + p.vy * dt, p.r, game.world.h - p.r);
  resolvePlayerObstacles();
  p.invuln = Math.max(0, p.invuln - dt);
  game.regenTick += dt;
  if (p.regen > 0 && game.regenTick >= 5) {
    game.regenTick = 0;
    p.hp = Math.min(p.maxHp, p.hp + p.regen);
    pulseText(game, p.x, p.y - 55, `+${roundStat(p.regen)}`, "#40c7a7");
  }
  if (p.armor < p.maxArmor && game.time - (p.lastDamageAt || 0) >= p.armorRecoverDelay) {
    p.armor = Math.min(p.maxArmor, p.armor + (p.armorRecoverRate + p.maxArmor * 0.035) * dt);
  }
  game.camera.x = clamp(p.x - canvas.width / 2, 0, Math.max(0, game.world.w - canvas.width));
  game.camera.y = clamp(p.y - canvas.height / 2, 0, Math.max(0, game.world.h - canvas.height));
}

function resolvePlayerObstacles() {
  const p = game.player;
  for (const obstacle of roomObstacles(currentRoom()).map(roomObstacleToWorld)) {
    resolveCircleObstacle(p, obstacle);
  }
}

function resolveEnemyObstacle(enemy) {
  for (const obstacle of roomObstacles(currentRoom()).map(roomObstacleToWorld)) {
    resolveCircleObstacle(enemy, obstacle);
  }
}

function resolveCircleObstacle(actor, obstacle) {
  if (obstacle.type === "circle") {
    const dx = actor.x - obstacle.x;
    const dy = actor.y - obstacle.y;
    const d = Math.hypot(dx, dy) || 1;
    const min = actor.r + obstacle.r;
    if (d < min) {
      actor.x += (dx / d) * (min - d);
      actor.y += (dy / d) * (min - d);
    }
    return;
  }

  const nearestX = clamp(actor.x, obstacle.x, obstacle.x + obstacle.w);
  const nearestY = clamp(actor.y, obstacle.y, obstacle.y + obstacle.h);
  const dx = actor.x - nearestX;
  const dy = actor.y - nearestY;
  const d = Math.hypot(dx, dy) || 1;
  if (dx === 0 && dy === 0) {
    const left = Math.abs(actor.x - obstacle.x);
    const right = Math.abs(obstacle.x + obstacle.w - actor.x);
    const top = Math.abs(actor.y - obstacle.y);
    const bottom = Math.abs(obstacle.y + obstacle.h - actor.y);
    const min = Math.min(left, right, top, bottom);
    if (min === left) actor.x = obstacle.x - actor.r;
    else if (min === right) actor.x = obstacle.x + obstacle.w + actor.r;
    else if (min === top) actor.y = obstacle.y - actor.r;
    else actor.y = obstacle.y + obstacle.h + actor.r;
    return;
  }
  if (d < actor.r) {
    actor.x += (dx / d) * (actor.r - d);
    actor.y += (dy / d) * (actor.r - d);
  }
}

function updateWave(dt) {
  const room = currentRoom(game);
  if (game.roomState !== "combat" || (room.template.boss && game.mode.endless)) return;
  game.waveTimer = Math.max(0, game.waveTimer - dt);
  game.spawn -= dt;
  if (game.waveTimer > 0 && game.spawn <= 0 && game.enemies.length < game.enemyCap) {
    const batch = game.encounter?.batch || 1;
    for (let i = 0; i < batch && game.enemies.length < game.enemyCap; i++) {
      spawnWaveReinforcement(game, room, i);
    }
    game.spawn = spawnDelayFor(game, room.index + 1);
  }
}

function spawnWaveReinforcement(g, room, order = 0) {
  const index = room.index + 1;
  const type = pickEnemyType(index, g.encounter);
  spawnEnemyInRoom(g, room, type, index, g.roomEnemyTotal + order + Math.floor(Math.random() * room.template.spawns.length));
}

function updateWeapons(dt) {
  const ready = [];
  for (const w of game.weapons) {
    const info = weaponInfo[w.type];
    if (!info && w.type !== "orbit") continue;
    const tier = weaponTierIndex(w);
    w.recoil = Math.max(0, (w.recoil || 0) - dt * 5.4);
    w.kick = Math.max(0, (w.kick || 0) - dt * 6.2);
    w.swing = Math.max(0, (w.swing || 0) - dt * 4.8);
    w.thrust = Math.max(0, (w.thrust || 0) - dt * 4.4);
    w.fireFlash = Math.max(0, (w.fireFlash || 0) - dt * 7.4);
    if (w.type === "orbit") {
      w.angle += dt * (2.8 + tier * 0.28);
      damageOrbit(w);
      continue;
    }
    const target = weaponTarget(w);
    w.hasTarget = Boolean(target);
    const idleAim = Math.atan2(game.player.vy || 0, game.player.vx || 1);
    const desiredAim = target ? Math.atan2(target.y - game.player.y, target.x - game.player.x) : (w.aimAngle ?? idleAim);
    w.aimAngle = desiredAim;
    w.drawAim = lerpAngle(w.drawAim ?? desiredAim, desiredAim, target ? Math.min(1, dt * 12) : Math.min(1, dt * 4.5));
    if (!target) continue;
    w.cooldown -= dt * game.player.fireRate * characterFireRateMultiplier(game);
    if (w.cooldown > 0) continue;
    ready.push({
      w,
      info,
      target,
      distance: Math.hypot(target.x - game.player.x, target.y - game.player.y),
    });
  }
  if (!ready.length) return;
  ready.sort((a, b) => a.distance - b.distance);
  const next = ready[0];
  fireWeapon(next.w, next.target);
  next.w.cooldown = weaponCooldownValue(next.w, next.info.baseCd);
}

function fireWeapon(w, target) {
  const p = game.player;
  const info = weaponInfo[w.type];
  if (!target || !info) return;
  const angle = Math.atan2(target.y - p.y, target.x - p.x);
  w.aimAngle = angle;
  triggerWeaponMotion(w, info, angle);
  game.weaponShotOrigin = weaponMuzzlePoint(w, angle);
  const tier = weaponTierIndex(w);
  if (isMeleeWeaponInfo(info, w.type)) {
    meleeStrike(w, angle);
    game.weaponShotOrigin = null;
    return;
  }
  if (info.template) {
    fireTemplateWeapon(w, info, angle, tier);
    game.weaponShotOrigin = null;
    return;
  }
  if (w.type === "blaster") {
    const shots = 1 + Math.floor(tier / 2);
    for (let i = 0; i < shots; i++) {
      const a = angle + (i - (shots - 1) / 2) * 0.16;
      shoot(a, 540, 9, weaponDamageValue(w, info.damage), 1, info.color, weaponRangeValue(info.range) / 540, false, info);
    }
  }
  if (w.type === "carrot") {
    const shots = 1 + Math.floor(tier / 3);
    for (let i = 0; i < shots; i++) {
      const a = angle + (i - (shots - 1) / 2) * 0.28;
      shoot(a, 470, 12, weaponDamageValue(w, info.damage), 1, info.color, weaponRangeValue(info.range) / 470, false, info, {
        explodeRadius: weaponRangeValue(70 + tier * 18),
        knockback: info.knockback,
      });
    }
  }
  if (w.type === "bow") {
    const shots = 3 + tier;
    for (let i = 0; i < shots; i++) {
      const a = angle + (i - (shots - 1) / 2) * 0.22;
      shoot(a, 420, 8, weaponDamageValue(w, info.damage), 1, info.color, weaponRangeValue(info.range) / 420, true, info);
    }
  }
  if (w.type === "aura") {
    const radius = weaponRangeValue(info.range + tier * 18);
    const dmg = scaledDamage(weaponDamageValue(w, info.damage), info);
    for (const e of game.enemies) {
      if (dist(e, p) <= radius + e.r) hurtEnemy(e, dmg, "#ff6f9c", p.x, p.y, 0.55, info);
    }
    spawnRing(game, p.x, p.y, radius, "#ff6f9c", 0.42);
    if (game.char.id === "bear") p.hp = Math.min(p.maxHp, p.hp + 0.35 + tier * 0.2);
  }
  if (w.type === "mine") {
    placeMine(p.x + rand(-35, 35), p.y + rand(-35, 35), 14, weaponDamageValue(w, info.damage), weaponRangeValue(105 + tier * 18), info, 1.15);
  }
  if (["rogueDagger", "crusher", "torch", "plank", "shield", "rock", "spikedShield", "thunderKnife", "circularSaw"].includes(w.type)) {
    meleeStrike(w, angle);
  }
  if (["medicalGun", "laserGun", "magicWand"].includes(w.type)) {
    const speed = w.type === "laserGun" ? 760 : w.type === "magicWand" ? 420 : 560;
    const extra = {
      homing: w.type === "magicWand" ? 4.5 : 0,
      healFruitChance: w.type === "medicalGun" ? 0.15 : 0,
      knockback: info.knockback,
    };
    shoot(angle, speed, w.type === "laserGun" ? 8 : 10, weaponDamageValue(w, info.damage), 1, info.color, weaponRangeValue(info.range) / speed, false, info, extra);
  }
  if (w.type === "wrench") {
    deployTurret(w, p.x + rand(-60, 60), p.y + rand(-60, 60));
  }
  if (w.type === "landmine") {
    placeMine(p.x + rand(-80, 80), p.y + rand(-80, 80), 15, weaponDamageValue(w, info.damage), weaponRangeValue(125 + tier * 15), info, 1.3);
  }
  if (w.type === "medicalTurret") {
    deployMedStation(w, p.x + rand(-70, 70), p.y + rand(-70, 70));
  }
  if (w.type === "flamethrower") {
    flameCone(w, angle);
  }
  if (["pulverizer", "explosiveBomb", "rocketLauncher"].includes(w.type)) {
    const speed = w.type === "pulverizer" ? 360 : w.type === "rocketLauncher" ? 500 : 430;
    const radius = (w.type === "rocketLauncher" ? 160 : w.type === "explosiveBomb" ? 135 : 105) + tier * 22;
    shoot(angle, speed, w.type === "pulverizer" ? 18 : 14, weaponDamageValue(w, info.damage), 1, info.color, weaponRangeValue(info.range) / speed, false, info, {
      explodeRadius: weaponRangeValue(radius),
      maxHpDamage: w.type === "pulverizer" ? 0.025 + tier * 0.006 : 0,
      knockback: info.knockback,
    });
  }
  game.weaponShotOrigin = null;
}

function fireTemplateWeapon(w, info, angle, tier = 0) {
  const p = game.player;
  w.shotsFired = (w.shotsFired || 0) + 1;
  const base = weaponDamageValue(w, info.damage) + sameWeaponBonus(w, info);
  if (isMeleeWeaponInfo(info, w.type) || info.template === "melee") {
    meleeStrike(w, angle);
    return;
  }
  if (info.template === "flame") {
    flameCone(w, angle);
    return;
  }
  if (info.template === "mine") {
    placeMine(p.x + rand(-55, 55), p.y + rand(-55, 55), 14, base, weaponRangeValue(info.mineRadius || 120), info, 1.25);
    return;
  }
  if (info.template === "turret") {
    deployTurret(w, p.x + rand(-70, 70), p.y + rand(-70, 70));
    return;
  }
  const every = info.everyNth;
  const everyCrit = info.everyNthCrit;
  const strongShot = every && w.shotsFired % every.n === 0;
  const pellets = info.pellets || 1;
  const spread = info.spread || 0;
  for (let i = 0; i < pellets; i++) {
    const a = angle + (i - (pellets - 1) / 2) * (spread / Math.max(1, pellets - 1 || 1)) + (pellets > 1 ? rand(-0.035, 0.035) : 0);
    shoot(a, info.speed || 600, info.projectileSize || (pellets > 1 ? 6 : 9), base * (strongShot ? every.damage : 1), info.pierce || 1, info.color, projectileTravelRange(w, info) / (info.speed || 600), Boolean(info.wave), info, {
      weaponTier: tier,
      explodeRadius: info.explodeRadius ? weaponRangeValue(info.explodeRadius + tier * 16) : 0,
      knockback: info.knockback,
      burn: info.burn ? { dps: 4 + tier, time: 2.6 } : null,
      homing: info.homing || 0,
      forceCrit: everyCrit && w.shotsFired % everyCrit === 0,
      slow: info.slow,
      charm: info.charm,
      chain: info.chain ? info.chain + tier : 0,
      bounce: info.bounce || 0,
    });
  }
  if (info.overheatEvery && w.shotsFired % info.overheatEvery === 0) w.cooldown += 1.1;
}

function sameWeaponBonus(w, info) {
  if (!info.perSameDamage && !info.tierStats?.perSameDamage) return 0;
  const same = game.weapons.filter((owned) => owned.type === w.type).length;
  return Math.max(0, same - 1) * weaponPerSameDamage(info, weaponTierIndex(w));
}

function triggerWeaponMotion(w, info = {}, angle = 0) {
  const tags = info.tags || [];
  const heavy = tags.includes("重型") || tags.includes("爆炸") || info.price >= 80;
  const melee = isMeleeWeaponInfo(info, w.type);
  const style = meleeMotionStyle(info, w.type);
  const rapid = tags.includes("快速") || info.baseCd <= 0.25;
  w.drawAim = w.drawAim ?? angle;
  w.aimAngle = angle;
  w.attackStyle = style;
  w.recoil = Math.max(w.recoil || 0, heavy ? 1.25 : melee ? 0.34 : rapid ? 0.52 : 0.72);
  w.kick = Math.max(w.kick || 0, heavy ? 1.05 : melee ? 0.34 : 0.78);
  w.swing = Math.max(w.swing || 0, melee && style !== "thrust" ? 1.15 : heavy ? 0.48 : 0.34);
  w.thrust = Math.max(w.thrust || 0, melee && style === "thrust" ? 1.15 : melee && style === "punch" ? 0.78 : 0);
  w.fireFlash = Math.max(w.fireFlash || 0, melee ? 0.18 : rapid ? 0.55 : 1);
  w.motionSeed = (w.motionSeed || Math.random() * Math.PI * 2) + 0.71;
}

function weaponMuzzlePoint(w, angle = 0) {
  if (Number.isFinite(w.muzzleX) && Number.isFinite(w.muzzleY)) {
    return { x: w.muzzleX, y: w.muzzleY };
  }
  const p = game.player;
  return {
    x: p.x + Math.cos(angle) * (p.r + 34),
    y: p.y + Math.sin(angle) * (p.r + 34),
  };
}

function meleeStrike(w, angle) {
  const p = game.player;
  const info = weaponInfo[w.type];
  const tier = weaponTierIndex(w);
  const radius = meleeAttackRadius(w, info);
  const baseDamage = weaponDamageValue(w, info.damage) + sameWeaponBonus(w, info) + (w.type === "rock" ? p.armor * 1.5 : 0);
  const style = meleeMotionStyle(info, w.type);
  const arc = style === "thrust" ? 0.28 : info.arc || (w.type === "rogueDagger" || w.type === "thunderKnife" ? 0.85 : 1.25);
  const hitX = p.x + Math.cos(angle) * radius * 0.55;
  const hitY = p.y + Math.sin(angle) * radius * 0.55;
  for (const e of game.enemies) {
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d > radius + e.r) continue;
    const enemyAngle = Math.atan2(e.y - p.y, e.x - p.x);
    if (angleDelta(angle, enemyAngle) > arc) continue;
    const before = e.hp;
    const extraDamage = info.currentHpDamage ? e.hp * info.currentHpDamage : 0;
    const dealt = scaledDamage(baseDamage + extraDamage, info, { weaponTier: tier });
    hurtEnemy(e, dealt, info.color, p.x, p.y, info.knockback / 24, info);
    if (info.lifesteal && Math.random() < info.lifesteal) healPlayer(game, Math.max(0.25, dealt * 0.03));
    if (w.type === "crusher") {
      e.damageDown = 0.85;
      e.damageDownTimer = 3;
    }
    if (w.type === "torch") applyBurn(e, 2.5 + tier * 1.2, 3.2, info.color);
    if (w.type === "plank" && before > 0 && e.hp <= 0) spawnBurningShards(e.x, e.y, info);
    if (info.onHitShards) spawnBurningShards(e.x, e.y, info, info.onHitShards + tier, 0.5);
    if (info.explodeChance && Math.random() < info.explodeChance) {
      game.projectiles.push({ type: "mine", x: e.x, y: e.y, vx: 0, vy: 0, r: 4, dmg: dealt * 0.6, pierce: 999, life: 0.02, radius: 95 + tier * 12, color: info.color, knockback: info.knockback, weapon: info });
    }
    if (info.critMoney && before > 0 && e.hp <= 0 && Math.random() < 0.24 + p.crit) {
      game.coins.push({ x: e.x + rand(-10, 10), y: e.y + rand(-10, 10), r: 7, value: 1 });
    }
  }
  if (style !== "thrust") {
    spawnSlash(game, hitX, hitY, radius * 0.72, info.color, angle);
  }
}

function placeMine(x, y, r, damage, radius, info, life = 1.2) {
  game.projectiles.push({
    type: "mine",
    x,
    y,
    vx: 0,
    vy: 0,
    r,
    dmg: scaledDamage(damage, info),
    pierce: 999,
    life,
    radius,
    color: info.color,
    knockback: info.knockback,
    weapon: info,
  });
}

function deployTurret(w, x, y) {
  const info = weaponInfo[w.type] || weaponInfo.wrench;
  const tier = weaponTierIndex(w);
  game.projectiles.push({
    type: "turret",
    x: clamp(x, 60, game.world.w - 60),
    y: clamp(y, 60, game.world.h - 60),
    vx: 0,
    vy: 0,
    r: 20,
    dmg: weaponDamageValue(w, info.damage),
    pierce: 999,
    life: 7 + tier * 0.9,
    cooldown: 0,
    fireCd: Math.max(0.34, 0.72 - tier * 0.055),
    color: info.color,
    weapon: info,
    weaponTier: tier,
  });
  spawnRing(game, x, y, 48, info.color, 0.35);
}

function deployMedStation(w, x, y) {
  const info = weaponInfo[w.type] || weaponInfo.wrench;
  const tier = weaponTierIndex(w);
  game.projectiles.push({
    type: "medStation",
    x: clamp(x, 60, game.world.w - 60),
    y: clamp(y, 60, game.world.h - 60),
    vx: 0,
    vy: 0,
    r: 22,
    dmg: 0,
    pierce: 999,
    life: 7 + tier,
    cooldown: 0,
    fireCd: Math.max(1.15, info.baseCd - tier * 0.12),
    heal: 2 + tier * 1.4 + game.player.armor * 0.18,
    color: info.color,
  });
  spawnRing(game, x, y, 70, info.color, 0.45);
}

function flameCone(w, angle) {
  const p = game.player;
  const info = weaponInfo[w.type] || weaponInfo.flamethrower;
  const tier = weaponTierIndex(w);
  const range = weaponRangeValue(info.range + tier * 12);
  for (const e of game.enemies) {
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d > range + e.r) continue;
    const enemyAngle = Math.atan2(e.y - p.y, e.x - p.x);
    if (angleDelta(angle, enemyAngle) > 0.58) continue;
    hurtEnemy(e, scaledDamage(weaponDamageValue(w, info.damage), info, { weaponTier: tier }), info.color, p.x, p.y, info.knockback / 42, info);
    applyBurn(e, 2.6 + tier * 1.2, 2.8, info.color);
  }
  for (let i = 0; i < 3; i++) {
    const a = angle + rand(-0.46, 0.46);
    shoot(a, 520, rand(5, 9), weaponDamageValue(w, info.damage), 1, info.color, range / 520, false, info, {
      burn: { dps: 2 + tier * 0.65, time: 2.4 },
      weaponTier: tier,
      knockback: info.knockback * 0.35,
    });
  }
}

function spawnBurningShards(x, y, info, count = 3, damageScale = 1) {
  for (let i = 0; i < count; i++) {
    const a = Math.PI * 2 * (i / count) + rand(-0.18, 0.18);
    game.projectiles.push({
      type: "shot",
      x,
      y,
      vx: Math.cos(a) * 430,
      vy: Math.sin(a) * 430,
      r: 8,
      dmg: scaledDamage((info.damage || 6) * damageScale, info),
      pierce: 1,
      life: 0.7,
      color: "#ff873d",
      weapon: info,
      burn: { dps: 5, time: 2.5 },
      knockback: 12,
    });
  }
}

function shoot(angle, speed, r, dmg, pierce, color, life, wave = false, weapon = null, extra = {}) {
  const p = game.player;
  const origin = extra.origin || game.weaponShotOrigin || {
    x: p.x + Math.cos(angle) * (p.r + 34),
    y: p.y + Math.sin(angle) * (p.r + 34),
  };
  spawnMuzzleFlash(game, origin.x, origin.y, color, angle);
  const now = performance.now() / 1000;
  if (now - audio.lastShootAt > 0.045) {
    audio.lastShootAt = now;
    playImportedSample(weapon?.tags?.includes("快速") || weapon?.name?.includes("冲锋") ? "smg" : "gun", 0.34, 0.04);
  }
  game.projectiles.push({
    type: wave ? "wave" : "shot",
    x: origin.x + Math.cos(angle) * 4,
    y: origin.y + Math.sin(angle) * 4,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r,
    dmg: scaledDamage(dmg, weapon, extra),
    pierce,
    life,
    color,
    weapon,
    ...extra,
  });
}

function scaledDamage(base, weapon = {}, extra = {}) {
  const p = game.player;
  const tier = extra.weaponTier ?? extra.tier ?? 0;
  const critChance = p.crit + p.luck * 0.35 + characterCritBonus(game) + (weapon.critRate || 0) + weaponCritBonusForTier(weapon, tier);
  const critPower = Math.max(p.critPower, weapon.critMult || 1);
  const crit = extra.forceCrit || Math.random() < critChance;
  const tags = weapon.tags || [];
  const scaling = weapon.scaling || {};
  const flat =
    (p.attack || 0) +
    (p.meleeDamage || 0) * (scaling.melee ?? (tags.includes("近战") ? 1 : 0)) +
    (p.rangedDamage || 0) * (scaling.ranged ?? (tags.includes("远程") ? 1 : 0)) +
    (p.elementalDamage || 0) * (scaling.elemental ?? (tags.includes("元素") || weapon.category === "元素" ? 1 : 0)) +
    (p.engineeringDamage || 0) * (scaling.engineering ?? (tags.includes("工程") || weapon.category === "工程" ? 1 : 0)) +
    (p.armor || 0) * (scaling.armor || 0) +
    (p.maxHp || 0) * (scaling.maxHp || 0) +
    (game.level || 1) * (scaling.level || 0);
  return (base + flat) * p.dmg * characterDamageMultiplier(game) * (crit ? critPower : 1);
}

function damageOrbit(w) {
  const p = game.player;
  const info = weaponInfo[w.type] || weaponInfo.circularSaw;
  if (!info) return;
  const tier = weaponTierIndex(w);
  const count = 1 + Math.floor(tier / 2);
  for (let i = 0; i < count; i++) {
    const a = w.angle + (Math.PI * 2 * i) / count;
    const ox = p.x + Math.cos(a) * weaponRangeValue(82 + tier * 5);
    const oy = p.y + Math.sin(a) * weaponRangeValue(82 + tier * 5);
    for (const e of game.enemies) {
      const key = `${e.id}-${i}`;
      const t = game.orbitHits.get(key) || 0;
      if (game.time - t < 0.36) continue;
      if (Math.hypot(e.x - ox, e.y - oy) < e.r + 18) {
        game.orbitHits.set(key, game.time);
        hurtEnemy(e, scaledDamage(weaponDamageValue(w, info.damage), info), info.color, ox, oy, 0.7, info);
      }
    }
  }
}

let enemyId = 1;

function spawnEnemy(type, x, y, roomLevel) {
  const info = enemyTypes[type];
  const difficulty = currentDifficulty();
  const roomGrowth = Math.max(0, roomLevel - 1);
  const hpScale = 1 + roomGrowth * 0.075 + (info.rank === "elite" ? 0.15 : 0) + (info.rank === "boss" ? roomGrowth * 0.035 : 0);
  const dmgScale = 1 + roomGrowth * 0.03;
  const rawHp = (info.hp || 1) + roomGrowth * (info.hpGrowth || 0);
  const rawDmg = (info.dmg || 1) + roomGrowth * (info.dmgGrowth || 0);
  const finalDoubleBoss = info.rank === "boss" && !game.mode.endless && game.room === game.map.length && (difficulty.bossCount || 1) > 1;
  const bossHpMultiplier = finalDoubleBoss ? (difficulty.bossHp || 0.75) : 1;
  const hp = Math.round((info.rawSource === "apk" ? rawHp : info.hp * hpScale) * difficulty.enemyHp * bossHpMultiplier);
  const speedJitter = info.speedRandomization ? rand(-info.speedRandomization, info.speedRandomization) : 0;
  const enemy = {
    id: enemyId++,
    type,
    rank: info.rank,
    behavior: info.behavior || "chase",
    element: info.element,
    armor: info.armor || 0,
    weak: info.weak || [],
    resist: info.resist || [],
    img: info.img,
    name: info.name,
    x,
    y,
    r: info.r,
    hp,
    maxHp: hp,
    speed: Math.max(22, (info.speed + speedJitter) + (info.rawSource === "apk" ? roomLevel * 0.8 : roomLevel * 1.2)),
    dmg: (info.rawSource === "apk" ? rawDmg : info.dmg * dmgScale) * difficulty.enemyDmg,
    color: info.color,
    xp: info.xp,
    coin: info.coin,
    attackRange: info.attackRange || 0,
    attackCd: info.attackCd || 0,
    attackTimer: rand(0.3, info.attackCd || 1.2),
    projectileSpeed: info.projectileSpeed || 320,
    healRange: info.healRange || 0,
    healTimer: rand(0.6, 1.4),
    wobble: Math.random() * Math.PI * 2,
  };
  game.enemies.push(enemy);
}

function updateEnemies(dt) {
  const p = game.player;
  for (const e of game.enemies) {
    e.wobble += dt * 5;
    e.hit = Math.max(0, (e.hit || 0) - dt);
    e.flash = Math.max(0, (e.flash || 0) - dt);
    e.damageDownTimer = Math.max(0, (e.damageDownTimer || 0) - dt);
    e.slowTimer = Math.max(0, (e.slowTimer || 0) - dt);
    e.charmedTimer = Math.max(0, (e.charmedTimer || 0) - dt);
    if (e.damageDownTimer <= 0) e.damageDown = 1;
    if (e.burnTime > 0) {
      e.burnTime -= dt;
      e.hp -= (e.burnDps || 0) * dt;
      e.flash = Math.max(e.flash || 0, 0.035);
      if (Math.random() < dt * 2.6) spawnSpark(game, e.x, e.y, e.burnColor || "#ff873d", 2);
      if (e.hp <= 0) killEnemy(e);
    }
    const dxp = p.x - e.x;
    const dyp = p.y - e.y;
    const playerDistance = Math.hypot(dxp, dyp);
    const away = e.charmedTimer > 0 ? Math.PI : 0;
    const a = Math.atan2(dyp, dxp) + away;
    const zig = e.type === "charger" ? Math.sin(e.wobble) * 0.48 : 0;
    const statusSpeed = (e.slowTimer > 0 ? 0.58 : 1) * (e.charmedTimer > 0 ? 0.72 : 1);
    if (e.behavior === "support") updateSupportEnemy(e, dt);
    if (e.behavior === "shooter" || e.behavior === "support") updateRangedEnemy(e, dt, playerDistance, a);
    const holdRange = e.behavior === "shooter" ? e.attackRange * 0.72 : e.behavior === "support" ? e.attackRange * 0.62 : 0;
    const moveAway = holdRange && playerDistance < holdRange ? Math.PI : 0;
    const shouldHold = holdRange && playerDistance > holdRange && playerDistance < e.attackRange * 0.95;
    if (!shouldHold) {
      e.x += Math.cos(a + zig + moveAway) * e.speed * statusSpeed * dt;
      e.y += Math.sin(a + zig + moveAway) * e.speed * statusSpeed * dt;
    }
    resolveEnemyObstacle(e);
    e.x = clamp(e.x, e.r, game.world.w - e.r);
    e.y = clamp(e.y, e.r, game.world.h - e.r);
  }
  game.enemies = game.enemies.filter((e) => e.hp > 0);
}

function updateRangedEnemy(e, dt, playerDistance, angleToPlayer) {
  if (!e.attackRange || e.charmedTimer > 0) return;
  e.attackTimer -= dt;
  if (playerDistance > e.attackRange || e.attackTimer > 0) return;
  e.attackTimer = e.attackCd + rand(-0.25, 0.35);
  const spread = e.rank === "elite" ? 0.16 : 0.08;
  const shots = e.rank === "elite" ? 3 : 1;
  for (let i = 0; i < shots; i++) {
    const a = angleToPlayer + (i - (shots - 1) / 2) * spread;
    game.projectiles.push({
      type: "enemyShot",
      x: e.x + Math.cos(a) * (e.r + 8),
      y: e.y + Math.sin(a) * (e.r + 8),
      vx: Math.cos(a) * e.projectileSpeed,
      vy: Math.sin(a) * e.projectileSpeed,
      r: e.rank === "elite" ? 8 : 6,
      dmg: e.dmg * 0.7,
      pierce: 1,
      life: 1.7,
      color: e.color,
      knockback: 10,
    });
  }
  spawnMuzzleFlash(game, e.x + Math.cos(angleToPlayer) * e.r, e.y + Math.sin(angleToPlayer) * e.r, e.color, angleToPlayer);
}

function updateSupportEnemy(e, dt) {
  e.healTimer -= dt;
  if (e.healTimer > 0) return;
  e.healTimer = 2.6;
  let healed = 0;
  for (const ally of game.enemies) {
    if (ally === e || ally.hp <= 0 || ally.hp >= ally.maxHp) continue;
    if (Math.hypot(ally.x - e.x, ally.y - e.y) > e.healRange) continue;
    ally.hp = Math.min(ally.maxHp, ally.hp + 2.5);
    ally.flash = Math.max(ally.flash || 0, 0.08);
    healed += 1;
    if (healed >= 4) break;
  }
  if (healed > 0) spawnRing(game, e.x, e.y, e.healRange, e.color, 0.34);
}

function updateProjectiles(dt) {
  for (const b of game.projectiles) {
    b.life -= dt;
    if (b.homing) steerProjectile(b, dt);
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.type === "wave") b.r += dt * 10;
    if (b.type === "enemyShot") {
      const p = game.player;
      if (p.invuln <= 0 && Math.hypot(p.x - b.x, p.y - b.y) < p.r + b.r) {
        damagePlayerFromProjectile(b);
        b.life = 0;
        b.pierce = 0;
      }
      continue;
    }
    if (b.type === "turret") {
      b.cooldown -= dt;
      if (b.cooldown <= 0) {
        const target = nearestEnemyFrom(b.x, b.y, 520);
        if (target) {
          const a = Math.atan2(target.y - b.y, target.x - b.x);
          game.projectiles.push({
            type: "shot",
            x: b.x + Math.cos(a) * 24,
            y: b.y + Math.sin(a) * 24,
            vx: Math.cos(a) * 560,
            vy: Math.sin(a) * 560,
            r: 8,
            dmg: scaledDamage(b.dmg, b.weapon, { weaponTier: b.weaponTier || 0 }),
            pierce: 1,
            life: 0.9,
            color: b.color,
            weapon: b.weapon,
            weaponTier: b.weaponTier || 0,
            knockback: b.weapon.knockback,
          });
          b.cooldown = b.fireCd;
        }
      }
    }
    if (b.type === "medStation") {
      b.cooldown -= dt;
      if (b.cooldown <= 0 && dist(b, game.player) <= 175) {
        healPlayer(game, b.heal);
        pulseText(game, game.player.x, game.player.y - 54, `+${Math.round(b.heal)}`, b.color);
        spawnRing(game, b.x, b.y, 82, b.color, 0.38);
        b.cooldown = b.fireCd;
      }
    }
    if (b.type === "mine" && b.life <= 0) {
      const radius = b.radius || 120;
      for (const e of game.enemies) {
        if (Math.hypot(e.x - b.x, e.y - b.y) < radius + e.r) hurtEnemy(e, b.dmg, b.color, b.x, b.y, (b.knockback || 25) / 22, b.weapon);
      }
      spawnRing(game, b.x, b.y, radius, b.color, 0.45);
    }
  }
  for (const b of game.projectiles) {
    if (b.type === "enemyShot") continue;
    if (["mine", "turret", "medStation"].includes(b.type)) continue;
    for (const e of game.enemies) {
      if (b.pierce <= 0 || b.life <= 0 || e.hp <= 0) continue;
      if (Math.hypot(e.x - b.x, e.y - b.y) < e.r + b.r) {
        const before = e.hp;
        const bonus = b.maxHpDamage ? e.maxHp * b.maxHpDamage : 0;
        hurtEnemy(e, b.dmg + bonus, b.color, b.x, b.y, b.type === "wave" ? 0.8 : (b.knockback || 20) / 24, b.weapon);
        if (b.burn) applyBurn(e, b.burn.dps, b.burn.time, b.color);
        if (b.slow) applySlow(e, 1.8);
        if (b.chain) chainLightning(e, b, b.chain);
        if (b.charm && e.hp < e.maxHp * 0.35 && Math.random() < 0.22) charmEnemy(e, b);
        if (b.healFruitChance && Math.random() < b.healFruitChance) dropLifeFruit(e.x, e.y);
        if (b.explodeRadius) explodeProjectile(b);
        if (b.weapon?.name === "粉碎者") {
          e.damageDown = 0.85;
          e.damageDownTimer = 3;
        }
        if (b.onKillShards && before > 0 && e.hp <= 0) spawnBurningShards(e.x, e.y, b.weapon);
        b.pierce -= 1;
        spawnImpact(game, b.x, b.y, b.color, b.type === "shot" ? 1 : 0.75);
      }
    }
  }
  game.projectiles = game.projectiles.filter((b) => b.life > 0 && b.pierce > 0);
}

function damagePlayerFromProjectile(b) {
  const p = game.player;
  if ((p.dodge || 0) > 0 && Math.random() < p.dodge) {
    pulseText(game, p.x, p.y - 58, "闪避", "#46c76f");
    spawnImpact(game, p.x, p.y, "#46c76f", 0.45);
    p.invuln = Math.max(p.invuln, 0.16);
    return;
  }
  const dmg = Math.max(0.35, b.dmg * (100 / (100 + p.armor * 8)) * (p.damageTaken || 1));
  const armorBlock = Math.min(p.armor, dmg * 0.6);
  p.armor = Math.max(0, p.armor - armorBlock);
  p.hp -= Math.max(0, dmg - armorBlock);
  p.lastDamageAt = game.time;
  p.invuln = Math.max(p.invuln, 0.18);
  if (settings.shake) game.shake = Math.max(game.shake, 5);
  spawnImpact(game, p.x, p.y, "#fffaf6", 0.38);
}

function steerProjectile(b, dt) {
  const target = nearestEnemyFrom(b.x, b.y, 420);
  if (!target) return;
  const speed = Math.hypot(b.vx, b.vy) || 1;
  const desired = Math.atan2(target.y - b.y, target.x - b.x);
  const current = Math.atan2(b.vy, b.vx);
  const next = current + clamp(normalizeAngle(desired - current), -b.homing * dt, b.homing * dt);
  b.vx = Math.cos(next) * speed;
  b.vy = Math.sin(next) * speed;
}

function explodeProjectile(b) {
  const radius = b.explodeRadius;
  for (const e of game.enemies) {
    if (e.hp <= 0) continue;
    if (Math.hypot(e.x - b.x, e.y - b.y) <= radius + e.r) {
      hurtEnemy(e, b.dmg * 0.75, b.color, b.x, b.y, (b.knockback || 36) / 18, b.weapon);
    }
  }
  spawnRing(game, b.x, b.y, radius, b.color, 0.45);
  b.life = 0;
  b.pierce = 0;
}

function damageTypeTags(weapon = {}) {
  return new Set([weapon.category, ...(weapon.tags || [])].filter(Boolean));
}

function adjustedEnemyDamage(e, dmg, weapon = null) {
  if (!weapon) return dmg;
  const tags = damageTypeTags(weapon);
  let mult = 1;
  if ((e.weak || []).some((tag) => tags.has(tag))) mult *= 1.18;
  if ((e.resist || []).some((tag) => tags.has(tag))) mult *= 0.82;
  if (tags.has("爆炸") && e.rank !== "boss") mult *= 1.04;
  if (tags.has("穿透") && e.armor > 0) mult *= 1.08;
  const armor = Math.max(0, e.armor || 0);
  return Math.max(0.35, dmg * mult * (100 / (100 + armor * 8)));
}

function applySlow(e, time = 1.6) {
  e.slowTimer = Math.max(e.slowTimer || 0, time);
}

function chainLightning(origin, b, count = 1) {
  let current = origin;
  const hit = new Set([origin.id]);
  for (let i = 0; i < count; i++) {
    let next = null;
    let best = 150 ** 2;
    for (const e of game.enemies) {
      if (e.hp <= 0 || hit.has(e.id)) continue;
      const d = (e.x - current.x) ** 2 + (e.y - current.y) ** 2;
      if (d < best) {
        best = d;
        next = e;
      }
    }
    if (!next) return;
    hit.add(next.id);
    hurtEnemy(next, b.dmg * 0.58, b.color, current.x, current.y, 0.45, b.weapon);
    applySlow(next, 1.1);
    current = next;
  }
}

function charmEnemy(e, b) {
  e.charmedTimer = Math.max(e.charmedTimer || 0, 2.2);
  e.damageDown = Math.min(e.damageDown || 1, 0.55);
  e.damageDownTimer = Math.max(e.damageDownTimer || 0, 2.2);
  spawnRing(game, e.x, e.y, e.r + 24, b.color, 0.32);
}

function hurtEnemy(e, dmg, color, sourceX = e.x, sourceY = e.y, force = 1, weapon = null) {
  const actual = adjustedEnemyDamage(e, dmg, weapon);
  e.hp -= actual;
  playHitSound(force);
  e.hit = Math.max(e.hit || 0, 0.16);
  e.flash = Math.max(e.flash || 0, 0.09);
  const dx = e.x - sourceX;
  const dy = e.y - sourceY;
  const d = Math.hypot(dx, dy) || 1;
  const push = (force + (game.player.knockbackBonus || 0) / 32) * (e.rank === "boss" ? 8 : e.rank === "elite" ? 16 : 24);
  e.x += (dx / d) * push;
  e.y += (dy / d) * push;
  if (settings.shake) game.shake = Math.max(game.shake, Math.min(10, force * (e.rank === "boss" ? 8 : 4)));
  spawnImpact(game, e.x, e.y, color, force);
  spawnHitBurst(game, e.x, e.y, sourceX, sourceY, color, force, weapon);
  if (settings.damageText && Math.random() < 0.24) pulseText(game, e.x, e.y - e.r, Math.round(actual), color);
  if (e.hp <= 0) killEnemy(e);
}

function killEnemy(e) {
  game.kills += 1;
  game.roomKills += 1;
  onCharacterKill(game, e);
  const value = e.xp;
  game.gems.push({ x: e.x, y: e.y, r: 8 + Math.min(8, value * 0.8), value });
  if (Math.random() < 0.18 + game.player.luck + game.player.coinBonus) {
    game.coins.push({ x: e.x + rand(-12, 12), y: e.y + rand(-12, 12), r: 7, value: e.coin });
  }
  if (e.type === "splitter" && Math.random() < 0.65) {
    for (let i = 0; i < 2 && game.enemies.length < game.enemyCap; i++) {
      spawnEnemy(rawEnemyFromPool(rawEnemyPools.normal, Math.random() < 0.5 ? "jelly" : "crumb"), e.x + rand(-42, 42), e.y + rand(-42, 42), game.room);
      game.roomEnemyTotal += 1;
    }
  }
  spawnSpark(game, e.x, e.y, e.color, e.rank === "boss" ? 22 : e.rank === "elite" ? 12 : 8);
}

function onCharacterKill(g, enemy) {
  if (g.char.id !== "cat") return;
  const t = g.trait;
  t.cheerKills = (t.cheerKills || 0) + 1;
  if (t.cheerTimer > 0) t.cheerTimer = Math.min(6, t.cheerTimer + 0.45);
  if (t.cheerKills >= 10) {
    t.cheerKills = 0;
    t.cheerTimer = Math.max(t.cheerTimer || 0, 4);
    pulseText(g, enemy.x, enemy.y - 42, "应援热潮！", "#7b8cff");
    spawnRing(g, enemy.x, enemy.y, 78, "#7b8cff", 0.38);
  }
}

function tryCharacterBlockDamage(g) {
  if (g.char.id !== "bear") return false;
  const t = g.trait;
  if (!t?.umbrellaReady) return false;
  t.umbrellaReady = false;
  t.umbrellaCooldown = 8;
  t.umbrellaHaste = 2;
  g.player.invuln = Math.max(g.player.invuln, 0.25);
  pulseText(g, g.player.x, g.player.y - 70, "雨伞格挡", "#50a7ff");
  spawnRing(g, g.player.x, g.player.y, 74, "#50a7ff", 0.44);
  return true;
}

function onCharacterMaterial(g, value) {
  if (g.char.id !== "dumpling") return;
  const t = g.trait;
  t.collectProgress = (t.collectProgress || 0) + value;
  while (t.collectProgress >= 6) {
    t.collectProgress -= 6;
    t.collectStacks = (t.collectStacks || 0) + 1;
    healPlayer(g, 1);
    pulseText(g, g.player.x, g.player.y - 72, `收纳 +${t.collectStacks}`, "#40c7a7");
  }
}

function collectCollisions(dt) {
  const p = game.player;
  for (const e of game.enemies) {
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d < e.r + p.r && p.invuln <= 0) {
      if (tryCharacterBlockDamage(game)) {
        continue;
      }
      if ((p.dodge || 0) > 0 && Math.random() < p.dodge) {
        p.invuln = Math.max(p.invuln, 0.18);
        pulseText(game, p.x, p.y - 58, "闪避", "#46c76f");
        spawnImpact(game, p.x, p.y, "#46c76f", 0.45);
        continue;
      }
      const raw = e.dmg * (e.damageDown || 1) * dt * 1.8;
      const dmg = Math.max(1.2 * dt, raw * (100 / (100 + p.armor * 9)) * (p.damageTaken || 1));
      const armorBlock = Math.min(p.armor, dmg * 0.78);
      p.armor = Math.max(0, p.armor - armorBlock);
      p.hp -= Math.max(0, dmg - armorBlock);
      p.lastDamageAt = game.time;
      const spikeLevel = weaponLevel("spikedShield");
      if (spikeLevel > 0) reflectDamage(e, dmg * (0.25 + spikeLevel * 0.04));
      if (settings.shake) game.shake = Math.max(game.shake, 7);
      if (Math.random() < 0.12) spawnImpact(game, p.x, p.y, "#fffaf6", 0.32);
    }
  }
}

function updateDrops(dt) {
  const p = game.player;
  const magnetRange = p.magnet + characterMagnetBonus(game);
  pullAndCollect(game.gems, p, magnetRange, (gem) => {
    game.xp += gem.value;
  }, dt);
  pullAndCollect(game.coins, p, magnetRange * 0.85, (coin) => {
    if (coin.type === "fruit") {
      healPlayer(game, coin.heal);
      pulseText(game, p.x, p.y - 48, `+${Math.round(coin.heal)}`, "#40c7a7");
      return;
    }
    game.sugar += coin.value;
    onCharacterMaterial(game, coin.value);
    playPickupSound();
    pulseText(game, p.x, p.y - 48, `材料 +${coin.value}`, "#40c7a7");
  }, dt);
}

function pullAndCollect(items, p, range, onCollect, dt) {
  for (const item of items) {
    const dx = p.x - item.x;
    const dy = p.y - item.y;
    const d = Math.hypot(dx, dy);
    if (d < range) {
      const pull = (1 - d / range) * 720;
      item.x += (dx / Math.max(1, d)) * pull * dt;
      item.y += (dy / Math.max(1, d)) * pull * dt;
    }
    if (d < p.r + item.r) {
      item.dead = true;
      onCollect(item);
    }
  }
  for (let i = items.length - 1; i >= 0; i--) if (items[i].dead) items.splice(i, 1);
}

function queueEarnedStatRewards(g) {
  let gained = 0;
  while (g.xp >= g.xpNeed) {
    g.xp -= g.xpNeed;
    g.level += 1;
    g.pendingStatRewards += 1;
    gained += 1;
    g.xpNeed = Math.floor(g.xpNeed * 1.32 + 14);
  }
  if (gained > 0) pulseText(g, g.player.x, g.player.y - 86, `属性点 +${gained}（本关结束选择）`, "#b16cff");
}

function openStatRewardPanel(g) {
  g.state = "levelup";
  g.pendingChoices = randomAttributeRewards(4);
  renderUpgrades(`属性点奖励 · 剩余 ${g.pendingStatRewards}`);
  ui.shopPanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  ui.levelPanel.classList.remove("hidden");
  playSceneTransition("属性选择", "level");
}

function randomItems(count) {
  const choices = [];
  const used = new Set();
  while (choices.length < count && used.size < itemPool.length) {
    const item = rollItem(game?.player?.luck || 0);
    if (used.has(item.id)) continue;
    used.add(item.id);
    choices.push(item);
  }
  return choices;
}

function rollAttributeRarity(luck = 0) {
  const lucky = clamp(luck, 0, 0.6);
  const roll = Math.random();
  if (roll < 0.58 - lucky * 0.22) return "common";
  if (roll < 0.88 - lucky * 0.12) return "uncommon";
  if (roll < 0.985 - lucky * 0.035) return "epic";
  return "legendary";
}

function randomAttributeRewards(count) {
  const choices = [];
  const used = new Set();
  while (choices.length < count && used.size < attributeRewardDefs.length) {
    const def = attributeRewardDefs[Math.floor(Math.random() * attributeRewardDefs.length)];
    if (used.has(def.id)) continue;
    used.add(def.id);
    const rarity = rollAttributeRarity(game?.player?.luck || 0);
    const value = def.values[rarity];
    choices.push({
      id: `attr_${def.id}_${rarity}`,
      name: def.name,
      rarity,
      tags: def.tags,
      desc: `+${value}${def.name}`,
      value,
      effect: (g) => def.apply(g, value),
    });
  }
  return choices;
}

function rollItem(luck = 0) {
  const rarityRoll = Math.random();
  const lucky = clamp(luck, 0, 0.6);
  const rarity =
    rarityRoll < 0.46 - lucky * 0.24 ? "common" :
    rarityRoll < 0.75 - lucky * 0.16 ? "uncommon" :
    rarityRoll < 0.93 - lucky * 0.08 ? "rare" :
    rarityRoll < 0.99 - lucky * 0.025 ? "epic" :
    "legendary";
  const nonWeaponItems = itemPool.filter((item) => !item.weapon);
  const pool = nonWeaponItems.filter((item) => item.rarity === rarity);
  const fallback = pool.length ? pool : nonWeaponItems;
  return fallback[Math.floor(Math.random() * fallback.length)];
}

function renderUpgrades(title = "选择一个成长方向") {
  ui.levelPanel.querySelector("h2").textContent = title;
  ui.upgradeGrid.innerHTML = "";
  game.pendingChoices.forEach((u) => {
    const card = document.createElement("button");
    card.className = `upgrade-card attribute-choice rarity-${u.rarity}`;
    card.innerHTML = `
      <strong>+${u.value}${u.name}</strong>
    `;
    card.addEventListener("click", () => {
      applyItem(game, u);
      if (game.pendingStatRewards > 0) {
        game.pendingStatRewards = Math.max(0, game.pendingStatRewards - 1);
        if (game.pendingStatRewards > 0) openStatRewardPanel(game);
        else if (game.queuedShopAfterRewards) openShopPanel(game);
        else {
          game.state = "playing";
          ui.levelPanel.classList.add("hidden");
        }
      }
      else {
        game.state = "playing";
        ui.levelPanel.classList.add("hidden");
      }
    });
    ui.upgradeGrid.appendChild(card);
  });
  if (ui.rerollUpgradeBtn) {
    ui.rerollUpgradeBtn.innerHTML = `刷新选项 ${crystalMarkup(game.upgradeRerollCost || 4)}`;
    ui.rerollUpgradeBtn.disabled = game.sugar < (game.upgradeRerollCost || 4);
  }
}

function rerollUpgradeChoices() {
  if (!game || game.state !== "levelup") return;
  const cost = game.upgradeRerollCost || 4;
  if (game.sugar < cost) return;
  game.sugar -= cost;
  game.upgradeRerolls = (game.upgradeRerolls || 0) + 1;
  game.upgradeRerollCost = cost + 2 + Math.floor(game.upgradeRerolls / 2);
  game.pendingChoices = randomAttributeRewards(4);
  renderUpgrades(`属性点奖励 · 剩余 ${game.pendingStatRewards}`);
  updateHud();
}

function applyItem(g, item) {
  g.items.push(item.id);
  item.effect(g);
  if (g.player.maxArmor !== undefined) g.player.maxArmor = Math.max(g.player.maxArmor, g.player.armor);
  pulseText(g, g.player.x, g.player.y - 72, item.name, rarityColor(item.rarity));
}

function countOwnedItems(g, itemId) {
  return (g.items || []).filter((id) => id === itemId).length;
}

function addArmor(g, amount) {
  g.player.maxArmor += amount;
  g.player.armor = Math.min(g.player.maxArmor, g.player.armor + amount);
}

function rarityLabel(rarity) {
  return { common: "普通", uncommon: "精良", rare: "精良", epic: "史诗", legendary: "传说" }[rarity] || rarity;
}

function rarityColor(rarity) {
  return { common: "#f7f7f3", uncommon: "#46c76f", rare: "#46c76f", epic: "#b16cff", legendary: "#ff4f61" }[rarity] || "#f7f7f3";
}

function weaponRarity(weapon) {
  if (weapon.price >= 100) return "legendary";
  if (weapon.price >= 70) return "epic";
  if (weapon.price >= 35) return "uncommon";
  return "common";
}

function updateEffects(dt) {
  game.shake = Math.max(0, game.shake - dt * 18);
  for (const fx of game.effects) {
    fx.life -= dt;
    fx.age += dt;
    fx.x += (fx.vx || 0) * dt;
    fx.y += (fx.vy || 0) * dt;
  }
  game.effects = game.effects.filter((fx) => fx.life > 0);
  game.hurtTimer = Math.max(0, game.hurtTimer - dt);
}

function spawnRing(g, x, y, r, color, life) {
  g.effects.push({ type: "ring", x, y, r, color, life, max: life, age: 0 });
}

function spawnMuzzleFlash(g, x, y, color, angle) {
  g.effects.push({ type: "muzzle", x, y, color, angle, r: 22, life: 0.12, max: 0.12, age: 0 });
}

function spawnHitBurst(g, x, y, sourceX, sourceY, color, power = 1, weapon = null) {
  const angle = Math.atan2(y - sourceY, x - sourceX);
  const tags = weapon?.tags || [];
  const count = tags.includes("爆炸") ? 12 : tags.includes("近战") ? 8 : 5;
  for (let i = 0; i < count; i++) {
    const a = angle + rand(-0.9, 0.9) + (i - count / 2) * 0.045;
    const speed = rand(90, tags.includes("爆炸") ? 260 : 190) * Math.max(0.55, power);
    g.effects.push({
      type: "streak",
      x,
      y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      len: rand(10, tags.includes("近战") ? 28 : 20),
      angle: a,
      color,
      life: rand(0.16, 0.28),
      max: 0.28,
      age: 0,
    });
  }
  if (tags.includes("元素") || tags.includes("连锁")) {
    g.effects.push({ type: "zap", x, y, r: 22 + power * 18, color, life: 0.18, max: 0.18, age: 0 });
  }
}

function spawnSpark(g, x, y, color, count = 6) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    g.effects.push({
      type: "spark",
      x,
      y,
      vx: Math.cos(a) * rand(30, 180),
      vy: Math.sin(a) * rand(30, 180),
      r: rand(3, 7),
      color,
      life: rand(0.22, 0.55),
      max: 0.55,
      age: 0,
    });
  }
}

function spawnImpact(g, x, y, color, power = 1) {
  const count = Math.round(5 + power * 7);
  spawnSpark(g, x, y, color, count);
  g.effects.push({
    type: "impact",
    x,
    y,
    r: 16 + power * 14,
    color,
    life: 0.18,
    max: 0.18,
    age: 0,
  });
}

function pulseText(g, x, y, text, color) {
  g.effects.push({ type: "text", x, y, text, color, life: 0.75, max: 0.75, age: 0, vy: -38 });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!game) {
    drawBackdropOnly();
    return;
  }
  const g = game;
  ctx.save();
  const shakeX = g.shake > 0 ? rand(-g.shake, g.shake) : 0;
  const shakeY = g.shake > 0 ? rand(-g.shake, g.shake) : 0;
  ctx.translate(-g.camera.x + shakeX, -g.camera.y + shakeY);
  drawWorld(g);
  drawDrops(g);
  drawProjectiles(g);
  drawEnemies(g);
  drawPlayer(g);
  drawEffects(g);
  ctx.restore();
  drawRoomBanner(g);
  drawDamageFlash(g);
  if (pointer.active && g.state === "playing") drawJoystick();
  if (paused) drawPause();
}

function drawBackdropOnly() {
  if (images.arena.complete) ctx.drawImage(images.arena, 0, 0, canvas.width, canvas.height);
  drawImportedAtmosphere(canvas.width, canvas.height, performance.now() / 1000, 0.26);
  ctx.fillStyle = "rgba(255, 250, 246, 0.42)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawWorld(g) {
  if (images.arena.complete) {
    ctx.drawImage(images.arena, 0, 0, g.world.w, g.world.h);
  } else {
    ctx.fillStyle = "#bfece2";
    ctx.fillRect(0, 0, g.world.w, g.world.h);
  }
  if (currentRoom(g)?.rawZone) {
    drawImportedMapTexture(g);
    drawImportedAtmosphere(g.world.w, g.world.h, performance.now() / 1000, 0.16);
  }
  const room = currentRoom(g);
  ctx.strokeStyle = room?.rawZone ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.16)";
  ctx.lineWidth = 2;
  const grid = room?.rawZone ? 240 : 160;
  for (let x = 0; x <= g.world.w; x += grid) line(x, 0, x, g.world.h);
  for (let y = 0; y <= g.world.h; y += grid) line(0, y, g.world.w, y);
  ctx.strokeStyle = "rgba(43,34,36,0.34)";
  ctx.lineWidth = 10;
  ctx.strokeRect(0, 0, g.world.w, g.world.h);
  drawRoomObstacles(g);
  drawRoomDoors(g);
}

function drawImportedMapTexture(g) {
  const room = currentRoom(g);
  const tileKeys = ["importedTile1", "importedTile2", "importedTile3", "importedTile4", "importedTile5", "importedTile6"];
  const key = room?.template?.tileKey || tileKeys[Math.abs(hashString(room?.template?.id || "room")) % tileKeys.length];
  const img = images[key] || images[tileKeys[Math.abs(hashString(room?.template?.id || "room")) % tileKeys.length]];
  if (!img?.complete) return;
  ctx.save();
  ctx.globalAlpha = room?.rawZone ? 0.34 : 0.12;
  const size = room?.rawZone ? 160 : 96;
  for (let y = 0; y < g.world.h; y += size) {
    for (let x = 0; x < g.world.w; x += size) {
      ctx.drawImage(img, x, y, size, size);
    }
  }
  if (room?.rawZone && images.importedShopBg?.complete) {
    ctx.globalAlpha = 0.18;
    const bgScale = Math.max(g.world.w / images.importedShopBg.width, g.world.h / images.importedShopBg.height);
    const bw = images.importedShopBg.width * bgScale;
    const bh = images.importedShopBg.height * bgScale;
    ctx.drawImage(images.importedShopBg, (g.world.w - bw) / 2, (g.world.h - bh) / 2, bw, bh);
  }
  ctx.restore();
}

function drawImportedAtmosphere(width, height, time, alpha = 0.18) {
  const layers = [
    { key: "importedMistBack", speed: 8, scale: 1.1, opacity: alpha * 0.55 },
    { key: "importedMistMid", speed: -12, scale: 1.16, opacity: alpha * 0.72 },
    { key: "importedMistFront", speed: 18, scale: 1.22, opacity: alpha },
  ];
  ctx.save();
  for (const layer of layers) {
    const img = images[layer.key];
    if (!img?.complete) continue;
    const w = width * layer.scale;
    const h = height * layer.scale;
    const drift = ((time * layer.speed) % width) - (w - width) / 2;
    ctx.globalAlpha = layer.opacity;
    ctx.drawImage(img, drift - width, -(h - height) / 2, w, h);
    ctx.drawImage(img, drift, -(h - height) / 2, w, h);
    ctx.drawImage(img, drift + width, -(h - height) / 2, w, h);
  }
  ctx.restore();
}

function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) | 0;
  return hash;
}

function drawRoomObstacles(g) {
  for (const obstacle of roomObstacles(currentRoom(g)).map(roomObstacleToWorld)) {
    ctx.save();
    ctx.fillStyle = obstacle.type === "circle" ? "rgba(255, 202, 77, 0.82)" : "rgba(255, 250, 246, 0.86)";
    ctx.strokeStyle = "rgba(43, 34, 36, 0.36)";
    ctx.lineWidth = 6;
    if (obstacle.type === "circle") {
      ctx.beginPath();
      ctx.arc(obstacle.x, obstacle.y, obstacle.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.roundRect(obstacle.x, obstacle.y, obstacle.w, obstacle.h, 18);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawRoomDoors(g) {
  const room = currentRoom(g);
  const doorSize = 150;
  const doors = [
    { dir: "N", x: g.world.w / 2 - doorSize / 2, y: -4, w: doorSize, h: 18 },
    { dir: "S", x: g.world.w / 2 - doorSize / 2, y: g.world.h - 14, w: doorSize, h: 18 },
    { dir: "E", x: g.world.w - 14, y: g.world.h / 2 - doorSize / 2, w: 18, h: doorSize },
    { dir: "W", x: -4, y: g.world.h / 2 - doorSize / 2, w: 18, h: doorSize },
  ];
  for (const door of doors) {
    if (!room.template.exits.includes(door.dir)) continue;
    const connected = door.dir === room.exit || door.dir === room.entrance;
    ctx.fillStyle = connected ? "rgba(64, 199, 167, 0.86)" : "rgba(255, 202, 77, 0.54)";
    ctx.strokeStyle = "rgba(43, 34, 36, 0.34)";
    ctx.lineWidth = 4;
    ctx.fillRect(door.x, door.y, door.w, door.h);
    ctx.strokeRect(door.x, door.y, door.w, door.h);
  }
}

function drawDrops(g) {
  for (const gem of g.gems) {
    ctx.fillStyle = "#50a7ff";
    ctx.beginPath();
    ctx.moveTo(gem.x, gem.y - gem.r);
    ctx.lineTo(gem.x + gem.r, gem.y);
    ctx.lineTo(gem.x, gem.y + gem.r);
    ctx.lineTo(gem.x - gem.r, gem.y);
    ctx.closePath();
    ctx.fill();
  }
  for (const coin of g.coins) {
    if (coin.type === "fruit") {
      ctx.fillStyle = "#43d69a";
      ctx.beginPath();
      ctx.arc(coin.x, coin.y, coin.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#23795d";
      ctx.stroke();
    } else {
      drawCrystalDrop(coin.x, coin.y, coin.r);
    }
  }
}

function drawCrystalDrop(x, y, r) {
  const img = images.materialCrystal;
  ctx.save();
  ctx.translate(x, y);
  const bob = 1 + Math.sin(performance.now() / 180 + x * 0.01) * 0.05;
  ctx.scale(bob, bob);
  ctx.shadowColor = "rgba(64, 199, 167, 0.55)";
  ctx.shadowBlur = 14;
  if (img?.complete) drawImageContain(img, -r * 1.35, -r * 1.35, r * 2.7, r * 2.7);
  else {
    ctx.fillStyle = "#40c7a7";
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawProjectiles(g) {
  for (const b of g.projectiles) {
    ctx.save();
    ctx.translate(b.x, b.y);
    if (b.type === "mine") {
      drawMineProjectile(b);
      ctx.restore();
      continue;
    }
    if (b.type === "turret") {
      drawTurretProjectile(b);
      ctx.restore();
      continue;
    }
    if (b.type === "medStation") {
      drawMedStationProjectile(b);
      ctx.restore();
      continue;
    }
    if (b.type === "wave") {
      drawWaveProjectile(b);
      ctx.restore();
      continue;
    }
    if (b.type === "enemyShot") {
      drawEnemyShotProjectile(b);
      ctx.restore();
      continue;
    }
    drawShotProjectile(b);
    ctx.restore();
  }
}

function drawEnemyShotProjectile(b) {
  ctx.rotate(projectileAngle(b));
  const enemyBullet = images.importedBullet;
  if (enemyBullet?.complete) {
    drawImportedProjectileSprite(b, enemyBullet, 3.1, 1.45);
    return;
  }
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = b.color || "#b16cff";
  ctx.beginPath();
  ctx.ellipse(-b.r * 0.5, 0, b.r * 1.7, b.r * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#fffaf6";
  ctx.strokeStyle = "rgba(43,34,36,0.78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(b.r * 1.2, 0);
  ctx.lineTo(-b.r * 0.65, -b.r * 0.72);
  ctx.lineTo(-b.r * 0.3, 0);
  ctx.lineTo(-b.r * 0.65, b.r * 0.72);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = b.color || "#b16cff";
  ctx.beginPath();
  ctx.arc(-b.r * 0.15, 0, b.r * 0.28, 0, Math.PI * 2);
  ctx.fill();
}

function projectileAngle(b) {
  return Math.atan2(b.vy || 0, b.vx || 1);
}

function drawShotProjectile(b) {
  const weaponName = b.weapon?.name || "";
  const angle = projectileAngle(b);
  ctx.rotate(angle);
  const imported = projectileSpriteFor(b, weaponName);
  if (imported?.complete) {
    drawImportedProjectileSprite(b, imported, weaponName.includes("激光") ? 4.1 : 3.4, weaponName.includes("火") ? 2.2 : 1.45);
    return;
  }
  if (b.explodeRadius || weaponName.includes("火箭") || weaponName.includes("导弹") || weaponName.includes("爆炸") || weaponName.includes("粉碎机")) {
    drawRocketProjectile(b);
    return;
  }
  if (weaponName.includes("激光")) {
    drawLaserProjectile(b);
    return;
  }
  if (b.burn || weaponName.includes("火焰") || weaponName.includes("火炬")) {
    drawFlameProjectile(b);
    return;
  }
  if (b.homing || weaponName.includes("魔杖")) {
    drawArcaneDartProjectile(b);
    return;
  }
  if (weaponName.includes("医疗")) {
    drawMedicalDartProjectile(b);
    return;
  }
  drawMetalBulletProjectile(b);
}

function projectileSpriteFor(b, weaponName) {
  if (weaponName.includes("激光")) return images.importedBulletLaser;
  if (b.burn || weaponName.includes("火焰") || weaponName.includes("火炬")) return images.importedBulletFlame;
  if (weaponName.includes("电击") || b.chain) return images.importedBulletBolt;
  if (weaponName.includes("弩") || weaponName.includes("飞刀") || weaponName.includes("手里剑")) return images.importedBulletArrow;
  return images.importedBulletLong || images.importedBullet;
}

function drawImportedProjectileSprite(b, img, wScale = 3.2, hScale = 1.5) {
  ctx.save();
  ctx.globalAlpha = 0.34;
  ctx.strokeStyle = b.color || "#ffe6a3";
  ctx.lineWidth = Math.max(2, b.r * 0.28);
  ctx.lineCap = "round";
  line(-b.r * 2.4, 0, -b.r * 0.5, 0);
  ctx.restore();
  drawImageContain(img, -b.r * wScale * 0.5, -b.r * hScale * 0.5, b.r * wScale, b.r * hScale);
}

function drawMetalBulletProjectile(b) {
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = "rgba(255, 230, 166, 0.75)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  line(-b.r * 2.2, 0, -b.r * 0.45, 0);
  ctx.restore();
  ctx.fillStyle = "#d8b56a";
  ctx.strokeStyle = "rgba(43,34,36,0.78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(b.r * 1.35, 0);
  ctx.quadraticCurveTo(b.r * 0.55, -b.r * 0.55, -b.r * 0.8, -b.r * 0.42);
  ctx.lineTo(-b.r * 1.22, b.r * 0.42);
  ctx.quadraticCurveTo(b.r * 0.5, b.r * 0.55, b.r * 1.35, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff1b8";
  ctx.beginPath();
  ctx.ellipse(b.r * 0.28, -b.r * 0.18, b.r * 0.45, b.r * 0.13, -0.18, 0, Math.PI * 2);
  ctx.fill();
}

function drawRocketProjectile(b) {
  ctx.save();
  ctx.globalAlpha = 0.46;
  ctx.fillStyle = "rgba(255, 133, 66, 0.75)";
  ctx.beginPath();
  ctx.moveTo(-b.r * 1.05, 0);
  ctx.lineTo(-b.r * 2.25, -b.r * 0.45);
  ctx.lineTo(-b.r * 1.8, 0);
  ctx.lineTo(-b.r * 2.25, b.r * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#6f7f68";
  ctx.strokeStyle = "rgba(43,34,36,0.82)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-b.r * 0.95, -b.r * 0.46, b.r * 1.75, b.r * 0.92, b.r * 0.28);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = b.color || "#ff9d55";
  ctx.beginPath();
  ctx.moveTo(b.r * 1.42, 0);
  ctx.lineTo(b.r * 0.72, -b.r * 0.52);
  ctx.lineTo(b.r * 0.72, b.r * 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#3b4247";
  ctx.fillRect(-b.r * 0.95, -b.r * 0.54, b.r * 0.24, b.r * 1.08);
}

function drawLaserProjectile(b) {
  ctx.save();
  ctx.globalAlpha = 0.24;
  ctx.strokeStyle = b.color;
  ctx.lineWidth = b.r * 1.5;
  ctx.lineCap = "round";
  line(-b.r * 2.6, 0, b.r * 1.8, 0);
  ctx.restore();
  ctx.strokeStyle = "#dffaff";
  ctx.lineWidth = Math.max(2, b.r * 0.42);
  ctx.lineCap = "round";
  line(-b.r * 2.4, 0, b.r * 1.9, 0);
  ctx.fillStyle = b.color;
  ctx.beginPath();
  ctx.ellipse(b.r * 1.35, 0, b.r * 0.55, b.r * 0.28, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawFlameProjectile(b) {
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = "#ff4f41";
  ctx.beginPath();
  ctx.ellipse(-b.r * 0.45, 0, b.r * 1.35, b.r * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#ff873d";
  ctx.beginPath();
  ctx.moveTo(b.r * 1.2, 0);
  ctx.quadraticCurveTo(-b.r * 0.2, -b.r * 0.95, -b.r * 1.15, 0);
  ctx.quadraticCurveTo(-b.r * 0.2, b.r * 0.95, b.r * 1.2, 0);
  ctx.fill();
  ctx.fillStyle = "#ffe6a3";
  ctx.beginPath();
  ctx.ellipse(b.r * 0.1, 0, b.r * 0.55, b.r * 0.28, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawArcaneDartProjectile(b) {
  ctx.fillStyle = b.color || "#b16cff";
  ctx.strokeStyle = "rgba(43,34,36,0.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(b.r * 1.15, 0);
  ctx.lineTo(0, -b.r * 0.58);
  ctx.lineTo(-b.r * 1.05, 0);
  ctx.lineTo(0, b.r * 0.58);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.beginPath();
  ctx.arc(b.r * 0.25, -b.r * 0.15, b.r * 0.18, 0, Math.PI * 2);
  ctx.fill();
}

function drawMedicalDartProjectile(b) {
  ctx.fillStyle = "#f8fbf8";
  ctx.strokeStyle = "rgba(43,34,36,0.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-b.r * 1.2, -b.r * 0.36, b.r * 2.2, b.r * 0.72, b.r * 0.22);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = b.color || "#40c7a7";
  ctx.lineWidth = 2;
  line(-b.r * 0.1, -b.r * 0.22, -b.r * 0.1, b.r * 0.22);
  line(-b.r * 0.32, 0, b.r * 0.12, 0);
  ctx.fillStyle = "#cbd4dc";
  ctx.beginPath();
  ctx.moveTo(b.r * 1.45, 0);
  ctx.lineTo(b.r * 0.92, -b.r * 0.2);
  ctx.lineTo(b.r * 0.92, b.r * 0.2);
  ctx.closePath();
  ctx.fill();
}

function drawWaveProjectile(b) {
  const angle = projectileAngle(b);
  ctx.rotate(angle);
  ctx.strokeStyle = b.color;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-b.r * 1.35, -b.r * 0.52);
  ctx.quadraticCurveTo(0, -b.r * 0.95, b.r * 1.35, 0);
  ctx.quadraticCurveTo(0, b.r * 0.95, -b.r * 1.35, b.r * 0.52);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.72)";
  ctx.lineWidth = 2;
  line(-b.r * 0.85, 0, b.r * 0.7, 0);
}

function drawMineProjectile(b) {
  const pulse = 1 + Math.sin(performance.now() / 90) * 0.06;
  ctx.scale(pulse, pulse);
  ctx.fillStyle = "#4e5d6c";
  ctx.strokeStyle = "rgba(43,34,36,0.82)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, b.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * 2 * i) / 6;
    line(Math.cos(a) * b.r * 0.55, Math.sin(a) * b.r * 0.55, Math.cos(a) * b.r * 1.15, Math.sin(a) * b.r * 1.15);
  }
  ctx.fillStyle = b.color || "#ffca4d";
  ctx.beginPath();
  ctx.arc(0, 0, b.r * 0.34, 0, Math.PI * 2);
  ctx.fill();
}

function drawTurretProjectile(b) {
  ctx.fillStyle = "#8f7558";
  ctx.strokeStyle = "rgba(43,34,36,0.82)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-b.r * 0.75, -b.r * 0.6, b.r * 1.5, b.r * 1.2, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#3b4247";
  ctx.fillRect(b.r * 0.15, -b.r * 0.16, b.r * 1.15, b.r * 0.32);
}

function drawMedStationProjectile(b) {
  ctx.fillStyle = "#f8fbf8";
  ctx.strokeStyle = "rgba(43,34,36,0.82)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-b.r * 0.78, -b.r * 0.78, b.r * 1.56, b.r * 1.56, 8);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = b.color || "#5ed4b5";
  ctx.lineWidth = 5;
  line(0, -b.r * 0.42, 0, b.r * 0.42);
  line(-b.r * 0.42, 0, b.r * 0.42, 0);
}

function drawEnemies(g) {
  for (const e of g.enemies) {
    ctx.save();
    ctx.translate(e.x, e.y);
    const squash = 1 + Math.sin(e.wobble) * 0.045;
    const hitScale = 1 + (e.hit || 0) * 1.35;
    ctx.scale((hitScale / squash), hitScale * squash);
    if (e.rank === "elite") {
      ctx.fillStyle = "rgba(80, 167, 255, 0.18)";
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 13, 0, Math.PI * 2);
      ctx.fill();
    }
    if (e.rank === "boss") {
      ctx.fillStyle = "rgba(255, 79, 97, 0.18)";
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 18, 0, Math.PI * 2);
      ctx.fill();
    }
    const img = images[e.img];
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = "#2b2224";
    ctx.beginPath();
    ctx.ellipse(0, e.r * 0.74, e.r * 0.72, e.r * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (img?.complete) {
      const size = e.rank === "boss" ? e.r * 2.45 : e.rank === "elite" ? e.r * 2.55 : e.r * 2.65;
      ctx.save();
      ctx.shadowColor = e.color;
      ctx.shadowBlur = e.rank === "boss" ? 22 : e.rank === "elite" ? 16 : 8;
      drawImageContain(img, -size / 2, -size / 2, size, size);
      ctx.restore();
    } else {
      ctx.fillStyle = e.color;
      ctx.strokeStyle = "#2b2224";
      ctx.lineWidth = e.rank === "boss" ? 8 : e.rank === "elite" ? 6 : 4;
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    if (e.flash > 0) {
      ctx.globalAlpha = Math.min(0.72, e.flash * 7);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (e.rank === "boss" || e.rank === "elite") {
      const w = e.rank === "boss" ? 170 : 92;
      drawHealth(e.x - w / 2, e.y - e.r - 24, w, 10, e.hp / e.maxHp, e.color);
    }
  }
}

function drawMiniMap(g) {
  const size = 18;
  const gap = 8;
  const xs = g.map.rooms.map((r) => r.x);
  const ys = g.map.rooms.map((r) => r.y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const x0 = canvas.width - 190;
  const y0 = 18;
  ctx.save();
  ctx.fillStyle = "rgba(255, 250, 246, 0.86)";
  ctx.strokeStyle = "rgba(43,34,36,0.16)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x0 - 12, y0 - 12, 176, 116, 8);
  ctx.fill();
  ctx.stroke();
  g.map.rooms.forEach((room, i) => {
    const x = x0 + (room.x - minX) * (size + gap);
    const y = y0 + (room.y - minY) * (size + gap);
    ctx.fillStyle = i === g.map.currentIndex ? "#ff6f9c" : room.cleared ? "#40c7a7" : "#ffca4d";
    ctx.strokeStyle = "#2b2224";
    ctx.lineWidth = i === g.map.currentIndex ? 3 : 1.5;
    ctx.fillRect(x, y, size, size);
    ctx.strokeRect(x, y, size, size);
    if (room.exit && g.map.rooms[i + 1]) {
      const next = g.map.rooms[i + 1];
      const nx = x0 + (next.x - minX) * (size + gap);
      const ny = y0 + (next.y - minY) * (size + gap);
      ctx.strokeStyle = "rgba(43,34,36,0.48)";
      ctx.lineWidth = 3;
      line(x + size / 2, y + size / 2, nx + size / 2, ny + size / 2);
    }
  });
  ctx.restore();
}

function drawRoomBanner(g) {
  if (g.roomBanner <= 0) return;
  const room = currentRoom(g);
  const bannerW = Math.min(360, canvas.width - 28);
  const bannerX = (canvas.width - bannerW) / 2;
  ctx.save();
  ctx.globalAlpha = Math.min(1, g.roomBanner);
  ctx.fillStyle = "rgba(255, 250, 246, 0.86)";
  ctx.strokeStyle = "rgba(43,34,36,0.16)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(bannerX, 72, bannerW, 70, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#2b2224";
  ctx.font = `900 ${canvas.width < 420 ? 20 : 25}px Inter, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(`${g.mode.name} · ${g.room}/${g.map.length}`, canvas.width / 2, 112);
  ctx.font = `700 ${canvas.width < 420 ? 11 : 13}px Inter, sans-serif`;
  ctx.fillText(`${room.template.name} · ${g.encounter?.label || "普通关"} · 倒计时内尽量击杀并拾取材料`, canvas.width / 2, 133);
  ctx.restore();
}

function drawPlayer(g) {
  const p = g.player;
  const img = images[g.char.playImg || g.char.img];
  const motionOn = settings.motion;
  const moving = motionOn && Math.hypot(p.vx, p.vy) > 12;
  const step = motionOn ? g.time * (moving ? 12 : 4) : 0;
  const bounce = moving ? Math.sin(step) * 5 : Math.sin(step) * 1.8;
  const sway = moving ? Math.sin(step * 0.5) * 0.09 : Math.sin(step * 0.45) * 0.025;
  const lean = moving ? clamp(p.vx / Math.max(1, p.speed), -1, 1) * 0.16 : 0;
  const squashX = 1 + (moving ? Math.sin(step) * 0.025 : Math.sin(step) * 0.01);
  const squashY = 1 - (moving ? Math.sin(step) * 0.02 : Math.sin(step) * 0.008);
  const facing = p.facing || 1;
  ctx.save();
  ctx.translate(p.x, p.y + bounce);
  ctx.save();
  ctx.globalAlpha *= 0.24;
  ctx.fillStyle = "#2b2224";
  ctx.beginPath();
  ctx.ellipse(0, p.r + 24 - bounce * 0.35, p.r * (moving ? 0.82 : 0.74), p.r * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.rotate(lean + sway);
  ctx.scale(squashX * facing, squashY);
  ctx.shadowColor = "rgba(43,34,36,0.2)";
  ctx.shadowBlur = 10;
  if (img.complete) drawImageContain(img, -p.r - 22, -p.r - 27, (p.r + 22) * 2, (p.r + 25) * 2);
  ctx.restore();

  drawEquippedWeapons(g, bounce);

  for (const w of g.weapons.filter((w) => w.type === "orbit")) {
    const info = weaponInfo[w.type] || weaponInfo.circularSaw;
    if (!info) continue;
    const tier = weaponTierIndex(w);
    const count = 1 + Math.floor(tier / 2);
    for (let i = 0; i < count; i++) {
      const a = w.angle + (Math.PI * 2 * i) / count;
      const x = p.x + Math.cos(a) * weaponRangeValue(82 + tier * 5);
      const y = p.y + Math.sin(a) * weaponRangeValue(82 + tier * 5);
      ctx.fillStyle = info.color;
      ctx.strokeStyle = "#2b2224";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
}

function equippedWeaponSlot(index = 0) {
  const slots = [
    { side: 1, y: 0, x: 66 },
    { side: -1, y: 0, x: 66 },
    { side: 1, y: -62, x: 78 },
    { side: -1, y: -62, x: 78 },
    { side: 1, y: 62, x: 78 },
    { side: -1, y: 62, x: 78 },
  ];
  return slots[index % slots.length] || slots[0];
}

function drawEquippedWeapons(g, bounce = 0) {
  const p = g.player;
  const visible = g.weapons.filter((w) => w.type !== "orbit");
  visible.forEach((w, index) => {
    const info = weaponInfo[w.type];
    const sprite = weaponSprites[w.type];
    const slot = equippedWeaponSlot(index);
    const seed = w.motionSeed || index * 1.37;
    const float = Math.sin(g.time * 4.2 + index * 1.7) * 5;
    const idleSway = Math.sin(g.time * 2.4 + seed) * 0.045;
    const recoil = clamp(w.recoil || 0, 0, 1.35);
    const kick = clamp(w.kick || 0, 0, 1.1);
    const swing = clamp(w.swing || 0, 0, 1.15);
    const thrust = clamp(w.thrust || 0, 0, 1.15);
    const aim = w.drawAim ?? w.aimAngle ?? Math.atan2(p.vy || 0, p.vx || 1);
    const side = slot.side;
    const recoilEase = Math.sin(Math.min(1, recoil / 1.35) * Math.PI * 0.5);
    const kickEase = Math.sin(Math.min(1, kick / 1.1) * Math.PI * 0.5);
    const swingProgress = clamp(1 - swing / 1.15, 0, 1);
    const thrustProgress = clamp(1 - thrust / 1.15, 0, 1);
    const swingEase = Math.sin(swingProgress * Math.PI);
    const thrustEase = Math.sin(thrustProgress * Math.PI);
    const tierInfo = weaponTierInfo(weaponTierIndex(w));
    const isMelee = isMeleeWeaponInfo(info, w.type);
    const style = w.attackStyle || meleeMotionStyle(info, w.type);
    const baseX = p.x + slot.side * (p.r + slot.x);
    const baseY = p.y + bounce + slot.y + float * 0.45;
    let x = baseX - Math.cos(aim) * recoilEase * 10 + Math.cos(aim) * kickEase * 4;
    let y = baseY - Math.sin(aim) * recoilEase * 10 + Math.sin(aim) * kickEase * 4;
    let drawRot = aim + idleSway;
    let scaleX = 1 + kickEase * 0.09;
    let scaleY = 1 - kickEase * 0.035;
    let muzzleOffset = 40 + kickEase * 10 - recoilEase * 5;
    if (isMelee && style === "thrust") {
      const attackRadius = meleeAttackRadius(w, info);
      const sideOffset = slot.side * 11;
      const startX = p.x + Math.cos(aim) * (p.r + 24) + Math.cos(aim + Math.PI / 2) * sideOffset;
      const startY = p.y + bounce + Math.sin(aim) * (p.r + 24) + Math.sin(aim + Math.PI / 2) * sideOffset + slot.y * 0.24;
      const endX = p.x + Math.cos(aim) * Math.max(p.r + 34, attackRadius - 18) + Math.cos(aim + Math.PI / 2) * sideOffset;
      const endY = p.y + bounce + Math.sin(aim) * Math.max(p.r + 34, attackRadius - 18) + Math.sin(aim + Math.PI / 2) * sideOffset + slot.y * 0.12;
      x = startX + (endX - startX) * thrustEase;
      y = startY + (endY - startY) * thrustEase;
      drawRot = aim + idleSway * 0.35;
      scaleX = 1 + thrustEase * 0.2;
      scaleY = 1 - thrustEase * 0.08;
      muzzleOffset = 34 + thrustEase * Math.max(12, attackRadius * 0.14);
    } else if (isMelee) {
      const sweep = side * (0.92 - swingProgress * 1.84);
      const arcAim = aim + sweep * swingEase;
      x = baseX + Math.cos(arcAim) * swingEase * 30;
      y = baseY + Math.sin(arcAim) * swingEase * 30;
      drawRot = arcAim + side * (0.42 + swingEase * 0.32);
      scaleX = 1 + swingEase * 0.16;
      scaleY = 1 - swingEase * 0.06;
      muzzleOffset = 34 + swingEase * 12;
    }
    const renderRot = !isMelee && Math.cos(aim) < 0 ? drawRot + Math.PI : drawRot;
    const mirrorGunX = !isMelee && Math.cos(aim) < 0;
    const muzzleAngle = isMelee ? drawRot : aim;
    w.muzzleX = x + Math.cos(muzzleAngle) * muzzleOffset;
    w.muzzleY = y + Math.sin(muzzleAngle) * muzzleOffset;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = w.hasTarget ? 0.98 : 0.46;
    ctx.save();
    ctx.globalAlpha *= 0.22;
    ctx.fillStyle = "#2b2224";
    ctx.beginPath();
    ctx.ellipse(0, 18, 17, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.rotate(renderRot);
    ctx.translate(-recoilEase * 6 + kickEase * 4, 0);
    ctx.scale(scaleX * (mirrorGunX ? -1 : 1), scaleY);
    ctx.save();
    ctx.globalAlpha *= 0.2 + (w.fireFlash || 0) * 0.2;
    ctx.strokeStyle = tierInfo.color;
    ctx.lineWidth = 4 + (w.fireFlash || 0) * 2;
    ctx.beginPath();
    ctx.arc(0, 0, 20 + kickEase * 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    if (sprite?.complete) {
      ctx.save();
      ctx.shadowColor = tierInfo.color;
      ctx.shadowBlur = 7 + (w.fireFlash || 0) * 10;
      drawImageContain(sprite, -22 - kickEase * 2, -22 - kickEase * 2, 44 + kickEase * 4, 44 + kickEase * 4);
      ctx.restore();
    } else {
      ctx.fillStyle = "rgba(255,250,246,0.78)";
      ctx.strokeStyle = tierInfo.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-17, -13, 31, 25, 8);
      ctx.fill();
      ctx.stroke();
    }
    if (!isMelee) {
      ctx.strokeStyle = "rgba(43,34,36,0.52)";
      ctx.lineWidth = 3;
      line(9, 0, 32 + kickEase * 7, 0);
      ctx.strokeStyle = tierInfo.color;
      ctx.lineWidth = 1.6;
      line(11, 0, 34 + kickEase * 7, 0);
    } else if (style !== "thrust" && swingEase > 0.08) {
      ctx.save();
      ctx.globalAlpha *= 0.42;
      ctx.strokeStyle = tierInfo.color;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      line(-8, 0, 42 + swingEase * 12, 0);
      ctx.restore();
    }
    if (!isMelee && w.fireFlash > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.88, w.fireFlash);
      ctx.fillStyle = "#fffaf6";
      ctx.beginPath();
      ctx.ellipse(39 + kickEase * 7, 0, 13 + kickEase * 8, 4 + kickEase * 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = info?.color || tierInfo.color;
      ctx.beginPath();
      ctx.moveTo(42 + kickEase * 8, 0);
      ctx.lineTo(68 + kickEase * 16, -8 * w.fireFlash);
      ctx.lineTo(58 + kickEase * 11, 0);
      ctx.lineTo(68 + kickEase * 16, 8 * w.fireFlash);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (!isMelee && w.hasTarget) {
      ctx.save();
      ctx.globalAlpha = 0.32 + Math.sin(g.time * 18 + index) * 0.08;
      ctx.fillStyle = info?.color || tierInfo.color;
      ctx.beginPath();
      ctx.ellipse(38, 0, 7, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  });
}

function drawEffects(g) {
  for (const fx of g.effects) {
    const t = fx.life / fx.max;
    ctx.save();
    ctx.globalAlpha = Math.max(0, t);
    if (fx.type === "ring") {
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = 7 * t;
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, fx.r * (1 + fx.age * 0.8), 0, Math.PI * 2);
      ctx.stroke();
    }
    if (fx.type === "impact") {
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = 8 * t;
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, fx.r * (1 + fx.age * 4.2), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, Math.max(2, fx.r * 0.18 * t), 0, Math.PI * 2);
      ctx.fill();
    }
    if (fx.type === "muzzle") {
      ctx.translate(fx.x, fx.y);
      ctx.rotate(fx.angle || 0);
      ctx.fillStyle = fx.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(fx.r * (1.1 + fx.age * 4), -fx.r * 0.38 * t);
      ctx.lineTo(fx.r * (0.72 + fx.age * 2), 0);
      ctx.lineTo(fx.r * (1.1 + fx.age * 4), fx.r * 0.38 * t);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.78)";
      ctx.beginPath();
      ctx.ellipse(fx.r * 0.42, 0, fx.r * 0.3, fx.r * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (fx.type === "streak") {
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = Math.max(1, 5 * t);
      ctx.lineCap = "round";
      line(fx.x, fx.y, fx.x - Math.cos(fx.angle) * fx.len * t, fx.y - Math.sin(fx.angle) * fx.len * t);
    }
    if (fx.type === "zap") {
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = 4 * t;
      ctx.beginPath();
      const points = 9;
      for (let i = 0; i <= points; i++) {
        const a = (Math.PI * 2 * i) / points;
        const r = fx.r * (0.75 + (i % 2) * 0.2 + fx.age * 2);
        const x = fx.x + Math.cos(a) * r;
        const y = fx.y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    if (fx.type === "slash") {
      ctx.translate(fx.x, fx.y);
      ctx.rotate(fx.angle);
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = 16 * t;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, fx.r, -0.7, 0.7);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.82)";
      ctx.lineWidth = 6 * t;
      ctx.beginPath();
      ctx.arc(0, 0, fx.r * 0.82, -0.55, 0.55);
      ctx.stroke();
    }
    if (fx.type === "thrust") {
      ctx.translate(fx.x, fx.y);
      ctx.rotate(fx.angle);
      const len = fx.len * Math.sin((fx.age / Math.max(0.001, fx.max)) * Math.PI);
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = Math.max(2, 10 * t);
      ctx.lineCap = "round";
      line(0, 0, len, 0);
      ctx.strokeStyle = "rgba(255,255,255,0.86)";
      ctx.lineWidth = Math.max(1, 3.5 * t);
      line(8, 0, len * 0.92, 0);
      ctx.fillStyle = fx.color;
      ctx.beginPath();
      ctx.moveTo(len + 12 * t, 0);
      ctx.lineTo(len - 8 * t, -7 * t);
      ctx.lineTo(len - 8 * t, 7 * t);
      ctx.closePath();
      ctx.fill();
    }
    if (fx.type === "spark") {
      ctx.fillStyle = fx.color;
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, fx.r * t, 0, Math.PI * 2);
      ctx.fill();
    }
    if (fx.type === "text") {
      ctx.fillStyle = fx.color;
      ctx.font = "900 20px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(255,255,255,0.88)";
      ctx.lineWidth = 5;
      ctx.strokeText(fx.text, fx.x, fx.y);
      ctx.fillText(fx.text, fx.x, fx.y);
    }
    ctx.restore();
  }
}

function drawJoystick() {
  const dx = pointer.x - pointer.sx;
  const dy = pointer.y - pointer.sy;
  const len = Math.min(56, Math.hypot(dx, dy));
  const a = Math.atan2(dy, dx);
  ctx.save();
  ctx.globalAlpha = 0.6;
  ctx.fillStyle = "#fffaf6";
  ctx.strokeStyle = "rgba(43,34,36,0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(pointer.sx, pointer.sy, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ff6f9c";
  ctx.beginPath();
  ctx.arc(pointer.sx + Math.cos(a) * len, pointer.sy + Math.sin(a) * len, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDamageFlash(g) {
  return;
}

function drawPause() {
  ctx.fillStyle = "rgba(42,28,36,0.42)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fffaf6";
  ctx.font = "900 54px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("暂停", canvas.width / 2, canvas.height / 2);
}

function updateHud() {
  const p = game.player;
  ui.hpBar.style.width = `${clamp((p.hp / p.maxHp) * 100, 0, 100)}%`;
  ui.hpText.textContent = `生命 ${Math.ceil(p.hp)} / ${p.maxHp}`;
  ui.armorText.textContent = `护盾 ${Math.floor(p.armor)}/${Math.floor(p.maxArmor)}`;
  const room = currentRoom(game);
  const progress = game.xp / Math.max(1, game.xpNeed);
  ui.xpBar.style.width = `${clamp(progress * 100, 0, 100)}%`;
  ui.waveText.textContent = `${game.mode.name} ${game.room}/${game.map.length}`;
  ui.timeText.textContent = room.template.boss && game.mode.endless ? "Boss" : `${Math.ceil(game.waveTimer)}`;
  const trait = characterTraitText(game);
  ui.killText.textContent = `击败 ${game.kills}${game.pendingStatRewards ? ` · 属性点 ${game.pendingStatRewards}` : ""}${trait ? ` · ${trait}` : ""}`;
  if (ui.enemyText) {
    const ranks = new Set(game.enemies.map((e) => e.rank));
    const pressure = ranks.has("boss") ? "Boss" : ranks.has("elite") ? "精英" : game.encounter?.type === "swarm" ? "怪潮" : "普通";
    const ranged = game.enemies.some((e) => e.behavior === "shooter" || e.behavior === "support");
    const armored = game.enemies.some((e) => (e.armor || 0) >= 3);
    ui.enemyText.textContent = `${game.encounter?.label || pressure}${ranged ? " · 远程" : ""}${armored ? " · 重甲" : ""}`;
  }
  ui.coinText.innerHTML = crystalMarkup(game.sugar, "材料");
  renderWeaponHud();
  updateDebugDataset();
}

function renderWeaponHud() {
  if (!ui.weaponHud || !game) return;
  ui.weaponHud.classList.add("hidden");
  ui.weaponHud.innerHTML = "";
  ui.weaponHud.dataset.signature = "";
  return;
  const signature = game.weapons
    .map((w) => `${w.type}:${weaponTierIndex(w)}:${Math.ceil((w.cooldown || 0) * 10)}:${w.hasTarget ? 1 : 0}`)
    .join("|");
  if (ui.weaponHud.dataset.signature === signature) return;
  ui.weaponHud.dataset.signature = signature;
  const slots = Array.from({ length: WEAPON_SLOT_LIMIT }, (_, index) => game.weapons[index] || null);
  ui.weaponHud.innerHTML = slots.map((w, index) => {
    if (!w) return `<div class="weapon-slot empty"><span>${index + 1}</span></div>`;
    const info = weaponInfo[w.type];
    const tier = weaponTierInfo(weaponTierIndex(w));
    const cd = weaponCooldownValue(w, info.baseCd);
    const cooldown = clamp((w.cooldown || 0) / Math.max(0.01, cd), 0, 1);
    const noTarget = w.type !== "orbit" && !w.hasTarget;
    return `
      <div class="weapon-slot rarity-${tier.rarity}${noTarget ? " no-target" : ""}" title="${weaponDisplayName(w.type, weaponTierIndex(w))}">
        <img src="${info.image}" alt="${info.name}" />
        <i style="height:${Math.round(cooldown * 100)}%"></i>
        <b>${tier.suffix}</b>
      </div>
    `;
  }).join("");
}

function characterTraitText(g) {
  if (!g?.trait) return "";
  if (g.char.id === "bunny") return `除草 +${(g.trait.mowerStacks || 0) * 10}%`;
  if (g.char.id === "bear") return g.trait.umbrellaReady ? "伞已备" : `伞 ${Math.ceil(g.trait.umbrellaCooldown || 0)}s`;
  if (g.char.id === "cat") return g.trait.cheerTimer > 0 ? `热潮 ${Math.ceil(g.trait.cheerTimer)}s` : `应援 ${g.trait.cheerKills || 0}/10`;
  if (g.char.id === "dumpling") return `收纳 +${g.trait.collectStacks || 0}`;
  return "";
}

function endRun(won) {
  stopMusic();
  const clearedDifficulty = currentDifficulty();
  const best = Number(localStorage.getItem("sweetBreakoutBest") || 0);
  const score = Math.floor(game.time) + game.kills * 3 + game.sugar * 8 + game.level * 15;
  if (score > best) localStorage.setItem("sweetBreakoutBest", String(score));
  const earned = Math.max(0, Math.floor(game.sugar + game.kills * 0.35 + game.roomsCleared * 5 + (won ? 25 : 0)));
  const unlockName = won ? clearedDifficulty.unlock : "";
  const summary = {
    won,
    time: game.time,
    kills: game.kills,
    roomsCleared: game.roomsCleared,
    totalRooms: game.map.length,
    level: game.level,
    sugar: game.sugar,
    score,
    best: Math.max(score, best),
    earned,
    unlockName,
  };
  meta.currency += earned;
  if (won && unlockName && !meta.dangerUnlocks.includes(unlockName)) meta.dangerUnlocks.push(unlockName);
  saveMeta();
  game = null;
  ui.resultTitle.textContent = won ? "成功突围" : "突围结束";
  ui.resultStats.innerHTML = `存活 ${formatTime(summary.time)}，清理 ${summary.roomsCleared}/${summary.totalRooms} 个房间，击败 ${summary.kills}，本局材料 ${crystalMarkup(summary.sugar)}。结算获得 ${crystalMarkup(summary.earned)}，本局评分 ${summary.score}，历史最高 ${summary.best}。${summary.unlockName ? `解锁角色：${summary.unlockName}。` : ""}`;
  ui.hud.classList.add("hidden");
  ui.authorPanel.classList.add("hidden");
  ui.continuePanel.classList.add("hidden");
  ui.waveSummaryPanel?.classList.add("hidden");
  ui.materialSweep?.classList.add("hidden");
  ui.sharePanel?.classList.add("hidden");
  ui.shopPanel.classList.add("hidden");
  ui.levelPanel.classList.add("hidden");
  ui.gameOver.classList.remove("hidden");
  playSceneTransition(won ? "成功突围" : "突围结束", won ? "summary" : "danger");
  updateDebugDataset();
}

function nearestEnemy(x, y) {
  let best = null;
  let bestD = Infinity;
  for (const e of game.enemies) {
    const d = (e.x - x) ** 2 + (e.y - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  return best;
}

function nearestEnemyFrom(x, y, range = Infinity) {
  let best = null;
  let bestD = range ** 2;
  for (const e of game.enemies) {
    if (e.hp <= 0) continue;
    const d = (e.x - x) ** 2 + (e.y - y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  return best;
}

function weaponLevel(type) {
  const owned = game?.weapons.filter((w) => w.type === type) || [];
  return owned.length ? Math.max(...owned.map((w) => weaponTierIndex(w) + 1)) : 0;
}

function reflectDamage(source, amount) {
  const p = game.player;
  const info = weaponInfo.spikedShield;
  for (const e of game.enemies) {
    if (e.hp <= 0) continue;
    if (Math.hypot(e.x - p.x, e.y - p.y) <= 145 + e.r) {
      hurtEnemy(e, amount, info.color, source.x, source.y, 0.5, info);
    }
  }
}

function applyBurn(e, dps, time, color) {
  e.burnDps = Math.max(e.burnDps || 0, dps);
  e.burnTime = Math.max(e.burnTime || 0, time);
  e.burnColor = color;
}

function dropLifeFruit(x, y) {
  game.coins.push({ type: "fruit", x: x + rand(-12, 12), y: y + rand(-12, 12), r: 9, heal: 12 + game.room * 2 });
}

function spawnSlash(g, x, y, r, color, angle) {
  g.effects.push({ type: "slash", x, y, r, color, angle, life: 0.22, max: 0.22, age: 0 });
}

function spawnThrust(g, x, y, len, color, angle) {
  g.effects.push({ type: "thrust", x, y, len, color, angle, life: 0.2, max: 0.2, age: 0 });
}

function angleDelta(a, b) {
  return Math.abs(normalizeAngle(a - b));
}

function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(from, to, t) {
  return from + normalizeAngle(to - from) * clamp(t, 0, 1);
}

function drawHealth(x, y, w, h, pct, color) {
  ctx.fillStyle = "rgba(43,34,36,0.28)";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w * clamp(pct, 0, 1), h);
  ctx.strokeStyle = "#2b2224";
  ctx.strokeRect(x, y, w, h);
}

function drawImageContain(img, x, y, w, h) {
  const scale = Math.min(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function healPlayer(g, amount) {
  g.player.hp = Math.min(g.player.maxHp, g.player.hp + Math.max(0, amount));
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function roundBlob(x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

function line(x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function formatTime(t) {
  const m = Math.floor(t / 60).toString().padStart(2, "0");
  const s = Math.floor(t % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function updateDebugDataset() {
  document.documentElement.dataset.hasRun = String(Boolean(game));
  document.documentElement.dataset.motion = settings.motion ? "on" : "off";
  if (!game) {
    delete document.documentElement.dataset.mapName;
    delete document.documentElement.dataset.mapRoute;
    delete document.documentElement.dataset.enemyRanks;
    return;
  }
  document.documentElement.dataset.mapName = game.map.name;
  document.documentElement.dataset.mapFixed = String(game.map.fixed);
  document.documentElement.dataset.mapRoute = game.map.rooms.map((room) => room.template.id).join(">");
  document.documentElement.dataset.enemyRanks = game.enemies.map((enemy) => enemy.rank).join(",");
}

window.__sweetDebug = () => ({
  hasRun: Boolean(game),
  meta: { currency: meta.currency, upgrades: { ...meta.upgrades } },
  run: game
    ? {
        state: game.state,
        room: game.room,
        map: { id: game.map.id, name: game.map.name, fixed: game.map.fixed },
        roomsCleared: game.roomsCleared,
        roomEnemyTotal: game.roomEnemyTotal,
        enemies: game.enemies.map((e) => ({ type: e.type, rank: e.rank, img: e.img, hp: Math.round(e.hp) })),
        route: game.map.rooms.map((room) => ({
          name: room.template.name,
          template: room.template.id,
          x: room.x,
          y: room.y,
          entrance: room.entrance,
          exit: room.exit,
          cleared: room.cleared,
        })),
      }
    : null,
});

boot();
