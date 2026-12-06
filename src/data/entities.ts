export type EntityLocale = 'zh-hans' | 'ja';
export type EntityKind = 'character' | 'kibo';

type Localized = Record<EntityLocale, string>;

export type Entity = {
  revision: number;
  catalogStatus: 'verified' | 'pending';
  detailContent?: Partial<Localized>;
  detailTitle?: Partial<Localized>;
  detailDescription?: Partial<Localized>;
  detailSourceNote?: Partial<Localized>;
  relatedEntities?: string[];
  detailSourceRefs?: string[];
  detailSections?: Partial<Record<EntityLocale, { id: string; title: string; paragraphs: string[]; steps?: string[] }[]>>;
  detailReview: Partial<Record<EntityLocale, { status: 'draft' | 'published'; revision: number; translatedFromRevision?: number; reviewer?: string; reviewedAt?: string; sourceChecks: Record<string, string> }>>;
  id: string;
  kind: EntityKind;
  order: number;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  identifierKind?: 'asset' | 'promotional';
  gameRegion?: Localized;
  imageAlt: Localized;
  imageSource: 'official' | 'third-party';
  names: Localized;
  romanized: string;
  aliases: Localized;
  summary: Localized;
  quote?: Localized;
  origin?: Localized;
  classification?: Localized;
  sourceRefs: Record<EntityLocale, string>;
  cv?: Localized;
  feature?: Localized;
};

