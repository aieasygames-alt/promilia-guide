import type { Locale } from '../lib/content';

export type ElementId =
  | 'wind'
  | 'light'
  | 'dark'
  | 'water'
  | 'fire'
  | 'lightning'
  | 'wood'
  | 'earth'
  | 'ice'
  | 'none';

export const elementLabels: Record<ElementId, Record<Locale, string>> = {
  wind: { 'zh-hans': '风', ja: '風', en: 'Wind' },
  light: { 'zh-hans': '光', ja: '光', en: 'Light' },
  dark: { 'zh-hans': '暗', ja: '暗', en: 'Dark' },
  water: { 'zh-hans': '水', ja: '水', en: 'Water' },
  fire: { 'zh-hans': '火', ja: '火', en: 'Fire' },
  lightning: { 'zh-hans': '雷', ja: '雷', en: 'Lightning' },
  wood: { 'zh-hans': '木', ja: '木', en: 'Wood' },
  earth: { 'zh-hans': '地', ja: '地', en: 'Earth' },
  ice: { 'zh-hans': '冰', ja: '氷', en: 'Ice' },
  none: { 'zh-hans': '无属性', ja: '無属性', en: 'Non-elemental' },
};

export interface QuickCard {
  label: Record<Locale, string>;
  value: Record<Locale, string>;
  href?: Record<Locale, string>;
}

export interface WorkRating {
  label: Record<Locale, string>;
  min: number;
  max: number;
  scaleMax?: number;
}

export interface WikiMeta {
  rarity?: 4 | 5;
  elements?: ElementId[];
  catalogNo?: string;
  role?: Record<Locale, string>;
  pool?: Record<Locale, string>;
  mount?: {
    type: 'flight' | 'land' | 'hybrid' | 'none';
    label: Record<Locale, string>;
    speed?: string;
  };
  specialTag?: Record<Locale, string>;
  workRatings?: WorkRating[];
  quickCards: QuickCard[];
}

