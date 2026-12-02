export type EntityLocale = 'zh-hans' | 'ja';
export type EntityKind = 'character' | 'kibo';

type Localized = Record<EntityLocale, string>;

export type Entity = {
  revision: number;
  catalogStatus: 'verified' | 'pending';
  detailContent?: Partial<Localized>;
  detailTitle?: Partial<Localized>;
  detailDescription?: Partial<Localized>;
  detailSourceRefs?: string[];
  detailSections?: Partial<Record<EntityLocale, { id: string; title: string; paragraphs: string[]; steps?: string[] }[]>>;
  detailReview: Partial<Record<EntityLocale, { status: 'draft' | 'published'; revision: number; translatedFromRevision?: number; reviewer?: string; reviewedAt?: string; sourceChecks: Record<string, string> }>>;
  id: string;
  kind: EntityKind;
  order: number;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  identifierKind?: 'asset';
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
      "zh-hans": "来自卡尔侬疗养院的护士，愿意照料大家，性格温和。",
      "ja": "カルノン療養院から派遣された看護師。みんなのお世話を任せてほしいと語る、穏やかな人物。"
    },
    "quote": {
      "zh-hans": "“我是艾妮丝，来自卡尔侬疗养院，随时为您提供护理服务。”",
      "ja": "「カルノン療養院から派遣されました、看護師のアニスです。みんなのお世話はわたしに任せて」"
    },
    "origin": {
      "zh-hans": "弗利斯城邦",
      "ja": "フリス"
    },
    "sourceRefs": {
      "zh-hans": "cn-official-character-kibo-2026-11-14",
      "ja": "jp-official-character-2026-11-14"
    },
    "image": "/images/entities/characters/anais.webp",
    "imageAlt": {
      "zh-hans": "艾妮丝的官方角色立绘",
      "ja": "アニスの公式キャラクタービジュアル"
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
    "revision": 3,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 3,
        "reviewer": "Project owner (publication authorized in conversation)",
        "reviewedAt": "2026-11-28",
        "sourceChecks": {
          "jp-metsa-profile-2026-11-23": "2026-11-23",
          "jp-game8-metsa-build-2026-11-28": "2026-11-28",
          "jp-metsa-official-art-2026-11-28": "2026-11-28"
        }
      },
      "ja": {
        "status": "published",
        "revision": 3,
        "reviewer": "Project owner (publication authorized in conversation)",
        "reviewedAt": "2026-11-28",
        "sourceChecks": {
          "jp-metsa-profile-2026-11-23": "2026-11-23",
          "jp-game8-metsa-build-2026-11-28": "2026-11-28",
          "jp-metsa-official-art-2026-11-28": "2026-11-28"
        },
        "translatedFromRevision": 3
      }
    },
    "origin": {
      "zh-hans": "ローズランサ（日本官网表记）",
      "ja": "ローズランサ"
    },
    "detailContent": {
      "ja": "メーツァ（Metsa）は、エヴァーガーデンのガーデナーとして日本公式に紹介されたキャラクターです。所属・ゆかりの地はローズランサ。花々が美しく咲く時まで、ともに歩むことを願います。\n\n正式サービス開始後のGame8攻略では、木・風属性の支援役として紹介され、種を拾って味方のHPや星極チャージを回復する使い方が示されています。以下の性能・編成・装備は11月28日に確認した日本向け第三者攻略に基づく整理です。当サイトの実機検証や公式の推奨編成ではありません。",
      "zh-hans": "メーツァ（Metsa）在日本官方人物介绍中是エヴァーガーデン的园丁，相关地区为ローズランサ，希望陪伴旅者直到鲜花盛开。这里保留日本姓名和地名，不据此建立国服官方名称对照。\n\n公测后的Game8攻略将其列为木、风属性的支援角色，核心玩法是生成并回收种子，为队伍恢复生命与星极充能。以下技能、配队与装备内容基于11月28日核对的日本向第三方攻略，不是本站实机测试或官方推荐；日文技能、アニマ和装备名称均保留原文。"
    },
    "detailTitle": {
      "ja": "メーツァの使い方・おすすめアニマと装備｜アズールプロミリア",
      "zh-hans": "メーツァ（Metsa）技能循环、配队与装备｜日服公测攻略"
    },
    "detailDescription": {
      "ja": "メーツァの種の生成と回収、木・風属性の支援、塗山小玉との編成、おすすめアニマ「新生」と代用、装備の選び方を正式サービス開始後の日本向け攻略から整理。",
      "zh-hans": "基于日本公测攻略整理メーツァ（Metsa）的治疗与充能、种子回收、木风配队、アニマ与装备选择，注明第三方推荐和适用版本。"
    },
    "detailSourceRefs": [
      "jp-game8-metsa-build-2026-11-28",
      "jp-metsa-official-art-2026-11-28"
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
      "ja": "jp-cabbird-profile-2026-11-23"
    },
    "image": "/images/entities/kibo/cabbird.webp",
    "imageAlt": {
      "zh-hans": "菜鸡的官方奇波形象",
      "ja": "キャバードの公式キボビジュアル"
    },
    "imageSource": "official",
    "revision": 2,
    "catalogStatus": "verified",
    "detailReview": {
      "zh-hans": {
        "status": "draft",
        "revision": 2,
        "sourceChecks": {
          "cn-official-character-kibo-2026-11-14": "2026-11-14",
          "jp-cabbird-profile-2026-11-23": "2026-11-23"
        }
      },
      "ja": {
        "status": "draft",
        "revision": 2,
        "translatedFromRevision": 2,
        "sourceChecks": {
          "cn-official-character-kibo-2026-11-14": "2026-11-14",
          "jp-cabbird-profile-2026-11-23": "2026-11-23"
        }
      }
    },
    "detailContent": {
      "ja": "キャバード（CABBIRD）は、日本公式のキボ一覧と独立した生態紹介に掲載されています。分類は「異生類-翼形族」。中国本土の公式表示にある「菜鸡」と同じ英文識別子を使っていますが、日本語名と分類は日本の原文を参照します。\n\n紹介によると、知的種族に人気があり、警戒心が薄く温和なキボです。頭の葉っぱを引っ張られるのは嫌がり、撫でられると尾羽を広げて喜びます。これは公開された生態描写であり、正式クライアントに同じ操作ボタンや効果があることを確認した記録ではありません。\n\n捕獲地点、出現条件、必要な道具、家園で担当できる仕事、作業速度は今回の個別紹介では確認できません。キボ全体の協力作業が案内されていても、すべての仕事をキャバードに割り当てられるとは限りません。役割を調べるときはキボ指南とホームの解説を参照し、ゲーム内での確認条件を分けて記録してください。",
      "zh-hans": "菜鸡（CABBIRD）可在国服官网奇波展示及日本官网独立生态页核对，日本名为キャバード。日本官网分类为“異生類-翼形族”；本站中文分类继续保留国服的“异生类・羽形族”，不把两地表记改成同一个译名。\n\n官方介绍其受到智慧种族喜爱，警戒心较弱、性格温和；不喜欢被揪头上的叶片，被抚摸时会展开尾羽。这些是公开生态描述，不是正式客户端互动按钮或效果的实测记录。\n\n本次个体介绍未能确认捕捉地点、出现条件、所需工具、具体家园岗位及工作速度。奇波整体拥有协作玩法，不能证明菜鸡能承担所有工作。可结合奇波指南和家园说明，分别记录后续游戏内验证条件。"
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
      "ja": "森彩灵蝶（中国語名）"
    },
    "romanized": "phantomfly",
    "identifierKind": "asset",
    "aliases": {
      "zh-hans": "官网资源标识 phantomfly",
      "ja": "中国本土公式の画像識別子 phantomfly"
    },
    "summary": {
      "zh-hans": "国服官网已展示名称与形象。公测作者提供雾叶密林捕获、工作台制作鞍具及轮盘装备的骑乘路线。",
      "ja": "中国本土公式に名前と画像が掲載。中国公測の投稿から、捕獲・鞍製作・装備までの騎乗手順を整理します。"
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
    "revision": 1,
    "catalogStatus": "verified",
    "gameRegion": {
      "zh-hans": "中国大陆公测；日文页为国服资料译述",
      "ja": "中国本土の公測版。日本版の名称・条件は未確認"
    },
    "detailContent": {
      "zh-hans": "森彩灵蝶的名称与形象来自国服官网；下面的获取和骑乘步骤来自时差11月27日的公测原帖，两张图于12月2日再次查看。适用于该作者的国服记录，未由本站进入游戏复现。",
      "ja": "名前と姿は中国本土公式の紹介画像、捕獲と騎乗は时差氏の11月27日投稿に基づきます。2枚の図を12月2日に再確認しました。中国本土版の情報を日本語で案内するページで、日本版での実機確認ではありません。"
    },
    "detailTitle": {
      "zh-hans": "森彩灵蝶在哪抓、怎么飞｜捕获、鞍具与轮盘装备",
      "ja": "森彩灵蝶の捕獲と騎乗｜中国本土版の鞍・装備手順"
    },
    "detailDescription": {
      "zh-hans": "按国服公测原图找雾叶密林首领、珍贵的星结卡、家园工作台鞍具与PC轮盘装备，排查抓到后不能飞的原因。",
      "ja": "中国公測の森彩灵蝶について、マップの目印、捕獲カード、作業台の鞍製作、PCの装備手順と飛べない時の確認先を整理。"
    },
    "detailSourceRefs": [
      "cn-community-butterfly-shicha-2026-11-27"
    ],
    "detailSections": {
      "zh-hans": [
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
            "已知用途是这条作者记录中的飞行移动；飞行耐力、速度排名、全地图可用性、战斗技能数值和家园生产岗位没有在本次来源中核实。不要由攻略标题的“无限飞行”推成游戏保证。"
          ]
        },
        {
          "id": "names",
          "title": "名称与证据范围",
          "paragraphs": [
            "phantomfly是国服官网图片文件的资源标识，不是已核实的英文客户端正式名称。日文正式对应名尚未核验，因此日文页保留中文名。",
            "本页引用公测作者原帖，不使用旧测试资料证明正式服路线；没有新增进化系统、固定等级、完整配方或捕获概率表。"
          ]
        }
      ],
      "ja": [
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
            "この資料で案内できる用途は飛行移動です。飛行スタミナ、速度順位、全地域での利用、戦闘数値、農園の作業適性は未確認です。投稿タイトルの「无限飞行」をゲーム仕様の保証とは扱いません。"
          ]
        },
        {
          "id": "names",
          "title": "名前と出典の範囲",
          "paragraphs": [
            "phantomflyは中国本土公式の画像ファイルに使われる識別子です。英語クライアントの正式名とは確認していません。日本語名も未確認のため、中国語名を残します。",
            "公測後の投稿を参照し、旧テスト資料から正式版の経路を断定しません。進化システム、固定レベル、完全なレシピ、捕獲確率表は掲載していません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex（按12月2日图鉴补充及既有上线授权完成编辑与译文检查；非独立游戏实测或母语审校）",
        "reviewedAt": "2026-12-02",
        "sourceChecks": {
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "cn-community-butterfly-shicha-2026-11-27": "2026-12-02"
        }
      },
      "ja": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex（按12月2日图鉴补充及既有上线授权完成编辑与译文检查；非独立游戏实测或母语审校）",
        "reviewedAt": "2026-12-02",
        "sourceChecks": {
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "cn-community-butterfly-shicha-2026-11-27": "2026-12-02"
        },
        "translatedFromRevision": 1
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
    "romanized": "krisha",
    "identifierKind": "asset",
    "aliases": {
      "zh-hans": "セレーシャ · No.196 · 官网资源标识 krisha",
      "ja": "柯瑞夏（第三者資料の対応） · No.196 · krisha"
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
    "revision": 1,
    "catalogStatus": "verified",
    "gameRegion": {
      "zh-hans": "中国大陆与日本正式服资料分区说明",
      "ja": "中国本土・日本向けの資料を区別して掲載"
    },
    "detailContent": {
      "zh-hans": "柯瑞夏的名称与图片来自国服官网。获取路线依据公测后的中文视频、玩家解锁讨论及日本向AppMedia个体攻略，以下分地区说明。本站未独立进游戏复现。",
      "ja": "中国本土公式は「柯瑞夏」の名前と画像を公開しています。日本向けAppMedia攻略の「セレーシャ」とは、No.196・木と光・姿・2特性の一致から対応を整理しました。公式の多言語表ではなく、当サイトの実機検証でもありません。"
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
      "jp-appmedia-phantom-2026-12-01"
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
            "本页不将第三方文章中不一致的蛋名与交换周期整理成替代获取路线，也不保证异色结果。"
          ]
        },
        {
          "id": "video",
          "title": "操作录像：04:49投卡、05:46获得",
          "paragraphs": [
            "三颗西柚树12月1日的05:52录像《抓捕（柯瑞夏）恢复类型》包含具名目标的战斗；约04:49起可见瞄准和选卡，05:46为柯瑞夏带NEW的获得界面。原视频链接在下方来源列表。",
            "已核关键片段，未逐帧检查整段剪辑连续性，也未展示主线解锁全过程。画面中的一次成功不证明某种卡必成、固定投卡数量或精确削血阈值。"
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
          "title": "中日对应为第三方交叉核对，英文正式名未知",
          "paragraphs": [
            "中文公测视频和小助手数据库与AppMedia一致的项目包括No.196、木／光、白色长耳和红饰结外形，以及「黄金永恒／黄金の永遠」与「光合叶片／光合成の葉」的触发条件和数值。由此收录柯瑞夏↔セレーシャ的第三方对应。",
            "这不是官方多语言对照表，不证明各服所有技能和捕获规则相同。krisha仅为国服官网图片资源标识，不作为英文客户端正式名称；旧BWIKI测试资料未用于证明本页正式服路线。"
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
            "出典でタマゴ名と交換周期が一致しないため、交換・孵化を代替経路として案内していません。異色の保証もありません。"
          ]
        },
        {
          "id": "video",
          "title": "中国公測動画：04:49カード使用、05:46入手",
          "paragraphs": [
            "三颗西柚树氏の12月1日公開・05:52の動画に戦闘、約04:49から照準とカード選択、05:46に柯瑞夏のNEW付き入手画面があります。下の出典から元動画を開けます。",
            "確認済みなのは要所です。全編の編集連続性や主線解放の全過程は未検証で、この成功例から確定カード・固定枚数・HP閾値は示せません。"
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
          "title": "名前対応は第三者資料の照合、英語正式名は未確認",
          "paragraphs": [
            "中国公測動画・小助手データベースとAppMediaでは、No.196、木・光、長い白い耳と赤い結び飾り、黄金永恒／黄金の永遠と光合叶片／光合成の葉の条件・数値が一致します。この照合から柯瑞夏との対応を記載しています。",
            "公式多言語対照表ではなく、全スキルや捕獲条件の地域間一致を証明しません。krishaは中国本土公式画像の識別子で、英語クライアント正式名は未確認です。旧BWIKIのテスト資料は正式版経路の根拠にしていません。"
          ]
        }
      ]
    },
    "detailReview": {
      "zh-hans": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex（按12月2日图鉴补充及既有上线授权完成编辑与译文检查；非独立游戏实测或母语审校）",
        "reviewedAt": "2026-12-02",
        "sourceChecks": {
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "cn-wanzi-krisha-launch-2026-11-27": "2026-12-02",
          "cn-taptap-krisha-unlock-2026-11-30": "2026-12-02",
          "cn-gamefun-krisha-2026-12-02": "2026-12-02",
          "cn-xiyou-krisha-capture-2026-12-01": "2026-12-02",
          "jp-appmedia-celestia-2026-12-01": "2026-12-02",
          "jp-appmedia-phantom-2026-12-01": "2026-12-01"
        }
      },
      "ja": {
        "status": "published",
        "revision": 1,
        "reviewer": "Codex（按12月2日图鉴补充及既有上线授权完成编辑与译文检查；非独立游戏实测或母语审校）",
        "reviewedAt": "2026-12-02",
        "sourceChecks": {
          "cn-kibo-showcase-2026-11-27": "2026-11-27",
          "cn-wanzi-krisha-launch-2026-11-27": "2026-12-02",
          "cn-taptap-krisha-unlock-2026-11-30": "2026-12-02",
          "cn-gamefun-krisha-2026-12-02": "2026-12-02",
          "cn-xiyou-krisha-capture-2026-12-01": "2026-12-02",
          "jp-appmedia-celestia-2026-12-01": "2026-12-02",
          "jp-appmedia-phantom-2026-12-01": "2026-12-01"
        },
        "translatedFromRevision": 1
      }
    }
  }
];

export function entitiesFor(kind: EntityKind) {
  return entities.filter(entity => entity.kind === kind).sort((a, b) => a.order - b.order);
}