export const entities: readonly Entity[] = [
  {
    "id": "anais",
    "kind": "character",
    "order": 1,
    "names": {
      "zh-hans": "艾妮丝",
      "ja": "アニス"
    },
    "romanized": "Anais",
    "aliases": {
      "zh-hans": "Anaïs · アニス",
      "ja": "Anaïs · 艾妮丝"
    },
    "summary": {
      "zh-hans": "来自卡尔依疗养院的护士，愿意照料大家；人物设定与下方日本版治疗机制分别注明。",
      "ja": "カルノン療養院から派遣された看護師。みんなのお世話を任せてほしいと語る、穏やかな人物。"
    },
    "quote": {
      "zh-hans": "“我是艾妮丝，来自卡尔依疗养院，随时为您提供护理服务。哎，不用这么正式？”",
      "ja": "「カルノン療養院から派遣されました、看護師のアニスです。みんなのお世話はわたしに任せて」"
    },
    "origin": {
      "zh-hans": "弗利斯城邦",
      "ja": "フリス"
    },
    "sourceRefs": {
      "zh-hans": "cn-home-character-roster-2026-12-06",
      "ja": "jp-anais-profile-2026-12-06"
    },
    "image": "/images/entities/characters/anais.webp",
    "imageAlt": {
      "zh-hans": "艾妮丝的官方角色立绘",
      "ja": "アニスの公式キャラクタービジュアル"
    },
    "imageSource": "official",
    "revision": 2,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 2,
        "reviewer": "Codex (editorial and translation checks under December 6 implementation authorization; no independent gameplay or human language review)",
        "reviewedAt": "2026-12-06",
        "sourceChecks": {
          "cn-standard-character-pool-2026-12-06": "2026-12-06",
          "cn-home-character-roster-2026-12-06": "2026-12-06",
          "jp-appmedia-anais-2026-12-06": "2026-12-06",
          "jp-anais-profile-2026-12-06": "2026-12-06"
        }
      },
      "ja": {
        "status": "published",
        "revision": 2,
        "reviewer": "Codex (editorial and translation checks under December 6 implementation authorization; no independent gameplay or human language review)",
        "reviewedAt": "2026-12-06",
        "sourceChecks": {
          "cn-standard-character-pool-2026-12-06": "2026-12-06",
          "cn-home-character-roster-2026-12-06": "2026-12-06",
          "jp-appmedia-anais-2026-12-06": "2026-12-06",
          "jp-anais-profile-2026-12-06": "2026-12-06"
        },
        "translatedFromRevision": 2
      }
    },
    "relatedEntities": [
      "maple",
      "metsa",
      "krisha"
    ],
    "detailSourceRefs": [
      "jp-anais-profile-2026-12-06",
      "jp-appmedia-anais-2026-12-06",
      "cn-standard-character-pool-2026-12-06"
    ],
    "detailContent": {
      "zh-hans": "艾妮丝／アニス适合缺治疗、光刻印或重击支援的队伍。本页依据日本向正式服第三方攻略整理操作和装备；中国常驻公示用于核对四星名单，不证明日本池子或两服技能数值相同。",
      "ja": "アニスは、回復・光の刻印・チャージ攻撃支援が必要な編成で検討する支援役です。以下の操作・装備は日本向け第三者攻略に基づきます。中国本土の恒常公示は星4名簿の確認用で、日本のガチャ対象や同一数値を保証しません。"
    },
    "detailTitle": {
      "zh-hans": "艾妮丝／アニス攻略：治疗、重击支援、配队与装备",
      "ja": "アニスの使い方：回復・重撃支援・編成と装備"
    },
    "detailDescription": {
      "zh-hans": "区分即时与持续治疗，核对光／地刻印、重击增益、二段派生条件与中后期装备。技能采用日本版资料，附国服四星名单来源。",
      "ja": "即時回復と継続回復、光・地の刻印、重撃支援、派生条件と装備を整理。日本向けの出典と中国本土の星4名簿を区別します。"
    },
    "gameRegion": {
      "zh-hans": "操作与装备：日本向正式服第三方攻略；国服仅核对官网名称与11月26日常驻公告",
      "ja": "操作・装備：日本向け正式サービス攻略。中国本土は公式名と11月26日の恒常公示のみ"
    },
    "detailSections": {
      "zh-hans": [
        {
          "id": "role",
          "title": "先看队伍缺口：治疗与重击支援",
          "paragraphs": [
            "AppMedia将アニス列为四星支援，说明其适合重击为主、需要全队治疗的队伍。参考三人队为アニス＋キャスベル＋蘭香子；这是作者的日本版例队，缺队友时应先检查已有主力是否使用重击、是否缺回复或刻印。",
            "国服11月26日常驻公告列有四星艾妮丝。抽取是随机结果，名单不保证当次获得；已有可用治疗时，先比较功能缺口和养成成本，再决定资源投入。"
          ]
        },
        {
          "id": "rotation",
          "title": "日本版操作：先分清即时回复与持续回复",
          "paragraphs": [
            "星響技能用于即时全队回复、取得光刻印并提供攻击增益；原文说明切换操作角色不会中断这次发动。需要连续承伤时，再检查星極的持续回复、星極充能与剩余能量。",
            "星極消耗光或地刻印时，才有对应的全队重击增益条件。没有看到增益，先检查刻印与技能是否真正发动，不能仅凭队伍属性相同就认定触发。"
          ],
          "steps": [
            "缺即时回复时使用星響，观察全队血量与光刻印。",
            "需要持续回复时使用星極，检查能量、回复和刻印消耗。",
            "回到主力继续重击；效果未出现时先查触发条件。"
          ]
        },
        {
          "id": "charged-attacks",
          "title": "重击二段没出来：区分基础动作与2凸效果",
          "paragraphs": [
            "日本资料将普攻第三段后继续长按攻击列为基础重击二段入口；「星響之后可直接派生」另列在2凸效果中。未达到该调律条件时，不要照搬星響后直接二段的连招。",
            "先确认普攻第三段已打出，再持续长按。若参考视频采用星響后派生，应同时核对其调律状态，不能只比较按键。"
          ]
        },
        {
          "id": "equipment",
          "title": "装备与灵子：按已能触发的效果选择",
          "paragraphs": [
            "日本攻略的中期候选为旅路の錬磨，四件效果由星響发动触发；后期候选慈悲の光围绕回复与受治疗者攻击增益。先凑能生效的组合，再从装备来源入口核对缺件，不在此补造固定配方或材料总量。",
            "已有灵子时，消耗刻印可比较「ごちそうまであと少し」，需要稳定回复可比较「水境の霊」；两者触发条件不同。「森の舞踏会」要求星閃，不能把星響当成同一个技能。名称保留日文，不要求额外抽取。"
          ]
        },
        {
          "id": "kibo",
          "title": "奇波按生存或增益缺口选",
          "paragraphs": [
            "原文列セレーシャ等回复与增益候选；本站已有柯瑞夏／セレーシャ分地区获取详情，周捕获机会与前置要单独确认。已有能满足回复或刻印需求的奇波时，可以先用现有个体。",
            "这些选择没有本站独立伤害对比或完整养成消耗验证；角色获取、技能与装备适用地区请分别核对。"
          ]
        }
      ],
      "ja": [
        {
          "id": "role",
          "title": "まず編成の不足を確認：回復と重撃支援",
          "paragraphs": [
            "AppMediaは星4支援として紹介し、全体回復とチャージ攻撃支援を重視しています。編成例はアニス＋キャスベル＋蘭香子。日本向けの一例なので、手持ちの主力が重撃を使うか、回復・刻印が不足しているかを先に確認しましょう。",
            "中国本土の11月26日恒常公示には星4の艾妮丝が掲載されています。入手保証や日本版のガチャ対象を意味しません。すでに回復役がいる場合は、足りない役割と育成費用から判断します。"
          ]
        },
        {
          "id": "rotation",
          "title": "日本版の操作：即時回復と継続回復を使い分ける",
          "paragraphs": [
            "星響は全体の即時回復・光の刻印・攻撃力支援を担います。原文では、操作キャラを切り替えても発動が中断されないと説明されています。継続して被弾する場面では、星極の継続回復・星極チャージ供給と必要エネルギーを確認します。",
            "星極の重撃支援には光または地の刻印を消費する条件があります。支援が見えない場合は、刻印の有無と発動を順に確認し、属性だけで成立したと判断しないでください。"
          ],
          "steps": [
            "即時回復が必要なら星響を使い、全員のHPと光の刻印を確認。",
            "継続回復が必要なら星極を使い、エネルギー・回復・刻印消費を確認。",
            "主力へ戻して重撃を続け、効果が見えない時は発動条件を確認。"
          ]
        },
        {
          "id": "charged-attacks",
          "title": "重撃2段目が出ない時：基本操作と2凸を区別",
          "paragraphs": [
            "通常攻撃3段目の後に攻撃ボタンを長押しし続ける派生は、基本スキルの欄に記載されています。一方、星響後の派生は2凸の効果です。未解放の状態で同じ手順を前提にしないようにしましょう。",
            "まず通常攻撃3段目まで出してから長押しを継続します。動画が星響後の派生を使っている場合は、操作に加えて調律の解放状態を確認してください。"
          ]
        },
        {
          "id": "equipment",
          "title": "装備・アニマ：発動できる効果から選ぶ",
          "paragraphs": [
            "日本攻略では中期に旅路の錬磨、上級向けに慈悲の光を掲載しています。前者の4セットは星響、後者は回復を契機に支援するため、発動できる組み合わせを優先し、不足部位の入手先は現在の画面で確認します。固定レシピや素材総量は未確認です。",
            "手持ちでは、刻印消費を使う「ごちそうまであと少し」、継続的な回復重視なら「水境の霊」などの効果を比較できます。「森の舞踏会」は星閃が条件で、星響と混同しないようにします。追加の抽選を必須とする一覧ではありません。"
          ]
        },
        {
          "id": "kibo",
          "title": "キボは生存・強化の不足から選ぶ",
          "paragraphs": [
            "原文はセレーシャなどの回復・強化候補を挙げています。当サイトの地域別入手ガイドで前提任務と週の捕獲枠を確認し、手持ちで回復や刻印が足りるなら現有個体から比較しましょう。",
            "当サイトによる独立したダメージ比較や、完全な育成素材の検証はありません。キャラの入手・技能・装備で対象地域を別々に確認してください。"
          ]
        }
      ]
    }
  },
  {
    "id": "cathbelle",
    "kind": "character",
    "order": 2,
    "names": {
      "zh-hans": "姬瑟贝露",
      "ja": "キャスベル"
    },
    "romanized": "Cathbelle",
    "aliases": {
      "zh-hans": "Cathbelle · キャスベル",
      "ja": "Cathbelle · 姬瑟贝露"
    },
    "summary": {
      "zh-hans": "奉领主之命前来侍奉，重视契约的角色。",
      "ja": "領主の命により仕えるため訪れた、契約を大切にする人物。"
    },
    "quote": {
      "zh-hans": "“姬瑟贝露向您问安，这是我的派遣通知，还请收好。”",
      "ja": "「ごきげんよう。キャスベルと申します。領主さまの命により、こちらへお仕えに参りました」"
    },
    "origin": {
      "zh-hans": "弗利斯城邦",
      "ja": "フリス"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-character-2026-11-14"
    },
    "image": "/images/entities/characters/cathbelle.webp",
    "imageAlt": {
      "zh-hans": "姬瑟贝露的官方角色立绘",
      "ja": "キャスベルの公式キャラクタービジュアル"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "symphoria",
    "kind": "character",
    "order": 3,
    "names": {
      "zh-hans": "西夫未瑟",
      "ja": "シンフォーリア"
    },
    "romanized": "Symphoria",
    "aliases": {
      "zh-hans": "Symphoria · シンフォーリア",
      "ja": "Symphoria · 西夫未瑟"
    },
    "summary": {
      "zh-hans": "训练有素的弓手，官方介绍称其有用任何弓箭精准命中的本领。",
      "ja": "十分な訓練を受けたアーチャー。どんな弓矢でも外さない腕前を持つ。"
    },
    "quote": {
      "zh-hans": "“身为训练有素的射手，使用任何弓箭都要做到能精准命中，我会证明给你看的。”",
      "ja": "「十分な訓練を受けたアーチャーは、どんな弓矢であろうとも外しません。いまからそれを証明して見せますね」"
    },
    "origin": {
      "zh-hans": "洛斯兰瑟",
      "ja": "ローズランサ"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-character-2026-11-14"
    },
    "image": "/images/entities/characters/symphoria.webp",
    "imageAlt": {
      "zh-hans": "西夫未瑟的官方角色立绘",
      "ja": "シンフォーリアの公式キャラクタービジュアル"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "terara",
    "kind": "character",
    "order": 4,
    "names": {
      "zh-hans": "忒拉拉",
      "ja": "テララ"
    },
    "romanized": "Terara",
    "aliases": {
      "zh-hans": "Terara · テララ",
      "ja": "Terara · 忒拉拉"
    },
    "summary": {
      "zh-hans": "在夏露露村长大，是村里最厉害的猎人，会保护自己的伙伴。",
      "ja": "シャルル村生まれの村一番のハンター。仲間を守る頼もしい存在。"
    },
    "quote": {
      "zh-hans": "“我叫做忒拉拉，在夏露露村长大，是村子里最厉害的猎人！”",
      "ja": "「アタシはテララ！シャルル村の生まれで、村一番のハンターだ！」"
    },
    "origin": {
      "zh-hans": "夏露露村",
      "ja": "シャルル村"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-character-2026-11-14"
    },
    "image": "/images/entities/characters/terara.webp",
    "imageAlt": {
      "zh-hans": "忒拉拉的官方角色立绘",
      "ja": "テララの公式キャラクタービジュアル"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "metsa",
    "kind": "character",
    "order": 5,
    "names": {
      "zh-hans": "メーツァ",
      "ja": "メーツァ"
    },
    "romanized": "Metsa",
    "aliases": {
      "zh-hans": "Metsa · メーツァ",
      "ja": "Metsa"
    },
    "image": "/images/entities/characters/metsa-official.webp",
    "imageAlt": {
      "zh-hans": "メーツァ（Metsa）的日本官方角色形象",
      "ja": "メーツァの公式キャラクタービジュアル"
    },
    "imageSource": "official",
    "summary": {
      "zh-hans": "日本官网公开人物：エヴァーガーデン的园丁，愿与旅伴同行直到鲜花盛开。中文官方姓名尚待核验，此处保留日文名称。",
      "ja": "エヴァーガーデンのガーデナー。花々が美しく咲き誇る時まで、ともに歩むことを願う。"
    },
    "sourceRefs": {
      "zh-hans": "jp-metsa-profile-2026-11-23",
      "ja": "jp-metsa-profile-2026-11-23"
    },
    "revision": 4,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 4,
        "reviewer": "Codex (publication authorized by December 5 content instruction and standing authorization; editorial checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-05",
        "sourceChecks": {
          "jp-metsa-profile-2026-11-23": "2026-11-23",
          "jp-game8-metsa-build-2026-11-28": "2026-11-28",
          "jp-metsa-official-art-2026-11-28": "2026-11-28",
          "jp-game8-metsa-followup-2026-12-05": "2026-12-05"
        }
      },
      "ja": {
        "status": "published",
        "revision": 4,
        "reviewer": "Codex (publication authorized by December 5 content instruction and standing authorization; editorial checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-05",
        "sourceChecks": {
          "jp-metsa-profile-2026-11-23": "2026-11-23",
          "jp-game8-metsa-build-2026-11-28": "2026-11-28",
          "jp-metsa-official-art-2026-11-28": "2026-11-28",
          "jp-game8-metsa-followup-2026-12-05": "2026-12-05"
        },
        "translatedFromRevision": 4
      }
    },
    "origin": {
      "zh-hans": "ローズランサ（日本官网表记）",
      "ja": "ローズランサ"
    },
    "detailContent": {
      "ja": "メーツァ（Metsa）は、エヴァーガーデンのガーデナーとして日本公式に紹介されたキャラクターです。所属・ゆかりの地はローズランサ。花々が美しく咲く時まで、ともに歩むことを願います。\n\n正式サービス開始後のGame8攻略では、木・風属性の支援役として紹介され、種を拾って味方のHPや星極チャージを回復する使い方が示されています。以下の性能・編成・装備は11月28日と12月5日に確認した日本向け第三者攻略に基づく整理です。当サイトの実機検証や公式の推奨編成ではありません。",
      "zh-hans": "メーツァ（Metsa）在日本官方人物介绍中是エヴァーガーデン的园丁，相关地区为ローズランサ，希望陪伴旅者直到鲜花盛开。这里保留日本姓名和地名，不据此建立国服官方名称对照。\n\n公测后的Game8攻略将其列为木、风属性的支援角色，核心玩法是生成并回收种子，为队伍恢复生命与星极充能。以下技能、配队与装备内容基于11月28日及12月5日核对的日本向第三方攻略，不是本站实机测试或官方推荐；日文技能、アニマ和装备名称均保留原文。"
    },
    "detailTitle": {
      "ja": "メーツァの使い方・おすすめアニマと装備｜アズールプロミリア",
      "zh-hans": "メーツァ（Metsa）技能循环、配队与装备｜日服公测攻略"
    },
    "detailDescription": {
      "ja": "メーツァの回復・星極チャージ、種を拾えない時の確認、塗山小玉との編成、木・風の刻印を補うキボ、新生と代用アニマ、装備を日本向け攻略から整理。",
      "zh-hans": "メーツァ（Metsa）种子治疗与星极充能、拾取排查、小玉配队、木风刻印奇波、新生与替代灵子及装备；日本版来源与地区名称分别说明。"
    },
    "detailSourceRefs": [
      "jp-game8-metsa-build-2026-11-28",
      "jp-metsa-official-art-2026-11-28",
      "jp-game8-metsa-followup-2026-12-05"
    ],
    "detailSections": {
      "ja": [
        {
          "id": "combat-loop",
          "title": "種を作る→回収する→アタッカーに交代",
          "paragraphs": [
            "通常攻撃3段目で作る「蝶生の種」はチームのHP回復用、星響スキルの「霊木の種」は星極チャージの回復用です。作るだけで終わらず、拾って効果につなげることが基本になります。チャージ攻撃は周囲の種と敵を引き寄せ、まとめて回収するために使えます。",
            "通常攻撃4段目は「茨」による防御力低下も担当します。星極スキルはチームの回復と木・風属性ダメージの支援を兼ねるため、支援を入れた後に主力へ交代する流れが組みやすくなります。敵が離れたときや攻撃を受けそうなときは、回収や回避を優先し、毎回同じ手順を無理に続けないようにしましょう。"
          ],
          "steps": [
            "星響スキルを当てて霊木の種を作る。",
            "通常攻撃3段目で蝶生の種を作り、安全なら4段目までつなぐ。",
            "チャージ攻撃で散らばった種を回収する。",
            "星極スキルを使える場面で回復と支援を入れ、木・風属性のアタッカーに交代する。"
          ]
        },
        {
          "id": "seed-checks",
          "title": "回復・星極チャージが増えないときは？",
          "paragraphs": [
            "蝶生の種はHP回復、霊木の種は星極チャージの回復です。Game8の12月5日更新では、通常攻撃3段目と星響スキルが命中した位置に種ができると説明されています。まず命中したか、どちらの種が残っているか、拾ったかを分けて確認します。種の生成だけで回復を完了したとは考えないでください。",
            "チャージ攻撃で周囲の種を回収できます。交代先の操作キャラも拾えるため、アタッカーへ交代した後に残った種を使うこともできます。「新生」を使う場合は木・風の刻印獲得から6秒以内に装着者がチャージ攻撃を行う条件も確認しましょう。HP回復、星極チャージ、アニマ発動は別々の確認項目です。"
          ]
        },
        {
          "id": "kibo",
          "title": "キボは木・風の刻印と回復の不足から選ぶ",
          "paragraphs": [
            "Game8は序盤に比較的入手しやすい暫定候補として、リーフォ、ブラウディ、フログレーミを掲載しています。リーフォは木の刻印と味方の会心率支援、ブラウディは木の刻印と敵の束縛・木属性の味方への攻撃支援が紹介されています。木の刻印が足りない場合に、手持ちの特殊スキルを比べる候補です。",
            "フログレーミはHP回復、風属性の味方のエネルギー回復と風の刻印が紹介されています。こちらのエネルギー回復と、霊木の種による星極チャージ回復は同じ項目として計算しないでください。小玉と組む場合は、チーム全体で風・光の刻印が足りるかも確認します。これは取得順・最強順位・必須編成ではなく、日本版の候補比較です。"
          ]
        },
        {
          "id": "team",
          "title": "塗山小玉と組む理由・編成の考え方",
          "paragraphs": [
            "Game8は「塗山小玉・メイプル・メーツァ」の編成を紹介しています。塗山小玉の風属性攻撃にメーツァの支援が合い、メーツァが得る風の刻印も活用できることが理由です。全キャラを持っている前提で組み始める必要はありません。",
            "代わりの主力を選ぶ場合は、木・風属性で攻撃するか、回復が足りているか、交代後も種を拾えるかを確認します。種はメーツァ以外の操作キャラでも拾えると説明されているため、主力へ交代した後も残った種を利用できます。回復役として採用できることと、すべての属性に同じ火力支援が入ることは分けて考えましょう。"
          ]
        },
        {
          "id": "anima",
          "title": "おすすめアニマは「新生」、代用は「木漏れ日の眼差し」",
          "paragraphs": [
            "Game8の第一候補は「新生」です。木または風の刻印を得た後、6秒以内に装着者がチャージ攻撃を行うことで、チームの攻撃力を上げる効果が紹介されています。星響スキルからチャージ攻撃で種を回収する流れと合わせやすい候補です。",
            "代用候補の「木漏れ日の眼差し」は、回復を受けたキャラの攻撃力を上げる効果です。所持している支援用アニマの説明を見比べ、発動条件を満たせるものから選びましょう。掲載元の数値を未確認の強化段階へ当てはめず、現在のゲーム内説明を優先してください。"
          ]
        },
        {
          "id": "equipment",
          "title": "装備は中盤「旅路の錬磨」、終盤「慈悲の光」を候補に",
          "paragraphs": [
            "掲載元は中盤の候補に「旅路の錬磨」を挙げています。星響スキルの発動で味方のダメージを支援する4点効果が紹介されており、種を作る行動と支援を両立しやすい構成です。",
            "終盤の候補は「慈悲の光」。回復効果を上げる2点効果と、回復を受けた味方の攻撃力を上げる4点効果が紹介されています。序盤から完成セットを前提にせず、回復量や発動条件を満たせる手持ちから使い、素材を大量投入する前に現行のセット効果を確認してください。これは第三者の段階別推奨で、全条件で最適と検証したものではありません。"
          ]
        },
        {
          "id": "profile-and-obtaining",
          "title": "声優と入手方法は？",
          "paragraphs": [
            "Game8は声優を伊藤静さん、入手方法をガチャの恒常枠として紹介しています。このページでは第三者掲載情報として扱います。開催中の観測ごとの排出対象・確率・保証は、ゲーム内の詳細を確認してください。恒常枠という説明だけで、どの観測でも同じ条件で入手できるとは判断できません。",
            "人物設定は11月23日に確認した日本公式紹介に基づきます。農園の効率や作物適性は、ガーデナーという設定だけでは判断できません。現在の技能・名称はプレイ中の日本版の表示と照合してください。"
          ]
        }
      ],
      "zh-hans": [
        {
          "id": "combat-loop",
          "title": "战斗循环：造种子、回收，再切主力",
          "paragraphs": [
            "普通攻击第三段生成的「蝶生の種」用于全队生命恢复，星响技能生成的「霊木の種」用于全队星极充能恢复。关键是把种子拾起来；只完成生成动作，还没有完成支援循环。蓄力攻击能吸引附近的敌人与种子，方便集中回收。",
            "普通攻击第四段还承担「茨」的减防作用。星极技能同时提供队伍治疗和木、风属性伤害支援，适合在支援生效后切换主力。遇到敌人分散或需要躲避的场面，先保障回收与生存，不必强行打完固定连段。"
          ],
          "steps": [
            "星响技能命中，生成霊木の種。",
            "普通攻击第三段生成蝶生の種，环境安全时衔接第四段。",
            "蓄力攻击集中回收散落种子。",
            "能使用星极技能时完成治疗与支援，再切换木或风属性主力。"
          ]
        },
        {
          "id": "seed-checks",
          "title": "治疗或星极充能没增加，先查哪一步？",
          "paragraphs": [
            "蝶生の種用于生命回复，霊木の種用于星极充能。Game8的12月5日更新说明，普攻第三段与星響技能在命中敌人的位置生成种子；先分别看是否命中、留下哪一种种子、有没有拾取。不能只看到生成物就当作治疗完成。",
            "蓄力可回收周围的种子，换人后也可由当前操作角色拾取。使用「新生」时另查木／风刻印获得后6秒内是否由装备者进行蓄力；种子治疗、星极充能和灵子触发应分别观察。这里保留日本术语，不把它直接认作国服技能译名或相同数值。"
          ]
        },
        {
          "id": "kibo",
          "title": "奇波怎么选：先补木风刻印，再看回复缺口",
          "paragraphs": [
            "Game8列出リーフォ、ブラウディ、フログレーミ作为相对前期、暂定的候选。リーフォ提供木刻印与队伍暴击率支援；ブラウディ提供木刻印、束缚敌人及木属性伙伴攻击支援。缺木刻印时可先比较自己的特殊技能，而不是只看稀有度。",
            "フログレーミ的说明包括生命回复、风属性伙伴能量回复与风刻印；这里的能量回复不与霊木の種的星极充能混算。与小玉搭配还要查看全队风／光刻印供给。三者是日本版用途比较，不是必抓顺序、最强排名或官方中日名称对应表。"
          ]
        },
        {
          "id": "team",
          "title": "为什么与塗山小玉配队？",
          "paragraphs": [
            "Game8给出的示例是「塗山小玉・メイプル・メーツァ」。理由是塗山小玉的风属性攻击可受益于メーツァ的属性支援，也能利用其获得的风刻印。这是日本版攻略的示例，不要求玩家集齐三人后才开始使用角色。",
            "换用其他主力时，先看其是否以木、风属性造成伤害，再看治疗是否足够、切人后是否方便继续拾取种子。来源说明其他操作角色同样能拾取种子，因此切主力后仍可利用场上的剩余种子。通用治疗价值与木风专属伤害支援需要分别判断。"
          ]
        },
        {
          "id": "anima",
          "title": "アニマ候选：新生与木漏れ日の眼差し",
          "paragraphs": [
            "Game8首先推荐「新生」：获得木或风刻印后6秒内由装备者进行蓄力攻击，可触发全队攻击力提升。这个条件与星响技能后蓄力回收种子的流程较为契合。",
            "替代候选「木漏れ日の眼差し」通过治疗提高受治疗角色的攻击力。先比较手中支援用アニマ的触发条件，优先选择能稳定触发的效果。强化阶段会影响判断，本文不将来源展示数值套用到所有等级，具体以当前游戏说明为准。"
          ]
        },
        {
          "id": "equipment",
          "title": "装备路线：中期旅路の錬磨、后期慈悲の光",
          "paragraphs": [
            "来源把「旅路の錬磨」作为中期候选，介绍其四件效果为施放星响技能后提高队伍伤害，可把生成种子与辅助输出结合起来。",
            "后期候选是「慈悲の光」：两件效果提高治疗效果，四件效果在治疗后提升受治疗队友的攻击力。前期先使用能满足治疗和技能触发需求的现有装备，准备大量投入材料前，再核对当前套装说明。这些是第三方按阶段给出的推荐，不是本站验证的全场景最优解。"
          ]
        },
        {
          "id": "profile-and-obtaining",
          "title": "声优、获取方式与版本边界",
          "paragraphs": [
            "Game8将声优列为伊藤静，并将获取方式介绍为常驻抽取范围。这里将其作为第三方资料收录。实际在哪个观测中能抽到、概率和保底如何，仍需查看对应观测的游戏内详情，不能仅由“常驻”推导所有卡池规则相同。",
            "人物设定沿用11月23日的日本官方核对记录。“园丁”设定不能直接说明农园效率或作物适性。本文服务于日本版资料查询，不推定国服正式姓名、实装条件或不同地区技能完全一致。"
          ]
        }
      ]
    }
  },
  {
    "id": "hanyouyou",
    "kind": "character",
    "order": 6,
    "names": {
      "zh-hans": "寒悠悠",
      "ja": "寒悠悠"
    },
    "romanized": "Han Youyou",
    "aliases": {
      "zh-hans": "Han Youyou",
      "ja": "Han Youyou"
    },
    "image": "/images/entities/characters/hanyouyou.webp",
    "imageAlt": {
      "zh-hans": "以寒悠悠名义保存的图像（对应待核对）",
      "ja": "寒悠悠として保存された画像（対応確認中）"
    },
    "imageSource": "official",
    "summary": {
      "zh-hans": "公测常驻池公示已确认寒悠悠为四星角色；现有图片对应、日文姓名与人物设定仍待独立核对，资料卡暂不进入正式目录。",
      "ja": "中国本土の公測公示で寒悠悠の名前・星4・恒常対象を確認。既存画像との対応、日本語名、人物設定は確認中のため、この紹介カードは正式一覧に含めません。"
    },
    "sourceRefs": {
      "zh-hans": "cn-standard-character-pool-2026-11-26",
      "ja": "cn-standard-character-pool-2026-11-26"
    },
    "revision": 2,
    "catalogStatus": "pending",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 2,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 2,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "staray",
    "kind": "kibo",
    "order": 1,
    "names": {
      "zh-hans": "星鳐",
      "ja": "メテオール"
    },
    "romanized": "STARAY",
    "aliases": {
      "zh-hans": "STARAY · メテオール",
      "ja": "STARAY · 星鳐"
    },
    "summary": {
      "zh-hans": "拥有展开后强韧的翅膀，能够长时间滑翔，也能释放毒素攻击敌人；兴奋时可能会无意识散毒。",
      "ja": "大きく広げた強靭な翼で長時間滑空でき、自在に毒をまき散らして攻撃する。興奮すると無意識に毒をまくことがある。"
    },
    "classification": {
      "zh-hans": "异生类 · 鳞形族",
      "ja": "異生類 · 鱗形族"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-kibo-2026-11-14"
    },
    "image": "/images/entities/kibo/staray.webp",
    "imageAlt": {
      "zh-hans": "星鳐的官方奇波形象",
      "ja": "メテオールの公式キボビジュアル"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "downybrinny",
    "kind": "kibo",
    "order": 2,
    "names": {
      "zh-hans": "绒心布里尼",
      "ja": "モフリーネ"
    },
    "romanized": "DOWNYBRINNY",
    "aliases": {
      "zh-hans": "DOWNYBRINNY · モフリーネ",
      "ja": "DOWNYBRINNY · 绒心布里尼"
    },
    "summary": {
      "zh-hans": "数量据说只有个位数，是极为稀有的奇波；拥有八只可以独立活动的耳朵。",
      "ja": "個体数が手で数えられるくらいの大変めずらしいキボ。8つの耳を独立して動かす。"
    },
    "classification": {
      "zh-hans": "异生类 · 兽形族",
      "ja": "異生類 · 獣形族"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-kibo-2026-11-14"
    },
    "image": "/images/entities/kibo/downybrinny.webp",
    "imageAlt": {
      "zh-hans": "绒心布里尼的官方奇波形象",
      "ja": "モフリーネの公式キボビジュアル"
    },
    "imageSource": "official",
    "revision": 3,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 3,
        "reviewer": "Codex（按12月2日图鉴补充及既有上线授权完成编辑与译文检查；非独立游戏实测或母语审校）",
        "reviewedAt": "2026-12-02",
        "sourceChecks": {
          "cn-official-character-kibo-2026-11-14": "2026-11-14",
          "jp-appmedia-downybrinny-2026-12-01": "2026-12-01"
        }
      },
      "ja": {
        "status": "published",
        "revision": 3,
        "reviewer": "Codex（按12月2日图鉴补充及既有上线授权完成编辑与译文检查；非独立游戏实测或母语审校）",
        "reviewedAt": "2026-12-02",
        "sourceChecks": {
          "jp-official-kibo-2026-11-14": "2026-11-14",
          "jp-appmedia-downybrinny-2026-12-01": "2026-12-01"
        },
        "translatedFromRevision": 3
      }
    },
    "detailSourceRefs": [
      "jp-appmedia-downybrinny-2026-12-01"
    ],
    "detailTitle": {
      "zh-hans": "绒心布里尼（モフリーネ）获取与用途｜地图、选蛋和孵化",
      "ja": "モフリーネの入手方法と使い道｜出現場所・タマゴ・孵化"
    },
    "detailDescription": {
      "zh-hans": "绒心布里尼／モフリーネ怎么获得？按日本向资料说明珍种奇波地图筛选、候选区域、星识30选蛋交换与农园孵化，并介绍光印记支援。",
      "ja": "モフリーネはどこにいる？珍種のキボのマップ表示、候補地域、星識Lv.30のタマゴ交換から農園の孵化ポストまでを案内。光の刻印支援も紹介。"
    },
    "detailContent": {
      "zh-hans": "绒心布里尼的日本名为モフリーネ，英文标识DOWNYBRINNY。官方生态介绍与下列日服第三方获取攻略分别列出。获取路径来自12月1日读取的AppMedia 11月30日更新稿，未作本站游戏实测；日文菜单保留便于核对，不把日服条件当作国服已验证规则。",
      "ja": "モフリーネ（DOWNYBRINNY）は、公式サイトで紹介される珍しいキボです。以下は12月1日に読んだAppMediaの11月30日更新稿に基づく日本向けの入手・用途ガイドです。公式の生態紹介と第三者のゲーム攻略を区別し、当サイトの独立した実機検証は主張しません。"
    },
    "detailSections": {
      "zh-hans": [
        {
          "id": "map",
          "title": "地图上怎么找：开启珍种奇波筛选",
          "paragraphs": [
            "日本向攻略将它列为随机候选地点出现的「珍種のキボ」。可先检查ハーベストバレー的伐木场周边、イオーク大風車周边或メルトレイク採鉱場周边；这些是候选区域，不能保证当前刷新在此。"
          ],
          "steps": [
            "打开当前冒险地图，开启「珍種のキボ」筛选。",
            "选择当前出现的珍种标记，按地图指引前往；没有标记时不要把某个候选点当固定刷新点。",
            "到现场核对个体名称和捕获提示，再按当前游戏操作进行捕获。",
            "如果想避开随机寻找，可检查下面的选蛋条件。原文的星期刷新说法标为调查中，本页不固定周一／周四。"
          ]
        },
        {
          "id": "egg",
          "title": "日服选蛋交换到农园孵化",
          "paragraphs": [
            "资料给出的交换门槛为星識Lv.30和晦冥の星砂180个。先确认你需要的奇波、所需货币与当前剩余限购；不同攻略对限购周期有不同表述，因此本文不写成固定每月两枚。"
          ],
          "steps": [
            "进入商店「資源交換」→「天道の余塵」，查看「恒光のタマゴ・選択」。",
            "确认当前等级、货币、价格和限购后交换；目标物品进入背包。",
            "在背包使用选择物，明确选「恒光のモフリーネのタマゴ」，不要误选其他蛋。",
            "将所选蛋交给农园「孵化ポスト」并按画面流程完成孵化；来源将该蛋结果记为モフリーネ。本文不提供未核实的孵化耗时。"
          ]
        },
        {
          "id": "role",
          "title": "用途：小玉队缺光印记时的候选",
          "paragraphs": [
            "日本向资料的固有技能「もふもふ爆弾」投出多枚光属性炸弹，最后产生范围攻击，并提供2个光刻印。想给需要光刻印的队伍补供给时，可与已有奇波比较技能和消耗。它不替代风刻印来源，也不是所有队伍都必须培养的奇波。",
            "技能描述不等于已验证的最佳配队或面板目标。家园岗位、完整数值和独立伤害比较不在本次资料范围内。"
          ]
        },
        {
          "id": "check-before-spending",
          "title": "找不到或孵化前，先核对这几项",
          "paragraphs": [
            "地图没标记：先确认已开启「珍種のキボ」，再看当前候选点；不能由官方“只有个位数”的生态介绍推断服务器总数或刷新周期。",
            "交换选项未出现：核对星識Lv.30门槛与所选商店。兑换后还没奇波：先在背包使用选择物，确认选中的是モフリーネ的蛋，再到农园孵化。",
            "准备大量培养前，先确定队伍需要光印记。家园生产适性与战斗支援是不同用途，本页没有取得其具体生产岗位、工作速度或培养最优数值。"
          ]
        }
      ],
      "ja": [
        {
          "id": "map",
          "title": "出現場所：冒険マップの「珍種のキボ」で探す",
          "paragraphs": [
            "AppMediaは、複数の候補地点からランダムに出現する珍種のキボと説明しています。候補にはハーベストバレーの伐木場周辺、イオーク大風車周辺、メルトレイクの採鉱場周辺などがあります。今そこにいる保証ではありません。"
          ],
          "steps": [
            "冒険マップを開き、フィルターの「珍種のキボ」を表示します。",
            "現在表示されるマーカーを選び、案内先へ向かいます。マーカーがなければ候補地点を固定の出現地点として扱わないでください。",
            "現地で個体名と捕獲の案内を確認し、現在の画面に従って捕獲します。",
            "ランダム探索を避けたい場合は、下のタマゴ交換条件を確認します。原記事の出現曜日は調査中のため、月曜・木曜と断定していません。"
          ]
        },
        {
          "id": "egg",
          "title": "選択タマゴを交換し、農園で孵化する",
          "paragraphs": [
            "記事の交換条件は星識Lv.30、晦冥の星砂180個です。目的のキボ、必要通貨、残りの交換上限を画面で確認してから使いましょう。上限周期には別記事と異なる表記があるため、毎月2個という固定の案内はしていません。"
          ],
          "steps": [
            "ショップの「資源交換」→「天道の余塵」で「恒光のタマゴ・選択」を開きます。",
            "レベル、通貨、価格、残り上限を確認して交換し、バッグへ入った選択アイテムを確認します。",
            "バッグから使用し、「恒光のモフリーネのタマゴ」を選びます。ほかのキボのタマゴと取り違えないようにしましょう。",
            "農園の「孵化ポスト」で選んだタマゴを孵化します。記事ではこのタマゴからモフリーネが孵ると説明されています。未確認の所要時間は掲載していません。"
          ]
        },
        {
          "id": "role",
          "title": "使い道：光の刻印を補う候補",
          "paragraphs": [
            "記事の固有スキル「もふもふ爆弾」は複数の光属性爆弾と最後の範囲攻撃に加え、光の刻印を2つ付与します。光の刻印が必要な編成で、手持ちのキボと効果・消費を比較する候補になります。風の刻印を供給するキボの代わりにはならず、全編成で必須という意味でもありません。",
            "最適編成やダメージ順位を示す実戦記録ではありません。農園の適性、完全な数値表、育成後の独立比較は本ガイドの範囲外です。"
          ]
        },
        {
          "id": "check-before-spending",
          "title": "見つからない・孵化前に確認すること",
          "paragraphs": [
            "地図に見えなければ「珍種のキボ」の表示を確認し、現在の候補マーカーを探します。公式の「手で数えられる個体数」という生態文から、サーバーの総数や更新周期は判断しません。",
            "交換欄が見えなければ星識Lv.30とショップの場所を確認します。交換済みでも未入手なら、バッグの選択アイテムでモフリーネのタマゴを選んだか、農園で孵化したかを順に確認してください。",
            "大きく育成する前に、編成で光の刻印が必要か確認しましょう。農園の仕事と戦闘支援は別用途です。具体的な作業適性・速度や最適な育成数値は未確認です。"
          ]
        }
      ]
    },
    "gameRegion": {
      "zh-hans": "获取与用途采用日本正式服第三方资料；国服条件未实测",
      "ja": "日本向け正式サービス攻略。中国本土版の条件は未検証"
    }
  },
  {
    "id": "cabbird",
    "kind": "kibo",
    "order": 3,
    "names": {
      "zh-hans": "菜鸡",
      "ja": "キャバード"
    },
    "romanized": "CABBIRD",
    "aliases": {
      "zh-hans": "CABBIRD · キャバード",
      "ja": "CABBIRD · 菜鸡"
    },
    "summary": {
      "zh-hans": "常被智慧种族饲养，性格温和友好；不喜欢被揪菜叶子，被摸头时会开心地展开尾羽。",
      "ja": "知的種族に人気があり、よく飼育されている。警戒心が薄く温和で、撫でられると尾羽を広げて喜ぶ。"
    },
    "classification": {
      "zh-hans": "异生类 · 羽形族",
      "ja": "異生類 · 翼形族"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-cabbird-profile-2026-12-06"
    },
    "image": "/images/entities/kibo/cabbird.webp",
    "imageAlt": {
      "zh-hans": "菜鸡的官方奇波形象",
      "ja": "キャバードの公式キボビジュアル"
    },
    "imageSource": "official",
    "revision": 4,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 4,
        "reviewer": "Codex (editorial and translation checks under December 6 implementation authorization; no independent gameplay or human language review)",
        "reviewedAt": "2026-12-06",
        "sourceChecks": {
          "jp-cabbird-profile-2026-12-06": "2026-12-06",
          "jp-appmedia-cabbird-2026-12-06": "2026-12-06",
          "cn-taptap-catalog-jobs-2026-12-06": "2026-12-06",
          "cn-official-character-kibo-2026-11-14": "2026-11-14"
        }
      },
      "ja": {
        "status": "published",
        "revision": 4,
        "reviewer": "Codex (editorial and translation checks under December 6 implementation authorization; no independent gameplay or human language review)",
        "reviewedAt": "2026-12-06",
        "sourceChecks": {
          "jp-cabbird-profile-2026-12-06": "2026-12-06",
          "jp-appmedia-cabbird-2026-12-06": "2026-12-06",
          "cn-taptap-catalog-jobs-2026-12-06": "2026-12-06",
          "cn-official-character-kibo-2026-11-14": "2026-11-14"
        },
        "translatedFromRevision": 4
      }
    },
    "detailContent": {
      "zh-hans": "菜鸡／キャバード可作为产蛋候选，并有耕作、照料和木刻印的日本版资料。国服工具中的普通No.13与No.13A分开处理；本页不把工具坐标、基础日均或日本进化条件写成国服保证。",
      "ja": "キャバードは卵の生産候補で、日本向け資料には畑仕事・世話・木の刻印が記載されています。中国本土の菜鸡No.13とNo.13Aは区別し、ツールの座標・推定日産量・日本の進化条件を中国本土版へそのまま適用しません。"
    },
    "relatedEntities": [
      "mokoon",
      "metsa"
    ],
    "detailSourceRefs": [
      "jp-cabbird-profile-2026-12-06",
      "jp-appmedia-cabbird-2026-12-06",
      "cn-taptap-catalog-jobs-2026-12-06"
    ],
    "detailTitle": {
      "zh-hans": "菜鸡／キャバード攻略：产蛋、耕作照料与获取方式",
      "ja": "キャバードの入手と使い道：卵・畑仕事・世話"
    },
    "detailDescription": {
      "zh-hans": "核对菜鸡普通No.13与13A，区分牧场放养、照料和耕作；日本获取与40级进化另列，附国服第三方分布入口。",
      "ja": "No.13の入手、卵の生産、畑仕事・世話、Lv.40進化を出典付きで整理。中国本土の13Aとツール上の分布情報は別に扱います。"
    },
    "gameRegion": {
      "zh-hans": "日本获取／进化／工种与国服工具的产蛋、分布分别注明",
      "ja": "日本の入手・進化・適性と、中国本土ツールの卵・分布を区別"
    },
    "detailSections": {
      "zh-hans": [
        {
          "id": "identity",
          "title": "先核对编号：普通No.13与13A不混用",
          "paragraphs": [
            "日本官方名称为キャバード／CABBIRD。日本第三方成体为No.13，前体キャベッコ为No.12；不能把前体名字直接写成菜鸡成体。",
            "TapTap国服工具分别列普通菜鸡No.13和No.13A，后者的具体地点标为待核对。名字相同不证明工种相同；请保留个体编号或后缀，再看工作能力。"
          ]
        },
        {
          "id": "acquisition",
          "title": "怎么获得：野外分布与日本进化分开看",
          "paragraphs": [
            "AppMedia给出芽吹の谷、フリス分布图，并列キャベッコ升至Lv.40进化为キャバード的日本版条件。已有前体时，先核对当前客户端进化提示；需要马上产蛋时，也可先比较已有可放养个体。",
            "国服TapTap工具的普通No.13有新芽山谷与弗利斯两张分布图，可作为寻找候选。工具X/Y不是已核客户端坐标，点位数量也不证明固定刷新或必捕；国服连续带跑、刷新周期与进化等级仍未独立核验。"
          ]
        },
        {
          "id": "ranch-eggs",
          "title": "缺蛋：放养生产者与照料岗位分别安排",
          "paragraphs": [
            "国服TapTap产物表将菜鸡列入「新鲜的蛋」候选；日本AppMedia也将「新鮮な卵」列为キャバード牧场产物。日本资料另外列有喙与羽毛，不能据此把每轮产出或食材比例写死。",
            "放养个体决定产物，照料岗位是另一项分工。先确认当前缺蛋，再把菜鸡与已有苗鸡、柔风鹰等候选比较；不要因为菜鸡有照料能力，就认定只安排照料便会生产蛋。"
          ],
          "steps": [
            "打开当前牧场的产物说明，确认目标是蛋。",
            "安排已核对编号的产蛋个体放养，再检查照料岗位。",
            "若没有产出，先查放养状态、收取入口和当前产物说明，再核对食物与岗位。"
          ]
        },
        {
          "id": "jobs",
          "title": "耕作还是照料：按缺岗与实际评分决定",
          "paragraphs": [
            "日本第三方普通No.13列畑仕事与世話各15〜30。这是日本资料的范围，不是每只固定30，也不覆盖国服13A；安排前应直接读手中个体的评分与天赋。",
            "缺播种岗位时先查耕作，缺喂食或牧场照料时再查照料；一只个体同时有两种能力，不代表可以同时占两个工位。"
          ]
        },
        {
          "id": "combat",
          "title": "战斗补木刻印，与牧场用途分开判断",
          "paragraphs": [
            "日本资料的「葉ばたき乱舞」会赋予木刻印；这是战斗选择的依据，不能代替家园岗位判断。喙、羽毛、蛋的牧场资料也不证明战斗输出排名。",
            "需要更高工种评分或其他刻印时，先比较已有个体的能力与队伍缺口；本页不提供全奇波排名、固定日均或完整材料成本。"
          ]
        }
      ],
      "ja": [
        {
          "id": "identity",
          "title": "最初に番号を確認：通常No.13と13Aを区別",
          "paragraphs": [
            "日本公式表記はキャバード／CABBIRDです。日本の第三者図鑑では成体No.13、進化前キャベッコNo.12を別々に掲載しています。進化前の名前と成体を取り違えないようにします。",
            "TapTapの中国本土ツールは菜鸡No.13とNo.13Aを別に掲載し、13Aの具体的な場所を未確認としています。同名でも同じ作業適性と決めず、番号・末尾記号と個体の能力を確認します。"
          ]
        },
        {
          "id": "acquisition",
          "title": "入手：分布図と日本の進化条件を確認",
          "paragraphs": [
            "AppMediaは芽吹の谷・フリスの分布図と、キャベッコをLv.40まで育てる進化条件を掲載しています。進化前のキャベッコを持っている場合は現在のクライアントの進化表示を確認し、卵が急ぎなら手持ちの放養候補も比べましょう。",
            "中国本土ツールの通常No.13には新芽山谷・弗利斯の分布図があります。探す手掛かりにとどめ、X/Yをクライアント座標、点の数を固定出現や捕獲保証として扱いません。中国本土の連続ルート・更新周期・進化レベルは独立検証していません。"
          ]
        },
        {
          "id": "ranch-eggs",
          "title": "卵が足りない時：放養と世話役を分ける",
          "paragraphs": [
            "中国本土のTapTap表は菜鸡を「新鲜的蛋」の候補に、日本のAppMediaもキャバードを「新鮮な卵」の生産候補に挙げています。日本資料にはくちばし・羽もあり、一回ごとの産物や卵の比率を保証する表ではありません。",
            "放養個体が産物を決め、世話役は別の担当です。まず卵の不足を確認し、手持ちの候補と比較しましょう。世話適性があるだけで、世話枠への配置が産卵を意味するとは判断できません。"
          ],
          "steps": [
            "現在の牧場の産物表示で卵が対象か確認。",
            "番号を確認した生産候補を放養し、世話担当を別に確認。",
            "出ない時は放養状態・受取先・産物表示を確認し、食料と担当を点検。"
          ]
        },
        {
          "id": "jobs",
          "title": "畑仕事か世話か：不足枠と個体の評価で判断",
          "paragraphs": [
            "日本の第三者資料では通常No.13の畑仕事・世話が各15〜30とされています。すべて30固定という意味ではなく、中国本土の13Aにも適用しません。実際の個体の評価と特性を見て配置してください。",
            "播種が不足なら畑仕事、給餌や牧場の世話が不足なら世話適性を確認します。2種類の適性があっても、同時に2枠へ配置できるという根拠ではありません。"
          ]
        },
        {
          "id": "combat",
          "title": "戦闘は木の刻印を補う候補",
          "paragraphs": [
            "日本資料の「葉ばたき乱舞」は木の刻印を付与します。戦闘での選択理由であり、農園担当の根拠とは別です。牧場の産物からダメージ順位も判断できません。",
            "より高い作業評価や別の刻印が必要なら、手持ち個体と編成の不足を比較します。全キボの順位、一定の日産量、完全な素材費用は扱っていません。"
          ]
        }
      ]
    }
  },
  {
    "id": "bluda",
    "kind": "kibo",
    "order": 4,
    "names": {
      "zh-hans": "布鲁达",
      "ja": "ブルーダ"
    },
    "romanized": "BLUDA",
    "aliases": {
      "zh-hans": "BLUDA · ブルーダ",
      "ja": "BLUDA · 布鲁达"
    },
    "summary": {
      "zh-hans": "外表独特，平衡能力不佳，游过水面时甚至会因为手脚不协调而翻倒沉下去。",
      "ja": "ユニークな見た目で、バランス感覚が悪い。水上を移動中にひっくり返り、逆さまに沈むことがある。"
    },
    "classification": {
      "zh-hans": "异生类 · 羽形族",
      "ja": "異生類 · 翼形族"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-kibo-2026-11-14"
    },
    "image": "/images/entities/kibo/bluda.webp",
    "imageAlt": {
      "zh-hans": "布鲁达的官方奇波形象",
      "ja": "ブルーダの公式キボビジュアル"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "vespervamp",
    "kind": "kibo",
    "order": 5,
    "names": {
      "zh-hans": "怯影之翼",
      "ja": "ナイトフォール"
    },
    "romanized": "VESPERVAMP",
    "aliases": {
      "zh-hans": "VESPERVAMP · ナイトフォール",
      "ja": "VESPERVAMP · 怯影之翼"
    },
    "summary": {
      "zh-hans": "性格内向，容易害羞紧张；闻到感兴趣的食物后，会露出狂暴、好战的一面。",
      "ja": "内向的ですぐに怯える恥ずかしがり屋。しかし好奇心を刺激する食べものの匂いで、凶暴で好戦的な一面を見せる。"
    },
    "classification": {
      "zh-hans": "幻生类 · 精怪族",
      "ja": "幻生類 · 精鬼族"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-kibo-2026-11-14"
    },
    "image": "/images/entities/kibo/vespervamp.webp",
    "imageAlt": {
      "zh-hans": "怯影之翼的官方奇波形象",
      "ja": "ナイトフォールの公式キボビジュアル"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      },
      "ja": {
        "status": "draft",
        "revision": 1,
        "sourceChecks": {}
      }
    }
  },
  {
    "id": "phantomfly",
    "kind": "kibo",
    "order": 6,
    "names": {
      "zh-hans": "森彩灵蝶",
      "ja": "モルフォーレ"
    },
    "romanized": "phantomfly",
    "identifierKind": "asset",
    "aliases": {
      "zh-hans": "モルフォーレ（第三方编号与外观对应） · No.171 · phantomfly",
      "ja": "森彩灵蝶（中国語名・第三者照合） · No.171 · phantomfly"
    },
    "summary": {
      "zh-hans": "国服公测作者介绍的飞行奇波；No.171与日本モルフォーレ按第三方编号、风／光及外观交叉核对，获取与鞍具按地区分别说明。",
      "ja": "No.171の風・光キボ。日本向けの主線条件・捕獲・鞍・風の刻印支援と、中国本土の森彩灵蝶の資料を区別して紹介。"
    },
    "sourceRefs": {
      "zh-hans": "cn-kibo-showcase-2026-11-27",
      "ja": "cn-kibo-showcase-2026-11-27"
    },
    "image": "/images/entities/launch-kibo/phantomfly.webp",
    "imageWidth": 840,
    "imageHeight": 420,
    "imageAlt": {
      "zh-hans": "森彩灵蝶的国服官方介绍图",
      "ja": "森彩灵蝶の中国本土公式紹介画像"
    },
    "imageSource": "official",
    "revision": 2,
    "catalogStatus": "verified",
    "gameRegion": {
      "zh-hans": "中国大陆公测与日本向攻略分列",
      "ja": "日本向け正式サービス攻略・中国本土の公測投稿を区別"
    },
    "detailContent": {
      "zh-hans": "森彩灵蝶的国服获取仍按公测原图。日本No.171モルフォーレ另有主线前置、FURY后投卡、鞍具与飞行许可说明；两地任务名和配方不混用。",
      "ja": "日本向け攻略では主線「迫り来る影」クリア後、芽吹の谷北東のボスマーカーから捕獲できます。鞍の製作と地域の飛行許可を別々に確認しましょう。中国本土の経路も下に区別して残します。"
    },
    "detailTitle": {
      "zh-hans": "森彩灵蝶攻略：捕获、鞍具与日服モルフォーレ对照",
      "ja": "モルフォーレの入手・鞍と飛行条件｜森彩灵蝶の地域別ガイド"
    },
    "detailDescription": {
      "zh-hans": "森彩灵蝶捕获与骑乘，补日本No.171モルフォーレ主线、FURY、风刻印和鞍具材料；国服原图与日服条件分别标注。",
      "ja": "モルフォーレの主線条件、FURY後の捕獲、鞍の素材、地域ごとの飛行許可と風の刻印支援。中国本土資料との名前照合も説明。"
    },
    "detailSourceRefs": [
      "cn-community-butterfly-shicha-2026-11-27",
      "jp-appmedia-kibo-selection-2026-12-03",
      "jp-appmedia-morphore-route-2026-12-03"
    ],
    "detailSections": {
      "zh-hans": [
        {
          "id": "japan-route",
          "title": "日服补充：主线前置、FURY与飞行许可",
          "paragraphs": [
            "AppMedia的12月2日个体攻略记载，主线「迫り来る影」中击败モルフォーレ后，芽吹の谷东北「霧幻の幽境」出现首领图标。日本任务名不能反推成国服精确任务名。",
            "战斗等FURY结束，再压低最后一条血量，出现捕获率显示后投ステラカード。暴走期间不能捕获；低概率时可调整剩余血量或卡片品质，仍无必成保证。",
            "日本鞍具材料为軟らかい木×10、繊維×20，在农园作业台「冒険」制作，再设为坐骑。仍飞不起来时，检查当前地区探索度与飞行许可；这些日本材料名与数量不补成国服配方。",
            "技能「幻惑の風」供应风刻印并提升风属性伙伴EX强度，适合需要风印记的输出队。骑乘「疾走本能」按原文每10秒加速5%、最多3层、下骑解除；本文不作跨坐骑速度排名。"
          ]
        },
        {
          "id": "capture",
          "title": "捕获：雾叶密林的首领标记",
          "paragraphs": [
            "按时差原帖第一张图的东／东北侧红圈找首领标记。原图未给数字坐标或明确的区域解锁任务；尚未进入该区域时，先按游戏任务与地图提示推进。",
            "作者记录目标有三条血条，建议压低血量后用紫色「珍贵的星结卡」。这是一位作者的操作建议，不代表固定削血阈值、保证捕获或每次需要相同卡数。"
          ],
          "steps": [
            "对照原图与星临图志核对森彩灵蝶，不只凭外形选目标。",
            "缺卡时查看「家园→家园中枢→闪亮奇珍」，核对当前价格与限购。",
            "进入战斗后查看自己的捕获提示，设好投入上限再投卡；卡不足时先补给。"
          ]
        },
        {
          "id": "saddle",
          "title": "骑乘：捕获后还要制作并装备鞍具",
          "paragraphs": [
            "原帖第二张图明确提醒捕获后不能直接飞行。先完成鞍具制作与装备，再检查当前场景是否允许使用。"
          ],
          "steps": [
            "返回家园工作台，打开「冒险」分类。",
            "找到「森彩灵蝶鞍具」，检查配方开放状态与所缺材料后制作。原图没有完整材料数量。",
            "PC按作者设置长按T打开轮盘，装入并使用鞍具；改键后按自己的设置操作。手机端不套用PC按键。"
          ]
        },
        {
          "id": "troubleshooting",
          "title": "抓到后不能飞：按当前状态排查",
          "paragraphs": [
            "没有骑乘入口：检查工作台里是否已制作鞍具。鞍具不能制作：读取当前配方、解锁要求与缺少材料。已经制作：检查是否装入轮盘，以及键位和场景提示。",
            "国服原帖不能证明飞行耐力、速度排名或所有区域可用；新增日本许可与技能说明见上方日服段。投稿标题的“无限飞行”不作游戏规格保证。"
          ]
        },
        {
          "id": "names",
          "title": "名称与证据范围",
          "paragraphs": [
            "No.171、风／光与外观支持森彩灵蝶↔モルフォーレ的第三方交叉对应。尚未取得官方多语言名称表，phantomfly仍仅为国服官网图片资源标识，英文客户端名称未核。",
            "国服精确解锁任务名、数字坐标与完整配方仍缺；新增日本路线不填入这些国服缺口。"
          ]
        }
      ],
      "ja": [
        {
          "id": "japan-route",
          "title": "日本版：主線・FURY・鞍と飛行許可",
          "paragraphs": [
            "AppMediaの12月2日の個別記事では、主線「迫り来る影」で倒した後、芽吹の谷北東「霧幻の幽境」にボスとして出現します。追加されたボスマーカーを目印にします。",
            "FURYが終わってから最後のHPゲージを減らし、捕獲率が表示されたらステラカードを投げます。暴走中は捕獲できず、HPやカードの調整でも確定捕獲ではありません。",
            "鞍は農園作業台「冒険」で軟らかい木×10・繊維×20から製作し、マウントに設定。飛べない場合は現在の地域の探索度と飛行許可を確認します。中国本土の任務名・配方とは分けてください。",
            "幻惑の風は風の刻印と風属性パートナーのEX支援を行います。騎乗の疾走本能は10秒ごとに速度5%上昇、最大3回、下りると解除という出典の記載。全マウントの最速比較は行っていません。"
          ]
        },
        {
          "id": "capture",
          "title": "捕獲：中国本土の雾叶密林の目印",
          "paragraphs": [
            "投稿1枚目の東・北東側の赤丸にあるボスマーカーを目印にします。数値座標や地域解放の任務名は示されていません。未到達なら、ゲーム内の任務とマップの案内を先に確認してください。",
            "作者はHPバー3本と記し、HPを減らして紫の「珍贵的星结卡」を使うよう勧めています。中国本土の道具名を残しています。固定のHP条件、確定捕獲、必要枚数の保証ではありません。"
          ],
          "steps": [
            "原図とゲーム内の図鑑で森彩灵蝶か確認します。姿だけで別のキボを選ばないようにしましょう。",
            "カードが足りなければ「家园→家园中枢→闪亮奇珍」で現在の価格と交換上限を確認します。",
            "戦闘中は自分の捕獲表示を読み、使う枚数の上限を決めて試します。"
          ]
        },
        {
          "id": "saddle",
          "title": "騎乗：捕獲後に鞍を作って装備する",
          "paragraphs": [
            "投稿2枚目は、捕獲だけでは飛べず、鞍の製作と装備が必要と説明しています。装備後も現在の場所の使用条件を確認してください。"
          ],
          "steps": [
            "家园の作業台を開き、「冒险」分類へ進みます。",
            "「森彩灵蝶鞍具」の解放状態と不足素材を確認して製作します。原図だけでは必要素材の全数量は分かりません。",
            "作者のPC設定ではT長押しで輪盤を開き、鞍を装備して使用します。キー変更後は自分の設定を優先し、スマートフォンの操作には流用しません。"
          ]
        },
        {
          "id": "troubleshooting",
          "title": "捕まえたのに飛べない時の確認先",
          "paragraphs": [
            "騎乗の入口が見つからない時は鞍の製作状況、製作できない時はレシピの解放条件と不足素材、製作済みなら輪盤への装備・キー設定・場所の案内を順に確認します。",
            "中国本土の投稿だけでは飛行スタミナ、全地域での利用や速度順位は分かりません。日本の許可・技能は上の日本版欄で確認してください。「无限飞行」は仕様保証にしません。"
          ]
        },
        {
          "id": "names",
          "title": "名前と出典の範囲",
          "paragraphs": [
            "No.171、風・光と姿を照合し、森彩灵蝶↔モルフォーレを第三者資料の対応として掲載。公式多言語表は未取得。phantomflyは中国本土公式の画像識別子で、英語クライアント名は未確認です。",
            "中国本土の正確な解放任務名・数値座標・完全なレシピは未確認。日本の条件で補完しません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 2,
        "reviewer": "Codex (publication authorized in conversation; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-03",
        "sourceChecks": {
          "jp-appmedia-kibo-selection-2026-12-03": "2026-12-03",
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "jp-appmedia-morphore-route-2026-12-03": "2026-12-03",
          "cn-community-butterfly-shicha-2026-11-27": "2026-12-02"
        }
      },
      "ja": {
        "status": "published",
        "revision": 2,
        "reviewer": "Codex (publication authorized in conversation; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-03",
        "sourceChecks": {
          "jp-appmedia-kibo-selection-2026-12-03": "2026-12-03",
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "jp-appmedia-morphore-route-2026-12-03": "2026-12-03",
          "cn-community-butterfly-shicha-2026-11-27": "2026-12-02"
        },
        "translatedFromRevision": 2
      }
    }
  },
  {
    "id": "krisha",
    "kind": "kibo",
    "order": 7,
    "names": {
      "zh-hans": "柯瑞夏",
      "ja": "セレーシャ"
    },
    "romanized": "KRISHA",
    "identifierKind": "promotional",
    "aliases": {
      "zh-hans": "セレーシャ · KRISHA（日本官方宣传图） · No.196",
      "ja": "柯瑞夏（資料照合による対応） · KRISHA（日本公式紹介画像） · No.196"
    },
    "summary": {
      "zh-hans": "国服公测资料中的No.196；第三方编号、属性、外形与特性比对支持日文セレーシャ对应。主线前置与周捕获机会需按地区核对。",
      "ja": "No.196の木・光のキボ。中国語の柯瑞夏との対応は第三者資料の照合によります。解放任務と週の捕獲枠を地域別に案内します。"
    },
    "sourceRefs": {
      "zh-hans": "cn-kibo-showcase-2026-11-27",
      "ja": "cn-kibo-showcase-2026-11-27"
    },
    "image": "/images/entities/launch-kibo/krisha.webp",
    "imageWidth": 840,
    "imageHeight": 420,
    "imageAlt": {
      "zh-hans": "柯瑞夏的国服官方介绍图",
      "ja": "柯瑞夏の中国本土公式紹介画像"
    },
    "imageSource": "official",
    "revision": 3,
    "catalogStatus": "verified",
    "gameRegion": {
      "zh-hans": "中国大陆与日本正式服资料分区说明",
      "ja": "中国本土・日本向けの資料を区別して掲載"
    },
    "detailContent": {
      "zh-hans": "柯瑞夏的名称与图片来自国服官网，日本官方图鉴帖另已核到「セレーシャ / KRISHA」。跨服身份由编号、属性、外观与特性交叉核对；获取路线按地区列明第三方正式服资料。本站未独立进游戏复现。",
      "ja": "中国本土公式の「柯瑞夏」と日本公式の「セレーシャ / KRISHA」を確認しています。両地域の対応はNo.196・木と光・姿・2特性の照合に基づき、公式多言語表ではありません。経路は地域別の第三者資料によるもので、当サイトの実機検証ではありません。"
    },
    "detailTitle": {
      "zh-hans": "柯瑞夏（セレーシャ）在哪抓｜主线、位置、周次数与用途",
      "ja": "セレーシャの入手・使い道｜解放任務・場所・週の捕獲枠"
    },
    "detailDescription": {
      "zh-hans": "柯瑞夏No.196的弗利斯主线前置、丰饶谷地南侧标记、公测投卡录像与共用周捕获次数；日服セレーシャ路线另列。",
      "ja": "セレーシャの主線「暗雲の嵐の中で」、ハーベストバレー南部の捕獲、アマルテイアとの共通枠と回復支援を第三者資料から整理。"
    },
    "detailSourceRefs": [
      "cn-wanzi-krisha-launch-2026-11-27",
      "cn-taptap-krisha-unlock-2026-11-30",
      "cn-gamefun-krisha-2026-12-02",
      "cn-xiyou-krisha-capture-2026-12-01",
      "jp-appmedia-celestia-2026-12-01",
      "jp-appmedia-phantom-2026-12-01",
      "cn-yingkong-krisha-fullpart-2026-11-27",
      "cn-cycle-shop-weilai-2026-12-05",
      "jp-krisha-official-2026-12-02"
    ],
    "detailSections": {
      "zh-hans": [
        {
          "id": "china-route",
          "title": "国服：当地主线→丰饶谷地南侧→挑战捕获",
          "paragraphs": [
            "丸子11月27日公测合集第92集展示柯瑞夏No.196及星临图志的栖息地标记；11月30日解锁讨论中的多位玩家回复要求完成当地地图主线。尚未见入口时，先查弗利斯进度。已抓到阿玛尔蒂亚不证明柯瑞夏也解锁。",
            "中文精确任务名与数字坐标仍未得到直接证据。日文任务名不充当国服任务名；候选剧情分集标题也不等于已证实的解锁提示。"
          ],
          "steps": [
            "确认当前服与弗利斯当地任务进度。",
            "打开「星临图志→No.196 柯瑞夏→栖息地」，对照第92集丰饶谷地南侧标记前往。",
            "核对目标名称、挑战入口与本周捕获剩余次数。",
            "战斗后按自己的星结提示选卡并尝试捕获，成功后核对获得界面的个体名称。"
          ]
        },
        {
          "id": "japan-route",
          "title": "日服：暗雲の嵐の中で与ハーベストバレー南部",
          "paragraphs": [
            "AppMedia的セレーシャ个体攻略给出如下路径。它支持日本向资料中的前置与操作，不能替代国服任务文本。"
          ],
          "steps": [
            "完成主线「暗雲の嵐の中で」。",
            "前往フリス「ハーベストバレー南部」的幻域兽挑战。",
            "削减目标HP后按当前提示使用「ステラカード」；不设固定成功概率或卡数。"
          ]
        },
        {
          "id": "weekly",
          "title": "先选目标：与阿玛尔蒂亚共用周捕获机会",
          "paragraphs": [
            "中文公测短片与日本幻域兽总览都说明，柯瑞夏／セレーシャ与阿玛尔蒂亚／アマルテイア共用每周一次捕获机会。先看当前界面的剩余次数，再决定本周选谁；反复讨伐不能据此视为增加捕获机会。",
            "未来可惜r 11月29日实机录像约01:10起的地图说明还直接写明：幻域兽每周共享星结次数，本周已星结任意幻域兽便无法再星结；野外的幻域兽不会出现异色、闪光、星彩个体。画面目标是另一只幻域兽，说明对象是该类别。不要把普通野外刷特殊形态的办法直接套到柯瑞夏；这条野外限制也不等于所有其他获取途径都不可能有特殊形态。卡片的效果与目标使用资格须分别核对。",
            "本页不将第三方文章中不一致的蛋名与交换周期整理成替代获取路线，也不保证异色结果。"
          ]
        },
        {
          "id": "video",
          "title": "操作录像：04:49投卡、05:46获得",
          "paragraphs": [
            "三颗西柚树12月1日的05:52录像《抓捕（柯瑞夏）恢复类型》包含具名目标的战斗；约04:49起可见瞄准和选卡，05:46为柯瑞夏带NEW的获得界面。原视频链接在下方来源列表。",
            "已核关键片段，未逐帧检查整段剪辑连续性，也未展示主线解锁全过程。画面中的一次成功不证明某种卡必成、固定投卡数量或精确削血阈值。",
            "另找到映空Evileve11月27日的第二分集「抓捕全流程」（21:54；第一分集01:35）。已切入第二集并确认开头战斗，但约一分钟后出现登录限制，未核完整段及片尾，不能认证全程无剪辑，也不补成主线解锁全过程。下方来源提供第二集入口。"
          ]
        },
        {
          "id": "role",
          "title": "用途：持续治疗与攻防支援候选",
          "paragraphs": [
            "AppMedia把固有技能「豊穣領域」说明为创建区域，持续恢复全队生命并提高攻击、防御。需要恢复与生存支援时，可与手中奇波比较技能条件；本页不把它当作所有队伍必带或最高治疗量。",
            "两项特性用于中日身份核对：搭档倒下时复起并恢复生命，以及随在场时间累积自身攻防。完整倍率、技能等级、范围、冷却与家园生产适性尚未形成可比较的实测表；不同服优先读本地客户端。"
          ]
        },
        {
          "id": "names",
          "title": "日本官方セレーシャ／KRISHA与跨服名称核对",
          "paragraphs": [
            "中文公测视频和小助手数据库与AppMedia一致的项目包括No.196、木／光、白色长耳和红饰结外形，以及「黄金永恒／黄金の永遠」与「光合叶片／光合成の葉」的触发条件和数值。由此收录柯瑞夏↔セレーシャ的第三方对应。",
            "日本官方12月2日图鉴原帖正文写「セレーシャ」，第一张宣传图印有「KRISHA / セレーシャ」。因此KRISHA已有官方宣传图拼写证据，不再仅是官网资源标识。它仍不能代替英文客户端截图，也不是官方中日英对照表。图片有开发中提示，仅用于名称与形象；旧BWIKI测试资料未用于证明正式服路线。"
          ]
        }
      ],
      "ja": [
        {
          "id": "china-route",
          "title": "中国本土版：当地の主線から丰饶谷地南側へ",
          "paragraphs": [
            "丸子氏の11月27日公測動画第92話にNo.196と生息地マーカーがあり、11月30日の解放相談では複数のプレイヤーが現地マップの主線完了を挙げています。アマルテイア捕獲済みだけでは柯瑞夏の解放を判断できません。",
            "中国語の正確な解放任務名と数値座標は未確認です。日本語の任務名や、意味の近い中国語動画の章題からは断定しません。"
          ],
          "steps": [
            "中国本土版で、弗利斯の当地任務進行を確認します。",
            "「星临图志→No.196 柯瑞夏→栖息地」で第92話の丰饶谷地南側マーカーと照合します。",
            "対象名、チャレンジ入口、今週の残り捕獲枠を確認します。",
            "戦闘後は自分のカード条件に従って捕獲し、入手画面の名前を確認します。"
          ]
        },
        {
          "id": "japan-route",
          "title": "日本向け：暗雲の嵐の中でクリア後に南部へ",
          "paragraphs": [
            "AppMedia個体攻略が示す経路です。自分の任務名・場所・捕獲表示と照合して進めてください。"
          ],
          "steps": [
            "主線「暗雲の嵐の中で」をクリアします。",
            "フリスの「ハーベストバレー南部」にある幻域獣チャレンジへ向かいます。",
            "HPを減らし、現在の案内に従ってステラカードで捕獲します。確定成功率や固定枚数は案内していません。"
          ]
        },
        {
          "id": "weekly",
          "title": "週の捕獲枠：アマルテイアと共通",
          "paragraphs": [
            "中国公測の短編と日本向け幻域獣総覧は、セレーシャとアマルテイアの捕獲枠を週1体の共通枠としています。画面の残り枠を確認して選びましょう。再討伐できることから追加捕獲枠があるとは判断できません。",
            "未来可惜r氏の11月29日の中国本土版動画の約01:10以降には、幻域獣は週の星結枠を共有し、今週いずれかを星結済みなら再度はできないとのマップ説明があります。同じ説明には「野外的幻域兽不会出现异色、闪光、星彩个体」とあります。映っている対象は別の幻域獣ですが、説明はカテゴリ全体についてのものです。通常の野外個体の厳選方法をそのまま当てはめず、カード効果と対象への使用資格は別々に確認してください。この野外の制限だけで、他の入手経路すべての特殊個体を否定することもできません。",
            "出典でタマゴ名と交換周期が一致しないため、交換・孵化を代替経路として案内していません。異色の保証もありません。"
          ]
        },
        {
          "id": "video",
          "title": "中国公測動画：04:49カード使用、05:46入手",
          "paragraphs": [
            "三颗西柚树氏の12月1日公開・05:52の動画に戦闘、約04:49から照準とカード選択、05:46に柯瑞夏のNEW付き入手画面があります。下の出典から元動画を開けます。",
            "確認済みなのは要所です。全編の編集連続性や主線解放の全過程は未検証で、この成功例から確定カード・固定枚数・HP閾値は示せません。",
            "映空Evileve氏の11月27日の第2話「抓捕全流程」（21:54、最初の分集は01:35）も見つかりました。第2話冒頭の戦闘は確認できましたが、約1分でログイン制限が表示され、全編・末尾・無編集の連続性は未検証です。主線解放全体の証明にもしていません。下の出典から第2話を開けます。"
          ]
        },
        {
          "id": "role",
          "title": "使い道：継続回復と攻防支援の候補",
          "paragraphs": [
            "AppMediaの固有スキル「豊穣領域」は、領域を作って味方全員のHPを継続回復し、攻撃力と防御力を上げる説明です。回復や生存支援が必要なら手持ちと条件を比較する候補で、全編成必須・回復量最大という評価ではありません。",
            "パートナーの戦闘不能時の復帰と、在場時間に応じた自身の攻防上昇は、2言語の同定にも用いた特性です。全倍率、レベル、範囲、クールタイム、農園適性の独立比較は未確認で、地域ごとの現在の説明を優先します。"
          ]
        },
        {
          "id": "names",
          "title": "日本公式のセレーシャ／KRISHAと地域間の名前照合",
          "paragraphs": [
            "中国公測動画・小助手データベースとAppMediaでは、No.196、木・光、長い白い耳と赤い結び飾り、黄金永恒／黄金の永遠と光合叶片／光合成の葉の条件・数値が一致します。この照合から柯瑞夏との対応を記載しています。",
            "日本公式の12月2日の図鑑投稿は本文に「セレーシャ」、1枚目の紹介画像に「KRISHA / セレーシャ」と記載しています。KRISHAは画像識別子にとどまらない公式紹介画像の表記ですが、英語クライアント名や公式中日英対照表の確認ではありません。開発中の注意書きがある画像は名前と姿の照合に限り、旧BWIKIのテスト資料も正式版経路の証明にはしていません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 3,
        "reviewer": "Codex (publication authorized by December 5 evidence request and standing authorization; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-05",
        "sourceChecks": {
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "cn-wanzi-krisha-launch-2026-11-27": "2026-12-02",
          "cn-taptap-krisha-unlock-2026-11-30": "2026-12-02",
          "cn-gamefun-krisha-2026-12-02": "2026-12-02",
          "cn-xiyou-krisha-capture-2026-12-01": "2026-12-02",
          "jp-appmedia-celestia-2026-12-01": "2026-12-02",
          "jp-appmedia-phantom-2026-12-01": "2026-12-01",
          "cn-yingkong-krisha-fullpart-2026-11-27": "2026-12-03",
          "cn-cycle-shop-weilai-2026-12-05": "2026-12-05",
          "jp-krisha-official-2026-12-02": "2026-12-05"
        }
      },
      "ja": {
        "status": "published",
        "revision": 3,
        "reviewer": "Codex (publication authorized by December 5 evidence request and standing authorization; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-05",
        "sourceChecks": {
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "cn-wanzi-krisha-launch-2026-11-27": "2026-12-02",
          "cn-taptap-krisha-unlock-2026-11-30": "2026-12-02",
          "cn-gamefun-krisha-2026-12-02": "2026-12-02",
          "cn-xiyou-krisha-capture-2026-12-01": "2026-12-02",
          "jp-appmedia-celestia-2026-12-01": "2026-12-02",
          "jp-appmedia-phantom-2026-12-01": "2026-12-01",
          "cn-yingkong-krisha-fullpart-2026-11-27": "2026-12-03",
          "cn-cycle-shop-weilai-2026-12-05": "2026-12-05",
          "jp-krisha-official-2026-12-02": "2026-12-05"
        },
        "translatedFromRevision": 3
      }
    }
  },
  {
    "id": "xiaoyu",
    "kind": "character",
    "order": 0,
    "names": {
      "zh-hans": "涂山小玉",
      "ja": "塗山小玉"
    },
    "romanized": "Tushan Xiaoyu",
    "aliases": {
      "zh-hans": "塗山小玉 · Tushan Xiaoyu · 小玉",
      "ja": "涂山小玉 · Tushan Xiaoyu"
    },
    "summary": {
      "zh-hans": "国服官网标注风／光、猛攻；本页分别整理国服配队与日本向刻印、操作和装备参考。",
      "ja": "風・光の刻印を使うアタッカー。日本向けの使い方と装備、中国本土の編成例を区別して案内。"
    },
    "sourceRefs": {
      "zh-hans": "cn-character-pair-official-2026-12-03",
      "ja": "jp-character-pair-official-2026-12-03"
    },
    "image": "/images/entities/characters/xiaoyu-official.webp",
    "imageWidth": 1200,
    "imageHeight": 675,
    "imageAlt": {
      "zh-hans": "涂山小玉的国服官方角色展示图",
      "ja": "塗山小玉の中国本土公式キャラクター画像"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "gameRegion": {
      "zh-hans": "中国大陆与日本资料分别标注",
      "ja": "中国本土と日本向けの資料を区別"
    },
    "detailSourceRefs": [
      "cn-character-pair-official-2026-12-03",
      "jp-character-pair-official-2026-12-03",
      "jp-appmedia-xiaoyu-2026-12-03",
      "jp-appmedia-maple-2026-12-03",
      "jp-appmedia-equipment-2026-12-01",
      "cn-community-xiaoyu-shicha-2026-11-26",
      "cn-community-launch-teams-meng-2026-11-26"
    ],
    "detailContent": {
      "zh-hans": "已有小玉时，先把风／光印记供给与自己的输出动作接起来，再选择能触发的灵子和套装。本页按问题整理三人队、操作、奇波、装备与获取入口。",
      "ja": "小玉を使うなら、風・光の刻印を準備してEX攻撃につなぐ流れから確認しましょう。手持ちの3人、キボ、アニマ、装備を順に選べます。"
    },
    "detailDescription": {
      "zh-hans": "涂山小玉配队、缺枫糖替代、日本縁結び操作、风光刻印、奇波和灵子选择，附地区套装差异及装备获取入口。",
      "ja": "塗山小玉の縁結び、風・光の刻印、編成・キボ・代用アニマと装備。中国本土の例と日本向けの使い方を分けて紹介。"
    },
    "detailTitle": {
      "zh-hans": "涂山小玉攻略：配队、技能触发与装备选择",
      "ja": "塗山小玉の使い方・編成・アニマと装備"
    },
    "detailSections": {
      "zh-hans": [
        {
          "id": "team",
          "title": "先组成三人队：已有队友怎么选",
          "paragraphs": [
            "国服公测作者时差给出「涂山小玉＋枫糖＋第三格」：第三格从星临者、米砂、兰香子、卡塔露中选一。檬涩味建议没有枫糖时先用主角过渡，再放另一位已有辅助；星临者就是主角，不能重复占两格。",
            "日本AppMedia的12月3日例队是「塗山小玉＋主人公＋メイプル」。メイプル供应光刻印，主人公补风刻印，服务小玉的EX攻击。两服的具体技能和数值分开读，不要求先集齐所有候选。"
          ]
        },
        {
          "id": "rotation",
          "title": "日服操作：先取得縁結び，再消耗刻印",
          "paragraphs": [
            "以下按日本技能名整理，便于日服玩家对照。AppMedia技能表记载縁結び値到100后取得持续10秒的「縁結び」。普通蓄力、特殊蓄力、回避反击和精准格挡可积累该值；星極也能直接取得或更新该状态。",
            "特殊／强化特殊蓄力可消耗风刻印追加EX伤害，星響消耗光刻印。星極最多消耗风与光各3个刻印；缺刻印时先回队友补资源，不能把普通攻击伤害与EX伤害混作同一种增益。"
          ],
          "steps": [
            "先由奇波与队友提供风／光刻印，再切回小玉。",
            "确认縁結び状态；按日本说明，在普通攻击末段、星響或星極后衔接长按攻击，进入对应特殊蓄力。",
            "强化特殊蓄力发动后可切换队友补刻印；先确认该动作已经发动，避免把任意换人都当成无损续招。"
          ]
        },
        {
          "id": "kibo",
          "title": "奇波按缺口选：风刻印、光刻印或回复",
          "paragraphs": [
            "中文公测配装图依次列风音花No.42、摩空球No.86、森彩灵蝶No.171、风翼狮鹫No.186；这是作者的获取难度排序，不是必须逐只培养的路线。森彩灵蝶的捕获与骑乘可另读个体攻略。",
            "日本攻略推荐モルフォーレ供应风刻印并支援风属性伙伴EX；光刻印不足可考虑モフリーネ，フログレーミ则兼顾风刻印与回复。No.171モルフォーレ与森彩灵蝶为编号、风／光和外观的第三方交叉对应，非官方多语表。"
          ]
        },
        {
          "id": "anima",
          "title": "灵子先看触发条件，再看已有选择",
          "paragraphs": [
            "中文图列花之舞、折纸寄情。日本攻略列花ノ舞，以及儚き紙に心寄せ、待ちきれなくて、キッチンの秘密等代用。选择已有选项时，依次检查是否需要多种攻击动作、消耗刻印或使用星響技能。",
            "例如日本「儚き紙に心寄せ」分别记录普通、蓄力、星響、星極动作带来的风属性增益；「待ちきれなくて」按刻印消耗触发。先让自己的循环满足效果，再比较EX强度。本文没有专属必需或重复角色收益对照。"
          ]
        },
        {
          "id": "equipment",
          "title": "装备先凑有效套装，再查缺件来源",
          "paragraphs": [
            "中文公测图推荐云啸风吟与长空协奏四部位，原图两件超限强度110、四件消耗印记后超限伤害7%。日本攻略的大空の調べ两件EX强度120，四件在装备者消耗刻印时提高EX伤害8%，15秒、最多3层。数字来自不同地区资料，按所在服实装说明核对。",
            "缺件时，在装备地下城奖励表按套装与部位查；已取得的金装可按日本装备指南在星识20解锁的武器工房制作，同名较高品级件可用継承保留强化状态。完整菜单路径见战斗系统文的装备获取段；没有逐级材料总表或固定掉落保证。"
          ]
        },
        {
          "id": "scope",
          "title": "适用范围与名称说明",
          "paragraphs": [
            "人物名称、风／光与猛攻定位来自国服官网；日本官网公开塗山小玉。Tushan Xiaoyu是官网展示表记，本页不据此认定英文客户端名称。操作循环和新增技能说明来自12月3日读取的日本第三方攻略，中文正文为该资料的说明。",
            "配队建议不等于本站实测。技能升级材料总量、各突破阶段精确消耗和受控伤害比较仍待补充；本页不提供强度排名或必抽结论。"
          ]
        }
      ],
      "ja": [
        {
          "id": "team",
          "title": "最初の3人：手持ちの支援役を選ぶ",
          "paragraphs": [
            "日本向けAppMediaの12月3日の例は「塗山小玉＋主人公＋メイプル」です。メイプルが光、主人公が風の刻印を補い、小玉のEX攻撃につなぎます。必要な刻印を供給できるかを、手持ちの技能で確認しましょう。",
            "中国本土の时差氏は小玉＋枫糖に、星临者・米砂・兰香子・卡塔露から1人を選ぶ案を掲載。檬涩味氏は枫糖がいなければ主人公で代用する案を示しています。主人公を2枠に数えず、日本版で同じ効果があるとは扱いません。"
          ]
        },
        {
          "id": "rotation",
          "title": "使い方：縁結びから刻印消費へ",
          "paragraphs": [
            "AppMediaの技能表では、縁結び値100で10秒間の「縁結び」を獲得します。チャージ、特殊チャージ、回避カウンター、ジャストパリィで値をため、星極スキルでも状態を獲得・更新できます。",
            "特殊・強化特殊チャージは風の刻印、星響スキルは光の刻印を使ってEXダメージを追加します。星極は風・光それぞれ最大3つを消費できます。通常ダメージとEXダメージの強化条件は分けて確認してください。"
          ],
          "steps": [
            "キボと支援役で風・光の刻印を準備してから小玉へ切り替えます。",
            "縁結びを確認し、通常攻撃の最終段・星響・星極の後に長押しをつなぎ、対応する特殊チャージを出します。",
            "強化特殊チャージが発動してから支援役に切り替え、刻印を補います。任意のタイミングで切り替えても同じ動作が続く、という意味ではありません。"
          ]
        },
        {
          "id": "kibo",
          "title": "キボは不足する刻印と回復で選ぶ",
          "paragraphs": [
            "日本攻略ではモルフォーレが風の刻印と風属性パートナーのEX支援、モフリーネが光の刻印、フログレーミが風の刻印と回復の候補です。今の編成が不足する役割を1つ選びましょう。",
            "中国本土の配装図には风音花No.42、摩空球No.86、森彩灵蝶No.171、风翼狮鹫No.186が並びます。作者の入手難度順であり、全種の育成手順ではありません。No.171の森彩灵蝶とモルフォーレは第三者資料の番号・属性・姿による照合です。"
          ]
        },
        {
          "id": "anima",
          "title": "アニマは発動条件を先に確認",
          "paragraphs": [
            "花ノ舞のほか、儚き紙に心寄せ、待ちきれなくて、キッチンの秘密などが第三者攻略の代用候補です。儚き紙に心寄せは通常・チャージ・星響・星極の各動作、待ちきれなくては刻印消費が発動条件です。",
            "まず手持ちの効果をローテーションで発動できるか確認し、そのうえでEX強度などを比較します。中国本土の花之舞・折纸寄情の図と数値を混ぜず、専用アニマや重複キャラの取得を前提にしません。"
          ]
        },
        {
          "id": "equipment",
          "title": "装備はセット発動と不足部位から",
          "paragraphs": [
            "日本攻略は大空の調べを候補に挙げます。2セットでEX強度120、4セットは装着者が刻印を消費するとEXダメージ8%増加、15秒、最大3スタック。金装備が不足する間は同セットの紫装備も比較します。",
            "装備ダンジョンの報酬表で必要部位を探し、取得済みの金装備は星識20で解放する武器工房の製作候補を確認。同名の高品質装備へ継承する流れは戦闘ガイドで案内します。中国本土の旧投稿の110／7%とは分けて読み、固定ドロップや全素材表を保証しません。"
          ]
        },
        {
          "id": "scope",
          "title": "地域・名前と確認範囲",
          "paragraphs": [
            "名前は日本公式の塗山小玉、中国本土公式の涂山小玉を参照しています。Tushan Xiaoyuは中国本土公式の表示で、英語クライアント名の確認ではありません。画像は中国本土公式の展示画像です。",
            "操作と性能は12月3日に読んだ日本向け第三者攻略、地域を分けた中国本土の例は公測投稿によります。独立したゲーム検証、全育成素材表、同条件の火力比較は行っていません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex (publication authorized in conversation; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-03",
        "sourceChecks": {
          "cn-character-pair-official-2026-12-03": "2026-12-03",
          "jp-character-pair-official-2026-12-03": "2026-12-03",
          "jp-appmedia-xiaoyu-2026-12-03": "2026-12-03",
          "jp-appmedia-maple-2026-12-03": "2026-12-03",
          "jp-appmedia-equipment-2026-12-01": "2026-12-01",
          "cn-community-xiaoyu-shicha-2026-11-26": "2026-11-28",
          "cn-community-launch-teams-meng-2026-11-26": "2026-11-28"
        }
      },
      "ja": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex (publication authorized in conversation; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-03",
        "sourceChecks": {
          "cn-character-pair-official-2026-12-03": "2026-12-03",
          "jp-character-pair-official-2026-12-03": "2026-12-03",
          "jp-appmedia-xiaoyu-2026-12-03": "2026-12-03",
          "jp-appmedia-maple-2026-12-03": "2026-12-03",
          "jp-appmedia-equipment-2026-12-01": "2026-12-01",
          "cn-community-xiaoyu-shicha-2026-11-26": "2026-11-28",
          "cn-community-launch-teams-meng-2026-11-26": "2026-11-28"
        },
        "translatedFromRevision": 1
      }
    },
    "relatedEntities": [
      "phantomfly",
      "downybrinny"
    ],
    "detailSourceNote": {
      "zh-hans": "名称与展示图来自地区官网；国服配队引用公测作者，日本技能与装备引用AppMedia。适用地区逐段标明，未作本站独立游戏实测。",
      "ja": "名前は地域公式、画像は中国本土公式の展示から。日本向け技能・装備はAppMedia、中国本土の編成は公測投稿を参照し、地域別に示します。独立したゲーム検証は行っていません。"
    }
  },
  {
    "id": "maple",
    "kind": "character",
    "order": 1.5,
    "names": {
      "zh-hans": "枫糖",
      "ja": "メイプル"
    },
    "romanized": "Maple",
    "aliases": {
      "zh-hans": "メイプル · Maple · 枫糖辅助",
      "ja": "枫糖 · Maple"
    },
    "summary": {
      "zh-hans": "国服官网标注光／木、增幅；日本向资料中的メイプル为小玉队提供光刻印与短时间支援。",
      "ja": "光・木の増幅役。ニャンニャンラッシュから星響・星極をつなぎ、光の刻印と全体支援を準備する。"
    },
    "sourceRefs": {
      "zh-hans": "cn-character-pair-official-2026-12-03",
      "ja": "jp-character-pair-official-2026-12-03"
    },
    "image": "/images/entities/characters/maple-official.webp",
    "imageWidth": 1200,
    "imageHeight": 675,
    "imageAlt": {
      "zh-hans": "枫糖的国服官方角色展示图",
      "ja": "メイプルの中国本土公式キャラクター画像"
    },
    "imageSource": "official",
    "revision": 1,
    "catalogStatus": "verified",
    "gameRegion": {
      "zh-hans": "中国大陆与日本资料分别标注",
      "ja": "中国本土と日本向けの資料を区別"
    },
    "detailSourceRefs": [
      "cn-character-pair-official-2026-12-03",
      "jp-character-pair-official-2026-12-03",
      "jp-appmedia-maple-2026-12-03",
      "jp-appmedia-xiaoyu-2026-12-03",
      "cn-community-xiaoyu-shicha-2026-11-26",
      "cn-community-launch-teams-meng-2026-11-26"
    ],
    "detailContent": {
      "zh-hans": "枫糖与メイプル的公开表记、外观和介绍可交叉核对。本页先解释小玉队需要她做什么，再按日本资料整理状态与二段技能，国服配队另列。",
      "ja": "メイプルは短い出場で光の刻印と支援を準備する役。状態を得てから星響・星極につなぐ条件を確認し、小玉などのアタッカーへ交代しましょう。"
    },
    "detailDescription": {
      "zh-hans": "枫糖／メイプル辅助攻略：日本状态与星響二段触发、小玉配队、灵子和套装条件、奇波支援及缺角色时的国服过渡建议。",
      "ja": "メイプルのニャンニャンラッシュ、星響2段目、刻印と全体支援。小玉との編成、アニマ・装備・キボの条件を紹介。"
    },
    "detailTitle": {
      "zh-hans": "枫糖攻略：配队、技能触发与装备选择",
      "ja": "メイプルの使い方・編成・アニマと装備"
    },
    "detailSections": {
      "zh-hans": [
        {
          "id": "role",
          "title": "先明确用途：光刻印与短时间支援",
          "paragraphs": [
            "国服官网枫糖标注光／木、增幅；日本官网以メイプル展示，Maple、外观与幸运色蓝、果冻等介绍可交叉核对。以下具体技能以日本AppMedia的メイプル资料为准，不把日服数值移作国服定值。",
            "在小玉＋主人公＋メイプル的例队中，她负责补光刻印、提供全队攻击与伤害支援，主人公补风刻印。短时间完成支援后切回输出，先检查需要的刻印是否已经取得。"
          ]
        },
        {
          "id": "rotation",
          "title": "日服触发：先取得状态，再接星響→星極→星響",
          "paragraphs": [
            "日本资料中的「ニャンニャンラッシュ」可由蓄力、回避反击、精准格挡或星極取得。星響在该状态中使用后，10秒内可发动二段；不要只按一次技能就把二段收益算进队伍。",
            "技能表记载星響首段给光刻印及全队攻击增益，二段追加光刻印与伤害增益；星極给光刻印2个、木刻印1个并生成法阵，法阵支援场上角色EX。天赋在状态中使用星響／星極叠加光／木属性增益。",
            "状态在换人后继承是原表的一凸内容，不能当基础能力。原攻略的技能循环不要求本页读者先取得满凸；按当前调律与技能说明确认。"
          ],
          "steps": [
            "先用蓄力取得ニャンニャンラッシュ。",
            "按日本攻略顺序发动星響→星極→星響二段；确认每段实际可用，不用固定秒数强压循环。",
            "核对光刻印与法阵后切回小玉；若资源或冷却不足，先完成当前可用支援。"
          ]
        },
        {
          "id": "equipment",
          "title": "灵子与装备：围绕支援动作触发",
          "paragraphs": [
            "日本攻略推荐未来のスター，技能表按星響发动触发全队攻击支援；这与メイプル能衔接星響二段的用法相合。其他代用可按取得刻印、星極或退场技能的触发条件选，不把主输出的个人增伤直接当成全队支援。",
            "装备候选破陣の勇志：两件EX强度120；四件在装备者发动星極后，全队EX伤害提高20%，持续30秒。以上为日本资料数值；没开星極时不能认为四件效果已经生效。"
          ]
        },
        {
          "id": "kibo",
          "title": "奇波按队伍缺少的支援决定",
          "paragraphs": [
            "日本攻略把モフリーネ列为光刻印、フログレーミ列为风刻印与回复候选；已有光印记供给时，也可检查队伍是否更缺回复或风印记。绒心布里尼／モフリーネ的找蛋、选择与孵化已在本站详情整理。",
            "中文公测图则给枫糖搭配音霸蛙No.73。两份地区资料分别参考，不把名称相似或一项用途重合当成官方名称对照。"
          ]
        },
        {
          "id": "missing",
          "title": "没有枫糖时怎么过渡？",
          "paragraphs": [
            "国服公测作者檬涩味建议先用主角替代枫糖，再选另一位已有辅助完成三人队。这是过渡编成建议，不保证复制她的全部增益；主角只占一格。",
            "日本玩家可先检查已有角色能否提供需要的光／风刻印与生存，再按小玉操作流程调整。完整突破材料、各阶段培养费用和调律收益对照仍待补；本文不建议为这份循环追求重复角色。"
          ]
        }
      ],
      "ja": [
        {
          "id": "role",
          "title": "役割：光の刻印と短時間の支援",
          "paragraphs": [
            "日本攻略のメイプルは光・木の増幅役。塗山小玉＋主人公＋メイプルの例では、光の刻印と全体支援を担当し、主人公で風の刻印を補います。",
            "中国本土公式の枫糖もMaple・光／木・增幅と表示され、姿や紹介を照合できます。公式の多言語対照表は未取得で、技能数値は日本向け資料の範囲に限ります。"
          ]
        },
        {
          "id": "rotation",
          "title": "操作：状態を得てから星響→星極→星響",
          "paragraphs": [
            "チャージ攻撃、回避カウンター、ジャストパリィ、星極でニャンニャンラッシュを獲得できます。効果中に星響を使うと10秒以内に2段目を出せるため、1回押しただけで2段分の支援を計算しないようにします。",
            "星響の1段目は光の刻印と全体攻撃支援、2段目は追加の光の刻印と与ダメージ支援。星極は光2つ・木1つと魔法陣を作り、陣内の操作キャラのEX強度を支援します。状態中の星響・星極は天賦の光・木属性支援にもつながります。",
            "切り替え後のニャンニャンラッシュ引き継ぎは1凸の記載です。基礎能力に含めず、自分の調律効果を確認しましょう。完凸をローテーションの前提にはしません。"
          ],
          "steps": [
            "チャージ攻撃でニャンニャンラッシュを準備します。",
            "星響→星極→星響の2段目とつなぎます。実際の再使用表示を確認し、固定秒数の完全再現を前提にしません。",
            "光の刻印と陣を確認して小玉へ交代します。エネルギー・クールタイムが不足していれば、今できる支援を先に使います。"
          ]
        },
        {
          "id": "equipment",
          "title": "アニマ・装備：支援動作に合わせる",
          "paragraphs": [
            "未来のスターは星響スキル使用時の全体攻撃支援が特徴で、星響2段目につなぐ運用と組み合わせる候補です。代用は刻印獲得、星極、星閃など、自分が発動できる条件を優先します。",
            "破陣の勇志は2セットでEX強度120、4セットで装着者の星極後に全体EXダメージ20%増加、30秒という日本攻略の記載です。星極を使っていなければ4セット効果も未発動。個人火力向けの装備をそのまま支援装備とは扱いません。"
          ]
        },
        {
          "id": "kibo",
          "title": "キボはチームの不足分を補う",
          "paragraphs": [
            "モフリーネは光の刻印、フログレーミは風の刻印と回復の候補です。すでに光が足りていれば、風や回復を補う選択を考えられます。モフリーネの選択タマゴ・孵化手順は個別ガイドへ進めます。",
            "中国本土の配装図では枫糖に音霸蛙No.73を挙げています。日本資料とは分けて読み、似た用途だけで名前の対応を断定しません。"
          ]
        },
        {
          "id": "missing",
          "title": "メイプルがいないときの考え方",
          "paragraphs": [
            "中国本土の檬涩味氏は、序盤に枫糖がいなければ主人公で代用し、別の支援役を加える案を示しています。同じバフを再現する保証ではなく、主人公は1枠です。",
            "日本版では手持ちの光・風の刻印供給と生存支援を確かめ、小玉の手順につなげます。全突破素材・段階別費用・調律の費用対効果は未検証で、重複取得を前提にしません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex (publication authorized in conversation; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-03",
        "sourceChecks": {
          "cn-character-pair-official-2026-12-03": "2026-12-03",
          "jp-character-pair-official-2026-12-03": "2026-12-03",
          "jp-appmedia-maple-2026-12-03": "2026-12-03",
          "jp-appmedia-xiaoyu-2026-12-03": "2026-12-03",
          "cn-community-xiaoyu-shicha-2026-11-26": "2026-11-28",
          "cn-community-launch-teams-meng-2026-11-26": "2026-11-28"
        }
      },
      "ja": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex (publication authorized in conversation; editorial and translation checks, no independent gameplay or human language review)",
        "reviewedAt": "2026-12-03",
        "sourceChecks": {
          "cn-character-pair-official-2026-12-03": "2026-12-03",
          "jp-character-pair-official-2026-12-03": "2026-12-03",
          "jp-appmedia-maple-2026-12-03": "2026-12-03",
          "jp-appmedia-xiaoyu-2026-12-03": "2026-12-03",
          "cn-community-xiaoyu-shicha-2026-11-26": "2026-11-28",
          "cn-community-launch-teams-meng-2026-11-26": "2026-11-28"
        },
        "translatedFromRevision": 1
      }
    },
    "origin": {
      "zh-hans": "弗利斯城邦",
      "ja": "フリス"
    },
    "relatedEntities": [
      "phantomfly",
      "downybrinny"
    ],
    "detailSourceNote": {
      "zh-hans": "名称与展示图来自地区官网；国服配队引用公测作者，日本技能与装备引用AppMedia。适用地区逐段标明，未作本站独立游戏实测。",
      "ja": "名前は地域公式、画像は中国本土公式の展示から。日本向け技能・装備はAppMedia、中国本土の編成は公測投稿を参照し、地域別に示します。独立したゲーム検証は行っていません。"
    }
  },
  {
    "id": "mokoon",
    "kind": "kibo",
    "order": 8,
    "names": {
      "zh-hans": "摩空球",
      "ja": "モーキュン"
    },
    "romanized": "mokoon",
    "identifierKind": "asset",
    "aliases": {
      "zh-hans": "No.86 · モーキュン · 摩空球",
      "ja": "No.86 · 摩空球 · mokoon"
    },
    "summary": {
      "zh-hans": "国服官网展示摩空球的名称与外形；第三方正式服资料补充弗利斯位置、照料与回复支援用途。",
      "ja": "中国本土公式が摩空球の名前と姿を公開。第三者の正式サービス資料から、フリスの分布・世話・回復支援を地域別に紹介します。"
    },
    "sourceRefs": {
      "zh-hans": "cn-kibo-showcase-2026-12-06",
      "ja": "cn-kibo-showcase-2026-12-06"
    },
    "image": "/images/entities/launch-kibo/mokoon.webp",
    "imageWidth": 840,
    "imageHeight": 420,
    "imageAlt": {
      "zh-hans": "摩空球的国服官方介绍图",
      "ja": "摩空球の中国本土公式紹介画像"
    },
    "imageSource": "official",
    "revision": 2,
    "catalogStatus": "verified",
    "relatedEntities": [
      "cabbird",
      "phantomfly"
    ],
    "detailSourceRefs": [
      "jp-appmedia-mokyun-2026-12-06",
      "cn-yumo-moqiu-location-2026-11-27",
      "cn-suziyan-moqiu-track-2026-11-29",
      "cn-taptap-home-jobs-2026-12-05"
    ],
    "detailContent": {
      "zh-hans": "摩空球值得在缺照料岗位或回复支援时保留。本页把国服位置录像、日本No.86モーキュン资料与TapTap派工建议分开注明。跨语言对应采用编号、外观与地区资料比对，尚无官方完整多语表或英文客户端名。",
      "ja": "世話担当や回復支援が不足する時に検討するキボです。中国本土の位置動画、日本のNo.86モーキュン資料、TapTapの派工候補を区別します。名前対応は番号・姿・地域の第三者照合で、公式の完全な多言語表や英語クライアント名は未確認です。"
    },
    "detailTitle": {
      "zh-hans": "摩空球／モーキュン攻略：位置追踪、投食照料与回复支援",
      "ja": "モーキュンの入手と使い道：位置動画・世話・回復支援"
    },
    "detailDescription": {
      "zh-hans": "按国服公测地图与追踪录像找摩空球，区分投食点照料、牧场产物和日本回复支援；不保证固定刷新、捕获率或评分。",
      "ja": "中国本土の位置・追跡動画と日本のNo.86資料を区別。世話・牧場産物・回復支援を確認し、固定出現や捕獲率は保証しません。"
    },
    "gameRegion": {
      "zh-hans": "国服位置／投食候选与日本分布／战斗用途分列；中文名称来自国服官网",
      "ja": "中国本土の位置・給餌候補と日本の分布・戦闘用途を区別"
    },
    "detailSections": {
      "zh-hans": [
        {
          "id": "china-route",
          "title": "国服怎么找：从地图标记到名称追踪",
          "paragraphs": [
            "苏子岩11月29日的57秒公测视频，约00:27展示地图，00:33开始滑翔，00:47能看摩空球名称与追踪入口。可用花环苗境东侧河道、长桥西侧一带作为画面比对的寻找范围。",
            "雨墨会黑11月27日的18秒短片约00:06为弗利斯大图，00:11放大另一处标记。这些是位置与追踪参考，尚不构成连续战斗投卡成功流程，也不证明固定刷新、必捕、卡耗或数字坐标。"
          ],
          "steps": [
            "先看00:27地图，核对河道、长桥与自己的地图方向。",
            "到附近后核对名称、外形和追踪目标，再决定是否投卡。",
            "没看到目标时核对地图筛选、区域与当前进度；不把一次没出现推断为固定刷新规则。"
          ]
        },
        {
          "id": "japan-route",
          "title": "日本No.86：フリス分布图与非骑乘用途",
          "paragraphs": [
            "AppMedia将モーキュン列为No.86、风属性、成熟期，提供フリス分布图，标为不可骑乘。官网介绍图中的漂浮外形不能证明玩家可骑乘或飞行。",
            "日文分布图仅作日本版寻找参考；不把图上标记或官网弗利斯分组写成国服完整路线。"
          ]
        },
        {
          "id": "care",
          "title": "投食点照料：先看缺岗，再看个体",
          "paragraphs": [
            "TapTap家园工具将摩空球列为国服投食点照料候选；日本AppMedia列世話50〜70。两者分别是具名第三方建议与日本资料范围，不能把70写成每只摩空球的固定评分。",
            "需要喂食担当时比较已有照料个体的实际评分、相关天赋和当前岗位；无需因为图鉴列出摩空球就替换所有现有工人。"
          ]
        },
        {
          "id": "ranch-products",
          "title": "照料和产物不同：不是补奶蛋蜜汁的通用答案",
          "paragraphs": [
            "日本资料列出的牧场产物为「鋭いくちばし」「まだらの風切り羽」。这些日文名保留原文，不在本页臆造国服或英文客户端译名。",
            "缺蛋、奶或蜜汁时，应按牧场当前产物表挑放养生产者；摩空球的照料候选身份不证明它能产出上述全部食材。产量、周期与完整跨服产物表仍未核齐。"
          ]
        },
        {
          "id": "combat",
          "title": "战斗用途：回复与EX支援不等于风刻印",
          "paragraphs": [
            "日本攻略的「モーキュンの速達」提供全队回复与EX强度支援，特性另列风伤支援。风属性本身不能证明该特殊技能提供风刻印；给小玉选奇波时，应先确认队伍究竟缺刻印还是回复增益。",
            "本页只采用该页的通常战斗与基本信息。完整强度排名、国服同数值、奇波对战技能和独立伤害实测未在此确认。"
          ]
        }
      ],
      "ja": [
        {
          "id": "china-route",
          "title": "中国本土で探す：地図の印から名前と追跡へ",
          "paragraphs": [
            "苏子岩の11月29日公開・57秒の公測動画では、約00:27に地図、00:33に滑空、00:47に摩空球の名前と追跡入口を確認できます。中国語の花环苗境東側の河道・長橋西側を、映像との照合範囲として使います。",
            "雨墨会黑の11月27日公開・18秒の動画は、約00:06に弗利斯全図、00:11に別の印へ拡大します。位置・追跡の参考で、連続した戦闘と捕獲成功、固定出現、必要カード数、数値座標の証明ではありません。"
          ],
          "steps": [
            "00:27の地図と手元の河道・長橋・向きを照合。",
            "付近で名前・姿・追跡対象を確認してからカード使用を判断。",
            "見つからない時はフィルター・地域・進行を確認し、固定更新の規則と決めつけない。"
          ]
        },
        {
          "id": "japan-route",
          "title": "日本No.86：フリスの分布と非マウント用途",
          "paragraphs": [
            "AppMediaはモーキュンをNo.86・風・成熟期として掲載し、フリスの分布図とマウント不可の表示があります。浮遊する外見だけで、騎乗・飛行できるとは判断できません。",
            "日本の分布図は日本版で探すための参考です。中国本土の公式サイト区分や地図の印を、国服の完全ルートと扱いません。"
          ]
        },
        {
          "id": "care",
          "title": "給餌の世話：不足枠と個体の能力を確認",
          "paragraphs": [
            "TapTapは中国本土の投食点の世話候補に摩空球を挙げ、日本のAppMediaは世話50〜70と掲載しています。第三者候補と日本向けの範囲を区別し、全個体70固定と扱わないでください。",
            "給餌担当が必要なら、手持ちの世話評価・専用特性・現在の配置を比較します。図鑑に掲載されているだけで、既存の担当をすべて交換する必要はありません。"
          ]
        },
        {
          "id": "ranch-products",
          "title": "世話と産物は別：食材を何でも作るわけではない",
          "paragraphs": [
            "日本資料の牧場産物は「鋭いくちばし」「まだらの風切り羽」です。日本語の原表記を残し、中国本土・英語クライアントの正式訳は推定しません。",
            "卵・乳・蜜が足りないなら、現在の産物表から放養する生産者を選びます。世話候補であることは、それらすべてを生産する根拠ではありません。生産量・生産周期・地域ごとの産物の対応は未確認です。"
          ]
        },
        {
          "id": "combat",
          "title": "戦闘：回復・EX支援と風の刻印を区別",
          "paragraphs": [
            "日本資料の「モーキュンの速達」は全体回復とEX強度支援、特性は風ダメージ支援を記載しています。風属性だけで特殊スキルが風の刻印を供給すると判断せず、小玉の編成では刻印と回復・強化のどちらが必要かを確認しましょう。",
            "採用範囲は基本情報と通常戦闘です。全体順位、中国本土版の同一数値、キボファイトの技能、独立ダメージ検証は確認していません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 2,
        "reviewer": "Codex (editorial and translation checks under December 6 implementation authorization; no independent gameplay or human language review)",
        "reviewedAt": "2026-12-06",
        "sourceChecks": {
          "jp-appmedia-mokyun-2026-12-06": "2026-12-06",
          "cn-taptap-home-jobs-2026-12-05": "2026-12-05",
          "cn-suziyan-moqiu-track-2026-11-29": "2026-12-03",
          "cn-kibo-showcase-2026-12-06": "2026-12-06",
          "cn-yumo-moqiu-location-2026-11-27": "2026-12-03"
        }
      },
      "ja": {
        "status": "published",
        "revision": 2,
        "reviewer": "Codex (editorial and translation checks under December 6 implementation authorization; no independent gameplay or human language review)",
        "reviewedAt": "2026-12-06",
        "sourceChecks": {
          "jp-appmedia-mokyun-2026-12-06": "2026-12-06",
          "cn-taptap-home-jobs-2026-12-05": "2026-12-05",
          "cn-suziyan-moqiu-track-2026-11-29": "2026-12-03",
          "cn-kibo-showcase-2026-12-06": "2026-12-06",
          "cn-yumo-moqiu-location-2026-11-27": "2026-12-03"
        },
        "translatedFromRevision": 2
      }
    }
  }
];

export function entitiesFor(kind: EntityKind) {
  return entities.filter(entity => entity.kind === kind).sort((a, b) => a.order - b.order);
}
