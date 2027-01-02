// 样卷全卷 16 道大/小题（5单选 + 3判断 + 4去重连续编号填空 + 1匹配10分 + 2简答10分 + 1完整三问案例30分 = 16题）
// 每道题支持：1) 题干逐句点译 & 选项原位点译（点哪句出哪句，再点收起）；2) 统一四步秒杀批注（信号词 + 锁定概念公式 + 错项逐个排雷 + 类似题一眼套用）

window.IBC_V2_META = {
  version: '2027.01.02-v4',
  examInfo: {
    duration: '120 分钟',
    format: '全英文闭卷 · 所有答案写在答题纸上（AB卷平行命题）',
    timePlan: '客观题60分(约40分钟) → 简答题10分(约25分钟) → 案例题30分(约45分钟) → 检查(10分钟)'
  }
};

window.IBC_SAMPLE_QUESTIONS = [
  // ==================== 一、Multiple-choice 单选题（样卷5题） ====================
  {
    id: 'sp-mcq-1',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷代表母题 1–5｜正式卷 15题×2分＝30分）',
    unit: 'u2',
    type: 'mcq',
    points: 2,
    tag: 'Unit 2 · 样卷单选第1题',
    stemSegments: [
      {
        en: '1. Which element of the communication process refers to the response or reaction of the receiver?',
        cn: '1. 沟通过程中的哪一个要素，指的是“接收者（receiver）给出的回应或反应”？'
      }
    ],
    options: [
      { key: 'A', en: 'Sender', cn: '发送者（发起沟通、发消息的人）' },
      { key: 'B', en: 'Message', cn: '消息/信息（传递的具体内容本身）' },
      { key: 'C', en: 'Feedback', cn: '反馈（接收者听完后回传的回应或反应）' },
      { key: 'D', en: 'Noise', cn: '噪音（阻碍信息准确传递的一切干扰）' }
    ],
    answer: 'C',
    annotation: {
      signals: [
        { word: 'response or reaction', mean: '回应或反应' },
        { word: 'of the receiver', mean: '来自接收者的' }
      ],
      conceptAndFormula: '锁定【Unit 2 沟通九要素】→ 秒杀公式：看到 response / reaction of the receiver（收信人给回来的反应）＝ 1秒直接选 Feedback（反馈）！',
      whyWrong: [
        '✅ C. Feedback（对）：接收者收到信息后给发送者的点头、回话或表情反应，正是反馈（使单向变双向沟通）。',
        '❌ A. Sender（错）：Sender 是最开始发消息的人，不是接收者的回应动作。',
        '❌ B. Message（错）：Message 是传递的那段话/内容本身，不特指接收者的反应。',
        '❌ D. Noise（错）：Noise 是杂音、走神或词义误解等“干扰阻碍”，不是正常回应。'
      ],
      applySimilar: '同类题一眼套用：① 问“沟通发生的时间、地点、背景情境（setting / situation / time and place）”→ 秒选 Context（语境）；② 问“发送者把想法转化成词或手势发出去”→ 秒选 Encoding（编码）；③ 问“接收者把收到的词还原读懂”→ 秒选 Decoding（解码）！'
    },
    quickCheck: {
      stem: '【同类10秒快测】Which element refers to the setting, time, and situation within which communication takes place?',
      options: [
        { key: 'A', text: 'Channel' },
        { key: 'B', text: 'Context' },
        { key: 'C', text: 'Feedback' },
        { key: 'D', text: 'Noise' }
      ],
      answer: 'B',
      explain: '看到 setting / situation（背景场景时间地点）→ 直接套公式选 B. Context！'
    }
  },
  {
    id: 'sp-mcq-2',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷代表母题 1–5｜正式卷 15题×2分＝30分）',
    unit: 'u1',
    type: 'mcq',
    points: 2,
    tag: 'Unit 1 · 样卷单选第2题',
    stemSegments: [
      {
        en: '2. Li Na grew up in China but moved to Canada for university.',
        cn: '2. 李娜在中国长大，后来搬到加拿大读大学。'
      },
      {
        en: 'She now feels equally comfortable in both Chinese and Canadian social settings and can switch between cultural frameworks appropriately.',
        cn: '她现在在中国和加拿大的社交场合中都感到同样自在，并能恰当地在两种文化框架之间切换。'
      },
      {
        en: 'Which stage of cultural identity does this best represent?',
        cn: '这最能代表“文化身份（cultural identity）”形成过程中的哪一个阶段？'
      }
    ],
    options: [
      { key: 'A', en: 'Unexamined Cultural Identity', cn: '未审视阶段（对自身文化毫无概念、不在乎）' },
      { key: 'B', en: 'Cultural Identity Search', cn: '文化身份探索阶段（困惑追问“我是谁”、主动探寻）' },
      { key: 'C', en: 'Cultural Identity Achievement', cn: '文化身份达成阶段（清晰自信接纳自我，跨文化自如切换）' },
      { key: 'D', en: 'Cultural Identity Resistance', cn: '文化身份抗拒阶段（教材根本不存在这个编造项！）' }
    ],
    answer: 'C',
    annotation: {
      signals: [
        { word: 'equally comfortable / switch appropriately', mean: '高度自信自在、切换自如' },
        { word: 'stage of cultural identity', mean: '问的是 Unit 1 文化身份三阶段' }
      ],
      conceptAndFormula: '锁定【Unit 1 文化身份形成三阶段】→ 秒杀公式：不在乎("don\'t care")＝Unexamined；困惑寻找("Who am I?")＝Search；清晰自信自如("proud / comfortable")＝Achievement！',
      whyWrong: [
        '✅ C. Cultural Identity Achievement（对）：李娜已经走完迷茫期，清晰接纳并能自如驾驭自身文化身份，属于最高第3阶段“达成阶段”。',
        '❌ A. Unexamined（错）：第1阶段是把文化当空气、从不思考（taken for granted），与李娜成熟切换相反。',
        '❌ B. Search（错）：第2阶段还处在困惑发问（confused / exploring）的过程中，尚未达到游刃有余。',
        '❌ D. Resistance（错）：纯属出题老师凑数的假名词，教材文化身份只有前3个阶段，直接排除！'
      ],
      applySimilar: '同类题一眼套用：先看题干最后问的是 `cultural identity`（选 Unexamined / Search / Achievement）还是 `U-curve adaptation`（若选项给的是 Honeymoon / Crisis / Adjustment / Biculturalism，同样“两边自如”就选第4阶段 Biculturalism）！'
    },
    quickCheck: {
      stem: '【同类10秒快测】If someone says "I never think about my cultural heritage; I\'m just not interested," which stage of cultural identity is this?',
      options: [
        { key: 'A', text: 'Unexamined Cultural Identity' },
        { key: 'B', text: 'Cultural Identity Search' },
        { key: 'C', text: 'Cultural Identity Achievement' },
        { key: 'D', text: 'Cultural Identity Resistance' }
      ],
      answer: 'A',
      explain: '看到 never think about / not interested（毫不关心未审视）→ 直接选第1阶段 A. Unexamined！'
    }
  },
  {
    id: 'sp-mcq-3',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷代表母题 1–5｜正式卷 15题×2分＝30分）',
    unit: 'u2',
    type: 'mcq',
    points: 2,
    tag: 'Unit 2 · 样卷单选第3题',
    stemSegments: [
      {
        en: '3. Intercultural business negotiation success depends mostly on which of the following aspects?',
        cn: '3. 跨文化商务谈判的成功，最主要取决于下列哪一个方面？'
      }
    ],
    options: [
      { key: 'A', en: 'Winning at all costs', cn: '不惜一切代价赢过对方（零和博弈极端心态）' },
      { key: 'B', en: 'Building trust and understanding cultural expectations', cn: '建立信任并理解对方的文化期望' },
      { key: 'C', en: 'Language proficiency only', cn: '仅仅只靠外语流利程度（含绝对词 only）' },
      { key: 'D', en: 'Avoiding emotional expression', cn: '完全回避一切情感表达' }
    ],
    answer: 'B',
    annotation: {
      signals: [
        { word: 'Intercultural business ... success', mean: '跨文化商务合作成功关键' },
        { word: 'at all costs / only', mean: 'A和C自带极端绝对化毒词' }
      ],
      conceptAndFormula: '锁定【Unit 2 跨文化商务沟通技能】→ 秒杀公式：踢掉带 only（只靠…）、at all costs（不择手段）的极端项；正面选含 trust + understanding culture 的双赢项！',
      whyWrong: [
        '✅ B（对）：跨文化商务合作的核心正是花时间学习理解对方文化期望、建立互信（契合 Unit 2 四大沟通技能）。',
        '❌ A（错）：`at all costs`（不择手段压倒对方）会彻底激化跨文化冲突、毁掉长期合作关系。',
        '❌ C（错）：带绝对词 `only`！外语再流利，如果不懂对方的权力距离、时间观和禁忌，照样谈崩。',
        '❌ D（错）：在拉美、日本等重视情感与关系的文化中，适度真诚的情感共鸣恰恰有助于建立信任。'
      ],
      applySimilar: '同类题一眼套用：遇到反向问法 `"Which is NOT a tip for effective intercultural business communication?"`（Quiz 1第9题），一眼找带 `only` 的自私项 `"Focusing on personal interests only"`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】Which of the following is NOT one of the skills for effective intercultural business communication?',
      options: [
        { key: 'A', text: 'Taking the time to learn about other cultures' },
        { key: 'B', text: 'Focusing on personal interests only' },
        { key: 'C', text: 'Seeking local assistance' },
        { key: 'D', text: 'Incorporating what we have learned' }
      ],
      answer: 'B',
      explain: '看到反向词 NOT + 选项里的 personal interests only（只顾个人私利），1秒选 B！'
    }
  },
  {
    id: 'sp-mcq-4',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷代表母题 1–5｜正式卷 15题×2分＝30分）',
    unit: 'u8',
    type: 'mcq',
    points: 2,
    tag: 'Unit 8 · 样卷单选第4题',
    stemSegments: [
      {
        en: '4. A company uses different advertising slogans in different countries to resonate with local values. This is an example of:',
        cn: '4. 一家公司在不同国家使用不同的广告口号，以引起当地价值观的共鸣。这是什么的例子？'
      }
    ],
    options: [
      { key: 'A', en: 'Standardization strategy', cn: '标准化策略（全球所有国家用同一套产品与广告）' },
      { key: 'B', en: 'Cost-saving strategy', cn: '节约成本策略（这是标准化的附带好处，不是策略名）' },
      { key: 'C', en: 'Localization strategy', cn: '本土化/本地化策略（因地制宜按当地文化改广告产品）' },
      { key: 'D', en: 'Centralized strategy', cn: '集权化策略（管理学术语干扰项）' }
    ],
    answer: 'C',
    annotation: {
      signals: [
        { word: 'different advertising slogans in different countries', mean: '不同国家用不同广告口号' },
        { word: 'local values', mean: '贴合本地价值观（直接对上 Local-ization！）' }
      ],
      conceptAndFormula: '锁定【Unit 8 标准化 vs 本土化】→ 秒杀公式：different + local values（入乡随俗改广告/配方）＝ Localization；same / uniform worldwide（全球统一省成本）＝ Standardization！',
      whyWrong: [
        '✅ C. Localization strategy（对）：根据各国文化差异（Hofstede维度）定制当地口号，如索尼在泰国把西方母亲广告换成泰国本地母亲形象大获成功。',
        '❌ A. Standardization strategy（错）：标准化是全球50国播一模一样的同一条广告（基于文化普遍性），与 `different slogans` 完全相反。',
        '❌ B. Cost-saving strategy（错）：入乡随俗拍多套不同广告反而更费钱（成本高是本土化的缺点），省钱是标准化的优势！',
        '❌ D. Centralized strategy（错）：不属于 Unit 8 跨文化营销的两大核心策略分类。'
      ],
      applySimilar: '同类题一眼套用：看到“麦当劳在印度卖素食汉堡、索尼在泰国换本地母亲形象”→ 全选 Localization；看到“全球统一配方节省成本、沃尔玛在德国照搬美国模式水土不服”→ 全选 Standardization！'
    },
    quickCheck: {
      stem: '【同类10秒快测】Using the exact same advertisement and product formula across all global markets to achieve significant cost savings is called:',
      options: [
        { key: 'A', text: 'Standardization strategy' },
        { key: 'B', text: 'Localization strategy' },
        { key: 'C', text: 'Polychronic strategy' },
        { key: 'D', text: 'Self-effacement strategy' }
      ],
      answer: 'A',
      explain: '看到 exact same across all global markets + cost savings（全球统一同一套省钱）→ 选 A. Standardization！'
    }
  },
  {
    id: 'sp-mcq-5',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷代表母题 1–5｜正式卷 15题×2分＝30分）',
    unit: 'u6',
    type: 'mcq',
    points: 2,
    tag: 'Unit 6 · 样卷单选第5题',
    stemSegments: [
      {
        en: '5. Chronemics is the study of how cultures perceive and use:',
        cn: '5. Chronemics（时间学）研究的是不同文化如何看待和使用：'
      }
    ],
    options: [
      { key: 'A', en: 'Personal space', cn: '个人空间（这是空间学 Proxemics 研究的对象！）' },
      { key: 'B', en: 'Time', cn: '时间（如单时制 M-time 与多时制 P-time）' },
      { key: 'C', en: 'Body language', cn: '肢体语言（姿势 Posture、手势 Gestures、面部表情）' },
      { key: 'D', en: 'Voice tones', cn: '嗓音语调（这是副语言 Paralanguage 研究的对象！）' }
    ],
    answer: 'B',
    annotation: {
      signals: [
        { word: 'Chronemics', mean: '词根 Chron- ＝ 时间（单时制 Mono-chronic 的后半截就是它！）' }
      ],
      conceptAndFormula: '锁定【Unit 6 非言语三大专有名词词根】→ 秒杀公式：Chronemics ＝ Time（时间）；Proxemics ＝ Space（空间）；Paralanguage ＝ Voice（语速/音量/重音语调）！',
      whyWrong: [
        '✅ B. Time（对）：`Chron-` 源自希腊语“时间”，研究单维度时间（Monochronic）与多维度时间（Polychronic）。',
        '❌ A. Personal space（错）：研究空间与人际距离四区的是 **Proxemics**（词根 `prox-` 意为接近/距离，如 proximity）。',
        '❌ C. Body language（错）：肢体语言研究姿势、手势与表情，不叫 Chronemics。',
        '❌ D. Voice tones（错）：语调、音量、语速等嗓音特征属于 **Paralanguage**（副语言）。'
      ],
      applySimilar: '同类题一眼套用：① B卷若把句首换成 `Proxemics is the study of...` → 秒选 `Space / Personal space`；② 判断题若考 `"Chronemics studies how people use space"`（Quiz 2第8题）→ 偷换概念秒判 `F`；③ 判断题考 `"Proxemics and Chronemics both belong to nonverbal communication"` → 秒判 `T`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】Proxemics is the study of how cultures perceive and use:',
      options: [
        { key: 'A', text: 'Time and schedules' },
        { key: 'B', text: 'Space and interpersonal distance' },
        { key: 'C', text: 'Idioms and proverbs' },
        { key: 'D', text: 'Voice volume and speech rate' }
      ],
      answer: 'B',
      explain: 'Prox-(接近/距离) → Proxemics 对应 B. Space and interpersonal distance（空间与距离）！'
    }
  },

  // ==================== 二、True or False 判断题（样卷3题 · 纠偏照片手写全错笔迹！） ====================
  {
    id: 'sp-tf-1',
    group: 'sample',
    sectionTitle: '二、True or False 判断题（🚨照片手写3题全错已纠偏！对填 T / 错填 F｜正式卷 5题×2分＝10分）',
    unit: 'u1',
    type: 'tf',
    points: 2,
    tag: 'Unit 1 · 🚨样卷判断第1题（照片手写T是错的！）',
    stemSegments: [
      {
        en: '1. Culture is static and does not change over time.',
        cn: '1. 文化是静止不变的（static），不会随着时间推移而改变。'
      }
    ],
    answer: 'F',
    handwrittenWarning: '🚨 救命纠错：样卷照片上别人用铅笔手写填了 T（大错特错！）—— 千万别照背照片笔迹，标准答案是 F！',
    annotation: {
      signals: [
        { word: 'static', mean: '静止的、固定不变的（dynamic 的反义词！）' },
        { word: 'does not change over time', mean: '不随时间改变' }
      ],
      conceptAndFormula: '锁定【Unit 1 文化的两大核心特征】→ 秒杀公式：文化一靠后天学（Learned ≠ born with），二一直在动态变（Dynamic ≠ static）→ 凡说 static / born with 一律秒判 F！',
      whyWrong: [
        '✅ 标准答案 F（该句错误）：两班复习PPT都明确写着 `Cultures are dynamic, constantly changing over time`（受技术发明、灾难、文化接触、环境因素四大推力影响不断变化）。',
        '❌ 为什么照片手写 T 是错的：做卷子的同学没认出单词 `static`（静止的），误以为是在夸文化稳定就瞎填了 T，直接白丢2分！',
        '⚠️ 答题卡书写提醒：考卷规定 `right fill in \'T\', wrong fill in \'F\'`，答题纸上必须写大写字母 `F`，绝不能画 `×`！'
      ],
      applySimilar: '同类题一眼套用：看到 `"We are born with culture"`（天生自带文化）→ 判 `F`；看到 `"New inventions in communication and transportation result in cultural change"` → 判 `T`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】判断对错（T/F）：We are born with culture.',
      answer: 'F',
      explain: '文化不是与生俱来的（not born with / not innate），而是后天通过谚语、故事、艺术等习得的（learned），判 F！'
    }
  },
  {
    id: 'sp-tf-2',
    group: 'sample',
    sectionTitle: '二、True or False 判断题（🚨照片手写3题全错已纠偏！对填 T / 错填 F｜正式卷 5题×2分＝10分）',
    unit: 'u4',
    type: 'tf',
    points: 2,
    tag: 'Unit 4 · 🚨样卷判断第2题（照片手写F是错的！）',
    stemSegments: [
      {
        en: '2. Culture shock commonly takes forms such as language shock, role shock, transition shock and culture fatigue.',
        cn: '2. 文化冲击通常表现为语言冲击、角色冲击、转换（过渡）冲击和文化疲劳等形式。'
      }
    ],
    answer: 'T',
    handwrittenWarning: '🚨 救命纠错：样卷照片上别人手写填了 F（又写反了！）—— 别班PPT第14页和本班PPT第32页原话就是这四种形式！标准答案是 T！',
    annotation: {
      signals: [
        { word: 'such as', mean: '例如（举例列举常见形式，无需把全部7种列满也完全正确）' },
        { word: 'language shock, role shock, transition shock, culture fatigue', mean: '两班PPT完全一致的四大文化冲击核心形式！' }
      ],
      conceptAndFormula: '锁定【Unit 4 文化冲击的形式】→ 秒杀公式：看到 language shock(语言) / role shock(角色) / transition shock(转换过渡) / culture fatigue(文化疲劳) 归入 culture shock forms ＝ 100% 原装真命题（T）！',
      whyWrong: [
        '✅ 标准答案 T（该句正确）：别班王老师PPT第14页大标题就叫《文化冲击的四种形式》并一字不差列出这4个词；本班PPT第32页7形式圆环图也包含这4个词。',
        '❌ 为什么照片手写 F 是错的：手写者误以为文化冲击有7种形式、只写4种算不全，却忽略了 `commonly takes forms such as...`（常见形式包括例如……）是完全严谨正确的举例句！',
        '💎 考场白捡分彩蛋：本卷后面第V大题简答第2题问 `forms of culture shock`，考场上直接翻回这题把这4个英文词原封不动抄过去就能拿满形式分！'
      ],
      applySimilar: '同类题一眼套用：① `"Language shock occurs when a sojourner is unfamiliar with the host language"` → 判 `T`；② `"When people return home after living abroad, they will never experience any culture shock"` → 看见 `never` 警报，回国会有 W 曲线逆向文化冲击，判 `F`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】判断对错（T/F）：When people return home after an extended stay in a foreign culture, they will never experience any culture shock.',
      answer: 'F',
      explain: '看到 never 警报！回国后还会经历一次“逆向/返乡文化冲击”（扩展为 W 曲线），判 F！'
    }
  },
  {
    id: 'sp-tf-3',
    group: 'sample',
    sectionTitle: '二、True or False 判断题（🚨照片手写3题全错已纠偏！对填 T / 错填 F｜正式卷 5题×2分＝10分）',
    unit: 'u3',
    type: 'tf',
    points: 2,
    tag: 'Unit 3 · 🚨样卷判断第3题（照片手写T是错的！Quiz 1原题）',
    stemSegments: [
      {
        en: '3. High-context culture attaches great importance to verbal information.',
        cn: '3. 高语境文化非常重视字面言语信息（verbal information）。'
      }
    ],
    answer: 'F',
    handwrittenWarning: '🚨 救命纠错：样卷照片手写填了 T（3道判断连错3道！）—— 本题与你们班 Quiz 1 判断第5题一字不差，老师官方标答就是 F！',
    annotation: {
      signals: [
        { word: 'High-context culture', mean: '高语境文化（中日韩：话留半句靠语境默契）' },
        { word: 'verbal information', mean: '字面言语信息（⚠️注意词头没有 non-！）' }
      ],
      conceptAndFormula: '锁定【Unit 3 高低语境核心反差】→ 秒杀公式：High-context 重【context 语境 & nonverbal 非言语】；Low-context 才重【verbal / words 字面言语】→ 高配 verbal 必判 F！',
      whyWrong: [
        '✅ 标准答案 F（该句错误）：高语境文化“大量信息不靠嘴说而靠心领神会（much information is not spoken）”，高度依赖语境、关系和表情沉默等非言语；低语境（Low-context）才高度重视明确的 verbal information。',
        '❌ 为什么照片手写 T 是错的：手写者眼花把 `verbal`（言语字面）当成了 `nonverbal`（非言语），掉进了老师最经典的“双胞胎换头术”陷阱！'
      ],
      applySimilar: '同类题一眼套用：做判断题遇到 `verbal`，第一件事用笔尖指着词头看有没有 `non-`！高语境配 `nonverbal` 才是 `T`，配 `verbal` 必是 `F`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】判断对错（T/F）：In low-context cultures, most information is explicitly stated in verbal words.',
      answer: 'T',
      explain: '低语境（low-context）靠明确的字面语言（verbal words）传递绝大部分信息，头尾原装匹配，判 T！'
    }
  },

  // ==================== 三、Fill-in-the-Blank 填空题（样卷去重连续编号 1–4） ====================
  // 注：样卷原纸第2、3题排版误把同一句印了两遍，此处已去重合并并顺延为 1–4 连续编号，原第3空空出的席位已在Unit 3 AB卷防漏题补入同页PPT必考题 Uncertainty avoidance！
  {
    id: 'sp-fill-1',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷原题去重连续编号 1–4｜正式卷 5空×2分＝10分）',
    unit: 'u5',
    type: 'fill',
    points: 2,
    tag: 'Unit 5 · 样卷填空第1题（＝本班PPT P50原题）',
    stemSegments: [
      {
        en: '1. The ________ verbal style emphasizes humbling oneself through modest talk and self-deprecation.',
        cn: '1. ________ 言语风格强调通过谦虚的话语和自嘲自贬来放低自己。'
      }
    ],
    answer: 'self-effacement',
    acceptedAnswers: ['self-effacement', 'self effacement'],
    annotation: {
      signals: [
        { word: 'humbling oneself', mean: '谦卑地放低自己' },
        { word: 'modest talk and self-deprecation', mean: '谦虚言辞与自贬自谦' }
      ],
      conceptAndFormula: '锁定【Unit 5 言语沟通四风格】→ 秒杀公式：看到 humbling oneself + modest talk（谦虚低调）＝ 必填 self-effacement！拼写口诀：self + ef + face(脸) + ment（把脸面锋芒藏起来）！',
      whyWrong: [
        '✅ 标准答案 `self-effacement`：本班复习PPT第50页第4题官方红字标答原词（中间有连字符 `-`，且 `efface` 有两个 `f`）。',
        '❌ 易混错填1 `self-enhancement`：写反了！`enhancement`（提升拔高）对应的是 `boasting about one’s accomplishments`（自夸晒个人业绩）。',
        '❌ 易混错填2 `indirect`：`indirect` 管的是“意图说得直不直白”，而管“夸自己还是谦虚自贬”的专属术语是 `self-effacement`！',
        '❌ 拼写踩坑 `self-efacement`：少写了一个 `f`！记住 `ef` + `face`（脸）合在一起天生就是双 `f`！'
      ],
      applySimilar: '同类题一眼套用：B卷若改成反义句 `"emphasizes boasting about one’s accomplishments and abilities"` → 把 `efface` 换成 `enhance`，填 `self-enhancement`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】填空：The ________ verbal style emphasizes boasting about one\'s personal accomplishments and abilities.',
      answer: 'self-enhancement',
      acceptedAnswers: ['self-enhancement', 'self enhancement'],
      explain: '看到 boasting accomplishments（自夸展示个人成就）→ 填反义搭档 self-enhancement！'
    }
  },
  {
    id: 'sp-fill-2',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷原题去重连续编号 1–4｜正式卷 5空×2分＝10分）',
    unit: 'u3',
    type: 'fill',
    points: 2,
    tag: 'Unit 3 · 样卷填空第2题（＝本班PPT P48第1题｜注：原纸第2、3空印重此句已去重）',
    stemSegments: [
      {
        en: '2. American employees frequently changing jobs for "personal career growth" reflects __________ values.',
        cn: '2. 美国员工为了“个人职业成长”而频繁跳槽换工作，体现了 __________ 价值观。（注：样卷原纸第2、3题排版误印重同一句，已去重顺延编号）'
      }
    ],
    answer: 'individualism',
    acceptedAnswers: ['individualism', 'individualistic'],
    annotation: {
      signals: [
        { word: 'American employees / frequently changing jobs', mean: '美国员工频繁换雇主（对单一群体忠诚度弱）' },
        { word: '"personal career growth"', mean: '个人职业成长优先于公司集体' }
      ],
      conceptAndFormula: '锁定【Unit 3 Hofstede 个体主义 vs 集体主义】→ 秒杀公式：changing jobs（跳槽）+ personal growth/goals（个人优先）＝ 按本班PPT P48红字标答填 individualism！',
      whyWrong: [
        '✅ 标准答案 `individualism`：本班复习PPT第48页第1题与 Quiz 1 填空第2题双料官方红字/黄底标准答案（填 `individualistic` 语法亦通，考场写 `individualism` 100%对齐标答口径）。',
        '❌ 易混错填1 `collectivism`：集体主义（collectivism）强调依靠组织照顾并以忠诚（loyalty）回报，不会以频繁跳槽求个人成长为特征。',
        '❌ 易混错填2 `masculinity`：虽然美国也有竞争性，但“离开旧雇主换新雇主追求个人目标（leaving one employer for another）”是 PPT P24 `Individualism` 页的钦定原版例子！',
        '❌ 拼写踩坑 `indivisualism`：中间是 `in-di-vi-du-al-ism`（`d-u-a-l`），千万别写成 `s`！'
      ],
      applySimilar: '同类题一眼套用：若改成“员工依赖家族或组织照顾，并认为自己欠群体一份忠诚（owe loyalty to the group）”→ 秒填 `collectivism`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】填空：A social framework that gives a group priority over each individual in exchange for loyalty reflects __________ values.',
      answer: 'collectivism',
      acceptedAnswers: ['collectivism', 'collectivistic'],
      explain: '看到 group priority over individual + loyalty（群体优先+忠诚）→ 填 collectivism！'
    }
  },
  {
    id: 'sp-fill-3',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷原题去重连续编号 1–4｜正式卷 5空×2分＝10分）',
    unit: 'u6',
    type: 'fill',
    points: 2,
    tag: 'Unit 6 · 样卷填空第3题（原纸印在第4空＝本班PPT P48第2题）',
    stemSegments: [
      {
        en: '3. In business communication, eye contact, posture, and gestures belong to ______ communication.',
        cn: '3. 在商务沟通中，眼神接触、身体姿势和手势都属于 ______ 沟通。'
      }
    ],
    answer: 'non-verbal',
    acceptedAnswers: ['non-verbal', 'nonverbal'],
    annotation: {
      signals: [
        { word: 'eye contact, posture, and gestures', mean: '眼神、姿势、手势（全是不使用语言文字的行为）' },
        { word: '______ communication', mean: '横线后紧跟名词 communication' }
      ],
      conceptAndFormula: '锁定【Unit 6 非言语沟通定义】→ 秒杀公式：看到眼神/姿势/手势/表情/时间/空间 + ______ communication ＝ 秒填 non-verbal（或 nonverbal）！',
      whyWrong: [
        '✅ 标准答案 `non-verbal`（或 `nonverbal`）：本班复习PPT第48页第2题红字标准答案写作 `non-verbal`（教材标题写作 `nonverbal`，两种写法均正确）。',
        '❌ 头号冤死错填 `body`：很多同学看到姿势手势顺手填了 `body`——看清横线后面印的是 `communication` 不是 `language`！英语只有 `body language`，搭配 `communication` 必须填 `non-verbal`！',
        '❌ 粗心错填 `verbal`：漏写了否定前缀 `non-`，意思直接180度写反成言语沟通，0分！'
      ],
      applySimilar: '同类题一眼套用：只要空后是 `communication` 且前面列举的是动作/表情/声音/时空，一律填 `non-verbal`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】填空：According to Edward T. Hall, there are two ways of understanding time: monochronic time and __________ time.',
      answer: 'polychronic',
      acceptedAnswers: ['polychronic'],
      explain: '直接借前面 monochronic 的尾巴 -chronic，把词头 mono-(单) 换成 poly-(多) → polychronic！'
    }
  },
  {
    id: 'sp-fill-4',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷原题去重连续编号 1–4｜正式卷 5空×2分＝10分）',
    unit: 'u5',
    type: 'fill',
    points: 2,
    tag: 'Unit 5 · 样卷填空第4题（原纸印在第5空）',
    stemSegments: [
      {
        en: '4. The _______ verbal style is characterized by clear, explicit, and unambiguous statements.',
        cn: '4. _______ 言语风格的特点是清晰、明确且毫不含糊的表达。'
      }
    ],
    answer: 'direct',
    acceptedAnswers: ['direct'],
    annotation: {
      signals: [
        { word: 'clear, explicit, and unambiguous', mean: '清晰、直白、不绕弯子揭示真实意图' },
        { word: '_______ verbal style', mean: '横线后有 verbal style（限定了是 Unit 5 的言语风格！）' }
      ],
      conceptAndFormula: '锁定【Unit 5 直接风格 vs 间接风格】→ 秒杀公式：看到 clear / explicit / reveal intentions + verbal style ＝ 秒填 direct！（反义：看到 hints / implicit / hide intentions + verbal style ＝ 填 indirect！）',
      whyWrong: [
        '✅ 标准答案 `direct`：Unit 5 Part A 明确把言语风格分为 `Direct style and indirect style`，直白清晰表达意图即为 `direct`。',
        '❌ 易混错填1 `low-context`：虽然低语境的人爱用直接风格，但低语境搭配的是 `low-context culture`，而搭配 `______ verbal style`（言语风格）的教材专有名词必须是 `direct`！',
        '❌ 易混错填2 `explicit`：题干后面已经印了 `explicit`，不能用题干自己的形容词重复填空。'
      ],
      applySimilar: '同类题一眼套用：认准空后名词！空后是 `verbal style` 就在【`direct` / `indirect` / `self-enhancement` / `self-effacement`】这四大金刚里四选一，绝不会跑偏！'
    },
    quickCheck: {
      stem: '【同类10秒快测】填空：The _______ verbal style hides the speaker\'s true intentions in hints and coded messages to save face.',
      answer: 'indirect',
      acceptedAnswers: ['indirect'],
      explain: '空后是 verbal style + 把意图藏在暗示里保全面子 → 四大金刚里选 indirect！'
    }
  },

  // ==================== 四、Noun Matching 匹配题（样卷10分原题） ====================
  {
    id: 'sp-match-1',
    group: 'sample',
    sectionTitle: '四、Noun Matching 名词匹配题（样卷 10分原题 ＝ 本班PPT P53 一字不差！）',
    unit: 'u3',
    type: 'match',
    points: 10,
    tag: 'Unit 3 · 🔥样卷匹配10分原题',
    stemSegments: [
      {
        en: 'Fill in the two boxes with the serial numbers of the following words and phrases according to the characteristics of Masculinity and Femininity cultures (1 point per number, 10 points in total).',
        cn: '根据男性化（刚性）文化与女性化（柔性）文化的特征，将下列10个词或短语的序号填入两个方框中（每号1分，共10分）。'
      }
    ],
    boxes: [
      { id: 'mas', title: 'Masculinity（男性化/刚性）' },
      { id: 'fem', title: 'Femininity（女性化/柔性）' }
    ],
    items: [
      { num: 1, en: 'Achievement', cn: '成就导向（拼业绩争成功）', answer: 'mas' },
      { num: 2, en: 'Caring for others', cn: '关爱他人与弱者', answer: 'fem' },
      { num: 3, en: 'distinctive roles', cn: '鲜明区分的性别角色（男主外拼事业、女主内顾家）', answer: 'mas' },
      { num: 4, en: 'Quality of relationships', cn: '注重人际关系质量', answer: 'fem' },
      { num: 5, en: 'Material success', cn: '物质与金钱上的成功', answer: 'mas' },
      { num: 6, en: 'Cooperation', cn: '合作协商', answer: 'fem' },
      { num: 7, en: 'Work–life balance', cn: '工作与生活平衡', answer: 'fem' },
      { num: 8, en: 'Competition', cn: '激烈竞争', answer: 'mas' },
      { num: 9, en: 'Modesty', cn: '谦逊低调不张扬', answer: 'fem' },
      { num: 10, en: 'High performance orientation', cn: '高绩效导向', answer: 'mas' }
    ],
    annotation: {
      signals: [
        { word: 'Masculinity vs. Femininity', mean: '刚性争胜文化(live to work) vs 柔性关怀文化(work to live)' },
        { word: 'distinctive roles / Modesty', mean: '最容易犹豫判错的(3)号和(9)号词' }
      ],
      conceptAndFormula: '锁定【Unit 3 Hofstede 第4维度】→ 秒杀口诀：“成(1)角(3)钱(5)竞(8)绩(10)归刚（Masculinity）；爱(2)关(4)合(6)平(7)谦(9)归柔（Femininity）”！',
      whyWrong: [
        '✅ 标准答案：Masculinity 填 `1, 3, 5, 8, 10`；Femininity 填 `2, 4, 6, 7, 9`（与本班PPT P53红字标答100%一致）。',
        '❌ 最易放错1 `(3) distinctive roles`：很多小白以为“特色角色”很温柔误放右边——错！`distinctive gender roles` 指男女社会分工界限森严（大男子主义分男活女活），是典型的 `Masculinity`！男女角色平等重叠（overlapping roles）才归 `Femininity`！',
        '❌ 最易放错2 `(9) Modesty`：刚性文化讲自我拔高炫耀（ego enhancement），柔性文化才讲低调谦和（modesty → `Femininity`）！',
        '⚠️ 考场防坑：千万别死背数字奇偶顺序！万一正式卷老师把 (7) 和 (8) 的序号对调一下，死背数字就惨了，一定要认准英文词义归类！'
      ],
      applySimilar: '同类题一眼套用：A/B平行卷匹配题就两大王牌——如果没抽到这道【刚柔5对5】，90%概率就抽到【第2步：Unit 3 里的 高低语境10词匹配（6高 vs 4低）】！两道都练熟，这10分稳拿满分！'
    },
    quickCheck: {
      stem: '【同类10秒快测】若匹配题加入 "live in order to work" 和 "work in order to live"，该如何归类？',
      options: [
        { key: 'A', text: 'live in order to work → Masculinity；work in order to live → Femininity' },
        { key: 'B', text: 'live in order to work → Femininity；work in order to live → Masculinity' }
      ],
      answer: 'A',
      explain: '盯死最后一个词：落脚在 to work（工作至上）归 Masculinity；落脚在 to live（生活至上）归 Femininity！'
    }
  },

  // ==================== 五、Theoretical Interpretation 理论简答题（样卷2题×5分＝10分） ====================
  {
    id: 'sp-theory-1',
    group: 'sample',
    sectionTitle: '五、Theoretical Interpretation 理论简答题（样卷 2小题×5分＝10分）',
    unit: 'u3',
    type: 'theory',
    points: 5,
    tag: 'Unit 3 · 🔥样卷简答第1题 (5分)',
    stemSegments: [
      {
        en: '1. Compare and contrast Hall’s high-context and low-context communication styles, including their definition, characteristics and representative countries. (5 points)',
        cn: '1. 比较并对比霍尔（Hall）的高语境与低语境沟通风格，需包含它们的定义、各自特征以及代表国家。（5分）'
      }
    ],
    rubricPoints: [
      { id: 'r1', label: '① 定义 Definition (1分)', keywords: 'Edward T. Hall / context vs. explicit words', text: '点出 Hall：沟通意义主要依赖背景语境（context）还是明确文字（explicit words）' },
      { id: 'r2', label: '② 高语境特征 High-context (1.5分)', keywords: 'unspoken / listener reads between the lines / nonverbal, silence / avoid direct conflict', text: '信息内化于语境关系、听者读弦外之音、重非言语与沉默、委婉避冲突' },
      { id: 'r3', label: '③ 低语境特征 Low-context (1.5分)', keywords: 'clearly stated in words / speaker makes message clear / explicit rules / address conflict directly', text: '信息用文字明说、说者负责讲清、重明文规则、直接处理冲突' },
      { id: 'r4', label: '④ 代表国家 Countries (1分)', keywords: 'China, Japan, Korea / Germany, the U.S., Switzerland', text: '高语境代表：China, Japan（或Korea/Brazil）；低语境代表：Germany, the U.S.（或Switzerland/Canada）' }
    ],
    modelAnswerEn: '1. Definition: Proposed by Edward T. Hall, high-context and low-context styles describe whether communication meaning relies mainly on surrounding context or on explicit words.\n2. High-context characteristics: Most information lies in context and relationships; the listener must read between the lines, nonverbal cues (like silence) carry much meaning, and people avoid saying "no" or direct conflict.\n3. Low-context characteristics: Information is clearly stated in words; the speaker is responsible for making messages clear, explicit written rules are valued, and conflicts are addressed directly.\n4. Representative countries: China, Japan, and Brazil are high-context, whereas Germany and the United States are low-context.',
    modelAnswerCn: '1. 定义：由爱德华·霍尔提出，描述沟通意义主要依赖周围背景语境还是明确的语言文字。\n2. 高语境特征：大部分信息藏在语境与人际关系中，由听话人负责领会弦外之音，沉默等非言语含义丰富，人们避免直说“No”与正面冲突。\n3. 低语境特征：信息靠文字明确表达，由说话人负责把话讲清楚，重视明文规则并直接面对解决冲突。\n4. 代表国家：中国、日本、巴西属高语境；德国、美国属低语境。',
    annotation: {
      signals: [
        { word: 'Compare and contrast', mean: '既写相同主题定义，又正反对比差异' },
        { word: 'definition, characteristics and representative countries', mean: '题干明牌点出的 3 大必答采分块！' }
      ],
      conceptAndFormula: '锁定【Unit 3 高低语境理论（本班PPT P54母题#3）】→ 满分公式：严格按题干点名的 `Definition(1分) → High特征(1.5分) → Low特征(1.5分) → Countries(1分)` 分4行写，4句短英文稳拿5分！',
      whyWrong: [
        '❌ 常见失分写法1（漏写代表国家或定义）：很多同学只顾背中间的特征对比，忘了最后补一句 `China/Japan vs. Germany/the U.S.`，白丢1分举例分！',
        '❌ 常见失分写法2（沟通责任写反）：把高语境写成 speaker 负责、低语境写成 listener 负责——记住：高语境话留半句所以靠 `listener` 悟，低语境才靠 `speaker` 讲清！',
        '❌ 常见失分写法3（学者张冠李戴）：把提出者写成 Hofstede——切记高低语境和单多时制都是 **Edward T. Hall** 提的！'
      ],
      applySimilar: '同类题一眼套用：背熟这4句话一箭双雕——不仅拿下这道5分简答题，紧接着下面第VI大题 **30分案例第1(1)问** 又考了一模一样的高低语境，直接原封不动搬过去再拿5分！'
    },
    quickCheck: {
      stem: '【同类10秒快测】在高低语境对比简答题中，谁负责把话的意思弄清楚（communication responsibility）？',
      options: [
        { key: 'A', text: 'High-context 靠 listener（听者读弦外之音）；Low-context 靠 speaker（说者用文字讲清）' },
        { key: 'B', text: 'High-context 靠 speaker 明说；Low-context 靠 listener 猜潜台词' }
      ],
      answer: 'A',
      explain: '高语境话留半句靠 listener 悟（read between the lines），低语境字面直白靠 speaker 讲清！'
    }
  },
  {
    id: 'sp-theory-2',
    group: 'sample',
    sectionTitle: '五、Theoretical Interpretation 理论简答题（样卷 2小题×5分＝10分）',
    unit: 'u4',
    type: 'theory',
    points: 5,
    tag: 'Unit 4 · 🔥样卷简答第2题 (5分)',
    stemSegments: [
      {
        en: '2. Please retell the definition, symptoms and forms of culture shock. (5 points)',
        cn: '2. 请复述文化冲击（culture shock）的定义、症状以及常见形式。（5分，注意原卷这三个词专门加了下划线！）'
      }
    ],
    rubricPoints: [
      { id: 'r1', label: '① 定义 Definition (1.5分)', keywords: 'traumatic experience / anxiety and confusion / entering a different culture', text: '进入不同文化环境时可能经历的焦虑、困惑等创伤性体验（traumatic experience）' },
      { id: 'r2', label: '② 症状 Symptoms (1.5分)', keywords: 'Physical symptoms (insomnia, fatigue) / Psychological symptoms (loneliness, disorientation, withdrawal)', text: '分身体症状（失眠 insomnia、疲劳 fatigue）和心理症状（孤独 loneliness、退缩 withdrawal）两类写出' },
      { id: 'r3', label: '③ 形式 Forms (2分)', keywords: 'language shock, role shock, transition shock, culture fatigue', text: '写出常见形式（直接借本卷判断题第2题那4个原词：language shock, role shock, transition shock, culture fatigue！）' }
    ],
    modelAnswerEn: '1. Definition: Culture shock refers to the traumatic experience of anxiety, uncertainty, and confusion that an individual may encounter when entering a different culture.\n2. Symptoms: It includes physical symptoms (such as insomnia, fatigue, and overeating) and psychological symptoms (such as loneliness, disorientation, and withdrawal).\n3. Forms: Common forms include language shock, role shock, transition shock, culture fatigue (as well as education shock, adjustment stress, and culture distance).',
    modelAnswerCn: '1. 定义：文化冲击是指个人进入不同文化时可能经历的焦虑、不确定和困惑等创伤性体验。\n2. 症状：包括身体症状（如失眠、疲劳、暴饮暴食）和心理症状（如孤独、迷失方向、退缩回避）。\n3. 形式：常见形式包括语言冲击、角色冲击、转换（过渡）冲击、文化疲劳（以及教育冲击、适应压力、文化距离）。',
    annotation: {
      signals: [
        { word: 'definition, symptoms and forms (均带下划线)', mean: '老师画了三条下划线＝三个硬性采分点，少答一块扣1.5~2分！' }
      ],
      conceptAndFormula: '锁定【Unit 4 文化冲击全套】→ 满分公式：`1. Definition(traumatic experience)` + `2. Symptoms(physical: insomnia/fatigue + psychological: loneliness/withdrawal)` + `3. Forms(language/role/transition shock & culture fatigue)`！',
      whyWrong: [
        '❌ 常见失分写法1（把 Symptoms 和 Forms 混为一谈）：把“失眠孤独”写进 Forms，或者把“语言冲击”写进 Symptoms！切记：头疼失眠孤独是生病的**症状（Symptoms）**；语言/角色/转换冲击和文化疲劳是冲击的**分类形式（Forms）**！',
        '❌ 常见失分写法2（审错题答成了 U 曲线四阶段）：看清题干问的是 `definition, symptoms and forms`，没问 U-curve！如果 B 卷问 `intercultural adaptation and U-curve 4 stages`，才答 `Honeymoon → Crisis → Adjustment → Biculturalism`！',
        '💎 考场借词神招：万一忘了 Forms 怎么拼，翻回试卷前面看判断题第2题题干，四个词一字不差印在卷子上等你抄！'
      ],
      applySimilar: '同类题一眼套用：Unit 4 简答就这一对姊妹花——A卷考【文化冲击：定义+症状+形式】，B卷极易考【跨文化适应：定义+U曲线四阶段+W曲线】（在【3.40分大题句】里已配好3句背诵卡）！'
    },
    quickCheck: {
      stem: '【同类10秒快测】下列哪组把文化冲击的 Symptoms（症状）和 Forms（形式）彻底分对了？',
      options: [
        { key: 'A', text: 'Symptoms: insomnia & loneliness（失眠孤独）；Forms: language shock & role shock（语言/角色冲击）' },
        { key: 'B', text: 'Symptoms: language shock & culture fatigue；Forms: insomnia & overeating' }
      ],
      answer: 'A',
      explain: '身体/心理难受（失眠、疲劳、孤独、退缩）是症状 Symptoms；几大 shock 和 culture fatigue 是形式 Forms！'
    }
  },

  // ==================== 六、Case Study 案例分析大题（样卷完整30分原题：三问合一完整呈现！） ====================
  {
    id: 'sp-case-all',
    group: 'sample',
    sectionTitle: '六、Case Study 案例分析大题（样卷完整 30分压轴原题｜德国 Hans × 巴西 Carlos 三问全拆透）',
    unit: 'u3',
    type: 'case',
    points: 30,
    tag: 'Unit 3 + Unit 6 + Unit 2 · 🔥样卷30分压轴大题（3问×10分）',
    stemSegments: [
      {
        en: 'Analyze the following case with theories learned in this class. Then answer the following questions. (30 points in total)',
        cn: '用本课程所学理论分析以下案例，并回答后面的三个问题。（共30分）'
      },
      {
        en: 'A German engineering company, "Precision Tech," established a partnership with a Brazilian supplier, "Vital Parts," for a new project. The German company assigned Project Manager Hans to coordinate, while the Brazilian company appointed Carlos as the point of contact.',
        cn: '德国工程公司“Precision Tech”与巴西供应商“Vital Parts”就新项目建立合作。德方指派项目经理 Hans 负责协调，巴西方任命 Carlos 作为对接联系人。'
      },
      {
        en: 'During the project kick-off meeting, they scheduled their first video progress update for Monday at 9:00 AM.',
        cn: '在项目启动会上，双方约定周一上午 9:00 进行第一次视频进度汇报。'
      },
      {
        en: '• Hans logged into the online meeting room 10 minutes early to prepare. At 9:00 sharp, Carlos and two Brazilian colleagues were not present. Hans left a message in the chat window. It wasn\'t until 9:15 that Carlos joined, greeting cheerfully, "Good morning, Hans! Sorry we\'re a bit late, we had an important call."',
        cn: '• 【冲突1：迟到15分钟】Hans 提前10分钟进入线上会议室准备。9:00整，Carlos 和两名巴西同事都没出现。Hans 在聊天框留言催促。直到 9:15 Carlos 才上线，还乐呵呵地打招呼：“早安 Hans！抱歉晚了一点，我们刚接了个重要电话。”'
      },
      {
        en: '• When discussing the project timeline, Hans presented a highly detailed Gantt chart, insisting that every milestone must be met strictly on time. Carlos responded with "We\'ll do our best," but emphasized that in Brazil, project execution often required dealing with "some unforeseen flexibility."',
        cn: '• 【冲突2：死甘特图 vs 委婉求弹性】讨论项目进度表时，Hans 展示了极其详尽的甘特图，坚持每个里程碑节点都必须严格准时完成。Carlos 回答“我们会尽力而为”，但强调在巴西执行项目经常需要应对“一些不可预见的灵活性”。'
      },
      {
        en: '• Weeks later, the delivery of a key component was three days late according to Hans\'s schedule. Hans was very displeased and sent a serious email pointing out this would impact the entire project, copying senior management from both sides. Carlos felt Hans overreacted, was unreasonable, and had damaged the cooperative atmosphere. He preferred to resolve issues through private communication rather than formal escalation.',
        cn: '• 【冲突3：延期3天发邮件抄送高层 vs 希望私下沟通保面子】几周后，一个关键零部件比 Hans 的计划晚交了3天。Hans 非常不满，发了一封严厉的正式邮件指出这会影响整个项目，并同时抄送了双方高层领导。Carlos 觉得 Hans 小题大做、不近人情，破坏了合作氛围——他更倾向于通过私下沟通而非正式告状升级来解决问题。'
      },
      {
        en: 'Now, the partnership is strained, and project progress is facing obstacles.',
        cn: '如今，双方合作关系紧绷，项目推进面临阻碍。'
      },
      {
        en: '1. Please analyze: (1) if Hall’s high context and low context culture theory can influence the conflicts between two parties? (2) which Hofstede\'s cultural dimension likely show significant differences between the German and Brazilian sides in this case, leading to their different understandings of schedules and problem-solving approaches? (10 marks)',
        cn: '【第1问 · 10分】请分析：(1) 霍尔的高语境与低语境文化理论是否影响了双方的冲突？(2) 本案中德巴双方在霍夫斯泰德的哪个（些）文化维度上存在显著差异，从而导致了双方对“日程排期”与“解决问题方式”的不同理解？'
      },
      {
        en: '2. Using theories related to time perception (e.g., Monochronic vs. Polychronic Time, or Long-term vs. Short-term Orientation), explain the cultural roots of the conflict between Hans and Carlos in project management and communication. (10 marks)',
        cn: '【第2问 · 10分】运用与时间观念相关的理论（如：单维度时间 vs 多维度时间，或长期取向 vs 短期取向），解释 Hans 与 Carlos 在项目管理与沟通中产生冲突的文化根源。'
      },
      {
        en: '3. If you were an intercultural consultant, what three specific pieces of advice would you give to Hans and Carlos to improve their collaborative communication and ensure the project runs smoothly? (10 marks)',
        cn: '【第3问 · 10分】如果你是一名跨文化顾问，你会给 Hans 和 Carlos 提出哪三条具体建议，以改善他们的协作沟通并确保项目顺利运行？'
      }
    ],
    rubricPoints: [
      { id: 'c1', label: 'Q1-(1) 霍尔高低语境对比+扣案例 (5分)', keywords: 'Yes / Germany (Hans): low-context (explicit Gantt chart, formal email copying bosses, direct conflict) vs. Brazil (Carlos): high-context ("do our best / unforeseen flexibility" = polite hint, private face-saving communication)', text: '先答 Yes！德国 Hans 低语境（靠明文甘特图、正式邮件抄送高层直面冲突）；巴西 Carlos 高语境（用"尽力而为+不可预见灵活性"委婉打预防针，偏好私下沟通保面子与和谐）' },
      { id: 'c2', label: 'Q1-(2) Hofstede维度对比+扣排期与解决方式 (5分)', keywords: 'Uncertainty Avoidance (Hans high UA: detailed Gantt chart & strict milestones vs. Carlos flexibility) + Individualism vs. Collectivism (task accountability vs. cooperative atmosphere & face)', text: '答出两个最贴切维度：① Uncertainty Avoidance（解释排期理解：Hans高UA靠详尽甘特图防风险，晚3天即焦虑；Carlos更能容忍变动弹性）；② Individualism vs. Collectivism（解释解决方式：Hans个人主义对事追责抄送高层；Carlos集体主义重合作氛围与私下护面子）' },
      { id: 'c3', label: 'Q2 德国 Hans 单时制 M-time 分析+案例数字 (5分)', keywords: 'Monochronic time (M-time) / linear, fixed, one thing at a time, strict punctuality / 10 minutes early, Gantt chart, 3 days late', text: '点出 Hall’s Chronemics：Hans 属单维度时间 M-time（时间线性固定、一次一事、死守日程守时），扣住提前10分钟入会、甘特图死节点、对晚3天极度不满' },
      { id: 'c4', label: 'Q2 巴西 Carlos 多时制 P-time 分析+案例数字 (5分)', keywords: 'Polychronic time (P-time) / flexible, many things at once, relationships over schedules / 15 minutes late (9:15) for "an important call", "unforeseen flexibility"', text: 'Carlos（拉美典型代表）属多维度时间 P-time（时间灵活、同时处理多事、人际关系优先于死时间表），扣住因接重要电话9:15晚到15分钟仍热情问候、要求不可预见的灵活性' },
      { id: 'c5', label: 'Q3 顾问具体建议1 & 2：沟通渠道+排期缓冲 Buffer (7分)', keywords: '1. Private communication first + explicit early delay warnings / 2. Hybrid schedule adding 3-5 days buffer time in Gantt chart + meeting delay heads-up', text: '建议1（解冲突3）：Hans遇问题先私下电话沟通保面子别直接抄送高层，Carlos有延期风险提前用具体天数明说别靠暗示；建议2（解冲突1&2）：甘特图关键节点前预留3–5天缓冲期（buffer time）融合M-time与P-time，开会晚到提前发消息告知' },
      { id: 'c6', label: 'Q3 顾问具体建议3：文化互学与共同协作公约 (3分)', keywords: '3. Take time to learn each other’s culture + set a shared communication and escalation protocol + build rapport', text: '建议3（长效机制）：双方互学文化习惯（Unit 2沟通技能），视频会前留5分钟寒暄维系合作气氛，事先共同商定清晰的日常进度核对与问题升级规则' }
    ],
    fillTemplateEn: '【零基础考场直接套写骨架（三问各10分＝30分）】\nQ1 (10 marks):\n(1) Yes, Hall’s high- and low-context theory directly influences their conflict. Germany (Hans) is a low-context culture valuing explicit written rules and direct conflict resolution—so Hans relied on a detailed Gantt chart and sent a formal email copying senior management. Brazil (Carlos) is a high-context culture valuing harmony and indirect hints—Carlos’s words ("We’ll do our best" and "unforeseen flexibility") were a polite warning, and he preferred private communication to save face.\n(2) In Hofstede’s dimensions, they differ in Uncertainty Avoidance (high-UA Hans needs strict Gantt milestones to avoid risk, while Carlos accepts "unforeseen flexibility" in schedules) and Individualism vs. Collectivism (individualistic Hans focuses on task accountability via formal escalation, while collectivistic Carlos prioritizes the cooperative atmosphere and private problem-solving).\n\nQ2 (10 marks):\nAccording to Hall’s Chronemics (Monochronic vs. Polychronic Time):\n- Hans (Germany) follows Monochronic Time (M-time): viewing time as linear and fixed, doing one thing at a time, and insisting on strict punctuality (logging in 10 minutes early, strict Gantt chart, upset by the 3-day delay).\n- Carlos (Brazil / Latin America) follows Polychronic Time (P-time): viewing time flexibly, handling many things at once, and putting relationships above schedules (joining 15 minutes late at 9:15 due to "an important call" and asking for flexibility).\n\nQ3 (10 marks):\nAs an intercultural consultant, I would give three pieces of advice:\n1. First, adjust conflict and reporting styles: Hans should contact Carlos privately first before copying senior management to protect face, while Carlos should report exact delay risks early and explicitly instead of using vague hints.\n2. Second, build buffer time into schedules: Keep clear milestones in the Gantt chart, but add 3–5 days of buffer time before key deadlines to bridge M-time and P-time, and send a quick notice if a call delays a meeting.\n3. Third, learn each other’s cultures and set a shared protocol: Spend a few minutes building rapport at meetings and agree upfront on clear check-in and escalation rules.',
    modelAnswerEn: '1. Cultural Pattern & Dimension Analysis (10 marks):\n(1) Hall’s High- and Low-Context Theory: Yes, it strongly influences their conflict. Germany is a low-context culture where messages are explicit, rules are written down, and conflicts are addressed directly; thus Hans took "We’ll do our best" as a firm promise and escalated the 3-day delay via formal email to senior bosses. Brazil is a high-context culture emphasizing interpersonal harmony and face-saving; Carlos’s mention of "unforeseen flexibility" was an indirect warning that rigid dates might slip, and he expected private communication rather than public escalation.\n(2) Hofstede’s Cultural Dimensions: First, Uncertainty Avoidance shapes their view of schedules—high-UA Hans relies on a detailed Gantt chart and strict milestones to eliminate ambiguity, whereas Carlos accepts unexpected flexibility. Second, Individualism vs. Collectivism shapes problem-solving—individualistic, task-focused Hans uses formal escalation for accountability, while collectivistic Carlos prioritizes the cooperative atmosphere and private face-saving resolution.\n\n2. Time Perception Analysis (10 marks):\nUsing Edward T. Hall’s Chronemics (Monochronic vs. Polychronic Time):\n- Hans (Germany — Monochronic Time / M-time): Views time as linear, fixed, and inescapable, doing one thing at a time with strict punctuality. Evidence: Hans logged in 10 minutes early, enforced a rigid Gantt chart, and treated a 15-minute or 3-day delay as a serious breach.\n- Carlos (Brazil — Polychronic Time / P-time): Typical of Latin America, P-time views time flexibly, handles multiple tasks simultaneously, and puts relationships over strict schedules. Evidence: Carlos arrived 15 minutes late at 9:15 because he took "an important call" concurrently, greeted Hans cheerfully, and asked for "unforeseen flexibility."\n\n3. Three Specific Consultant Recommendations (10 marks):\n(1) Align Communication & Escalation Styles (Private First + Explicit Warnings): Hans should discuss delays with Carlos privately via a quick 1-on-1 call before copying senior management to preserve face and harmony; meanwhile, Carlos should communicate potential delays early with explicit dates rather than vague hints.\n(2) Build a Hybrid Timeline with Buffer Zones: Combine M-time structure with P-time flexibility by keeping clear key milestones in the Gantt chart while adding 3–5 days of buffer time before critical deliveries, plus a courtesy text rule if running late for meetings.\n(3) Foster Mutual Cultural Learning & a Shared Working Protocol: Both teams should learn each other’s cultural norms, reserve 5 minutes for relationship check-ins at video meetings, and agree upfront on clear progress-tracking and escalation steps.',
    modelAnswerCn: '1. 高低语境与霍夫斯泰德维度分析（10分）：\n(1) 高低语境理论：是的，直接影响了冲突。德国属低语境文化，重明文规则并直面冲突，因此Hans把“尽力而为”当成准时承诺，延期3天便发正式邮件抄送高层。巴西属高语境文化，重人际和谐与面子，Carlos提“不可预见的灵活性”实为委婉预警，且期待私下沟通而非公开告状。\n(2) 霍夫斯泰德维度：①不确定性规避（解释排期理解）：Hans高不确定性规避，靠详尽甘特图死卡节点防风险；Carlos则习惯执行中的灵活变动。②个体主义与集体主义（解释解决方式）：德国偏个体主义与任务导向（按制度公开追责）；巴西偏集体主义与关系导向（看重合作气氛，反感抄送高层伤面子）。\n\n2. 时间观念冲突根源（10分）：\n运用霍尔时间学中的单维度时间（M-time）与多维度时间（P-time）：\n- 德国 Hans（单时制 M-time）：视时间为线性固定资源，一次只做一件事，严守日程与准点（案例证据：提前10分钟入会、详细甘特图、对迟到15分钟和晚交3天极度不满）。\n- 巴西 Carlos（拉美典型多时制 P-time）：时间观灵活弹性，同时处理多件事，人际关系高于死板时间表（案例证据：因同时接听“重要电话”9:15晚到15分钟仍热情问候，强调不可预见的灵活性）。\n\n3. 三条跨文化顾问具体建议（10分）：\n(1) 沟通与冲突处理双向适配：Hans遇延期先与Carlos私下1对1通话查明原因以保全面子，不轻易抄送高层；Carlos则需改掉含蓄暗示，提前用明确天数预警风险。\n(2) 制定带缓冲期的混合排期（融合M-time与P-time）：保留甘特图核心节点，但在关键交付前预留3～5天缓冲期（buffer time）吸收意外变动，并约定开会晚到提前发消息告知。\n(3) 开展文化互学并建立共同协作公约：双方学习彼此文化规范，每次视频会前留5分钟寒暄维护合作氛围，事先商定清晰的日常进度核对与升级汇报流程。',
    annotation: {
      signals: [
        { word: 'German (Hans) vs. Brazilian (Carlos)', mean: '德国(低语境+高UA+个体+单时制M-time) vs 巴西拉美(高语境+集体+多时制P-time)' },
        { word: '10 mins early / Gantt chart / copying senior management', mean: '提前10分钟、详尽甘特图、发邮件抄送高层 ＝ 低语境 + 高UA + M-time 铁证' },
        { word: '9:15 important call / "unforeseen flexibility" / private communication', mean: '接电话晚到15分钟、求弹性、望私下沟通 ＝ P-time + 高语境委婉 + 集体主义护面子铁证' }
      ],
      conceptAndFormula: '锁定【王老师PPT第21页案例30分保底铁律】：“每一问都先写理论名称与1句定义，再用案例细节数字佐证”！Q1答【Yes + 高低语境 + UA & IDV/COL】；Q2直接选括号里印好的【Monochronic vs. Polychronic Time】；Q3针对3个冲突黑点一对一开出【1.先私下+明预警 2.甘特图留Buffer 3.互学定公约】三味药！',
      whyWrong: [
        '❌ 常见失分写法1（Q1漏答 Yes 且只写1个维度）：Q1(1)问 `if ... can influence` 是一般疑问句，开头必须先写 `Yes!`；Q1(2)既问了对 schedules（排期→靠 UA 解释）又问了对 problem-solving（解决方式→靠 Collectivism 面子关系解释），两个维度都点到才拿满5分！',
        '❌ 常见失分写法2（只背理论定义，不抄案例证据）：光写“德国是单时制、巴西是多时制”最多得一半分！必须把 `10 minutes early`、`9:15 / important call`、`detailed Gantt chart`、`3 days late`、`copying senior management` 这些案例原词嵌进去佐证！',
        '❌ 常见失分写法3（Q3只骂一方或只写一句“互相尊重”）：题目明确写 `give to Hans and Carlos` + `three specific pieces of advice`，必须标清 `1. 2. 3.` 三条，且让 Hans 和 Carlos 双向调整才得满分！'
      ],
      applySimilar: '同类题一眼套用：无论B卷把主角换成【加拿大Lisa × 韩国Park】、【瑞典Anna × 马来西亚工厂】还是【德国Thomas × 中国李经理】，只要是欧美×亚/拉美职场合作冲突，这套【Q1高低语境+Hofstede → Q2单多时制 → Q3私下沟通+排期留Buffer+互学定公约】万能模板改个人名国籍直接通杀30分！'
    },
    quickCheck: {
      stem: '【同类10秒快测】在作答案例第2问时，题干括号给了 "Monochronic vs. Polychronic Time" 和 "Long-term vs. Short-term Orientation" 两个选择，纯小白优先选哪个最好拿满分？',
      options: [
        { key: 'A', text: '优先选 Monochronic vs. Polychronic Time（德国单时制 vs 拉美巴西多时制，与迟到15分钟接电话、死卡甘特图100%精准对应！）' },
        { key: 'B', text: '随便写一句“他俩脾气不合”，不用写理论名词' }
      ],
      answer: 'A',
      explain: '王老师PPT明确说“每一问先写理论再用案例细节佐证”，且德国=M-time、拉丁美洲=P-time是两班PPT钦定看板例子，选 A 最好写最稳拿10分！'
    }
  }
];