export const entityWikiMeta: Record<string, WikiMeta> = {
  xiaoyu: {
    rarity: 5,
    elements: ['wind', 'light'],
    role: { 'zh-hans': '猛攻（EX输出）', ja: '猛攻（EXアタッカー）', en: 'Assailant / EX DPS' },
    pool: { 'zh-hans': '首期限定（已于 12/17 截档）', ja: '第1弾限定（12/17 終了）', en: 'Launch Limited (Ended Dec 17)' },
    quickCards: [
      {
        label: { 'zh-hans': '推荐队伍', ja: '推奨編成例', en: 'Starter team' },
        value: { 'zh-hans': '涂山小玉 ＋ 枫糖 ＋ 主角／米砂／兰香子', ja: '塗山小玉 ＋ 主人公 ＋ メイプル', en: 'Xiaoyu + Protagonist + Maple' },
      },
      {
        label: { 'zh-hans': '搭档奇波', ja: '相性キボ候補', en: 'Kibo candidates' },
        value: { 'zh-hans': '风音花 No.42 ／ 摩空球 ／ 森彩灵蝶', ja: 'モルフォーレ ／ モフリーネ ／ フルネフィ', en: 'Morphore / Flunefy / Downybrinny' },
        href: { 'zh-hans': '/zh-hans/kibo/flunefy/', ja: '/ja/kibo/flunefy/', en: '/en/kibo/flunefy/' },
      },
      {
        label: { 'zh-hans': '机制关键', ja: '運用の軸', en: 'Core trigger' },
        value: { 'zh-hans': '蓄力／星極攒满100縁結び并消耗风光刻印', ja: '縁結び100到達と風・光の刻印消費', en: '100 縁結び & wind/light marks' },
      },
      {
        label: { 'zh-hans': '当期对比', ja: '現行比較', en: 'Current check' },
        value: { 'zh-hans': '对比当期源千代与90抽保底继承', ja: '開催中の源千代と90回引き継ぎ確認', en: 'Compare with live Gen Chiyo' },
        href: { 'zh-hans': '/zh-hans/guides/banner-schedule/', ja: '/ja/guides/banner-schedule/', en: '/en/guides/banner-schedule/' },
      },
    ],
  },
  maple: {
    rarity: 4,
    elements: ['light', 'wood'],
    role: { 'zh-hans': '增幅（辅助）', ja: '増幅（サポート）', en: 'Amplifier / Support' },
    pool: { 'zh-hans': '当期限定四星概率提升', ja: 'ピックアップ対象・星4', en: 'Boosted 4★ (Launch Banner)' },
    quickCards: [
      {
        label: { 'zh-hans': '核心连招', ja: '基本スキル順', en: 'Skill sequence' },
        value: { 'zh-hans': '先取ニャンニャンラッシュ，再接星響二段', ja: '状態獲得後に星響1→星極→星響2段', en: 'State first, then two-part 星響' },
      },
      {
        label: { 'zh-hans': '上级装备', ja: '上級装備候補', en: 'Endgame gear' },
        value: { 'zh-hans': '破陣の勇志 4件（星極后全队EX伤+20%）', ja: '破陣の勇志4セット（星極後EX+20%）', en: '破陣の勇志 (4-pc EX buff)' },
      },
      {
        label: { 'zh-hans': '灵子选择', ja: '推奨アニマ', en: 'Anima pick' },
        value: { 'zh-hans': '未来のスター（星響触发全队攻击）', ja: '未来のスター（星響で全体攻撃バフ）', en: '未来のスター (team ATK buff)' },
      },
      {
        label: { 'zh-hans': '缺枫糖过渡', ja: '未所持の代用', en: 'Alternative' },
        value: { 'zh-hans': '可暂用免费4星主人公补刻印', ja: '無料配布の主人公で印供給を代用', en: 'Protagonist (free 4★ stand-in)' },
        href: { 'zh-hans': '/zh-hans/characters/protagonist/', ja: '/ja/characters/protagonist/', en: '/en/characters/protagonist/' },
      },
    ],
  },
  metsa: {
    rarity: 5,
    elements: ['wood', 'wind'],
    role: { 'zh-hans': '治疗 · 充能辅助', ja: '回復・チャージ支援', en: 'Healer & Charge Support' },
    pool: { 'zh-hans': '五星角色（日本例队整理）', ja: '星5（日本Game8解説対象）', en: '5★ (Japan guide coverage)' },
    quickCards: [
      {
        label: { 'zh-hans': '核心循环', ja: '回復と充能', en: 'Seed loop' },
        value: { 'zh-hans': '普攻3段产回复种 · 星響产充能种 · 蓄力回收', ja: '通常3段で回復種・星響で充能種を生成', en: 'Generate seeds, pull with charge' },
      },
      {
        label: { 'zh-hans': '配合灵子', ja: 'アニマ候補', en: 'Anima check' },
        value: { 'zh-hans': '新生（获木/风刻印6秒内蓄力触发）', ja: '新生（木・風刻印獲得6秒以内の重撃）', en: '新生 (within 6s of mark gain)' },
      },
      {
        label: { 'zh-hans': '搭档奇波', ja: 'キボ候補', en: 'Kibo candidates' },
        value: { 'zh-hans': 'リーフォ ／ ブラウディ ／ フログレーミ', ja: 'リーフォ ／ ブラウディ ／ フログレーミ', en: 'リーフォ / ブラウディ / フログレーミ' },
      },
      {
        label: { 'zh-hans': '主要适用', ja: '主な組み先', en: 'Team pairing' },
        value: { 'zh-hans': '需持续回复与木/风刻印的队伍', ja: '木・風刻印と回復が欲しい編成', en: 'Wood/Wind teams needing sustain' },
      },
    ],
  },
  anais: {
    rarity: 4,
    elements: ['light', 'earth'],
    role: { 'zh-hans': '治疗 · 重击支援', ja: '回復・重撃支援', en: 'Healer & Charged Support' },
    pool: { 'zh-hans': '预约解锁 ＋ 当期四星UP', ja: '事前登録配布 ＋ 当期PU星4', en: 'Preregister Reward + Boosted 4★' },
    quickCards: [
      {
        label: { 'zh-hans': '重击派生', ja: '重撃の分岐', en: 'Charged branch' },
        value: { 'zh-hans': '基础需普攻3段后长按；2凸才可星響直接派生', ja: '通常3段後長押し（星響後派生は2凸）', en: '3rd normal hold (2-dupe for skill)' },
      },
      {
        label: { 'zh-hans': '装备候选', ja: '装備候補', en: 'Gear options' },
        value: { 'zh-hans': '中期 旅路の錬磨 ／ 后期 慈悲の光', ja: '中期 旅路の錬磨 ／ 後期 慈悲の光', en: '旅路の錬磨 / 慈悲の光' },
      },
      {
        label: { 'zh-hans': '灵子备选', ja: 'アニマ比較', en: 'Anima options' },
        value: { 'zh-hans': 'ごちそうまであと少し ／ 水境の霊', ja: 'ごちそうまであと少し ／ 水境の霊', en: 'ごちそうまであと少し / 水境の霊' },
      },
      {
        label: { 'zh-hans': '参考搭档', ja: '編成例・キボ', en: 'Example team' },
        value: { 'zh-hans': '蘭香子＋キャスベル＋アニス；キボ柯瑞夏', ja: '蘭香子＋キャスベル＋アニス；セレーシャ', en: 'Lanko + Cathbelle + Anais' },
        href: { 'zh-hans': '/zh-hans/characters/lanko/', ja: '/ja/characters/lanko/', en: '/en/characters/lanko/' },
      },
    ],
  },
  protagonist: {
    rarity: 4,
    elements: ['none'],
    role: { 'zh-hans': '増幅（通用刻印复制）', ja: '増幅（直前刻印コピー）', en: 'Amplifier (Mark Copy)' },
    pool: { 'zh-hans': '免费初始主角（不需抽卡）', ja: '初期配布（ガチャ不要）', en: 'Free Starter (No Gacha)' },
    quickCards: [
      {
        label: { 'zh-hans': '核心机制', ja: '強み', en: 'Signature hook' },
        value: { 'zh-hans': '复制上一名队友属性刻印 ＋ 退场加攻', ja: '直前の属性刻印コピー ＋ 退場攻撃バフ', en: 'Copies prior ally mark + exit ATK' },
      },
      {
        label: { 'zh-hans': '推荐装备', ja: '推奨装備', en: 'Recommended gear' },
        value: { 'zh-hans': '旅路の錬磨 4件（全队全属性+25%）', ja: '旅路の錬磨4セット（全属性+25%）', en: '旅路の錬磨 (4-pc +25% elem)' },
      },
      {
        label: { 'zh-hans': '免费灵子', ja: '推奨アニマ', en: 'Exploration anima' },
        value: { 'zh-hans': '星の意志（探索免费获取）', ja: '星の意志（探索報酬で入手可能）', en: '星の意志 (exploration reward)' },
      },
      {
        label: { 'zh-hans': '切人顺序', ja: '基本ローテ', en: 'Team slot order' },
        value: { 'zh-hans': '队友先上目标刻印 → 切主角放星響/星極', ja: '味方で刻印付与 → 主人公で星響・星極', en: 'Apply target mark before swap' },
      },
    ],
  },
  charle: {
    rarity: 5,
    elements: ['water', 'light'],
    role: { 'zh-hans': '爆発（蓄力投枪主C）', ja: '爆発（水・光アタッカー）', en: 'Burst Attacker' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（中国本土恒常表掲載）', en: '5★ (CN Standard Pool)' },
    quickCards: [
      {
        label: { 'zh-hans': '代表阵容', ja: '代表編成例', en: 'Sample squad' },
        value: { 'zh-hans': 'シャル ＋ アビィ ＋ ルルカ', ja: 'シャル ＋ アビィ ＋ ルルカ', en: 'Charle + Aibi + Luluka' },
      },
      {
        label: { 'zh-hans': '毕业配装', ja: '装備候補', en: 'Gear build' },
        value: { 'zh-hans': '中期 反復の楽章 ／ 上级 秘刃の破勢', ja: '中期 反復の楽章 ／ 上級 秘刃の破勢', en: '秘刃の破勢 (crit stacking)' },
      },
      {
        label: { 'zh-hans': '专属／替代灵子', ja: 'アニマ候補', en: 'Anima pick' },
        value: { 'zh-hans': '夜に羽ばたく想い（备选：寄り添う思い出）', ja: '夜に羽ばたく想い（碧水の激浪 等）', en: '夜に羽ばたく想い' },
      },
      {
        label: { 'zh-hans': '羁绊 Lv.6 专属', ja: '絆Lv.6 専用キボ', en: 'Bond Lv.6 Kibo' },
        value: { 'zh-hans': '解锁极速坐骑 ロイレー (No.165A)', ja: '専用キボ「ロイレー」解放（爆速移動）', en: 'Unlocks Royle (fast mount)' },
        href: { 'zh-hans': '/zh-hans/kibo/royle/', ja: '/ja/kibo/royle/', en: '/en/kibo/royle/' },
      },
    ],
  },
  cathbelle: {
    rarity: 5,
    elements: ['lightning', 'dark'],
    role: { 'zh-hans': '破壊（破韧位）', ja: '破壊（ブレイカー）', en: 'Breaker' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（中国本土恒常表掲載）', en: '5★ (CN Standard Pool)' },
    quickCards: [
      {
        label: { 'zh-hans': '例队搭配', ja: '参考編成', en: 'Team examples' },
        value: { 'zh-hans': 'ルビーナ＋主角＋姬瑟贝露 / 暗雷队', ja: 'ルビーナ＋主人公＋キャスベル 他', en: 'Rubina + Protag + Cathbelle' },
      },
      {
        label: { 'zh-hans': '推荐装备', ja: '推奨装備', en: 'Recommended gear' },
        value: { 'zh-hans': '鋒砕き 4件（破韧效率+15%与叠层增伤）', ja: '鋒砕き4セット（ブレイク効率+15%）', en: '鋒砕き 4-pc (+15% break)' },
      },
      {
        label: { 'zh-hans': '灵子选择', ja: 'アニマ候補', en: 'Anima options' },
        value: { 'zh-hans': '徹底掃除！ ／ 可兑换「破壊大王」', ja: '徹底掃除！ ／ 交換「破壊大王」', en: '徹底掃除！ / 破壊大王' },
      },
      {
        label: { 'zh-hans': '奇波配合', ja: '推奨キボ', en: 'Recommended Kibo' },
        value: { 'zh-hans': '獄鬼面 ／ 蒜鳥（破韧与输出）', ja: '獄鬼面 ／ 蒜鳥', en: '獄鬼面 / 蒜鳥' },
      },
    ],
  },
  lanko: {
    rarity: 5,
    elements: ['dark', 'ice'],
    role: { 'zh-hans': '増幅（后台木棺辅助）', ja: '増幅（控え木棺支援）', en: 'Amplifier (Off-Field Coffin)' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（中国本土恒常表掲載）', en: '5★ (CN Standard Pool)' },
    quickCards: [
      {
        label: { 'zh-hans': '后台核心', ja: '運用の核', en: 'Core mechanic' },
        value: { 'zh-hans': '星響召木棺强化后切人仍持续攻击加攻', ja: '木棺強化後は控えからも攻撃＆全体バフ', en: 'Enhanced coffin stays off-field' },
      },
      {
        label: { 'zh-hans': '上级装备', ja: '推奨装備', en: 'Endgame gear' },
        value: { 'zh-hans': '破陣の勇志 4件 ／ 中级 反復の楽章', ja: '破陣の勇志4セット ／ 反復の楽章', en: '破陣の勇志 4-pc' },
      },
      {
        label: { 'zh-hans': '首选灵子', ja: '推奨アニマ', en: 'Best anima' },
        value: { 'zh-hans': '千朔の夢（暗伤叠层加全队攻击）', ja: '千朔の夢（闇攻撃で全体攻撃力上昇）', en: '千朔の夢 (team ATK on Dark)' },
      },
      {
        label: { 'zh-hans': '源千代暗队首选', ja: '源千代闇編成の筆頭', en: 'Top Gen Chiyo pair' },
        value: { 'zh-hans': 'AppMedia 12/18 推荐源千代 1凸以上首选兰香子', ja: '1凸以上の源千代編成・恒常交換の最優先候補', en: 'Top standard selector for Gen Chiyo' },
        href: { 'zh-hans': '/zh-hans/characters/chiyo/', ja: '/ja/characters/chiyo/', en: '/en/characters/chiyo/' },
      },
    ],
  },
  chiyo: {
    rarity: 5,
    elements: ['dark'],
    role: { 'zh-hans': '爆发（暗属性主C · SS）', ja: '爆発（闇アタッカー・SS）', en: 'Burst (Dark DPS · SS)' },
    pool: { 'zh-hans': '当期限定（12/17～1/5）', ja: '開催中限定（12/17〜1/5）', en: 'Active Limited (Dec 17–Jan 5)' },
    specialTag: { 'zh-hans': 'SS 暗爆发 · 妖影斬り', ja: 'SS 闇爆発 · 妖影斬り', en: 'SS Dark · 妖影斬り' },
    quickCards: [
      {
        label: { 'zh-hans': '当期档期与陪跑', ja: '開催期間・星4PU', en: 'Active banner & 4★' },
        value: { 'zh-hans': '12/17～1/5 · 妖影斬り（80保底）· 陪跑诺诺/卡塔露', ja: '12/17〜1/5 · 妖影斬り · 星4PU：ノノ・カタル', en: 'Dec 17–Jan 5 · 妖影斬り · 4★ Nono/Katal' },
        href: { 'zh-hans': '/zh-hans/guides/banner-schedule/', ja: '/ja/guides/banner-schedule/', en: '/en/guides/banner-schedule/' },
      },
      {
        label: { 'zh-hans': '配队分流（0凸/1凸）', ja: '編成目安（無凸/1凸）', en: '0-dupe vs 1-dupe team' },
        value: { 'zh-hans': '0凸配姬瑟贝露+璐璐卡；1凸+配姬瑟贝露+兰香子', ja: '無凸：キャスベル＋ルルカ ／ 1凸+：＋蘭香子', en: '0d: Cathbelle+Luruka / 1d+: +Lanko' },
        href: { 'zh-hans': '/zh-hans/characters/lanko/', ja: '/ja/characters/lanko/', en: '/en/characters/lanko/' },
      },
      {
        label: { 'zh-hans': '装备与推荐奇波', ja: '推奨装備・キボ', en: 'Gear & Kibo' },
        value: { 'zh-hans': '秘刃の破勢4件 · ナイトフォール ／ ネビュリオン', ja: '秘刃の破勢4セット · ナイトフォール／ネビュリオン', en: '秘刃の破勢 4-pc · Nightfall / Nebulion' },
        href: { 'zh-hans': '/zh-hans/kibo/vespervamp/', ja: '/ja/kibo/vespervamp/', en: '/en/kibo/vespervamp/' },
      },
      {
        label: { 'zh-hans': '1/2 凸关键节点', ja: 'おすすめ凸（1・2凸）', en: 'Key dupes (1 & 2)' },
        value: { 'zh-hans': '1凸业火暴击率+30%；2凸满蓄+1暗印且倍率+100%', ja: '1凸会心率+30%・2凸最大チャージ強化', en: 'D1 +30% CRIT / D2 +1 mark & +100% mult' },
      },
    ],
  },
  downybrinny: {
    elements: ['light'],
    catalogNo: 'No.194',
    mount: { type: 'none', label: { 'zh-hans': '珍稀奇波（非坐骑）', ja: '珍種（非マウント）', en: 'Rare / Non-Mount' } },
    specialTag: { 'zh-hans': '珍稀标记 + 选蛋', ja: '珍種 + 選択タマゴ', en: 'Rare Spawn & Egg' },
    quickCards: [
      {
        label: { 'zh-hans': '日服图鉴编号', ja: '図鑑番号', en: 'Catalog ID' },
        value: { 'zh-hans': 'No.194 · 光属性 · 异生类兽形族', ja: 'No.194 · 光属性（珍種のキボ）', en: 'No.194 · Light (Rare Spawn)' },
      },
      {
        label: { 'zh-hans': '商店选蛋路线', ja: '交換入手ルート', en: 'Choice egg shop' },
        value: { 'zh-hans': '星識 Lv.30 ＋ 晦冥の星砂 ×180', ja: '星識Lv.30 ＋ 晦冥の星砂×180', en: '星識 Lv.30 + 180 晦冥の星砂' },
      },
      {
        label: { 'zh-hans': '野外候选点', ja: '出現候補エリア', en: 'Wild candidates' },
        value: { 'zh-hans': '伐木场 / 大风车 / 采矿场周边随机', ja: '伐採場 / 大風車 / 採鉱場周辺（ランダム）', en: 'Lumberyard / Windmill / Mine areas' },
      },
      {
        label: { 'zh-hans': '核心战斗技能', ja: '固有スキル', en: 'Combat skill' },
        value: { 'zh-hans': 'もふもふ爆弾提供 2 枚光刻印', ja: 'もふもふ爆弾で光刻印×2供給', en: 'Provides 2 Light marks' },
      },
    ],
  },
  cabbird: {
    elements: ['wood'],
    catalogNo: 'No.13',
    mount: { type: 'none', label: { 'zh-hans': '工作 / 牧场型', ja: '作業・牧場向け', en: 'Ranch / Work' } },
    workRatings: [
      { label: { 'zh-hans': '耕作 / 畑仕事', ja: '畑仕事', en: 'Fieldwork' }, min: 15, max: 30, scaleMax: 80 },
      { label: { 'zh-hans': '照料 / 世話', ja: '世話', en: 'Care' }, min: 15, max: 30, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '编号与前缀区分', ja: '図鑑番号の区別', en: 'Catalog IDs' },
        value: { 'zh-hans': '成体 No.13（与前体キャベッコ No.12 分开）', ja: '成体 No.13（前体キャベッコは No.12）', en: 'No.13 (China tool splits No.13A)' },
      },
      {
        label: { 'zh-hans': '牧场主要产物', ja: '牧場産物', en: 'Ranch output' },
        value: { 'zh-hans': '新鲜的蛋（新鲜な卵）、喙与羽毛', ja: '新鮮な卵・くちばし・羽毛', en: 'Fresh Eggs, beaks & feathers' },
      },
      {
        label: { 'zh-hans': '日本进化门槛', ja: '進化条件(日本)', en: 'JP evolution' },
        value: { 'zh-hans': 'キャベッコ Lv.40 进化成菜鸡', ja: 'キャベッコ Lv.40 で進化', en: 'キャベッコ evolves at Lv.40' },
      },
      {
        label: { 'zh-hans': '战斗刻印作用', ja: '戦闘スキル', en: 'Combat utility' },
        value: { 'zh-hans': '葉ばたき乱舞可赋予木刻印', ja: '葉ばたき乱舞で木刻印を付与', en: 'Supplies Wood mark' },
      },
    ],
  },
  phantomfly: {
    elements: ['wind', 'light'],
    catalogNo: 'No.171',
    mount: { type: 'flight', label: { 'zh-hans': '飞行坐骑（需制鞍）', ja: '飛行マウント（鞍必要）', en: 'Flight Mount (Saddle Req.)' } },
    specialTag: { 'zh-hans': '主线后首领捕获', ja: 'ボス捕獲 ＋ 鞍具', en: 'Boss Capture & Saddle' },
    quickCards: [
      {
        label: { 'zh-hans': '日本前置任务', ja: '出現条件(日本)', en: 'JP unlock quest' },
        value: { 'zh-hans': '「迫り来る影」后现于芽吹の谷东北', ja: '「迫り来る影」クリア後に芽吹の谷北東', en: 'After 迫り来る影 (NE 芽吹の谷)' },
      },
      {
        label: { 'zh-hans': '捕获时机', ja: '捕獲のポイント', en: 'Capture tip' },
        value: { 'zh-hans': '等 FURY 暴走结束再压低末条血投卡', ja: 'FURY解除後、最終ゲージを削って投カード', en: 'Wait out FURY, lower final HP' },
      },
      {
        label: { 'zh-hans': '日本鞍具配方', ja: '鞍具レシピ(日本)', en: 'JP saddle recipe' },
        value: { 'zh-hans': '工作台冒険栏：軟らかい木 ×10 ＋ 繊維 ×20', ja: '作業台「冒険」：軟らかい木×10・繊維×20', en: '軟らかい木 ×10 + 繊維 ×20' },
      },
      {
        label: { 'zh-hans': '骑乘与 EX 支援', ja: '移動・戦闘特性', en: 'Flight & EX buff' },
        value: { 'zh-hans': '骑乘每10秒+5%移速（3层）＋ 风刻印EX', ja: '10秒毎+5%速度(最大3重)＋風刻印支援', en: 'Mount speed stacks + Wind marks' },
      },
    ],
  },
  krisha: {
    elements: ['wood', 'light'],
    catalogNo: 'No.196',
    mount: { type: 'none', label: { 'zh-hans': '幻域兽（非坐骑）', ja: '幻域獣（週1体共有）', en: 'Phantom Beast (Weekly)' } },
    specialTag: { 'zh-hans': '每周与阿玛尔蒂亚共享', ja: '週1回・アマルテイア共有', en: 'Shared Weekly Cap' },
    quickCards: [
      {
        label: { 'zh-hans': '编号与官方名', ja: '番号・公式表記', en: 'ID & Official JP' },
        value: { 'zh-hans': 'No.196 · 柯瑞夏 / セレーシャ / KRISHA', ja: 'No.196 · セレーシャ / KRISHA', en: 'No.196 · セレーシャ / KRISHA' },
      },
      {
        label: { 'zh-hans': '周上限互斥', ja: '週間捕獲制限', en: 'Weekly shared cap' },
        value: { 'zh-hans': '与 No.197 阿玛尔蒂亚共用每周 1 只星结机会', ja: 'アマルテイアと週1回の捕獲枠を共有', en: 'Shares 1/week cap with Amalthea' },
        href: { 'zh-hans': '/zh-hans/kibo/amalthea/', ja: '/ja/kibo/amalthea/', en: '/en/kibo/amalthea/' },
      },
      {
        label: { 'zh-hans': '固有支援能力', ja: '主な支援スキル', en: 'Core support' },
        value: { 'zh-hans': '豊穣領域全队持续回复并加攻防', ja: '豊穣領域で継続回復＆攻防アップ', en: 'Healing zone + ATK/DEF buff' },
      },
      {
        label: { 'zh-hans': '特殊形态提醒', ja: '色違い注意', en: 'Variant rule' },
        value: { 'zh-hans': '国服实机提示野外幻域兽不出异色/闪光', ja: '野生幻域獣は星彩・色違いが出ない表示', en: 'Wild phantom beasts: no shiny spawn' },
      },
    ],
  },
  mokoon: {
    elements: ['wind'],
    catalogNo: 'No.86',
    mount: { type: 'none', label: { 'zh-hans': '不可骑乘（照料/回复）', ja: '騎乗不可（世話・回復）', en: 'Non-Mount (Care / Heal)' } },
    workRatings: [
      { label: { 'zh-hans': '照料 / 世話', ja: '世話適性', en: 'Care' }, min: 50, max: 70, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '编号与栖息', ja: '番号・生息域', en: 'ID & Habitat' },
        value: { 'zh-hans': 'No.86 · 成熟期风属性 · 弗利斯分布', ja: 'No.86 · 成熟期・風 · フリス分布', en: 'No.86 · Wind · Mature · Frith' },
      },
      {
        label: { 'zh-hans': '家园岗位强项', ja: '農園の強み', en: 'Farm specialty' },
        value: { 'zh-hans': '投食点照料候选 · 日本攻略世話 50–70', ja: 'エサやり・世話適性 50〜70', en: 'Feeding care (50–70 Care rating)' },
      },
      {
        label: { 'zh-hans': '牧场产物(日本)', ja: '牧場産物', en: 'Ranch items' },
        value: { 'zh-hans': '鋭いくちばし / まだらの風切り羽', ja: '鋭いくちばし / まだらの風切り羽', en: '鋭いくちばし & まだらの風切り羽' },
      },
      {
        label: { 'zh-hans': '战斗支援重点', ja: '戦闘スキル', en: 'Combat role' },
        value: { 'zh-hans': '全队回复与 EX 强度支援（不产风印记）', ja: '全体回復＆EX強度支援（風印供給は別）', en: 'Team heal + EX buff (no wind mark)' },
      },
    ],
  },
  vespervamp: {
    elements: ['dark', 'wind'],
    catalogNo: 'No.175',
    mount: {
      type: 'flight',
      label: { 'zh-hans': '飞行坐骑', ja: '飛行マウント', en: 'Flight Mount' },
      speed: '690–825 (Lv.60 +10%: 759–907)',
    },
    workRatings: [
      { label: { 'zh-hans': '手作业 / 手作業', ja: '手作業', en: 'Crafting' }, min: 30, max: 45, scaleMax: 80 },
      { label: { 'zh-hans': '锻造 / 鍛造', ja: '鍛造', en: 'Forging' }, min: 30, max: 45, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '图鉴与获取', ja: '図鑑・入手', en: 'ID & Capture' },
        value: { 'zh-hans': 'No.175 暗／风完全体 · 芽吹の谷捕获或进化', ja: 'No.175 闇・風完全体（芽吹の谷／進化）', en: 'No.175 · 芽吹の谷 or 3-stage evo' },
      },
      {
        label: { 'zh-hans': '飞行速度区间', ja: '飛行速度', en: 'Flight speed' },
        value: { 'zh-hans': '基础 690–825 · 满心得 759–907', ja: '基礎 690–825 ／ +10%心得 759–907', en: '690–825 base (759–907 +10%)' },
      },
      {
        label: { 'zh-hans': '暗队战斗特性', ja: '闇編成支援', en: 'Dark team buff' },
        value: { 'zh-hans': '裂伤增爆伤 +22%；特殊技加暗伴暴击与回复', ja: '裂傷時会心ダメ+22%＆闇味方会心率UP', en: 'Bleed crit DMG + dark crit buff' },
      },
      {
        label: { 'zh-hans': '牧场产物', ja: '牧場産物', en: 'Ranch products' },
        value: { 'zh-hans': '凝結した晶核 · 秘文の円盤', ja: '凝結した晶核・秘文の円盤', en: '凝結した晶核 & 秘文の円盤' },
      },
    ],
  },
  royle: {
    elements: ['light'],
    catalogNo: 'No.165A',
    mount: {
      type: 'hybrid',
      label: { 'zh-hans': '陆空两用高速坐骑', ja: '陸・空 高速マウント', en: 'Land & Air Fast Mount' },
      speed: '850 (Skill: 977 / +10%: 1074)',
    },
    specialTag: { 'zh-hans': '夏儿羁绊 Lv.6 解锁', ja: 'シャル絆Lv.6専用', en: 'Charle Bond Lv.6' },
    workRatings: [
      { label: { 'zh-hans': '元素 / 元素', ja: '元素適性', en: 'Elemental' }, min: 40, max: 40, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '唯一解锁途径', ja: '解放条件', en: 'How to unlock' },
        value: { 'zh-hans': '获得夏儿／シャル并升至羁绊 Lv.6（非野生）', ja: 'シャルを仲間にし絆Lv.6で獲得（野生なし）', en: 'Charle Bond Lv.6 (no wild spawn)' },
        href: { 'zh-hans': '/zh-hans/characters/charle/', ja: '/ja/characters/charle/', en: '/en/characters/charle/' },
      },
      {
        label: { 'zh-hans': '陆空极速跑图', ja: '移動速度', en: 'Mount speed' },
        value: { 'zh-hans': '基础 850 · 加速 977 · 满心得 1074', ja: '基礎850 · スキル977 · +10%で1074', en: '850 base / 977 skill / 1074 max' },
      },
      {
        label: { 'zh-hans': '光属性易伤', ja: '戦闘特性', en: 'Combat trait' },
        value: { 'zh-hans': '特殊技命中叠至多10层光易伤(+1.4%/层)', ja: '特殊スキル命中で光被ダメ+1.4%(最大10重)', en: 'Up to 10 stacks of Light vuln' },
      },
      {
        label: { 'zh-hans': '工作与牧场', ja: '適性・産物', en: 'Work & ranch' },
        value: { 'zh-hans': '元素 40–40 · 獣霊の角 / ふわふわの綿毛', ja: '元素40・獣霊の角・ふわふわの綿毛', en: 'Elemental 40 · horns & fluff' },
      },
    ],
  },
  amalthea: {
    elements: ['water', 'light'],
    catalogNo: 'No.197',
    mount: { type: 'none', label: { 'zh-hans': '幻域兽（非坐骑）', ja: '幻域獣（非マウント）', en: 'Phantom Beast / Non-Mount' } },
    specialTag: { 'zh-hans': '每周共享 1 体 ＋ 天道の余塵选蛋', ja: '週1枠共有 ＋ 選択タマゴ有', en: 'Weekly Cap + Choice Egg' },
    workRatings: [
      { label: { 'zh-hans': '浇水 / 水やり', ja: '水やり', en: 'Watering' }, min: 40, max: 60, scaleMax: 80 },
      { label: { 'zh-hans': '耕作 / 畑仕事', ja: '畑仕事', en: 'Fieldwork' }, min: 40, max: 60, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '位置与周限制', ja: '場所・週間制限', en: 'Spot & weekly cap' },
        value: { 'zh-hans': 'メルトレイク東部 · 与柯瑞夏共占每周1次', ja: 'メルトレイク東部・セレーシャと週1枠共有', en: 'E. Melt Lake · Shares cap w/ Krisha' },
        href: { 'zh-hans': '/zh-hans/kibo/krisha/', ja: '/ja/kibo/krisha/', en: '/en/kibo/krisha/' },
      },
      {
        label: { 'zh-hans': '稳定选蛋途径', ja: '確定タマゴ経路', en: 'Egg exchange' },
        value: { 'zh-hans': '天道の余塵 → 恒光のタマゴ・選択 → 甘露', ja: '天道の余塵で恒光の甘露のタマゴを選択', en: '天道の余塵 → 恒光の甘露のタマゴ' },
      },
      {
        label: { 'zh-hans': '水光增伤与治疗', ja: '水・光支援', en: 'Water/Light buff' },
        value: { 'zh-hans': '全队免疫裂伤/毒 + 最高13.5%增伤与回血', ja: '裂傷・毒無効 ＋ 最大13.5%バフ＆回復', en: 'Bleed/poison immune + team heal' },
      },
      {
        label: { 'zh-hans': '牧场与搭档', ja: '適性・相性', en: 'Ranch & pairing' },
        value: { 'zh-hans': '浇水/耕作 40–60；契合夏儿水/光队', ja: '水やり・畑40–60；シャル編成候補', en: 'Water/Farm 40–60 · Fits Charle' },
        href: { 'zh-hans': '/zh-hans/characters/charle/', ja: '/ja/characters/charle/', en: '/en/characters/charle/' },
      },
    ],
  },
  flunefy: {
    elements: ['wind'],
    catalogNo: 'No.42',
    mount: { type: 'none', label: { 'zh-hans': '风音花 / 成熟期（非坐骑）', ja: '成熟期・非マウント', en: 'Mature / Non-Mount' } },
    workRatings: [
      { label: { 'zh-hans': '手作业 / 手作業', ja: '手作業', en: 'Crafting' }, min: 35, max: 55, scaleMax: 80 },
      { label: { 'zh-hans': '照料 / 世話', ja: '世話', en: 'Care' }, min: 35, max: 55, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '生息与分布点', ja: '分布(芽吹の谷)', en: 'Wild habitat' },
        value: { 'zh-hans': '芽吹の谷旋涡北侧3处（昼夜共通图）', ja: '芽吹の谷中央渦の北3か所（昼夜共通）', en: '3 spots north of 芽吹の谷 vortex' },
      },
      {
        label: { 'zh-hans': '二段进化链', ja: '二段階進化', en: 'Evolution path' },
        value: { 'zh-hans': 'フーモ Lv.30 → フリィフ Lv.60 → フルネフィ', ja: 'フーモ Lv.30→フリィフ Lv.60→フルネフィ', en: 'フーモ Lv.30 → フリィフ Lv.60' },
      },
      {
        label: { 'zh-hans': 'EX 强度支援', ja: 'EX支援効果', en: 'Combat buff' },
        value: { 'zh-hans': '特性 +13% 搭档EX强度 ＋ 8秒风域3层增伤', ja: '特性EX強度+13% ＋ 8秒風エリア(3重)', en: '+13% partner EX + 8s wind field' },
      },
      {
        label: { 'zh-hans': '作业与牧场', ja: '適性・産物', en: 'Farm & drops' },
        value: { 'zh-hans': '手作业/照料 35–55 · 凝結した晶核/円盤', ja: '手作業・世話35〜55 · 晶核・円盤', en: 'Craft/Care 35–55 · 晶核 & 円盤' },
      },
    ],
  },
  terara: {
    rarity: 4,
    elements: ['fire', 'wind'],
    role: { 'zh-hans': '猛攻（站场自愈）', ja: '猛攻（自己回復アタッカー）', en: 'Onslaught (Self-Heal)' },
    pool: { 'zh-hans': '四星角色（日本正式服攻略）', ja: '星4キャラ（AppMedia解説）', en: '4★ Character (JP Guide)' },
    specialTag: { 'zh-hans': '炎舞霸体回血', ja: '炎舞・派生重撃回復', en: '炎舞 Heal Loop' },
    quickCards: [
      {
        label: { 'zh-hans': '核心状态', ja: '戦闘メカニズム', en: 'Core mechanic' },
        value: { 'zh-hans': '登场/星響/格挡取「炎舞」，派生重击减打断且回血', ja: '炎舞獲得→派生重撃で強靭＆毎段HP回復', en: 'Gain 炎舞 → interrupt-resist healing heavy' },
      },
      {
        label: { 'zh-hans': '推荐套装', ja: '上級装備候補', en: 'Endgame gear' },
        value: { 'zh-hans': '大空の調べ 4件（EX强度+120 / 耗印增伤8%×3）', ja: '大空の調べ4セット（EX強度+120・EX+8%×3）', en: '大空の調べ (4-pc EX strength & DMG)' },
      },
      {
        label: { 'zh-hans': '灵子与搭档', ja: 'アニマ・キボ', en: 'Anima & Kibo' },
        value: { 'zh-hans': '狩りの心得 ＋ ドラグブレイズ（火暴击增益）', ja: '狩りの心得 ＋ ドラグブレイズ（火会心バフ）', en: '狩りの心得 + ドラグブレイズ (Fire crit)' },
      },
      {
        label: { 'zh-hans': '示例配队', ja: '参考編成', en: 'Example team' },
        value: { 'zh-hans': 'テララ ＋ 寒悠悠 ＋ メーツァ（可用主人公过渡）', ja: 'テララ ＋ 寒悠悠 ＋ メーツァ（治療支援）', en: 'Terara + Han Youyou + Metsa' },
        href: { 'zh-hans': '/zh-hans/characters/metsa/', ja: '/ja/characters/metsa/', en: '/en/characters/metsa/' },
      },
    ],
  },
  bluda: {
    elements: ['water'],
    catalogNo: 'No.137',
    mount: { type: 'none', label: { 'zh-hans': '一击型 / 浇水（非坐骑）', ja: '一撃・水やり（非マウント）', en: 'One-Hit · Watering (Non-Mount)' } },
    specialTag: { 'zh-hans': '全队水伤 +29%', ja: '味方水ダメ最大+29%', en: 'Water Buff +29%' },
    quickCards: [
      {
        label: { 'zh-hans': '图鉴与栖息地', ja: '図鑑・生息地', en: 'ID & habitats' },
        value: { 'zh-hans': 'No.137 · ハーベストバレー / メルトレイク野外', ja: 'No.137 · ハーベストバレー / メルトレイク', en: 'No.137 · Harvest Valley & Melt Lake' },
      },
      {
        label: { 'zh-hans': '进化与掉落', ja: '進化・ドロップ', en: 'Evolution & drops' },
        value: { 'zh-hans': '升级进化ブルーシィグナ；掉風切り羽/くちばし', ja: 'レベルアップでブルーシィグナへ進化', en: 'Evolves into ブルーシィグナ by leveling' },
      },
      {
        label: { 'zh-hans': '战斗特性增益', ja: '固有特性', en: 'Combat trait' },
        value: { 'zh-hans': '飛び散る水しぶき：特殊技叠全队水伤至+29%', ja: '飛び散る水しぶき（水ダメ+2.9%×最大10）', en: '+2.9% party Water DMG per stack (max 29%)' },
      },
      {
        label: { 'zh-hans': '家园工种与待补', ja: '職種・準備中', en: 'Job & pending' },
        value: { 'zh-hans': '水やり（浇水）；主动战斗技能在来源页尚为準備中', ja: '農園：水やり（戦闘・ファイト技は準備中）', en: 'Watering job · active skills pending' },
      },
    ],
  },
  abby: {
    rarity: 5,
    elements: ['water', 'wood'],
    role: { 'zh-hans': '破壊（水木破刃·非EX增伤）', ja: '破壊（体勢崩し・非EX補助）', en: 'Breaker (Water/Wood)' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（AppMedia解説）', en: '5★ (CN Standard Pool)' },
    specialTag: { 'zh-hans': '破韧非EX增伤 · 聚怪', ja: '重撃2段集敵・3段破靭', en: 'Heavy Pull & Break' },
    quickCards: [
      {
        label: { 'zh-hans': '重击与星極分工', ja: '立ち回りの核', en: 'Core kit' },
        value: { 'zh-hans': '2段重击聚怪 · 3段破韧提非EX伤 · 星極降防', ja: '2段集敵・3段ブレイク＆非EX被ダメ増・星極降防', en: '2nd pull, 3rd break + DEF shred' },
      },
      {
        label: { 'zh-hans': '代表配队', ja: '推奨編成', en: 'Featured team' },
        value: { 'zh-hans': '夏儿 ＋ 阿比 ＋ 璐璐卡（アズドラーン）', ja: 'シャル ＋ アビィ ＋ ルルカ', en: 'Charle + Abby + Luruka' },
        href: { 'zh-hans': '/zh-hans/characters/charle/', ja: '/ja/characters/charle/', en: '/en/characters/charle/' },
      },
      {
        label: { 'zh-hans': '装备套装梯度', ja: '装備セット', en: 'Gear sets' },
        value: { 'zh-hans': '中级 鋒砕き → 上级 隙をつく影（破韧效率+35%）', ja: '鋒砕き → 上級「隙をつく影」4セット', en: '鋒砕き → 隙をつく影 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子推荐', ja: '推奨アニマ', en: 'Best Anima' },
        value: { 'zh-hans': 'エネルギー補給（5★） ／ 代用 はむはむするの', ja: 'エネルギー補給 ／ 代用: はむはむするの', en: 'エネルギー補給 / はむはむするの' },
      },
    ],
  },
  luruka: {
    rarity: 5,
    elements: ['water', 'ice'],
    role: { 'zh-hans': '支援（召唤精灵·后台奶/暴伤）', ja: '支援（精霊召喚・控え回復）', en: 'Support (Summon Spirits)' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（AppMedia S評価）', en: '5★ (CN Standard Pool)' },
    specialTag: { 'zh-hans': '后台回血 + 暴击/暴伤', ja: '控え回復・会心率＆会心ダメ', en: 'Off-Field Heal & CRIT' },
    quickCards: [
      {
        label: { 'zh-hans': '精灵循环机制', ja: '精霊召喚の役割', en: 'Spirit loop' },
        value: { 'zh-hans': '星響加暴击率 · 星極嘲讽 · 退场持续奶与暴伤', ja: '星響で会心率・星極で挑発・控えからHP＆会心ダメ支援', en: 'Off-field healing + CRIT rate/DMG' },
      },
      {
        label: { 'zh-hans': '推荐套装', ja: '装備セット', en: 'Gear sets' },
        value: { 'zh-hans': '旅路の錬磨 → 上级 慈悲の光（回血后全队+15%攻）', ja: '旅路の錬磨 → 上級「慈悲の光」4セット', en: '旅路の錬磨 → 慈悲の光 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子与搭档', ja: 'アニマ・キボ', en: 'Anima & Kibo' },
        value: { 'zh-hans': '霊の呼び声（5★）· 森の舞踏会 ／ アマルテイア', ja: '霊の呼び声・森の舞踏会 ／ アマルテイア', en: '霊の呼び声 / 森の舞踏会 · Amalthea' },
        href: { 'zh-hans': '/zh-hans/kibo/amalthea/', ja: '/ja/kibo/amalthea/', en: '/en/kibo/amalthea/' },
      },
      {
        label: { 'zh-hans': '示例配队', ja: '参考編成', en: 'Example team' },
        value: { 'zh-hans': '夏儿 ＋ 阿比 ＋ 璐璐卡（水系破刃投枪）', ja: 'シャル ＋ アビィ ＋ ルルカ', en: 'Charle + Abby + Luruka' },
        href: { 'zh-hans': '/zh-hans/characters/charle/', ja: '/ja/characters/charle/', en: '/en/characters/charle/' },
      },
    ],
  },
  rubina: {
    rarity: 5,
    elements: ['fire', 'lightning'],
    role: { 'zh-hans': '猛攻（火雷普攻主C · SS）', ja: '猛攻（火雷アタッカー・SS）', en: 'Onslaught (Fire/Lightning · SS)' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（AppMedia SS評価）', en: '5★ (CN Standard Pool)' },
    specialTag: { 'zh-hans': '强化普攻12连 · 1凸＞专武', ja: '強化通常12連撃・1凸優先', en: '12-Hit Normals · Dupe 1 First' },
    quickCards: [
      {
        label: { 'zh-hans': '核心机制', ja: '運用の核', en: 'Core mechanic' },
        value: { 'zh-hans': '耗刻印与弹药打12连强化普攻（冲刺不断连）', ja: '弾薬＆刻印消費の強化通常12連撃', en: '12-hit empowered normals (dash keeps chain)' },
      },
      {
        label: { 'zh-hans': '主流配队', ja: '推奨編成', en: 'Featured team' },
        value: { 'zh-hans': '露比娜 ＋ 主人公 ＋ 姬瑟贝露', ja: 'ルビーナ ＋ 主人公 ＋ キャスベル', en: 'Rubina + Protagonist + Cathbelle' },
        href: { 'zh-hans': '/zh-hans/characters/cathbelle/', ja: '/ja/characters/cathbelle/', en: '/en/characters/cathbelle/' },
      },
      {
        label: { 'zh-hans': '毕业套装', ja: '装備セット', en: 'Gear sets' },
        value: { 'zh-hans': '反復の楽章 → 秘刃の破勢 4件（暴击+8%/暴伤叠加）', ja: '反復の楽章 → 秘刃の破勢4セット', en: '反復の楽章 → 秘刃の破勢 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子与投入', ja: 'アニマ・優先度', en: 'Anima & priority' },
        value: { 'zh-hans': '月下の秘儀（1凸＞专武）· ドラグブレイズ', ja: '月下の秘儀（1凸＞モチーフ）', en: '月下の秘儀 (Dupe 1 > Signature)' },
      },
    ],
  },
  moren: {
    rarity: 5,
    elements: ['lightning', 'wind'],
    role: { 'zh-hans': '猛攻（雷风EX主C · S）', ja: '猛攻（雷風EXアタッカー・S）', en: 'Onslaught (Thunder/Wind · S)' },
    pool: { 'zh-hans': '国服常驻五星名单', ja: '星5キャラ（AppMedia S評価）', en: '5★ (CN Standard Pool)' },
    specialTag: { 'zh-hans': '高频雷刻印EX连发', ja: '雷EX連発・2+2混成', en: 'Thunder EX · 2+2 Gear' },
    quickCards: [
      {
        label: { 'zh-hans': '核心连招', ja: '基本ループ', en: 'Core loop' },
        value: { 'zh-hans': '星響/星閃拿煌めき → 直连普攻4段EX与5段补印', ja: '煌めき→通常4段EX→5段で雷刻印補充', en: '煌めき → normal 4 EX → 5 mark' },
      },
      {
        label: { 'zh-hans': '主流配队', ja: '推奨編成', en: 'Featured team' },
        value: { 'zh-hans': '末音 ＋ 米蒂 ＋ 姬瑟贝露（可用梅察奶）', ja: 'モーレン ＋ ミィティ ＋ キャスベル', en: 'Moren + Mitty + Cathbelle' },
        href: { 'zh-hans': '/zh-hans/characters/cathbelle/', ja: '/ja/characters/cathbelle/', en: '/en/characters/cathbelle/' },
      },
      {
        label: { 'zh-hans': '毕业套装', ja: '装備セット', en: 'Gear sets' },
        value: { 'zh-hans': '大空の調べ 4件 → 大空2＋破陣2（EX强度+240）', ja: '大空の調べ2 ＋ 破陣の勇志2', en: '大空の調べ 2-pc + 破陣の勇志 2-pc' },
      },
      {
        label: { 'zh-hans': '灵子与奇波', ja: 'アニマ・キボ', en: 'Anima & Kibo' },
        value: { 'zh-hans': 'キッチンの秘密 · エレキカッター', ja: 'キッチンの秘密 · エレキカッター', en: 'キッチンの秘密 · エレキカッター' },
      },
    ],
  },
  nono: {
    rarity: 4,
    elements: ['earth'],
    role: { 'zh-hans': '破壊（4★地系破韧）', ja: '破壊（星4地ブレイカー）', en: 'Breaker (4★ Earth)' },
    pool: { 'zh-hans': '源千代池 4★ 陪跑 / 常驻', ja: '源千代ガチャ星4PU / 恒常', en: 'Chiyo Banner 4★ / Standard' },
    specialTag: { 'zh-hans': '源千代陪跑 · 追い打ち', ja: '源千代代用・追い打ち付与', en: 'Chiyo F2P Break Sub' },
    quickCards: [
      {
        label: { 'zh-hans': '快捷破韧', ja: '短縮コンボ', en: 'Break combo' },
        value: { 'zh-hans': '星響后直连3阶蓄力重击叠「追い打ち」', ja: '星響後すぐ3段重撃→追い打ち付与', en: 'Star Resonance → stage-3 charge' },
      },
      {
        label: { 'zh-hans': '推荐队伍', ja: '推奨編成', en: 'Example teams' },
        value: { 'zh-hans': '源千代低配破韧位 ／ 诺诺＋佩佩＋芃芃', ja: '源千代代用 ／ ノノ＋ペイペイ＋ポンポン', en: 'Chiyo sub / Peipei Earth team' },
        href: { 'zh-hans': '/zh-hans/characters/chiyo/', ja: '/ja/characters/chiyo/', en: '/en/characters/chiyo/' },
      },
      {
        label: { 'zh-hans': '装备套装', ja: '装備セット', en: 'Gear set' },
        value: { 'zh-hans': '反復の楽章 4件套', ja: '反復の楽章4セット', en: '反復の楽章 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子与6凸', ja: 'アニマ・6凸', en: 'Anima & D6' },
        value: { 'zh-hans': 'チシキは力なり / 破壊大王 · 6凸全队+15%攻', ja: 'チシキは力なり / 破壊大王', en: 'チシキは力なり / 破壊大王' },
      },
    ],
  },
  peipei: {
    rarity: 5,
    elements: ['earth', 'light'],
    role: { 'zh-hans': '爆発（活动免费地光主C · A）', ja: '爆発（配布地光アタッカー・A）', en: 'Burst (Free 5★ Earth/Light · A)' },
    pool: { 'zh-hans': '活动免费赠送（勿自选）', ja: 'イベント配布（交換非推奨）', en: 'Free Event 5★ (Skip Selector)' },
    specialTag: { 'zh-hans': '送本体+专武修行中', ja: '本体＆修行中 無料配布', en: 'Free + Signature 修行中' },
    quickCards: [
      {
        label: { 'zh-hans': '避坑提醒', ja: '交換注意', en: 'Selector tip' },
        value: { 'zh-hans': '活动免费领本体与专武「修行中」，切勿自选', ja: '小さな侠客育成で無料入手のため交換NG', en: 'Free via 小さな侠客育成; skip selector' },
      },
      {
        label: { 'zh-hans': '核心连段', ja: '運用の核', en: 'Core mechanic' },
        value: { 'zh-hans': '星響聚敌获陰陽合一 → 脱手4段强化重击', ja: '星響集敵→陰陽合一の強化重撃4段', en: 'Pull → 陰陽合一 4-stage charge' },
      },
      {
        label: { 'zh-hans': '装备套装', ja: '装備セット', en: 'Gear set' },
        value: { 'zh-hans': '反復の楽章 4件套', ja: '反復の楽章4セット', en: '反復の楽章 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子与搭档', ja: 'アニマ・キボ', en: 'Anima & Kibo' },
        value: { 'zh-hans': '修行中（免费）· ギガンシャウラ / セレーシャ', ja: '修行中 · ギガンシャウラ / セレーシャ', en: '修行中 · ギガンシャウラ / Krisha' },
        href: { 'zh-hans': '/zh-hans/kibo/krisha/', ja: '/ja/kibo/krisha/', en: '/en/kibo/krisha/' },
      },
    ],
  },
  falanta: {
    rarity: 5,
    elements: ['wind', 'lightning'],
    role: { 'zh-hans': '破壊（5★风雷破韧 · A）', ja: '破壊（星5風雷ブレイカー・A）', en: 'Breaker (5★ Wind/Thunder · A)' },
    pool: { 'zh-hans': '常驻五星 / 标准池', ja: '恒常星5 / スタンダード', en: 'Standard 5★ Pool' },
    specialTag: { 'zh-hans': '连续追击 · 暴伤支援', ja: '連続追撃・会心ダメ支援', en: 'Follow-Up Break & CRIT Buff' },
    quickCards: [
      {
        label: { 'zh-hans': '核心天赋', ja: '天賦の核', en: 'Core talent' },
        value: { 'zh-hans': '追击叠加操作角色暴伤 +8%×6（24秒）', ja: '追撃ごとに操作キャラ会心ダメ+8%×6', en: '+8% active CRIT DMG × 6 on follow-up' },
      },
      {
        label: { 'zh-hans': '推荐队伍', ja: '推奨編成', en: 'Example team' },
        value: { 'zh-hans': '法兰塔 ＋ 露比娜 ＋ 主角', ja: 'ファランタ ＋ ルビーナ ＋ 主人公', en: 'Faridah + Rubina + Protagonist' },
        href: { 'zh-hans': '/zh-hans/characters/rubina/', ja: '/ja/characters/rubina/', en: '/en/characters/rubina/' },
      },
      {
        label: { 'zh-hans': '毕业套装', ja: '装備セット', en: 'Gear set' },
        value: { 'zh-hans': '鋒砕き 4件套', ja: '鋒砕き4セット', en: '鋒砕き 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子与凸数', ja: 'アニマ・凸', en: 'Anima & dupes' },
        value: { 'zh-hans': '碧き空の下で / 破壊大王 · 1/2/6凸强力', ja: '碧き空の下で / 破壊大王', en: '碧き空の下で / 破壊大王' },
      },
    ],
  },
  mitty: {
    rarity: 4,
    elements: ['lightning'],
    role: { 'zh-hans': '増幅（4★雷印弓箭 · A）', ja: '増幅（星4雷弓サポ・A）', en: 'Amplifier (4★ Thunder Bow · A)' },
    pool: { 'zh-hans': '常驻四星 / 官网展示', ja: '恒常星4 / 公式掲載', en: 'Standard 4★ / Roster' },
    specialTag: { 'zh-hans': '雷印核心 · 星極充能', ja: '雷刻印供給・星極補助', en: 'Thunder Battery & Marks' },
    quickCards: [
      {
        label: { 'zh-hans': '核心机制', ja: '運用の核', en: 'Core mechanic' },
        value: { 'zh-hans': '蓄電→3段重击产雷印＋全队星極充能', ja: '蓄電→3段重撃で雷刻印＆全体星極回復', en: 'Charged stage-3 marks + party regen' },
      },
      {
        label: { 'zh-hans': '推荐队伍', ja: '推奨編成', en: 'Example team' },
        value: { 'zh-hans': '米蒂 ＋ 末音 ＋ 梅察／姬瑟贝露', ja: 'ミィティ ＋ モーレン ＋ メーツァ', en: 'Mitty + Moren + Metsa / Cathbelle' },
        href: { 'zh-hans': '/zh-hans/characters/moren/', ja: '/ja/characters/moren/', en: '/en/characters/moren/' },
      },
      {
        label: { 'zh-hans': '毕业套装', ja: '装備セット', en: 'Gear set' },
        value: { 'zh-hans': '破陣の勇志 4件套', ja: '破陣の勇志4セット', en: '破陣の勇志 4-pc' },
      },
      {
        label: { 'zh-hans': '推荐灵子', ja: 'アニマ', en: 'Anima' },
        value: { 'zh-hans': '飛行訓練 / 夜に棲む梟の声', ja: '飛行訓練 / 夜に棲む梟の声', en: '飛行訓練 / 夜に棲む梟の声' },
      },
    ],
  },
  katal: {
    rarity: 4,
    elements: ['earth', 'fire'],
    role: { 'zh-hans': '増幅（4★地火护盾 · B）', ja: '増幅（星4地火シールド・B）', en: 'Amplifier (4★ Earth/Fire Shield · B)' },
    pool: { 'zh-hans': '源千代池 4★ 陪跑 / 常驻', ja: '源千代ガチャ星4PU / 恒常', en: 'Chiyo Banner 4★ / Standard' },
    specialTag: { 'zh-hans': '源千代陪跑 · 弹反护盾', ja: '源千代PU・パリィ盾支援', en: 'Chiyo Banner Shield Support' },
    quickCards: [
      {
        label: { 'zh-hans': '核心机制', ja: '運用の核', en: 'Core mechanic' },
        value: { 'zh-hans': '防御/弹反叠盾＋星響CD-1秒', ja: 'パリィ・星極シールド＋全体星響CT-1秒', en: 'Parry shields + party CD cut' },
      },
      {
        label: { 'zh-hans': '推荐队伍', ja: '推奨編成', en: 'Example team' },
        value: { 'zh-hans': '卡塔露 ＋ 佩佩 ＋ 芃芃', ja: 'カタル ＋ ペイペイ ＋ ポンポン', en: 'Katal + Peipei + Ponpon' },
        href: { 'zh-hans': '/zh-hans/characters/peipei/', ja: '/ja/characters/peipei/', en: '/en/characters/peipei/' },
      },
      {
        label: { 'zh-hans': '毕业套装', ja: '装備セット', en: 'Gear set' },
        value: { 'zh-hans': '旅路の錬磨 4件套', ja: '旅路の錬磨4セット', en: '旅路の錬磨 4-pc' },
      },
      {
        label: { 'zh-hans': '灵子与1凸', ja: 'アニマ・1凸', en: 'Anima & D1' },
        value: { 'zh-hans': 'かわいい木登り · 1凸护盾永久持续', ja: 'かわいい木登り · 1凸盾永続', en: 'かわいい木登り · D1 permanent shield' },
      },
    ],
  },
  nebulion: {
    elements: ['dark', 'lightning'],
    catalogNo: 'No.199',
    mount: { type: 'none', label: { 'zh-hans': '成熟期（非坐骑）', ja: '成熟期（非マウント）', en: 'Mature / Non-Mount' } },
    specialTag: { 'zh-hans': '周一/四珍种 · 选蛋可换', ja: '月・木珍種 / 選択タマゴ', en: 'Mon/Thu Rare · Choice Egg' },
    workRatings: [
      { label: { 'zh-hans': '元素 / 元素', ja: '元素', en: 'Elemental' }, min: 20, max: 45, scaleMax: 80 },
      { label: { 'zh-hans': '采矿 / 採鉱', ja: '採鉱', en: 'Mining' }, min: 20, max: 45, scaleMax: 80 },
      { label: { 'zh-hans': '锻造 / 鍛造', ja: '鍛造', en: 'Forging' }, min: 20, max: 45, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '珍种刷新规律', ja: '出現条件', en: 'Spawn rule' },
        value: { 'zh-hans': '芽吹の谷 · 周一/周四限1体（10候选点）', ja: '芽吹の谷・月木限定1体（10候補地）', en: '芽吹の谷 · Mon/Thu (max 1, 10 spots)' },
      },
      {
        label: { 'zh-hans': '确定选蛋途径', ja: '選択タマゴ', en: 'Egg exchange' },
        value: { 'zh-hans': '天道の余塵 → 恒光のネビュリオンのタマゴ', ja: '天道の余塵 → 恒光のネビュリオン', en: '天道の余塵 → Nebulion egg' },
      },
      {
        label: { 'zh-hans': '暗系增益与易伤', ja: '闇支援効果', en: 'Dark buffs' },
        value: { 'zh-hans': '暗伤+14% · 暗攻最高+7.5% · 暗黒星雲', ja: '闇ダメ+14%・攻撃最大+7.5%・被ダメ増', en: '+14% Dark DMG & +7.5% Dark ATK' },
      },
      {
        label: { 'zh-hans': '核心搭档', ja: '主な相性', en: 'Best pairing' },
        value: { 'zh-hans': '0凸源千代暗队首选（搭獄鬼面/黒白無安）', ja: '無凸源千代軸（獄鬼面・黒白無安と併用）', en: '0-dupe Gen Chiyo Dark team' },
        href: { 'zh-hans': '/zh-hans/characters/chiyo/', ja: '/ja/characters/chiyo/', en: '/en/characters/chiyo/' },
      },
    ],
  },
  gokukimen: {
    elements: ['dark', 'fire'],
    catalogNo: 'No.159',
    mount: { type: 'none', label: { 'zh-hans': '成熟期（非坐骑）', ja: '成熟期（非マウント）', en: 'Mature / Non-Mount' } },
    specialTag: { 'zh-hans': '暗破韧+25% · 锻造70', ja: '闇ブレイク+25% / 鍛造70', en: 'Dark Break +25% · Forge 70' },
    workRatings: [
      { label: { 'zh-hans': '锻造 / 鍛造', ja: '鍛造', en: 'Forging' }, min: 10, max: 70, scaleMax: 80 },
      { label: { 'zh-hans': '元素 / 元素', ja: '元素', en: 'Elemental' }, min: 10, max: 70, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '进化专属路线', ja: '進化ルート', en: 'Evolution only' },
        value: { 'zh-hans': '笑般若 → Lv.40 憤怨坊 → Lv.60 獄鬼面', ja: '笑般若→Lv.40憤怨坊→Lv.60獄鬼面', en: '笑般若 → Lv.40 → Lv.60 獄鬼面' },
      },
      {
        label: { 'zh-hans': '暗破韧效率', ja: '特殊スキル', en: 'Break debuff' },
        value: { 'zh-hans': '獄炎一閃：暗属性被破韧效率+25%（16秒）', ja: '獄炎一閃：闇被ブレイク効率+25%', en: '+25% Dark Break efficiency (16s)' },
      },
      {
        label: { 'zh-hans': '易伤与副C', ja: '固有特性', en: 'Traits' },
        value: { 'zh-hans': '闇炎の侵蝕10层 · 幽剣暴伤+2.2%/印', ja: '闇炎の侵蝕（闇火増）＆幽剣会心ダメ', en: 'Dark/Fire vuln stacks & CRIT DMG' },
      },
      {
        label: { 'zh-hans': '推荐搭档', ja: '主な相性', en: 'Best pairing' },
        value: { 'zh-hans': '暗队破韧位姬瑟贝露（キャスベル）', ja: '源千代編成のキャスベル枠', en: 'Cathbelle on Chiyo Dark team' },
        href: { 'zh-hans': '/zh-hans/characters/cathbelle/', ja: '/ja/characters/cathbelle/', en: '/en/characters/cathbelle/' },
      },
    ],
  },
  kokuhakumuan: {
    elements: ['dark'],
    catalogNo: 'No.123',
    mount: { type: 'none', label: { 'zh-hans': '成熟期（非坐骑）', ja: '成熟期（非マウント）', en: 'Mature / Non-Mount' } },
    specialTag: { 'zh-hans': '全队暴击+9.5% · 暗刻印', ja: '全体会心率+9.5% / 闇刻印', en: '+9.5% Party CRIT · Dark Mark' },
    workRatings: [
      { label: { 'zh-hans': '手作业 / 手作業', ja: '手作業', en: 'Crafting' }, min: 40, max: 60, scaleMax: 80 },
      { label: { 'zh-hans': '元素 / 元素', ja: '元素', en: 'Elemental' }, min: 40, max: 60, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '捕获与进化', ja: '入手方法', en: 'Acquisition' },
        value: { 'zh-hans': 'フリス捕获，或小黒小白 Lv.60 进化', ja: 'フリス捕獲／小黒小白Lv.60進化', en: 'フリス wild or 小黒小白 Lv.60' },
      },
      {
        label: { 'zh-hans': '常驻暴击光环', ja: '特性「幽火」', en: 'Passive aura' },
        value: { 'zh-hans': '全队暴击率 +9.5%（跨属性通用）', ja: '味方全員の会心率+9.5%', en: '+9.5% unconditional party CRIT' },
      },
      {
        label: { 'zh-hans': '暗刻印与暴伤', ja: '吸魂結界', en: 'Special skill' },
        value: { 'zh-hans': '全队暴伤最高+7.5% ＋ 暗の刻印 1 枚', ja: '会心ダメ最大+7.5%＋闇の刻印1個', en: 'Up to +7.5% CRIT DMG + Dark mark' },
      },
      {
        label: { 'zh-hans': '家园与搭档', ja: '適性・相性', en: 'Farm & pairing' },
        value: { 'zh-hans': '手作业/元素 40–60 · 搭璐璐卡/兰香子', ja: '手作業・元素40〜60／ルルカ・蘭香子', en: 'Craft/Elem 40–60 · Luruka/Lanko' },
        href: { 'zh-hans': '/zh-hans/characters/lanko/', ja: '/ja/characters/lanko/', en: '/en/characters/lanko/' },
      },
    ],
  },
  mukakyubi: {
    elements: ['fire', 'wind'],
    catalogNo: 'No.183',
    mount: { type: 'none', label: { 'zh-hans': '成熟期（非坐骑）', ja: '成熟期（非マウント）', en: 'Mature / Non-Mount' } },
    specialTag: { 'zh-hans': '火刻印 + 縁9层 · 点火70', ja: '火刻印＋縁9層 / 点火70', en: 'Fire Mark + 縁 · Ignition 70' },
    workRatings: [
      { label: { 'zh-hans': '点火 / 点火', ja: '点火', en: 'Ignition' }, min: 10, max: 70, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '二段进化链', ja: '進化ルート', en: 'Evolution path' },
        value: { 'zh-hans': '青華の幼狐 → Lv.40 綺華 → Lv.60 九尾', ja: '青華の幼狐→Lv.40綺華→Lv.60九尾', en: '青華の幼狐 → Lv.40 → Lv.60' },
      },
      {
        label: { 'zh-hans': '「縁」火伤叠层', ja: '繋がる縁', en: 'Fire DMG stacks' },
        value: { 'zh-hans': '每层最高+3%（EX强缩放）· 9层再+5%', ja: '1層最大+3%・9層で追加火ダメ+5%', en: 'Up to +3%/stack; +5% at 9 stacks' },
      },
      {
        label: { 'zh-hans': '火刻印供给', ja: '緋霞熾炎', en: 'Special skill' },
        value: { 'zh-hans': 'CT18秒 · 火刻印1枚＋縁3層＋追加炎3击', ja: '火の刻印1＋縁3層（強化炎3発追加）', en: '1 Fire mark + 3 縁 stacks (18s CD)' },
      },
      {
        label: { 'zh-hans': '推荐搭档', ja: '主な相性', en: 'Best pairing' },
        value: { 'zh-hans': '露比娜 / 法兰塔 / 卡塔露（点火 10–70）', ja: 'ルビーナ・ファランタ・カタル', en: 'Rubina / Faridah / Katal' },
        href: { 'zh-hans': '/zh-hans/characters/rubina/', ja: '/ja/characters/rubina/', en: '/en/characters/rubina/' },
      },
    ],
  },
  giganshaura: {
    elements: ['earth'],
    catalogNo: 'No.162',
    mount: { type: 'land', label: { 'zh-hans': '完全体（陆行坐骑）', ja: '完全体（陸上マウント）', en: 'Land Mount' }, speed: '690–907' },
    specialTag: { 'zh-hans': '陆速 907 · 地攻爆发', ja: '陸上907 / 地攻撃バフ', en: 'Land 907 · Earth Burst' },
    workRatings: [
      { label: { 'zh-hans': '采矿 / 採鉱', ja: '採鉱', en: 'Mining' }, min: 25, max: 40, scaleMax: 80 },
      { label: { 'zh-hans': '伐木 / 伐採', ja: '伐採', en: 'Logging' }, min: 25, max: 40, scaleMax: 80 },
    ],
    quickCards: [
      {
        label: { 'zh-hans': '捕获与进化素材', ja: '入手・進化素材', en: 'Acquisition' },
        value: { 'zh-hans': '芽吹の谷捕获 / Lv.60 + 百戦錬磨の栄章', ja: '芽吹の谷／百戦錬磨の栄章×1で進化', en: '芽吹の谷 or Lv.60 + 栄章 ×1' },
      },
      {
        label: { 'zh-hans': '陆行速度上限', ja: '陸上速度', en: 'Mount speed' },
        value: { 'zh-hans': '基础690–825 · 心得+10%最高 907', ja: '基礎690〜825・心得+10%で最大907', en: '690–825 base · 907 (+10%)' },
      },
      {
        label: { 'zh-hans': '地攻与爆发技', ja: '特殊スキル', en: 'Combat burst' },
        value: { 'zh-hans': '地攻最高+7.5% ＋ 1995.3% 范围重击', ja: '地攻撃最大+7.5%＋1995.3%地ダメ', en: '+7.5% Earth ATK + 1995.3% slam' },
      },
      {
        label: { 'zh-hans': '推荐搭档', ja: '主な相性', en: 'Best pairing' },
        value: { 'zh-hans': '佩佩（免费五星）/ 诺诺 / 卡塔露', ja: 'ペイペイ・ノノ・カタル編成', en: 'Peipei / Nono / Katal Earth team' },
        href: { 'zh-hans': '/zh-hans/characters/peipei/', ja: '/ja/characters/peipei/', en: '/en/characters/peipei/' },
      },
    ],
  },
  dingxiang: {
    rarity: 5,
    elements: ['dark', 'ice'],
    role: { 'zh-hans': '破坏（破韧预告）', ja: '破壊（Ver.1.1予想）', en: 'Breaker (Ver.1.1 preview)' },
    pool: { 'zh-hans': 'Ver.1.1 预计 1/5 实装', ja: 'Ver.1.1 1/5実装予想', en: 'Ver.1.1 Preview (est. Jan 5)' },
    quickCards: [
      {
        label: { 'zh-hans': '属性稀缺性', ja: 'ロール特徴', en: 'Role niche' },
        value: { 'zh-hans': '首位冰破韧 · 第二位暗破韧（韩服图）', ja: '氷初の破壊・闇破壊2人目（韓国公式図）', en: 'First Ice & 2nd Dark Breaker (KR graphic)' },
      },
      {
        label: { 'zh-hans': '预期配队', ja: '編成予想', en: 'Predicted team' },
        value: { 'zh-hans': '源千代 ＋ 丁香 ＋ 兰香子（全暗联动）', ja: '源千代 ＋ 丁香 ＋ 蘭香子', en: 'Gen Chiyo + Dingxiang + Lanko' },
        href: { 'zh-hans': '/zh-hans/characters/chiyo/', ja: '/ja/characters/chiyo/', en: '/en/characters/chiyo/' },
      },
      {
        label: { 'zh-hans': '已公开情报', ja: '公開済み情報', en: 'Confirmed info' },
        value: { 'zh-hans': 'CV 湊みや · 镜花洲吉逸楼看板招待', ja: 'CV 湊みや・鏡花州「吉逸楼」給仕', en: 'CV 湊みや · 吉逸楼 in 鏡花州' },
        href: { 'zh-hans': '/zh-hans/characters/lanko/', ja: '/ja/characters/lanko/', en: '/en/characters/lanko/' },
      },
      {
        label: { 'zh-hans': '档期与保底', ja: '実装予定・天井', en: 'Schedule & pity' },
        value: { 'zh-hans': '预计 1/5 上线 · 90 抽同类继承', ja: '1/5予定・90回天井引き継ぎ', en: 'Est. Jan 5 · 90-pull carryover' },
        href: { 'zh-hans': '/zh-hans/guides/banner-schedule/', ja: '/ja/guides/banner-schedule/', en: '/en/guides/banner-schedule/' },
      },
    ],
  },
};
