import type { Locale } from '../lib/content';

export const planningCopy = {
  'zh-hans': {
    home: {
      title: '家园订单用量表', intro: '把当前订单和配方中的数值填进来，先算缺口再排产。每次计算一种原料；有多种原料时分别计算，不把材料合并成同一种。',
      labels: ['订单需要的成品数', '可用于交单的已有成品', '每批制作产出', '每批消耗该原料', '该原料当前库存', '想保留的该原料'],
      results: ['还缺成品', '需要制作批数', '该原料总需求', '需补原料（含保留目标）', '制作后多出成品', '保留目标还差原料'],
      example: '算例：订单要7件，已有2件，每批产出2件、消耗3份原料；原料库存10份，想保留2份。还缺5件，需做3批、用9份原料；目前可用8份，需另补1份，制作后多出1件。此算例仅演示计算，不是游戏配方。',
      stepsTitle: '算完后怎样执行', steps: ['先确认配方、设施和当前订单均已开放，再按计算批数准备每一种原料。', '原料不足时先补来源；库存已够但停产时，再查岗位、食物和仓储。', '交单前确认留存数量；若订单变化或中途收获了成品，更新输入再算。'],
      note: '工具只计算数量，不预测生长时间、随机产出或市场售价。输入不保存、不上传。',
    },
    capture: {
      title: '出发前算好捕获卡预算', intro: '把自己想保留的卡和本次每只目标的投卡上限分开。这里计算能安排几份完整预算，不预测能抓到几只。',
      labels: ['当前捕获卡数', '本次不动用的保留卡数', '每只目标最多投入的卡数'], results: ['本次可动用', '可安排的完整预算份数', '剩余未分配卡数', '保留目标还差卡数'],
      example: '算例：有23张卡，保留8张，每只目标最多安排4张。本次可用15张，能排3份完整预算，余3张未分配。这不等于必能捕获3只，也不是官方推荐投卡数。',
      stepsTitle: '把预算用于路线安排', steps: ['出发前确认目标的任务前置、来源和地区；每周次数与捕获卡是不同限制。', '一次遭遇到达自己设定的投卡上限时先停下，再决定是否调整预算；不要把保留卡自动算进去。', '目标没出现、前置没开或剩余次数不足时，先处理对应条件，不靠增加卡数解决。'],
      note: '每只上限由你决定；游戏可能在到达上限前成功或失败。工具不计算成功率，不保证捕获。输入不保存、不上传。',
    },
    combat: {
      title: '战斗卡点：先选症状，再决定投入', intro: '先处理最早发生的阻碍，再比较培养方案。下列是本站的排查安排，不是伤害排行或实测通关保证。',
      items: [
        { title: '技能根本没发动', steps: ['先读资源、冷却、目标和输入条件，分清按键没有生效还是动作已开始。', '在同一场景检查这一项条件，暂时保留原队伍和装备。', '技能能稳定发动后，再进入命中与输出检查。此时加材料不能代替触发条件。'] },
        { title: '有动作，却没有命中', steps: ['先看目标位置、距离、锁定和技能范围，不急着更换整队。', '调整站位后在相同目标上观察命中反馈；明显掉帧先处理设备问题。', '命中稳定后再比较培养；目标、难度或操作都变了，不能直接把改善归因于新装备。'] },
        { title: '输出前就倒下', steps: ['先找倒下时的攻击和可用躲避方式，再读现有队员的恢复、防御或控制技能。', '选择一个能解决眼前生存问题的调整，保留其余配队，不同时培养多组替补。', '能在同一关卡稳定存活后，再处理输出不足；减少死亡与提高面板不是同一件事。'] },
        { title: '能存活，但推进很慢', steps: ['核对主要输出需要的印记／资源，队友能否供给，装备效果能否由本人触发。', '先修复断掉的一环，再只比较一项已有装备、队友或升级选择。', '在相同关卡与难度观察完成情况、消耗和失误；没有可比条件时，不把结果写成普适排名。'] },
      ],
    },
    invalid: '请输入0至1,000,000之间的整数；每批产出、每批原料和每只上限须至少为1。', calculate: '计算用量', reset: '清空输入', blank: '填入当前数值后计算；未填写的项目不会被当作0。', noScript: '交互计算需要JavaScript；下方算例和操作建议无需JavaScript也可阅读。',
  },
  ja: {
    home: {
      title: '農園の注文・材料計算', intro: '現在の注文とレシピの数値を入力し、不足分を計算してから生産を組みます。計算は材料1種類ずつです。複数の材料は個別に計算してください。',
      labels: ['注文に必要な完成品', '納品に使える所持完成品', '1回の製作でできる数', '1回で使う対象材料', '対象材料の現在数', '残しておきたい対象材料'], results: ['不足する完成品', '必要な製作回数', '材料の必要総数', '追加材料（確保分を含む）', '製作後に余る完成品', '確保目標まで不足する材料'],
      example: '計算例：注文7個、所持2個、1回で2個製作し材料3個を消費。材料10個のうち2個を残すとします。不足5個には3回の製作と材料9個が必要です。使える材料は8個なので1個追加し、完成品は1個余ります。ゲーム内レシピではなく計算の例です。',
      stepsTitle: '計算後の進め方', steps: ['レシピ、施設、注文が利用可能か確認し、製作回数に合わせて各材料を用意します。', '材料不足なら入手元へ。材料が足りているのに止まる場合は担当、食料、倉庫を確認します。', '納品前に残す数を確認します。注文の変更や収穫があれば入力を更新してください。'],
      note: '数量だけを計算し、生育時間、ランダムな生産数、相場は予測しません。入力は保存・送信しません。',
    },
    capture: {
      title: '出発前の捕獲カード予算', intro: '残しておくカードと、今回1体に使う上限を分けます。計算するのは予算を何回分組めるかで、捕獲できる数ではありません。',
      labels: ['現在のカード数', '今回は使わずに残す数', '1体に使うカードの上限'], results: ['今回使える数', '上限まで使える予算の回数', '未配分の残り', '確保目標までの不足'],
      example: '計算例：23枚を所持し、8枚を残し、1体につき最大4枚を割り当てると、使えるのは15枚。予算3回分と未配分3枚です。3体の捕獲保証でも公式推奨枚数でもありません。',
      stepsTitle: '予算を行き先選びに使う', steps: ['対象の前提クエスト、入手元、地域を確認します。週間回数とカード枚数は別の制約です。', '自分で決めた上限に達したら一旦止まり、予算を変えるか判断します。確保分を自動的に使い切らないようにします。', '対象がいない、前提未達、回数不足の場合はその条件を先に解決します。カードを増やしても代わりにはなりません。'],
      note: '1体の上限は自分で設定します。上限前に成功・失敗する場合があります。成功率は計算せず、捕獲を保証しません。入力は保存・送信しません。',
    },
    combat: {
      title: '戦闘の詰まり方から次の行動を選ぶ', intro: '最初に起こる問題を解決してから育成候補を比べます。当サイトの確認順であり、ダメージ順位や実測のクリア保証ではありません。',
      items: [
        { title: 'スキルが発動しない', steps: ['必要な資源、クールダウン、対象、入力条件を読み、入力不成立と発動済みを分けます。', '同じ場面でその条件を確認し、編成と装備は一旦維持します。', '安定して発動できてから命中や火力を確認します。育成素材は発動条件の代わりにはなりません。'] },
        { title: '動作は出るが当たらない', steps: ['対象の位置、距離、ロックオン、効果範囲を先に見ます。編成全体をすぐに替えません。', '立ち位置を変えて同じ対象への命中を見ます。大きな処理落ちがあれば端末の問題を先に調べます。', '命中が安定してから育成を比較します。対象、難度、操作まで変えると、改善を装備だけの効果とは判断できません。'] },
        { title: '攻撃する前に倒れる', steps: ['倒れた原因の攻撃と回避手段を見て、所持キャラの回復、防御、妨害スキルを読みます。', '目前の生存問題を解決する変更を1つ選び、他の編成を保ちます。複数の代役を同時に育てる必要はありません。', '同じ戦闘で安定して生き残れるようになってから火力を補います。死亡を減らすことと数値を伸ばすことは別です。'] },
        { title: '生き残れるが進みが遅い', steps: ['主力が必要とする刻印や資源、味方の供給、装備者自身が効果を発動できるかを確認します。', '途切れている部分を直し、所持装備、味方、強化のうち1つだけを比較します。', '同じ戦闘と難度で成否、消耗、操作ミスを比べます。条件がそろわない結果を一般的な順位にしません。'] },
      ],
    },
    invalid: '0〜1,000,000の整数を入力してください。製作数、必要材料、1体の上限は1以上です。', calculate: '必要数を計算', reset: '入力を消去', blank: '現在の数値を入力してください。空欄は0として計算しません。', noScript: '計算機能にはJavaScriptが必要です。計算例と手順はそのまま読めます。',
  },
  en: {
    home: {
      title: 'Farm order material planner', intro: 'Enter the numbers from your current order and recipe before assigning production. Calculate one ingredient at a time; repeat for each ingredient in a multi-material recipe.',
      labels: ['Finished items required', 'Owned items available for this order', 'Items made per batch', 'This ingredient used per batch', 'Current stock of this ingredient', 'Ingredient stock to keep'], results: ['Finished items missing', 'Batches needed', 'Total ingredient requirement', 'Extra ingredients, including reserve goal', 'Surplus finished items', 'Shortfall against your reserve goal'],
      example: 'Worked example: an order needs 7 items and you have 2. Each batch makes 2 and uses 3 ingredients. You have 10 ingredients and want to keep 2. The 5-item shortfall needs 3 batches and 9 ingredients. Only 8 are available to spend, so collect 1 more; production leaves 1 surplus finished item. These are arithmetic examples, not game recipe values.',
      stepsTitle: 'Turn the result into a production plan', steps: ['Check that the recipe, station and order are available, then prepare each ingredient for the calculated batch count.', 'If ingredients are short, follow their sources first. If stock is sufficient but production stops, check assignments, food and storage.', 'Check your reserve before handing in items. Update the inputs if the order changes or you collect more finished items.'],
      note: 'This calculates quantities only, not growth times, random yields or market prices. Inputs are neither saved nor uploaded.',
    },
    capture: {
      title: 'Set a capture-card budget before leaving', intro: 'Separate cards you want to keep from the maximum you will spend on one target. This counts complete spending budgets, not successful captures.',
      labels: ['Cards currently owned', 'Cards to keep unused this session', 'Maximum cards to spend per target'], results: ['Cards available this session', 'Complete per-target budgets', 'Unallocated cards remaining', 'Shortfall against your reserve goal'],
      example: 'Worked example: with 23 cards, a reserve of 8 and a cap of 4 per target, you can spend 15 cards: 3 complete budgets with 3 unallocated. This does not guarantee 3 captures and is not an official recommended card count.',
      stepsTitle: 'Use the budget to plan your route', steps: ['Check the target’s quest prerequisites, source and region. Weekly opportunities and card stock are separate limits.', 'Pause when an encounter reaches your chosen cap, then decide whether to revise the budget. Do not automatically spend your reserve.', 'If the target is absent, prerequisites are locked or opportunities are exhausted, resolve that condition first; more cards will not substitute for it.'],
      note: 'You choose the cap. Success or failure may happen before it is reached. The tool does not calculate odds or guarantee capture. Inputs are neither saved nor uploaded.',
    },
    combat: {
      title: 'Choose the next step from your combat bottleneck', intro: 'Resolve the earliest obstacle before comparing upgrades. This is our troubleshooting order, not a damage ranking or a claim of tested clears.',
      items: [
        { title: 'The skill never activates', steps: ['Read its resource, cooldown, target and input conditions. Separate an input that did not register from an action that has already started.', 'Check that condition in the same encounter while keeping the current team and equipment.', 'Move on to accuracy and damage only after activation is reliable. Upgrade materials cannot replace an activation requirement.'] },
        { title: 'The animation plays but misses', steps: ['Check target position, distance, lock-on and range before replacing the whole team.', 'Adjust positioning against the same target and watch hit feedback. Resolve major frame drops as a device issue first.', 'Compare upgrades after hits are reliable. A different target, difficulty or execution prevents attributing improvement solely to new gear.'] },
        { title: 'You fall before dealing damage', steps: ['Identify the attack that defeats you and available avoidance, then read your owned units’ recovery, defense or control skills.', 'Choose one change that addresses survival and keep the rest of the team. Avoid building several substitutes simultaneously.', 'Address damage once survival is stable in the same fight. Preventing deaths and raising a stat are different improvements.'] },
        { title: 'You survive but progress is slow', steps: ['Check the main attacker’s mark or resource needs, the team’s supply and whether the wearer actually triggers the equipment effect.', 'Repair the missing link first, then compare one owned equipment, teammate or upgrade choice at a time.', 'Compare completion, resource use and mistakes in the same encounter and difficulty. Results without comparable conditions are not a universal ranking.'] },
      ],
    },
    invalid: 'Use whole numbers from 0 to 1,000,000. Batch yields, ingredients per batch and per-target caps must be at least 1.', calculate: 'Calculate quantities', reset: 'Clear inputs', blank: 'Enter your current values. Empty fields are not treated as zero.', noScript: 'Interactive calculation needs JavaScript. The worked example and next steps remain readable without it.',
  },
} satisfies Record<Locale, unknown>;
