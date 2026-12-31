window.IBC_QUESTIONS_U1_U2_U4 = [
  // ==================== UNIT 1 ====================
  {
    id: 'u1-mcq-1',
    unit: 'u1',
    role: 'example',
    type: 'mcq',
    points: 2,
    sourceTag: '课本Unit1课后题/参考Quiz1 · PPT P10洋葱模型',
    stem: 'The Olympic Rings can be considered as a ____, representing the five inhabited continents in the world.',
    options: [
      { key: 'A', text: 'hero' },
      { key: 'B', text: 'symbol' },
      { key: 'C', text: 'ritual' },
      { key: 'D', text: 'value' }
    ],
    answer: 'B',
    steps7: {
      step1_plain: '大白话读题：代表世界五大洲的“奥运五环标志（The Olympic Rings）”，在文化洋葱模型的四层里，属于哪一层？',
      step2_signals: [
        { word: 'The Olympic Rings', meaning: '奥运五环（一个看得见的视觉标志图案）', category: '具体例子词' },
        { word: 'hero / symbol / ritual / value', meaning: '洋葱模型的四层（英雄/符号象征/仪式/价值观）', category: 'Unit 1 Part A 洋葱四层' }
      ],
      step3_formula: {
        name: '洋葱四层“看属性对号入座”公式',
        expression: '看得见的旗帜/图标/文字/服饰 → Symbol；受崇拜的人物 → Hero；集体节庆礼仪活动 → Ritual；底层的善恶信仰理念 → Value',
        symbolExplain: [
          '【Olympic Rings】：五环是个具体的图形标志（icon/flag），一眼就能看见，属于洋葱最外层的表象符号 Symbol！',
          '【干扰诱饵 representing...】：别被后面的“代表五大洲”骗去选 Value，但凡是“某个图案代表某种意思”，这个图案本身就是 Symbol（象征符号）！'
        ],
        condition: '适用于给任何文化事物判断属于洋葱模型哪一层的题目。'
      },
      step4_walkthrough: [
        { action: '先看四个选项，认出这是考 PPT P10 的文化洋葱四层模型（Symbols, Heroes, Rituals, Values）。', why: '明确考点范围。' },
        { action: '判断主语 The Olympic Rings（奥运五环）的物理属性：它不是一个人（排除 hero），不是一场活动仪式（排除 ritual），也不是抽象道德信条（排除 value）。', why: '逐个用物理属性筛除。' },
        { action: '锁定 B. symbol（符号/象征）。', why: '国旗、商标、五环、汉字、剪纸全属于最外层的 symbols！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'B. symbol',
        breakdowns: [
          { label: 'A. hero（错）', detail: 'Hero 指文化中崇拜的榜样人物（如孔子、岳飞、林肯），五环不是人。' },
          { label: 'B. symbol（对 ✅）', detail: '五环是直观可见的标志图案，属于洋葱最表层的符号/象征（symbol）。' },
          { label: 'C. ritual（错）', detail: 'Ritual 指社会必需的集体礼仪活动（如茶道、婚礼、端午赛龙舟；如果是“奥运开幕式升旗仪式”才偏 ritual，五环图案本身是 symbol）。' },
          { label: 'D. value（错）', detail: 'Value 指最核心的价值观信仰（如仁义礼智信、公平正义），不是具体图形。' }
        ]
      },
      step6_summary: {
        mantra: '图案旗帜文字衣，洋葱最外选 Symbol；人物选 Hero，活动选 Ritual，核心理念选 Value！',
        variations: '变式：把 Olympic Rings 换成 Chinese characters（汉字）、national flags（国旗）或 paper-cutting（剪纸），答案依然全选 symbol！',
        pitfall: '千万别一看到 "representing..."（代表……）就以为多深奥去选 value，恰恰因为它是“代表某物的标志”，才叫 symbol！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】In the onion model of culture, which layer lies at the deepest core and is the hardest to change?',
        options: [
          { key: 'A', text: 'Symbols' },
          { key: 'B', text: 'Heroes' },
          { key: 'C', text: 'Rituals' },
          { key: 'D', text: 'Values' }
        ],
        answer: 'D',
        hint1_signal: '圈出 deepest core（最深核心）+ hardest to change（最难改变 —— PPT P10 红字！）！',
        hint2_formula: '剥洋葱顺序从外到里：Symbols → Heroes → Rituals → Values（最里层核心）！',
        hint3_steps: [
          '1. PPT P10 红字强调：The deeper, the harder it is to change.',
          '2. 洋葱圆心最里面那一层正是 Values（价值观）。',
          '3. 选 D. Values！'
        ]
      }
    }
  },
  {
    id: 'u1-mcq-2',
    unit: 'u1',
    role: 'practice',
    type: 'mcq',
    points: 2,
    sourceTag: '课本Unit1课后题/参考Quiz1 · PPT P11学习文化三途径',
    stem: 'People who go to the Forbidden City can mainly learn culture through ____.',
    options: [
      { key: 'A', text: 'proverbs' },
      { key: 'B', text: 'stories' },
      { key: 'C', text: 'art' },
      { key: 'D', text: 'teachers' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '大白话读题：游客去参观故宫（The Forbidden City / 故宫博物院），主要是通过哪条途径来学习中国文化的？',
      step2_signals: [
        { word: 'the Forbidden City', meaning: '故宫（拥有古建筑、书画国宝如《清明上河图》的艺术殿堂）', category: '场景信号' },
        { word: 'learn culture through', meaning: 'PPT P11 Three ways to learn culture（谚语/故事/艺术）', category: '考点定位词' }
      ],
      step3_formula: {
        name: '学习文化三途径（P-S-A）秒配公式',
        expression: '俗语格言 → Proverbs；民间传说神话 → Stories；建筑/绘画/博物馆(Forbidden City) → Art！（其余选项如 teachers 直接踢掉！）',
        symbolExplain: [
          '【PPT P11 只有哪三条？】：1. proverbs（谚语），2. stories（故事），3. art（艺术）—— 根本没有 teachers 这个分类！',
          '【Forbidden City 为什么是 art？】：故宫里展示的是宏伟建筑艺术与《清明上河图》等历代绘画珍品（课本 Unit 1 Part B 原例！）'
        ],
        condition: '适用于给谚语/故事/名画古迹让你选学习文化途径的题目。'
      },
      step4_walkthrough: [
        { action: '先用 PPT P11 目录排除不在“三大途径”里的野生选项 D. teachers。', why: 'PPT P11 明确列举 Three ways: proverbs, stories, art。' },
        { action: '看场景 the Forbidden City（故宫博物院）：去故宫看的是宫殿建筑和书画文物，不是去背谚语或听神话故事。', why: '课本 Unit 1 专门以故宫藏品《清明上河图》作为 Learning culture through art 的代表案例。' },
        { action: '锁定 C. art！', why: '精准命中课本课后原题与 PPT P11 第3条！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. art',
        breakdowns: [
          { label: 'A. proverbs（错）', detail: '谚语指“酒香不怕巷子深”、“言必信行必果”、“Cheats never prosper”等简短智慧格言。' },
          { label: 'B. stories（错）', detail: '故事指“凿壁借光”、“程门立雪”、罗宾汉（Robin Hood）等传说典故。' },
          { label: 'C. art（对 ✅）', detail: '故宫的古典建筑、馆藏名画《清明上河图》等均属于通过艺术（art）传递文化价值。' },
          { label: 'D. teachers（错）', detail: '不属于 PPT P11 归纳的三大主要文化载体途径。' }
        ]
      },
      step6_summary: {
        mantra: '学文化就三招：格言选 Proverbs，典故选 Stories，故宫名画全选 Art！',
        variations: '变式：把 the Forbidden City 换成 "the Chinese painting Riverside Scene at Qingming Festival" 或 "European paintings"，照样秒选 art；换成 "Kuang Heng chiseling a hole to borrow light (凿壁借光)" 则选 stories！',
        pitfall: '注意 PPT P11 课件里不小心把 stories 少打了一个 s 印成了 storie，你答题写英文一定要写正确复数 stories！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】Learning the value of honesty from the English saying "Cheats never prosper" is an example of learning culture through ____.',
        options: [
          { key: 'A', text: 'proverbs' },
          { key: 'B', text: 'stories' },
          { key: 'C', text: 'art' },
          { key: 'D', text: 'disasters' }
        ],
        answer: 'A',
        hint1_signal: '看到 English saying "Cheats never prosper"（骗子绝不会昌盛——一句格言俗语）！',
        hint2_formula: '简短格言俗语 = proverbs（谚语）！',
        hint3_steps: [
          '1. "Cheats never prosper" 是课本 Unit 1 Part B 专门列举的英语谚语例子。',
          '2. 对应 PPT P11 第1条 Learning culture through proverbs。',
          '3. 选 A. proverbs！'
        ]
      }
    }
  },
  {
    id: 'u1-mcq-3',
    unit: 'u1',
    role: 'quiz',
    type: 'mcq',
    points: 2,
    sourceTag: '课本Unit1课后题 · PPT P14文化身份三阶段',
    stem: 'When a Japanese American proudly says, "It used to be confusing to me, but now it is clear—my culture is important and I am proud of who I am," which stage of cultural identity formation has he reached?',
    options: [
      { key: 'A', text: 'Unexamined cultural identity' },
      { key: 'B', text: 'The search for cultural identity' },
      { key: 'C', text: 'The achievement of cultural identity' },
      { key: 'D', text: 'The loss of cultural identity' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '大白话读题：一个日裔美国人自豪地说“以前我也迷茫过，但现在彻底想明白了，我为自己是谁感到骄傲！”——他走到了文化身份形成的哪一个阶段？',
      step2_signals: [
        { word: 'now it is clear / proud of who I am', meaning: '现在清晰了、为自己是谁感到自豪（对应 PPT P14 配图 "I KNOW WHO I AM"！）', category: '阶段定性词' },
        { word: 'stage of cultural identity formation', meaning: '文化身份形成三阶段（PPT P14）', category: '考点定位' }
      ],
      step3_formula: {
        name: '文化身份三阶段“三句口头禅”秒判公式',
        expression: '"I don\'t care / not interested" → Stage 1 Unexamined；"Who am I? / confused / want to explore" → Stage 2 Search；"I know who I am / clear and proud" → Stage 3 Achievement',
        symbolExplain: [
          '【Unexamined（未审视）】：毫不在乎，把文化当空气',
          '【Search（探索）】：正在困惑发问、四处追寻',
          '【Achievement（达成）】：走出迷茫，清晰自信并引以为傲（used to be confusing 是过去，now it is clear & proud 才是现在所处阶段！）'
        ],
        condition: '适用于给人物独白或《楚门的世界》Truman 案例选文化身份阶段的题目。'
      },
      step4_walkthrough: [
        { action: '先排除捏造的假阶段 D. The loss of cultural identity（PPT P14 只有 A、B、C 三个阶段）。', why: '先砍干扰项。' },
        { action: '区分过去与现在："used to be confusing" 是他过去的探索期，而 "now it is clear... I am proud of who I am" 才是他当前达到的状态！', why: '防止只看到 confusing 就误选 B。' },
        { action: '匹配 PPT P14 左上角最高台阶 "I KNOW WHO I AM" → 选 C. The achievement of cultural identity！', why: '清晰自信接纳并内化文化身份 = 达成阶段。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. The achievement of cultural identity',
        breakdowns: [
          { label: 'A. Unexamined（错）', detail: '未审视阶段是 "what do I care?"（毫不关心），与题干自豪认同相反。' },
          { label: 'B. The search（错）', detail: '探索阶段还处在 "Who am I?" 的迷茫追问中，还没达到 "now it is clear and proud"。' },
          { label: 'C. The achievement（对 ✅）', detail: '走出困惑、清晰自豪地认同本民族文化，属于第三阶段“文化身份达成”（《楚门的世界》觉醒后的 Truman 也选这项！）。' },
          { label: 'D（错）', detail: '课本无此阶段名称。' }
        ]
      },
      step6_summary: {
        mantra: '不在乎选 Unexamined，问我是谁选 Search，清晰自豪（含觉醒楚门）选 Achievement！',
        variations: '变式：课本课后原题 "Truman is a good example of a person who reached the stage of ____." → 同样选 C. the achievement of cultural identity！',
        pitfall: '读人物语录题一定要看**转折词 but now 后面的当前状态**！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】If someone says, "I don\'t know why I have to learn about my ancestors\' traditions; I\'m just not interested," which stage is this person in?',
        options: [
          { key: 'A', text: 'Unexamined cultural identity' },
          { key: 'B', text: 'The search for cultural identity' },
          { key: 'C', text: 'The achievement of cultural identity' },
          { key: 'D', text: 'Biculturalism period' }
        ],
        answer: 'A',
        hint1_signal: '看到 "I\'m just not interested"（根本不感兴趣 = PPT P14 黑底配图 "I DON\'T CARE"）！',
        hint2_formula: '毫不在乎、从未审视过自身文化 = Stage 1 Unexamined cultural identity！',
        hint3_steps: [
          '1. 题干表达对本民族文化传统毫无探索兴趣。',
          '2. 对应 PPT P14 第1阶段 Unexamined cultural identity（未审视阶段）。',
          '3. 选 A！（注意 D 是 Unit 4 U曲线的词，跨章干扰项）。'
        ]
      }
    }
  },
  {
    id: 'u1-tf-1',
    unit: 'u1',
    role: 'example',
    type: 'tf',
    points: 2,
    sourceTag: '课本Unit1课后题/参考Quiz1 · PPT P3/P11习得性必考坑',
    stem: 'We are born with culture.',
    answer: 'F',
    steps7: {
      step1_plain: '大白话读题：这句话只有5个词——“我们生下来就自带文化（天生就有文化）”，对还是错？',
      step2_signals: [
        { word: 'born with', meaning: '天生自带的、与生俱来的（= innate）', category: '绝对错误警报词' },
        { word: 'culture', meaning: '文化（PPT P3 Part B 标题就是：Culture Is Learned 文化是习得的！）', category: '核心概念' }
      ],
      step3_formula: {
        name: '文化习得性铁律公式',
        expression: 'Culture is LEARNED（后天习得） ≠ innate / born with（天生自带） → 凡说 born with culture 一律秒判 F！',
        symbolExplain: [
          '【生理本能 vs 文化】：婴儿生下来会哭会喝奶是生理本能，但说什么语言、用筷子还是刀叉、信什么价值观全是出生后学来的（learned through socialization）！'
        ],
        condition: 'Unit 1 最高频送分判断题（课本课后第4题 & Quiz 1 判断第3题原题复现！）。'
      },
      step4_walkthrough: [
        { action: '圈出谓语短语 are born with（天生具有）。', why: '一眼抓到违背文化第一特征的错误点。' },
        { action: '调出 PPT P3 Part B 大标题：Culture Is Learned（文化是后天习得的，not innate）。', why: '与题干直接相反。' },
        { action: '果断填大写 F！', why: '送分题稳拿2分。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'F（错误）',
        breakdowns: [
          { label: '为什么错', detail: 'Culture is NOT innate（文化不是与生俱来的）。没有人生下来就会某种文化，文化是通过父母、社会化以及谚语、故事、艺术后天习得（learned）的。' }
        ]
      },
      step6_summary: {
        mantra: '文化全靠后天学（Learned），看见 born with / innate 直接判 F！',
        variations: '变式1："Culture is learned rather than innate." → 填 T！变式2："Culture can be compared to an iceberg and the part below the water is relatively difficult to understand." → 填 T（PPT P9原意）！',
        pitfall: '别把“生在某个文化家庭”理解成“基因天生自带文化”——哪怕是中国婴儿一出生被送到德国抚养，长大后习得的也是德国文化！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：Culture can be compared to an iceberg, and the part below the water is relatively difficult to observe and understand.',
        answer: 'T',
        hint1_signal: '看主语 iceberg，后半句说 below the water（水下部分）难以观察和理解！',
        hint2_formula: 'PPT P9 原话：The part above the water is easy to observe, the part below the water is hard to observe → T！',
        hint3_steps: [
          '1. 冰山水上部分（衣食建筑）易观察，水下部分（规范、价值观、信仰）隐形且难以观察理解。',
          '2. 题干完全符合 PPT P9 定义。',
          '3. 填 T！'
        ]
      }
    }
  },
  {
    id: 'u1-fill-1',
    unit: 'u1',
    role: 'example',
    type: 'fill',
    points: 2,
    sourceTag: 'PPT P49-50 填空官方原题 #1',
    stem: 'The ______ model compares culture to an onion with visible and invisible layers.',
    answer: 'onion',
    acceptedAnswers: ['onion'],
    grammarClue: 'The ______ model 中间填模型名称名词作定语，题干后半句甚至直接剧透了 "compares culture to an onion"，白送分填 onion！',
    spellingTip: 'o-n-i-o-n（洋葱，5个字母千万别多想！）',
    steps7: {
      step1_plain: '大白话读题：这是老师复习 PPT 第49-50页给的官方填空题第1题！“【什么】模型把文化比作一颗有着可见外层与不可见内层的洋葱？”——题干自己都把答案印在后面了！',
      step2_signals: [
        { word: 'compares culture to an onion', meaning: '把文化比作一颗洋葱（题干自带明牌答案词 onion！）', category: '送分题眼' },
        { word: 'visible and invisible layers', meaning: '多层结构（Symbols/Heroes/Rituals/Values）', category: '模型印证词' }
      ],
      step3_formula: {
        name: '题干自剧透模型定位法',
        expression: 'compares culture to an onion / four layers → The [onion] model；above and below the water → The [iceberg] model',
        symbolExplain: [
          '【onion model】：PPT P50 红字标准答案就是 **onion**！',
          '【iceberg model】：如果题干写 compares culture to an iceberg with parts above and below the water，就填 iceberg！'
        ],
        condition: '适用于 Unit 1 两大文化模型填空题。'
      },
      step4_walkthrough: [
        { action: '读完题干后半句 "compares culture to an onion with visible and invisible layers"。', why: '看到洋葱（onion）+ 多层（layers），100% 确定考洋葱模型。' },
        { action: '直接把题干里的 onion 抄进横线里：`The onion model`。', why: '与 PPT P50 红字官方答案一模一样！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'onion',
        breakdowns: [
          { label: '常见错法1：想太多写成 multilayered 或 Hofstede', detail: '题干问的是模型通称 "The ______ model"，PPT P9 叫 the iceberg model，同理这里叫 the onion model，按 PPT P50 红字直接填 onion！' },
          { label: '常见错法2：没看后半句瞎填 iceberg', detail: '冰山分水上水下两部分（two parts），洋葱才强调一层包一层（onion with layers），看清后面的 an onion 就绝不会填错！' }
        ]
      },
      step6_summary: {
        mantra: '看见水上水下填 iceberg，看见多层洋葱填 onion！',
        variations: '变式：如果老师把后面的 "an onion" 删掉改成 "The ______ model compares culture to a multilayered vegetable with four layers: symbols, heroes, rituals, and values." → 照样秒填 onion！',
        pitfall: 'onion 拼写是 o-n-i-o-n，第一个字母是 o，别写成 union！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空：In the ______ model of culture, clothing, cuisine, and architecture are above the water, while norms, values, and beliefs are below the water.',
        answer: 'iceberg',
        acceptedAnswers: ['iceberg'],
        hint1_signal: '看到 above the water 和 below the water（水上与水下）！',
        hint2_formula: '水上三样+水下三样 = The iceberg model（冰山模型）！',
        hint3_steps: [
          '1. 水上与水下两部分是 PPT P9 冰山模型的标志描述。',
          '2. 注意标准拼写是 i-c-e-b-e-r-g（别按PPT P54手误写成 iceburg，这里必须拼对 iceberg）！'
        ]
      }
    }
  },
  {
    id: 'u1-match-1',
    unit: 'u1',
    role: 'practice',
    type: 'match',
    points: 8,
    sourceTag: '🔥PPT P13 官方原版课堂活动配对题',
    stem: 'Sort the following 8 examples into the four major reasons why culture is dynamic (PPT Page 13 official activity).',
    boxes: [
      { id: 'tech', title: 'Technological invention（技术发明）' },
      { id: 'disaster', title: 'Disasters（灾难）' },
      { id: 'contact', title: 'Cultural contact（文化接触）' },
      { id: 'env', title: 'Environmental factors（环境因素）' }
    ],
    items: [
      { num: 1, text: 'Black Death（黑死病瘟疫）', answer: 'disaster' },
      { num: 2, text: 'driverless cars（无人驾驶汽车）', answer: 'tech' },
      { num: 3, text: 'World War II（第二次世界大战）', answer: 'disaster' },
      { num: 4, text: 'China International Import Expo（中国国际进口博览会）', answer: 'contact' },
      { num: 5, text: 'urbanization（城市化）', answer: 'env' },
      { num: 6, text: 'virtual conferences（虚拟视频会议）', answer: 'tech' },
      { num: 7, text: 'climate change（气候变化）', answer: 'env' },
      { num: 8, text: 'Olympic Games（奥林匹克运动会）', answer: 'contact' }
    ],
    steps7: {
      step1_plain: '大白话读题：这是复习 PPT 第13页带红字标准答案的官方归类题！文化一直在动态变化，背后的推手有4个（技术发明、灾难、文化接触、环境因素）。请把 8 个具体例子（刚好每框 2 个！）分进对应的盒子里。',
      step2_signals: [
        { word: 'culture is dynamic / four reasons', meaning: '文化动态变迁4大原因（PPT P12-13）', category: '框架信号' },
        { word: 'Black Death / urbanization / CIIE', meaning: '(1)黑死病、(5)城市化、(4)进博会——最需要认清的3个英文词', category: '重点词汇' }
      ],
      step3_formula: {
        name: 'T-D-C-E 四盒二二配对公式',
        expression: '车与线上会(2,6) → Tech；瘟疫与大战(1,3) → Disasters；进博与奥运(4,8) → Cultural contact；城市化与气候(5,7) → Environmental factors',
        symbolExplain: [
          '【Black Death（黑死病）】：欧洲中世纪大瘟疫，课本明确将瘟疫（plagues）归入自然灾难 Disasters！',
          '【World War II（二战）】：课本将战争（wars）归入人为灾难 Disasters！',
          '【urbanization（城市化）】：人口密度上升、城市扩张农田减少改变了生产生活环境，归入 Environmental factors！'
        ],
        condition: '直接覆盖 PPT P13 全页内容，无论出成 Matching、选择题还是理论题举例都能秒答！'
      },
      step4_walkthrough: [
        { action: '先找高科技工具：(2) driverless cars 和 (6) virtual conferences → 放进 Technological invention（2, 6）。', why: '交通和通信技术新发明改变沟通习惯。' },
        { action: '再找天灾人祸：(1) Black Death 和 (3) World War II → 放进 Disasters（1, 3）。', why: '瘟疫（天灾）+ 战争（人祸）都属于灾难。' },
        { action: '再找各国人民聚在一起办展办比赛：(4) China International Import Expo 和 (8) Olympic Games → 放进 Cultural contact（4, 8）。', why: '进博会和奥运会让各国文化直接交流借鉴。' },
        { action: '最后把环境与人口居住变化：(5) urbanization 和 (7) climate change → 放进 Environmental factors（5, 7）。', why: '与 PPT P13 红字答案（2,6 / 1,3 / 4,8 / 5,7）100% 吻合！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'Tech: 2, 6 ｜ Disasters: 1, 3 ｜ Cultural contact: 4, 8 ｜ Environmental: 5, 7',
        breakdowns: [
          { label: '最易错项 (5) urbanization（城市化）', detail: '有些同学看到城市化误选 Tech 或 Contact。记住课本把“气候、地理位置、人口密度扩张引发城市化”统一归在 Environmental factors！' },
          { label: '生词提醒 (1) Black Death', detail: 'Black Death 是历史专有名词“黑死病（鼠疫大流行）”，属于 Disasters！' }
        ]
      },
      step6_summary: {
        mantra: '二六科技车与会，一三灾难病与战，四八接触博与奥，五七环境城与气！',
        variations: '变式：判断题考 "New inventions in communication and transportation result in the change of culture."（Quiz 1 判断#4）→ 正是第一个框 Tech，秒判 T！',
        pitfall: '注意 PPT P13 课件上老师红字手打把 Environmental 误拼成了 "Enviornmental"，你自己写填空或理论题时一定要写正确拼写 **Environmental**（先 iron 里的 r 在 o 后面：e-n-v-i-r-o-n-m-e-n-t-a-l）！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】According to Unit 1, which of the following cultural changes is primarily caused by "cultural contact"?',
        options: [
          { key: 'A', text: 'The outbreak of the Black Death in Europe' },
          { key: 'B', text: 'Holding the China International Import Expo and Olympic Games' },
          { key: 'C', text: 'The invention of driverless cars' },
          { key: 'D', text: 'Global climate change in tropical areas' }
        ],
        answer: 'B',
        hint1_signal: '圈出 "cultural contact"（文化接触 —— 各国面对面办展办赛互相借鉴）！',
        hint2_formula: '四八接触博与奥（进博会 + 奥运会 = Cultural contact）！',
        hint3_steps: [
          '1. A 是 Disasters，C 是 Technological invention，D 是 Environmental factors。',
          '2. 举办进博会和奥运会促进各国人民直接交流，属于 Cultural contact（PPT P13 #4, #8）。',
          '3. 选 B！'
        ]
      }
    }
  },
  {
    id: 'u1-theory-1',
    unit: 'u1',
    role: 'example',
    type: 'theory',
    points: 5,
    sourceTag: '🔥PPT P54 理论大纲第1母题（5分必背）',
    stem: 'Theoretical Interpretation: Explain the Iceberg Model and the Onion Model of culture. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '1. 冰山模型两部分结构 (1.5分)', keywords: 'Iceberg Model / two parts / above the water (visible, easy to observe) / below the water (invisible, hard to observe)', text: '写出冰山模型分水上（易观察小部分）和水下（难观察但更强大的大部分）两部分' },
      { id: 'r2', label: '2. 冰山水上水下例子 (1分)', keywords: 'clothing, cuisine, architecture vs. norms, values, beliefs', text: '举例：水上如服饰、饮食、建筑；水下如规范、价值观、信仰' },
      { id: 'r3', label: '3. 洋葱模型四层结构 (1.5分)', keywords: 'Onion Model / multilayered / four layers: symbols, heroes, rituals, and values', text: '写出洋葱模型是多层次的，由外到内四层：Symbols, Heroes, Rituals, Values' },
      { id: 'r4', label: '4. 洋葱深浅变化规律 (1分)', keywords: 'Values at the core / The deeper, the harder it is to change', text: '点出 Values 是核心，且越往深处越难改变（The deeper, the harder it is to change）' }
    ],
    sentenceTemplates: [
      '【冰山定义句】First, the Iceberg Model divides culture into two parts: the small part above the water and the huge foundation below the water.',
      '【冰山举例句】The part above the water (e.g., clothing, cuisine, architecture) is visible and easy to observe, whereas the part below the water (e.g., norms, values, beliefs) is invisible, powerful, and hard to observe.',
      '【洋葱四层句】Second, the Onion Model compares culture to a multilayered onion with four layers from outside to inside: symbols, heroes, rituals, and values.',
      '【洋葱金句收尾】Symbols are the most superficial layer while values form the deepest core; the deeper the layer is, the harder it is to change.'
    ],
    modelAnswerEn: 'Both models use vivid metaphors to explain the structure of culture:\n(1) Iceberg Model: Culture consists of two parts—the part above the water and the part below the water. The part above the water (such as clothing, cuisine, and architecture) is visible and easy to observe, while the larger part below the water (such as norms, values, and beliefs) is invisible, more powerful, and hard to observe.\n(2) Onion Model: Culture is multilayered like an onion with four layers from outside to core: symbols (e.g., flags, words), heroes (admired role models), rituals (collective activities like festivals), and values (core beliefs). The deeper the layer is, the harder it is to change.',
    modelAnswerCn: '这两个模型都用生动的比喻解释了文化的层次结构：\n（1）冰山模型：文化分为水上部分和水下部分。水上部分（如服饰、饮食、建筑）显性且容易观察；而更庞大的水下部分（如规范、价值观、信仰）隐性、力量更强且难以观察。\n（2）洋葱模型：文化像多层的洋葱，从外到内有四层：符号（如国旗、文字）、英雄（崇拜的榜样）、仪式（如节庆等集体活动）和价值观（核心信仰）。越往里层，越难以改变。',
    steps7: {
      step1_plain: '大白话读题：这是 PPT 第54页打头阵的第1道期末理论大纲题（5分）！让你把 Unit 1 最著名的两个比喻——“文化冰山模型”和“文化洋葱模型”分别讲清楚。',
      step2_signals: [
        { word: 'Iceberg Model 、 Onion Model', meaning: 'PPT P54 原题标题 #1（注意PPT误拼成了Iceburg，答题写Iceberg）', category: '考纲第1母题' },
        { word: 'two parts + four layers', meaning: '冰山答2部分(2.5分) + 洋葱答4层(2.5分) = 满分5分！', category: '分值切分' }
      ],
      step3_formula: {
        name: '“冰二洋四”对称满分模板',
        expression: 'Iceberg(2.5分) = [Above water: clothing/cuisine/architecture = easy to observe] + [Below water: norms/values/beliefs = hard to observe] ｜ Onion(2.5分) = [4 layers: Symbols → Heroes → Rituals → Values] + [The deeper, the harder it is to change]',
        symbolExplain: [
          '【PPT P9 原句直抄】：冰山部分直接套 PPT P9 底部那两句超简单的英文就够满分！',
          '【PPT P10 原句直抄】：洋葱部分直接套 PPT P10 右侧红紫字那三句英文就够满分！全是短句零难度！'
        ],
        condition: 'PPT P54 理论题 #1 专用，也可用于分析企业文化或故宫文化层次。'
      },
      step4_walkthrough: [
        { action: '先写 (1) Iceberg Model：点明 two parts（above and below the water），水上举 clothing, cuisine, architecture（easy to observe），水下举 norms, values, beliefs（hard to observe）。', why: '直接把 PPT P9 图里和图下的词串成两句话，稳拿前 2.5 分。' },
        { action: '再写 (2) Onion Model：点明 multilayered with four layers: symbols, heroes, rituals, and values。', why: '亮出洋葱四层核心关键词。' },
        { action: '补上 PPT P10 红字收尾金句：The deeper, the harder it is to change.', why: '点睛之笔，稳拿后 2.5 分，合计 5 分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '“冰二洋四”两段式作答（见上方4句模板）',
        breakdowns: [
          { label: '常见失分1：只写了一个模型', detail: '题目并列写了两个模型，只写冰山不写洋葱最多得2.5分。' },
          { label: '常见失分2：洋葱四层顺序写乱', detail: '一定要按由外向内（symbols → heroes → rituals → values）顺序写，表明你知道谁在表层谁在核心！' }
        ]
      },
      step6_summary: {
        mantra: '冰山分两截：水上衣食住易见，水下规价信难观；洋葱剥四层：符英仪价往里钻，越深越难变！',
        variations: '变式：如果只单考其中一个模型（比如 Explain the Onion Model with examples），那就把 Symbols(Olympic Rings)、Heroes(Confucius)、Rituals(Dragon Boat Festival)、Values(Benevolence/Honesty) 四个例子全写上！',
        pitfall: '再提醒一次拼写：Iceberg 结尾是 b-e-r-g（冰山），不是 burg（城堡）！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】在文化冰山模型（Iceberg Model）中，下列哪一组全部属于“水下部分（below the water）”？',
        options: [
          { key: 'A', text: 'Clothing, cuisine, and architecture' },
          { key: 'B', text: 'Norms, values, and beliefs' },
          { key: 'C', text: 'Buildings, fashion style, and national flags' },
          { key: 'D', text: 'Food, office tables, and dress codes' }
        ],
        answer: 'B',
        hint1_signal: '水下部分 = 肉眼看不见但支配人们行为的深层观念！',
        hint2_formula: '水上衣食住（clothing, cuisine, architecture）；水下规价信（norms, values, beliefs）！',
        hint3_steps: [
          '1. PPT P9 冰山图中水下明确写着：Norms, values, beliefs, etc.',
          '2. A、C、D 全是肉眼可见的表层器物。',
          '3. 选 B！'
        ]
      }
    }
  },
  {
    id: 'u1-theory-2',
    unit: 'u1',
    role: 'quiz',
    type: 'theory',
    points: 5,
    sourceTag: '🔥PPT P54 理论大纲第2母题（5分必背）',
    stem: 'Theoretical Interpretation: What are the major characteristics of culture? Explain with examples. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '1. 总括文化五大基本特征 (1.5分)', keywords: 'learned, dynamic, pervasive, integrated, and adaptive', text: '列出课本五大特征词：Culture is learned, dynamic, pervasive, integrated, and adaptive' },
      { id: 'r2', label: '2. 重点展开：文化是习得的 + 3途径 (1.75分)', keywords: 'Culture is learned (not innate) / proverbs, stories, and art', text: '展开 Culture is learned：并非天生（not innate），通过社会化及3条途径（proverbs, stories, art）习得' },
      { id: 'r3', label: '3. 重点展开：文化是动态的 + 4原因 (1.75分)', keywords: 'Culture is dynamic (constantly changing) / technological invention, disasters, cultural contact, and environmental factors', text: '展开 Culture is dynamic：随时间不断变化，主要由4大原因驱动（technological invention, disasters, cultural contact, environmental factors）' }
    ],
    sentenceTemplates: [
      '【总括五大特征句】Culture shares five basic characteristics: culture is learned, dynamic, pervasive, integrated, and adaptive.',
      '【重点1：习得性+3途径】First, culture is learned rather than innate: people acquire culture after birth mainly through proverbs, stories, and art (e.g., learning Chinese culture at the Forbidden City).',
      '【重点2：动态性+4推力】Second, culture is dynamic and constantly changing over time due to four major factors: technological invention (e.g., virtual conferences), disasters, cultural contact (e.g., Olympic Games), and environmental factors.',
      '【补充其余三特征收尾】In addition, culture is pervasive in daily life, integrated as an interconnected system, and adaptive to changing environments.'
    ],
    modelAnswerEn: 'Culture has five major characteristics: it is learned, dynamic, pervasive, integrated, and adaptive.\nFirst, culture is learned, not innate. Nobody is born with culture; people learn it through socialization and three main channels: proverbs, stories, and art (such as paintings in the Forbidden City).\nSecond, culture is dynamic, meaning it is constantly changing over time. Four major factors account for cultural change: technological invention (e.g., driverless cars, virtual conferences), disasters (e.g., plagues, wars), cultural contact (e.g., the Olympic Games, CIIE), and environmental factors (e.g., climate change, urbanization).\nFurthermore, culture is pervasive (everywhere in life), integrated (all parts connect as a whole), and adaptive.',
    modelAnswerCn: '文化具有五大主要特征：习得性（learned）、动态性（dynamic）、渗透性/普遍性（pervasive）、整体性（integrated）和适应性（adaptive）。\n第一，文化是后天习得的而非天生（not innate），人们通过社会化以及谚语、故事和艺术（如故宫文物书画）三种途径学习文化。\n第二，文化是动态变化的，随时间不断演进，主要由四大因素推动：技术发明（如视频会议）、灾难（如黑死病、二战）、文化接触（如奥运会、进博会）和环境因素（如气候变化、城市化）。\n此外，文化还无处不在地渗透于生活、各要素相互关联成整体并能适应环境变化。',
    steps7: {
      step1_plain: '大白话读题：这是 PPT 第54页列出的第2道期末理论大纲题（5分）！问“文化有哪些主要特征？”——只要先报出课本的 5 个特征形容词，再把 PPT P11–13 大篇幅讲的【习得性（3途径）】和【动态性（4原因）】展开写两句，直接惊艳全场拿满分！',
      step2_signals: [
        { word: 'Characteristics of culture', meaning: 'PPT P54 原题标题 #2 & PPT P3 导图“五特征·习得/动态...”', category: '考纲第2母题' },
        { word: 'learned + dynamic', meaning: 'Unit 1 Part B 和 Part C 整整两节的大标题！', category: '展开主力点' }
      ],
      step3_formula: {
        name: '“五词亮剑 + 双核展开（1+3+4）”满分法',
        expression: '总报5词(learned, dynamic, pervasive, integrated, adaptive) + 展开Learned(not innate + 3 ways: proverbs/stories/art) + 展开Dynamic(constantly changing + 4 factors: T-D-C-E)',
        symbolExplain: [
          '【5词口诀】：L-D-P-I-A（学动渗整适：Learned 习得、Dynamic 动态、Pervasive 渗透、Integrated 整体、Adaptive 适应）',
          '【为什么重点展开前两个？】：因为课本 Unit 1 Part B 专门讲 Culture is learned（3途径），Part C 专门讲 Culture is dynamic（4原因），这正是老师PPT第11-13页的全部干货！'
        ],
        condition: '专杀 PPT P54 理论大纲第2题！'
      },
      step4_walkthrough: [
        { action: '第1句总起报出5个形容词：Culture is learned, dynamic, pervasive, integrated, and adaptive.', why: '一上来把课本原装5特征全亮出来，阅卷老师立刻知道你吃透了教材。' },
        { action: '第2句展开 Learned：强调 not innate（非天生），顺手把 PPT P11 的 proverbs, stories, and art 写进去。', why: '把 Part B 核心浓缩进一句话。' },
        { action: '第3句展开 Dynamic：强调 constantly changing over time，顺手把 PPT P12 的 technological invention, disasters, cultural contact, and environmental factors 写进去。', why: '把 Part C 核心浓缩进一句话，踩点密不透风！' },
        { action: '第4句用一句话带过 pervasive, integrated, adaptive 收尾。', why: '首尾呼应，结构完整拿满5分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '“总报5词 + 重点展开习得3途径与动态4原因”（见上方模板）',
        breakdowns: [
          { label: '常见失分1：把洋葱模型当成“文化的特征”去答', detail: '审清题目！Iceberg/Onion 是 Cultural Models（文化模型，第1题），Characteristics of culture 是文化的性质特征（learned, dynamic 等，第2题），千万别答串题！' },
          { label: '常见失分2：如果考场一时忘掉 pervasive/integrated 怎么办？', detail: '就算只写出最核心的 learned 和 dynamic 并把“3途径+4原因”详细展开配好例子，也能稳拿 4~4.5 分！所以核心中的核心就是 Learned + Dynamic！' }
        ]
      },
      step6_summary: {
        mantra: '文化五性先报齐：学(Learned)动(Dynamic)渗(Pervasive)整(Integrated)适(Adaptive)；学靠谚故艺三路，动因技灾接环四推力！',
        variations: '变式：若考小题 "List the four major factors that account for the dynamic change of culture"，直接答第3句里的那四个词即可！',
        pitfall: '区分 Models（模型 = Iceberg & Onion）和 Characteristics（特征 = Learned, Dynamic...）这两个英文题目词！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】Which of the following sets accurately lists the basic characteristics of culture in Unit 1?',
        options: [
          { key: 'A', text: 'Innate, static, isolated, simple, and fixed' },
          { key: 'B', text: 'Learned, dynamic, pervasive, integrated, and adaptive' },
          { key: 'C', text: 'Sender, encoding, channel, decoding, and feedback' },
          { key: 'D', text: 'Honeymoon, crisis, adjustment, and biculturalism' }
        ],
        answer: 'B',
        hint1_signal: '先踢掉 innate/static（天生/静止=全错），再踢掉跨章词（C是沟通要素，D是U曲线）！',
        hint2_formula: '学动渗整适 = Learned, dynamic, pervasive, integrated, and adaptive！',
        hint3_steps: [
          '1. A 里的 innate 和 static 与文化特征完全相反；C 属于 Unit 2；D 属于 Unit 4。',
          '2. B 完整列出了课本 Unit 1 的五大文化基本特征。',
          '3. 选 B！'
        ]
      }
    }
  },

  // ==================== UNIT 2 ====================
  {
    id: 'u2-mcq-1',
    unit: 'u2',
    role: 'example',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1选择#3 · PPT P4/P15沟通九要素',
    stem: 'How many components are involved in the process of communication?',
    options: [
      { key: 'A', text: '7' },
      { key: 'B', text: '8' },
      { key: 'C', text: '9' },
      { key: 'D', text: '10' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '大白话读题：完整的沟通过程一共包含**几个**组成要素？（纯数字秒杀送分题！）',
      step2_signals: [
        { word: 'How many components', meaning: '多少个组成要素（PPT P4 思维导图明确写着“沟通九要素 Components”！）', category: '数字直击词' },
        { word: 'process of communication', meaning: '沟通过程（Unit 2 Part A）', category: '章节定位' }
      ],
      step3_formula: {
        name: '沟通九要素“4+3+2=9”清点口诀',
        expression: '[发编信渠 4] (Sender, Encoding, Message, Channel) + [收解反 3] (Receiver, Decoding, Feedback) + [语境噪音 2] (Context, Noise) = 9 Components！',
        symbolExplain: [
          '【为什么有人在PPT P15图上数成8个？】：因为 PPT P15 图中间那个框里同时写了 `Channel` 和 `message` 两行词！很多粗心同学把它们看成1个框数成了8，但它们是**渠道**和**信息**两个独立要素（PPT P4 导图明确写着：沟通九要素）！'
        ],
        condition: '适用于问沟通要素数量或识别哪项属于沟通九要素的题目。'
      },
      step4_walkthrough: [
        { action: '看到 How many components ... in communication，直接调出 PPT P4 导图原词“沟通九要素”。', why: '数字记忆最快最准。' },
        { action: '默数验证：Sender(1), Encoding(2), Message(3), Channel(4), Receiver(5), Decoding(6), Feedback(7), Context(8), Noise(9)。', why: '双重确认不是8也不是7（7是Unit 2的文化七层次 Seven levels，别串台！）。' },
        { action: '秒选 C. 9！', why: 'Quiz 1 真题原版验证答案。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. 9',
        breakdowns: [
          { label: 'A. 7（错）', detail: '7 是文化七层次（Seven levels of culture）或非言语七功能（Unit 6）或文化冲击七形式（Unit 4），不是沟通要素数量！' },
          { label: 'B. 8（错，头号陷阱！）', detail: '看 PPT P15 流程图时把同一个灰框里的 Channel 和 message 数成了一个，少算了1个！' },
          { label: 'C. 9（对 ✅）', detail: 'PPT P4 明确标定“沟通九要素”，Quiz 1 标准答案即为 9。' },
          { label: 'D. 10（错）', detail: '凑数干扰项。' }
        ]
      },
      step6_summary: {
        mantra: '发编信渠收解反，语境噪音一共九（9）！千万别被同框骗成八！',
        variations: '变式：单考其中某个要素的定义，最常考 Context（setting or situation 场景情境）、Encoding（发信人选词编码）和 Decoding（收信人理解解码）。',
        pitfall: '本门课“数字题”防串表：沟通要素=9；文化层次/冲击形式/非言语功能=7；翻译难题/文化特征=5；洋葱层数/动态原因/Hofstede维度/U曲线阶段/噪音分类/态度障碍=4；身份阶段/学文化途径/空间分类=3！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】Which component of communication refers to the setting or situation within which communication takes place?',
        options: [
          { key: 'A', text: 'Channel' },
          { key: 'B', text: 'Feedback' },
          { key: 'C', text: 'Context' },
          { key: 'D', text: 'Noise' }
        ],
        answer: 'C',
        hint1_signal: '圈出 setting or situation within which communication takes place（沟通发生的背景环境或情境场合）！',
        hint2_formula: '通道工具 = Channel；回应 = Feedback；背景情境(setting/situation) = Context；干扰 = Noise！',
        hint3_steps: [
          '1. setting or situation 指沟通所处的环境与场合背景。',
          '2. 在沟通九要素中对应 Context（语境/环境 —— Quiz 1 选择第5题原题！）。',
          '3. 选 C. Context！'
        ]
      }
    }
  },
  {
    id: 'u2-mcq-2',
    unit: 'u2',
    role: 'practice',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1选择#7 · PPT P17四大态度障碍核心题',
    stem: 'Which of the following problems means negatively judging the aspects of another culture by the standards of one\'s own culture?',
    options: [
      { key: 'A', text: 'Ethnocentrism' },
      { key: 'B', text: 'Prejudice' },
      { key: 'C', text: 'Racism' },
      { key: 'D', text: 'Stereotyping' }
    ],
    answer: 'A',
    steps7: {
      step1_plain: '大白话读题：拿“自己文化的标准”当尺子，去负面评判别的文化（觉得别人跟我们不一样就是落后不对），这种毛病叫什么？',
      step2_signals: [
        { word: 'negatively judging ... another culture', meaning: '负面评价另一种文化', category: '动作词' },
        { word: 'by the standards of one\'s own culture', meaning: '用自己文化的标准（🔥PPT P17 第二段一字不差的原句！）', category: '一剑封喉题眼' }
      ],
      step3_formula: {
        name: '四大态度障碍“题眼一秒锁死”公式',
        expression: 'standards of own culture / own culture is superior → Ethnocentrism；fixed, oversimplified / negative or positive → Stereotyping；before you meet them / irrational dislike → Prejudice；race / most extreme → Racism',
        symbolExplain: [
          '【Ethnocentrism】：ethno(民族) + centrism(中心主义) = 以自我文化为中心制定标准评判他人',
          '这四个词每次都一起出现在 A/B/C/D 选项里，背熟上面4组专属题眼就能百发百中！'
        ],
        condition: '适用于 Unit 2 与 Unit 4 所有考察四大负面态度障碍的选择、判断与匹配题。'
      },
      step4_walkthrough: [
        { action: '扫一眼题干末尾黄金短语：`by the standards of one\'s own culture`。', why: '这是 PPT P17 专门标紫重点讲解的民族中心主义第二条核心定义。' },
        { action: '对照四个选项，直接锁定 A. Ethnocentrism（民族中心主义）。', why: '其余三项均无“以本文化标准去量他文化”的含义。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'A. Ethnocentrism',
        breakdowns: [
          { label: 'A. Ethnocentrism（对 ✅）', detail: 'PPT P17 原句：Ethnocentrism refers to negatively judging aspects of another culture by the standards of one’s own culture.' },
          { label: 'B. Prejudice（错）', detail: '偏见的题眼是 irrational dislike/hatred（非理性厌恶）或 judging someone before you even meet them（未见先判）。' },
          { label: 'C. Racism（错）', detail: '种族主义的题眼是 one race is superior or inferior / discrimination based on race / most extreme and harmful。' },
          { label: 'D. Stereotyping（错）', detail: '刻板印象的题眼是 fixed, oversimplified belief 或 negative or positive judgments based on group membership。' }
        ]
      },
      step6_summary: {
        mantra: '自家标准量别人 = Ethnocentrism；固定简化贴标签 = Stereotype；未见先恶无理由 = Prejudice；按种歧视最极端 = Racism！',
        variations: '变式：把题干换成 "Which attitude is a fixed, oversimplified belief about a group of people that can be negative or positive?" → 立马改选 D. Stereotyping！',
        pitfall: 'Ethnocentrism 拼写较长（Ethno-centr-ism），如果出在填空题记得拆成“民族 ethno + 中心 centr + 主义 ism”三截来拼！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】Which of the four attitudinal barriers refers to a preconceived judgment without proper reason—meaning "judging someone before you even meet them"?',
        options: [
          { key: 'A', text: 'Ethnocentrism' },
          { key: 'B', text: 'Stereotyping' },
          { key: 'C', text: 'Prejudice' },
          { key: 'D', text: 'Racism' }
        ],
        answer: 'C',
        hint1_signal: '圈出 preconceived（先入为主的）+ judging someone before you even meet them（PPT P19 紫字原句！）！',
        hint2_formula: 'pre-(预先) + judice(判断) = 还没见面就预先判别人不好 = Prejudice（偏见）！',
        hint3_steps: [
          '1. 题干引号内直接引用了 PPT P19 Prejudice 的紫字核心解释。',
          '2. 词根 pre-(在…之前) 正好对应 before you even meet them！',
          '3. 选 C. Prejudice！'
        ]
      }
    }
  },
  {
    id: 'u2-mcq-3',
    unit: 'u2',
    role: 'quiz',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1选择#9 · PPT P4跨文化商务沟通四技能',
    stem: 'Which of the following is NOT one of the tips on how to achieve effective intercultural business communication?',
    options: [
      { key: 'A', text: 'Taking the time to learn' },
      { key: 'B', text: 'Focusing on personal interests only' },
      { key: 'C', text: 'Seeking assistance' },
      { key: 'D', text: 'Incorporating what we\'ve learned' }
    ],
    answer: 'B',
    steps7: {
      step1_plain: '大白话读题：下面哪一项**不是（NOT）**做好跨文化商务沟通的正确技巧？（反向送分题，一眼就能看出谁是自私反派！）',
      step2_signals: [
        { word: 'NOT one of the tips', meaning: '不是技巧之一（🚨反向提问，选错误的那个！）', category: '反向词' },
        { word: 'effective intercultural business communication', meaning: '有效跨文化商务沟通技能（PPT P4 Part C 四技能）', category: '考点定位' }
      ],
      step3_formula: {
        name: 'Unit 2 四大沟通技能正选/反排公式',
        expression: '四大正统技能 = ①Taking time to learn(花时间学) + ②Reflecting on bias(自省偏见) + ③Seeking assistance(寻求帮助) + ④Incorporating what we\'ve learned(内化运用) → 出现 personal interests only 必是假货！',
        symbolExplain: [
          '【only（仅仅只顾自己利益）】：既自私又带绝对化词 only，在跨文化合作里肯定行不通！',
          '【顺带记案例模板】：A、C、D 这三个正确选项就是我们在30分案例题第2问里给经理提建议的三个官方小标题！'
        ],
        condition: '适用于考察跨文化商务沟通技能的选择题、判断题及案例题建议构建。'
      },
      step4_walkthrough: [
        { action: '圈出大写或醒目的否定词 NOT。', why: '明确目标是揪出错误做法。' },
        { action: '核对 A(花时间学习)、C(寻求帮助)、D(把学到的内化运用)，全是 PPT P4 导图里的正牌技能。', why: '三个正面技能全部排除。' },
        { action: '锁定 B. Focusing on personal interests only（只盯着个人私利）。', why: '跨文化合作需要双赢与尊重，只顾私利只会搞砸合作。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'B. Focusing on personal interests only',
        breakdowns: [
          { label: 'A / C / D（均属于正确技巧，故不选）', detail: '对应 PPT P4“花时间学习·自省偏见·寻求帮助·内化运用”四大跨文化商务沟通技能。' },
          { label: 'B（对 ✅，它不是正确技巧！）', detail: '只顾个人私利违背跨文化合作精神，符合题干 NOT 的要求。' }
        ]
      },
      step6_summary: {
        mantra: '沟通四技记心间：花时学、自省偏、求帮助、内化用；只顾私利（only）踢出局！',
        variations: '变式：把这道题的 A、C、D 三个选项背下来，做案例题最后一问“Give advice”时直接抄上去当三个分段标题，白捡6分！',
        pitfall: '还是那句话：看清题干里的 NOT，别一上来看到 A 很眼熟就顺手勾了 A！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】Which of the four negative attitudes is described in the PPT as "discrimination based on race" and "the most extreme and harmful of these four attitudes"?',
        options: [
          { key: 'A', text: 'Ethnocentrism' },
          { key: 'B', text: 'Stereotyping' },
          { key: 'C', text: 'Prejudice' },
          { key: 'D', text: 'Racism' }
        ],
        answer: 'D',
        hint1_signal: '看到 discrimination based on race（基于种族的歧视）+ most extreme and harmful（最极端最有害 —— PPT P20原句）！',
        hint2_formula: 'race + most extreme and harmful = Racism（种族主义）！',
        hint3_steps: [
          '1. PPT P20 原文：It’s discrimination based on race. It’s the most extreme and harmful of these four attitudes.',
          '2. 对应第四种最恶劣的态度障碍 Racism。',
          '3. 选 D. Racism！'
        ]
      }
    }
  },
  {
    id: 'u2-tf-1',
    unit: 'u2',
    role: 'example',
    type: 'tf',
    points: 2,
    sourceTag: '参考Quiz1判断#6 · PPT P15编解码双胞胎经典坑',
    stem: 'Decoding refers to the activity during which the sender must choose certain words or nonverbal methods to send an intended message.',
    answer: 'F',
    steps7: {
      step1_plain: '大白话读题：这句话说“解码（Decoding）是指**发送者（sender）**挑选特定词语或动作把消息发出去的过程”——对还是错？',
      step2_signals: [
        { word: 'Decoding', meaning: '解码（本该是接收者 Receiver 干的活！）', category: '主语概念' },
        { word: 'the sender ... send an intended message', meaning: '发送者选词发消息（这明明是编码 Encoding 的定义！）', category: '偷换定义证据' }
      ],
      step3_formula: {
        name: 'Encoding vs. Decoding 角色绑定公式',
        expression: 'Sender（发件人打包选词发出）= Encoding（编码）；Receiver（收件人拆包读懂意思）= Decoding（解码） → 交叉配对必判 F！',
        symbolExplain: [
          '【前缀记忆】：En- = 装进去打包（发信人把想法装进词里）；De- = 拆开破译（收信人把词拆回想法）！',
          '题干主语写 Decoding，后面却写 the sender ... send，典型的老师“换头术”！'
        ],
        condition: '专杀沟通九要素中 Encoding 和 Decoding 互换定义的判断题与选择题。'
      },
      step4_walkthrough: [
        { action: '看句首主语：Decoding（解码）。', why: '心里立刻预期后面应该出现 receiver（接收者理解信息）。' },
        { action: '往后读却发现了 `the sender must choose certain words ... to send`（发送者选词发送）。', why: '抓获偷换现行犯！发送者选词发送叫做 Encoding（编码）！' },
        { action: '果断填 F！', why: '张冠李戴必错。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'F（错误）',
        breakdowns: [
          { label: '为什么错', detail: '把 Encoding（编码）的定义安到了 Decoding（解码）头上！PPT P15 流程图清清楚楚画着：Sender → Encoding → Channel/message → Decoding → Receiver。' }
        ]
      },
      step6_summary: {
        mantra: '发信选词叫编码（Sender → Encoding），收信读懂叫解码（Receiver → Decoding）；串门一律判 F！',
        variations: '变式1：把句首 Decoding 改成 Encoding → 立刻变成 T！变式2：判断 "The conversations at the Canton Fair can be called international, interracial and interethnic communication." → 广交会多国多族客商云集，同一场景可重叠多种交际形式（PPT P4），填 T！',
        pitfall: 'En- 和 De- 只差前两个字母，读题第一眼一定要看清词头！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：The conversations at the Canton Fair (广交会) can simultaneously be called international, interracial, and interethnic communication.',
        answer: 'T',
        hint1_signal: '看到 Canton Fair（广交会：来自不同国家、不同人种肤色、不同民族文化传统的客商同场交流）！',
        hint2_formula: 'PPT P4 Part B 明确指出：“同一场景可同时属于多种交际形式”！',
        hint3_steps: [
          '1. 广交会上有不同国籍（international）、不同人种（interracial）与不同民族文化背景（interethnic）的商务人士交流。',
          '2. 符合 PPT P4 形式特点与 Quiz 1 判断第7题标准答案。',
          '3. 填 T！'
        ]
      }
    }
  },
  {
    id: 'u2-fill-1',
    unit: 'u2',
    role: 'example',
    type: 'fill',
    points: 2,
    sourceTag: '🔥PPT P47-48 填空官方原题 #5',
    stem: '__________ occurs when the sender and the receiver exchanging messages are of different races.',
    answer: 'Interracial communication',
    acceptedAnswers: ['interracial communication', 'interracial'],
    grammarClue: '横线在句首作整个句子的主语（谓语是三单动词 occurs），必须填完整名词短语 Interracial communication（首字母大写，注意双 r）！',
    spellingTip: 'Inter + racial = Interracial（中间有两个 r：I-n-t-e-r-r-a-c-i-a-l）+ communication',
    steps7: {
      step1_plain: '大白话读题：这是老师复习 PPT 第47-48页官方填空第5题！当互发消息的发送者和接收者属于“不同种族（different races）”时，发生的叫什么沟通？',
      step2_signals: [
        { word: 'different races', meaning: '不同种族/人种（直接把 races 变形为形容词 interracial！）', category: '词根直推题眼' },
        { word: 'occurs (句首主语空)', meaning: '空后直接是动词 occurs，后面没有印 communication 这个词，所以你自己要把 communication 一起写上！', category: '语法完整性警报' }
      ],
      step3_formula: {
        name: '四大交际形式“尾词变前缀”填空法',
        expression: 'different nations → International communication；different races → Interracial communication；different ethnic groups/cultures → Interethnic communication；same culture → Intracultural communication',
        symbolExplain: [
          '【race → racial → Interracial】：题干最后一个词 races 直接给出了词根，前面加跨文化前缀 Inter-，后面加名词 communication！',
          '【为什么必须写上 communication？】：看空后面紧跟的是动词 `occurs`，如果只写形容词 Interracial，句子就缺了核心名词主语；而且 PPT P48 红字标准答案明确写的是完整两词：**Interracial communication**！'
        ],
        condition: 'PPT P48 官方填空题原题，同时提醒即使 PPT P46 写了重点看1,3,4,5,6,8，Unit 2 这四个词也必须在填空词表里备好！'
      },
      step4_walkthrough: [
        { action: '先抓句尾灵魂线索词：`of different races`（不同种族）。', why: '对应 PPT P16 第二行：Interracial（跨种族交流）= different biology / races。' },
        { action: '检查横线右侧单词：直接是动词 `occurs`，没有印 `communication`。', why: '确认必须补齐名词 `communication` 构成完整主语。' },
        { action: '仔细拼写 `Interracial communication`（特别检查 Inter- 和 -racial 交界处有两个 r！）。', why: '单 r 拼错（Interacial）是考场扣分重灾区！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'Interracial communication',
        breakdowns: [
          { label: '常见错法1：少写一个 r 拼成 Interacial', detail: 'Inter 结尾有个 r，racial 开头有个 r，合起来必须是双 r（Interracial）！' },
          { label: '常见错法2：漏写后面的 communication', detail: '空后没有名词，只写一个形容词作主语不完整，按 PPT P48 红字标答务必写全 Interracial communication！' },
          { label: '常见错法3：误填 International 或 Interethnic', detail: 'nations 才填 International，cultures/ethnic 才填 Interethnic，看到 races 只填 Interracial！' }
        ]
      },
      step6_summary: {
        mantra: '句尾看见 races，句首必写 Interracial（双r！）加 communication！',
        variations: '变式：如果把句尾 different races 换成 different nations → 填 International communication；换成 the same culture → 填 Intracultural communication！',
        pitfall: '双 r 警告：Inter + racial = Inte【rr】acial！默念三遍“双r双r双r”！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空：__________ communication occurs between members who share the same culture.',
        answer: 'Intracultural',
        acceptedAnswers: ['intracultural'],
        hint1_signal: '看到句尾 share the same culture（共享同一种文化 —— PPT P16 第四行）+ 空后已经印了 communication！',
        hint2_formula: 'same culture = 文化内部 = Intra- + cultural → Intracultural！（空后已有 communication 不用重复写）',
        hint3_steps: [
          '1. PPT P16 第四行：Intracultural（文化内交流）= same culture。',
          '2. 空后已有 communication，故横线只填 Intracultural！'
        ]
      }
    }
  },

  // ==================== UNIT 4 ====================
  {
    id: 'u4-mcq-1',
    unit: 'u4',
    role: 'example',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1选择#8 · PPT P33 U曲线四阶段',
    stem: 'Which period of intercultural adaptation can be referred to as the recovery stage?',
    options: [
      { key: 'A', text: 'The honeymoon period' },
      { key: 'B', text: 'The crisis period' },
      { key: 'C', text: 'The adjustment period' },
      { key: 'D', text: 'The biculturalism period' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '大白话读题：在跨文化适应的 U 型曲线四个阶段里，哪一个阶段可以被称为“**恢复期（the recovery stage）**”？（就是刚从谷底爬起来、慢慢回血恢复的那个阶段！）',
      step2_signals: [
        { word: 'intercultural adaptation', meaning: '跨文化适应（Unit 4 Part D U型曲线）', category: '考点定位' },
        { word: 'the recovery stage', meaning: '恢复阶段（从危机谷底往右上方爬坡回血！）', category: '核心题眼' }
      ],
      step3_formula: {
        name: 'U 曲线四阶段“位置别名”秒配公式',
        expression: '①Honeymoon(初到兴奋高位) → ②Crisis(跌入冲击谷底) → ③Adjustment(爬坡恢复期 = Recovery stage!) → ④Biculturalism(彻底适应双文化高位)',
        symbolExplain: [
          '【为什么 Recovery 是第3阶段 Adjustment 而不是第4阶段？】：Recovery 的意思是“正在恢复回升（爬坡中）”，第2阶段生病跌到谷底（Crisis），第3阶段开始慢慢调整恢复（Adjustment = Recovery），第4阶段已经完全康复自如了（Biculturalism）！'
        ],
        condition: '适用于考察 U 曲线各阶段特征、顺序与别称的选择、填空及理论题。'
      },
      step4_walkthrough: [
        { action: '在脑海里画出 PPT P33 的大蓝色字母 U：左上(1.Honeymoon) → 底部(2.Crisis) → 右侧半山腰(3.Adjustment) → 右上顶端(4.Biculturalism)。', why: '图像记忆一眼看清谁在“恢复爬坡”。' },
        { action: '把题眼 `recovery stage`（恢复期）对准从谷底往回爬的第3个圆点。', why: '经历第2阶段危机后开始学会解决问题、情绪回暖，正是调整恢复期。' },
        { action: '锁定 C. The adjustment period！', why: 'Quiz 1 选择第8题官方黄底标准答案。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. The adjustment period',
        breakdowns: [
          { label: 'A. The honeymoon period（错）', detail: '蜜月期刚来还没遭受打击呢，谈不上“恢复（recovery）”。' },
          { label: 'B. The crisis period（错）', detail: '危机期正跌在最痛苦的谷底遭受文化冲击，还没开始恢复。' },
          { label: 'C. The adjustment period（对 ✅）', detail: '调整期位于U曲线右侧上升段，开始适应当地规范、情绪回升，又称恢复期（recovery stage）。' },
          { label: 'D. The biculturalism period（错）', detail: '双文化期已经是最终圆满适应状态（full adaptation），不是正在恢复的过渡爬坡期。' }
        ]
      },
      step6_summary: {
        mantra: '一蜜月（兴奋），二危机（谷底），三调整（Recovery恢复爬坡），四双文（圆满自如）！',
        variations: '变式：如果题干问 "During the initial phase... excited, curious, and optimistic"（PPT P49填空#5），那就选第1阶段 Honeymoon！',
        pitfall: '千万别在 Crisis（谷底生病）和 Biculturalism（彻底痊愈）上栽跟头，“正在恢复中（recovery）”永远对应老三 Adjustment！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空（PPT P49-50 官方原题 #5）：During the initial phase of entering a new culture, individuals often feel excited, curious, and optimistic. This is known as the ________ stage of cultural adjustment.',
        answer: 'Honeymoon',
        acceptedAnswers: ['honeymoon'],
        hint1_signal: '看到 initial phase（最初阶段）+ excited, curious, and optimistic（兴奋、好奇、乐观）！',
        hint2_formula: 'U曲线第1站初来乍到看啥都新鲜开心 = Honeymoon（蜜月期）！',
        hint3_steps: [
          '1. 刚进入新文化的最初兴奋乐观期对应 U 曲线第一阶段。',
          '2. 对应 PPT P50 第5题红字标准答案：Honeymoon（首字母大写小写均通，按PPT写 Honeymoon 最标准）！'
        ]
      }
    }
  },
  {
    id: 'u4-tf-1',
    unit: 'u4',
    role: 'practice',
    type: 'tf',
    points: 2,
    sourceTag: '参考Quiz1判断#13 & #14 · PPT P6跨文化适应与W曲线',
    stem: 'When people return home after an extended stay in a foreign culture, they will never experience any culture shock in their native culture.',
    answer: 'F',
    steps7: {
      step1_plain: '大白话读题：一个人在国外待了很长时间后回到自己老家祖国，他在自己的母国文化里“**绝对不会（never）**经历任何文化冲击”——对还是错？',
      step2_signals: [
        { word: 'return home after an extended stay', meaning: '在国外长住后回国（触发 PPT P6 思维导图最底下一行：W曲线！）', category: '场景信号' },
        { word: 'never experience any culture shock', meaning: '绝不会经历任何文化冲击（🚨绝对化词 never + any 双重红灯警报！）', category: '绝对化排雷词' }
      ],
      step3_formula: {
        name: '绝对词警报 + W 曲线（返乡文化冲击）公式',
        expression: '出国经历 1 个 U（异国文化冲击）+ 回国再经历 1 个 U（Reverse culture shock 返乡文化冲击）= W-curve → 说回国 never 冲击必判 F！',
        symbolExplain: [
          '【为什么回自己家还会文化冲击？】：在国外待久了习惯了外国的生活节奏，等回国发现国内变化巨大、亲友观念也变了，反而觉得家乡陌生不适应，这就叫逆向/返乡文化冲击，两个 U 连起来就是 PPT P6 的 **W 曲线**！',
          '【never ... any】：判断题头号死亡绝对词组合，直接亮红灯！'
        ],
        condition: '适用于考察 W-curve、Reverse culture shock 以及短期/长期适应特征的判断题。'
      },
      step4_walkthrough: [
        { action: '先抓绝对化否定词 `never ... any`（绝不……任何）。', why: '触发判断题第一排雷雷达。' },
        { action: '回忆 PPT P6 Part D 导图最底部的“W曲线”：出国适应+回国再适应（返乡文化冲击）。', why: '理论直接证伪了“回国绝不会有文化冲击”的说法。' },
        { action: '稳稳填 F！', why: 'Quiz 1 判断第14题原题标准答案即为 F。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'F（错误）',
        breakdowns: [
          { label: '为什么错', detail: '长期旅居海外者回国后往往会经历“逆向/返乡文化冲击（reverse / re-entry culture shock）”，这正是跨文化适应中 W 型曲线（W-curve）所描述的第二波冲击。' }
        ]
      },
      step6_summary: {
        mantra: '出国一个U，回国再加U，合体变成W（返乡也有冲击）；看见 never 冲击直接打 F！',
        variations: '变式1："Intercultural adaptation is a short-term adaptation process into a new culture."（Quiz 1 判断#13）→ 错（F），跨文化适应是长期（long-term）过程！变式2："Anxiety and uncertainty are always inextricably bound up with each other."（Quiz 1 判断#10）→ 对（T），这是PPT P6原话真命题！',
        pitfall: '注意区分唯一带 always 却是 T 的原话：Anxiety and uncertainty（焦虑与不确定性总是紧密交织 → T）；而带 never 冲击、born with 天生、short-term 短期适应 全是 F！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：Intercultural adaptation is a short-term adaptation process into a new culture.',
        answer: 'F',
        hint1_signal: '盯紧 short-term（短期的）！走完蜜月→危机→调整→双文化四个阶段能是几天短期的事吗？',
        hint2_formula: '跨文化适应是长期渐进过程（long-term process），说 short-term 必判 F！',
        hint3_steps: [
          '1. 走完 U 型曲线四阶段并内化适应新文化需要漫长时间，绝非短期（short-term）过程。',
          '2. 对应 Quiz 1 判断第13题标准答案：填 F！'
        ]
      }
    }
  },
  {
    id: 'u4-fill-1',
    unit: 'u4',
    role: 'example',
    type: 'fill',
    points: 2,
    sourceTag: '🔥PPT P49-50 填空官方原题 #2',
    stem: '__________ refers broadly to the process of increasing our level of fitness to meet the demands of a new cultural environment.',
    answer: 'Intercultural adaptation',
    acceptedAnswers: ['intercultural adaptation'],
    grammarClue: '句首作主语，谓语是三单 refers，填完整专有名词短语 Intercultural adaptation（首字母大写）。',
    spellingTip: 'Inter-cul-tu-ral + a-dap-ta-tion（重点：adapt + ation = adaptation，中间有 ta，别少写成 adaption！）',
    steps7: {
      step1_plain: '大白话读题：这是复习 PPT 第49-50页官方填空第2题！“广义上指提升我们的适配水平（increasing our level of fitness），以满足新文化环境要求的过程”叫什么？',
      step2_signals: [
        { word: 'process of increasing our level of fitness', meaning: '提升我们适配水平的过程（PPT P6 Part D 定义原句：“提升适配水平以满足新文化环境要求的过程”！）', category: '黄金定义题眼' },
        { word: 'meet the demands of a new cultural environment', meaning: '满足新文化环境的要求', category: '场景印证词' }
      ],
      step3_formula: {
        name: 'Unit 4 两大核心名词填空区分公式',
        expression: 'increasing level of fitness（提升适配水平的好过程）→ Intercultural adaptation；feeling of anxiety, uncertainty and confusion（焦虑困惑的坏感受）→ culture shock',
        symbolExplain: [
          '【process + fitness（越变越适应的过程）】：选正向适应词 **Intercultural adaptation**（PPT P50 #2 红字标答）！',
          '【feeling + anxiety/confusion（难受的冲击感）】：选痛苦冲击词 **culture shock**（PPT P50 #3 红字标答）！'
        ],
        condition: '专攻 PPT P49–50 第2题和第3题这两道极易填混的 Unit 4 官方填空题！'
      },
      step4_walkthrough: [
        { action: '抓题干核心词：`process of increasing our level of fitness`（提升适配度的过程）。', why: '看到“过程 + 提升适配度”，确定不是痛苦冲击，而是跨文化适应。' },
        { action: '调出 PPT P50 第2题红字原词：`Intercultural adaptation`。', why: '不能只写 adaptation，加上 Intercultural 才完全对齐官方红字标答！' },
        { action: '逐字母核对 `adaptation`：a-d-a-p-t-a-t-i-o-n（确认有两个 ta/ti 音节）。', why: '杜绝拼写痛失2分。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'Intercultural adaptation',
        breakdowns: [
          { label: '常见错法1：误填成 culture shock', detail: '看到句尾 new cultural environment 没细读前面就瞎填 culture shock——看清前面是 increasing our level of fitness（提升适应能力），这是适应过程而非冲击！' },
          { label: '常见错法2：拼错成 Intercultural adaption', detail: '标准学术名词必须写 adaptation（adapt + -ation）！' }
        ]
      },
      step6_summary: {
        mantra: '提升 fitness（适配度）填 Intercultural adaptation；焦虑 confusion（困惑感）填 culture shock！',
        variations: '变式：紧接着做下面这道 Step 7 小自测——就是 PPT P49-50 紧挨着的第3道官方填空原题！两题对比记一辈子不忘！',
        pitfall: '首字母句首记得大写 `Intercultural adaptation`！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空（PPT P49-50 官方原题 #3）：The feeling of anxiety, uncertainty and confusion when entering a new culture is called _________.',
        answer: 'culture shock',
        acceptedAnswers: ['culture shock', 'cultural shock'],
        hint1_signal: '这次开头是 The feeling of anxiety, uncertainty and confusion（进入新文化时焦虑、不确定和困惑的感受）！',
        hint2_formula: '痛苦困惑感受 = culture shock（PPT P50 #3 红字标准答案）！',
        hint3_steps: [
          '1. 题干描述的是初入异国文化时的焦虑与迷茫冲击感。',
          '2. PPT P50 第3题红字官方答案为：culture shock（注意写 culture shock 最贴合红字原词）！'
        ]
      }
    }
  },
  {
    id: 'u4-match-1',
    unit: 'u4',
    role: 'practice',
    type: 'match',
    points: 7,
    sourceTag: '🔥PPT P51点名必看：Unit 4 Part C 文化冲击7形式配对训练',
    stem: 'Match each of the 7 specific situations below with the corresponding form of Culture Shock in Unit 4 Part C (PPT Page 32 & Page 51 designated focus).',
    boxes: [
      { id: 'lang', title: 'Language shock（语言冲击）' },
      { id: 'role', title: 'Role shock（角色冲击）' },
      { id: 'trans', title: 'Transition shock（过渡冲击）' },
      { id: 'fatigue', title: 'Culture fatigue（文化疲劳）' },
      { id: 'edu', title: 'Education shock（教育冲击）' },
      { id: 'stress', title: 'Adjustment stress（适应压力）' },
      { id: 'dist', title: 'Culture distance（文化距离）' }
    ],
    items: [
      { num: 1, text: 'Feeling lost because you cannot understand local idioms, accents, or the host language', answer: 'lang' },
      { num: 2, text: 'A senior manager losing his familiar authority and social status rules in an overseas branch', answer: 'role' },
      { num: 3, text: 'Feeling totally exhausted and drained from constantly forcing yourself to act politely in foreign ways every day', answer: 'fatigue' },
      { num: 4, text: 'An international student struggling with unfamiliar classroom debates and grading systems abroad', answer: 'edu' },
      { num: 5, text: 'Disorientation caused by moving out of a familiar home environment into a completely strange living setting', answer: 'trans' },
      { num: 6, text: 'Ongoing physical and mental tension experienced while trying to modify behavior to fit host norms', answer: 'stress' },
      { num: 7, text: 'The huge overall gap between one’s home culture and a vastly different host culture', answer: 'dist' }
    ],
    steps7: {
      step1_plain: '大白话读题：PPT 第51页在 Matching 考纲里专门红字点名要认真看 `Unit 4 part C`（也就是 PPT 第32页那张圆环图里的 7 种文化冲击形式）！这道题帮你把全部 7 个圆环名词和它们对应的真实场景一次性配熟！',
      step2_signals: [
        { word: '7 forms of Culture Shock', meaning: 'PPT P32 七个紫色方框：Language / Role / Transition / Culture fatigue / Education / Adjustment stress / Culture distance', category: 'PPT P51点名考点' }
      ],
      step3_formula: {
        name: '文化冲击 7 形式“抓同义词”秒配公式',
        expression: 'language/idioms → Language shock；authority/status role → Role shock；exhausted/drained → Culture fatigue；student/classroom → Education shock；moving/strange setting → Transition shock；tension/pressure → Adjustment stress；gap between home & host → Culture distance',
        symbolExplain: [
          '【每个英文名称自带破题密码】：fatigue = 疲惫（找 exhausted）；role = 身份角色（找 status/authority）；transition = 搬迁过渡（找 moving）；distance = 距离差距（找 gap）！'
        ],
        condition: '专攻 PPT P51 点名的 Unit 4 Part C Matching 题及选择题（如 Quiz 1 判断#12 Language shock）！'
      },
      step4_walkthrough: [
        { action: '第一轮先配4个秒认词：(1) host language → Language shock；(4) student/classroom → Education shock；(2) manager authority/status → Role shock；(7) huge gap → Culture distance。', why: '字面意思直接一一对应，10秒先拿4分。' },
        { action: '第二轮区分剩下3个感受词：(3) totally exhausted（精疲力竭累瘫了）→ Culture fatigue（文化疲劳）；(5) moving out of familiar environment（环境切换过渡）→ Transition shock（过渡冲击）；(6) ongoing tension（持续紧绷压力）→ Adjustment stress（适应压力）。', why: 'exhausted 对 fatigue，moving 对 transition，tension 对 stress，严丝合缝！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '1→Language, 2→Role, 3→Culture fatigue, 4→Education, 5→Transition, 6→Adjustment stress, 7→Culture distance',
        breakdowns: [
          { label: '易混对1：Culture fatigue vs. Adjustment stress', detail: '看到 exhausted / tired（累垮、疲惫不堪）选 Culture fatigue；看到 ongoing pressure / tension（压力紧绷）选 Adjustment stress。' },
          { label: '易混对2：Role shock vs. Transition shock', detail: '聚焦“社会身份地位/职场角色落差”选 Role shock；聚焦“搬离熟悉环境切换到陌生环境的整体失调”选 Transition shock。' }
        ]
      },
      step6_summary: {
        mantra: '语不懂选 Language，位不保选 Role，学不惯选 Education，累瘫了选 Fatigue，搬新窝选 Transition，压得慌选 Stress，差太远选 Distance！',
        variations: '变式：若 Matching 考文化冲击的“身体症状 vs 心理症状”（PPT P6）：insomnia(失眠)/fatigue(疲乏)/rash(皮疹)/overeating(暴食) → Physical symptoms；loneliness(孤独)/disorientation(迷失)/withdrawal(退缩)/fear of contact(怕接触) → Psychological symptoms！',
        pitfall: '注意 PPT P32 后面两项不带 shock 这个词：它们叫 `Culture fatigue`、`Adjustment stress` 和 `Culture distance`！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：Language shock occurs when a sojourner is unfamiliar with the host language.',
        answer: 'T',
        hint1_signal: 'Language shock（语言冲击）= unfamiliar with the host language（不熟悉东道国当地语言）！',
        hint2_formula: 'Quiz 1 判断第12题原句，定义完全正确！',
        hint3_steps: [
          '1. sojourner 指旅居者/外派人员，不熟悉当地语言引发的冲击正是 Language shock。',
          '2. 填 T！'
        ]
      }
    }
  },
  {
    id: 'u4-theory-1',
    unit: 'u4',
    role: 'quiz',
    type: 'theory',
    points: 5,
    sourceTag: '🔥PPT P54 理论大纲第5母题（5分必背）',
    stem: 'Theoretical Interpretation: Define Culture Shock and explain the four stages of the U-curve pattern of intercultural adaptation. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '1. 文化冲击定义 (1分)', keywords: 'Culture shock / traumatic (or painful) experience / entering a different culture', text: '定义 Culture shock：进入不同文化时可能经历的创伤性/焦虑困惑体验' },
      { id: 'r2', label: '2. 阶段1：Honeymoon period 蜜月期 (1分)', keywords: 'Honeymoon period / initial stage / excited, curious, and optimistic', text: '写出 1. Honeymoon period：初入新文化感到兴奋、好奇与乐观' },
      { id: 'r3', label: '3. 阶段2：Crisis period 危机期 (1分)', keywords: 'Crisis period / bottom of U-curve / frustration, anxiety, hostility, culture shock', text: '写出 2. Crisis period：跌入U型谷底，新鲜感消失，遭遇挫败焦虑与文化冲击' },
      { id: 'r4', label: '4. 阶段3：Adjustment period 调整期 (1分)', keywords: 'Adjustment period / recovery stage / learn local norms and solve problems', text: '写出 3. Adjustment period（恢复期）：逐渐学习当地规范、学会应对问题，情绪回升' },
      { id: 'r5', label: '5. 阶段4：Biculturalism period 双文化期 (1分)', keywords: 'Biculturalism period / comfortable and effective in both home and host cultures', text: '写出 4. Biculturalism period：彻底适应，能在母国与东道国两种文化中自如生活工作' }
    ],
    sentenceTemplates: [
      '【定义句 (1分)】Culture shock refers to the traumatic experience of anxiety and confusion that an individual may encounter when entering a different culture.',
      '【阶段1 (1分)】In the U-curve pattern of adaptation, Stage 1 is the Honeymoon period, where newcomers feel excited, curious, and optimistic.',
      '【阶段2 (1分)】Stage 2 is the Crisis period (the bottom of the U-curve), when cultural differences cause frustration, anxiety, and severe culture shock.',
      '【阶段3 (1分)】Stage 3 is the Adjustment period (the recovery stage), during which people gradually learn local norms and recover confidence.',
      '【阶段4 (1分)】Stage 4 is the Biculturalism period, where individuals adapt successfully and function comfortably in both the home and host cultures.'
    ],
    modelAnswerEn: 'Culture shock refers to the traumatic experience (such as anxiety, uncertainty, and confusion) that an individual may encounter when entering a different culture. Intercultural adaptation typically follows the U-curve pattern with four stages:\n(1) Honeymoon period: During the initial phase, individuals feel excited, curious, and optimistic about everything new.\n(2) Crisis period: At the bottom of the U-curve, daily difficulties and cultural differences lead to frustration, hostility, and real culture shock.\n(3) Adjustment period (recovery stage): Individuals gradually learn local rules and communication cues, recovering their confidence.\n(4) Biculturalism period: Individuals achieve full adaptation and can live and work comfortably in both their native and host cultures.',
    modelAnswerCn: '文化冲击是指个人进入不同文化时可能经历的创伤性体验（如焦虑、不确定和困惑）。跨文化适应通常遵循U型曲线的四个阶段：\n（1）蜜月期（Honeymoon period）：初期人们对一切新鲜事物感到兴奋、好奇和乐观；\n（2）危机期（Crisis period）：处于U型谷底，日常困难与文化差异引发挫败、焦虑与真正的文化冲击；\n（3）调整期（Adjustment period，即恢复期）：人们逐渐掌握当地规范与沟通方式，信心回升；\n（4）双文化期（Biculturalism period）：达成全面适应，能在母国文化与东道国文化中舒适自如地生活与工作。',
    steps7: {
      step1_plain: '大白话读题：这是 PPT 第54页列出的第5道期末理论大纲题（5分）！让你先用一句话说出什么是 Culture shock（1分），再把 U 型曲线的 4 个阶段按顺序写出来并各配半句解释（4分），加起来整整齐齐 5 分！',
      step2_signals: [
        { word: 'Culture shock: U-curve pattern: 4 stages', meaning: 'PPT P54 原题标题 #5', category: '考纲直击母题' },
        { word: 'H-C-A-B 四阶段顺序', meaning: '1.Honeymoon → 2.Crisis → 3.Adjustment → 4.Biculturalism（PPT P33原词）', category: '四步采分点' }
      ],
      step3_formula: {
        name: '“1定义 + H-C-A-B 四台阶”满分公式',
        expression: 'Culture shock 定义(PPT P31 traumatic experience) + (1)Honeymoon(excited/optimistic) + (2)Crisis(frustration/bottom) + (3)Adjustment(recovery/learn rules) + (4)Biculturalism(comfortable in both)',
        symbolExplain: [
          '【首字母口诀 H-C-A-B】：“好车爱奔”——Honeymoon(蜜月) → Crisis(危机) → Adjustment(调整) → Biculturalism(双文化)！',
          '【全靠前面背过的填空原句拼成！】：你会发现定义句就是 PPT P31 原句，第1阶段就是 PPT P49 填空第5题原句，第3阶段就是 Quiz 1 选择第8题 recovery stage！零额外背诵负担！'
        ],
        condition: '专杀 PPT P54 第5道理论母题，也可用于外派员工心理适应类案例题！'
      },
      step4_walkthrough: [
        { action: '第1句写定义：直接默写 PPT P31 蓝框原句 "Culture shock refers to the traumatic experience that an individual may encounter when entering a different culture."', why: '13个常用词，稳拿第1分！' },
        { action: '按 (1)(2)(3)(4) 编号依次列出 Honeymoon period、Crisis period、Adjustment period、Biculturalism period。', why: '4个阶段名拼对顺序对，基础分已经到手一大半。' },
        { action: '每个标题后补半句心情变化：兴奋乐观 → 跌谷底挫败 → 恢复学规矩 → 双文化自如。', why: '补齐阐释分，稳拿满分5分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '1句定义 + H-C-A-B 四阶段编号作答（见上方模板）',
        breakdowns: [
          { label: '常见失分1：忘了写 Culture shock 定义直接写4阶段', detail: '看清 PPT P54 标题冒号前面有 `Culture shock:`！补上第一句定义只要10秒钟，避免被扣1分定义分！' },
          { label: '常见失分2：第4阶段 Biculturalism 拼写卡壳', detail: '拆开超好拼：Bi(双) + cultural(文化的) + ism(主义/状态) = Biculturalism！' }
        ]
      },
      step6_summary: {
        mantra: '先写冲击创伤感（traumatic），再排 H-C-A-B 四阶段：蜜月嗨、危机惨、调整恢复、双文化圆满！',
        variations: '变式：如果老师追问一句 "What happens in the W-curve?"，只需补半句："When people return home, they may experience reverse culture shock and go through another U-curve, forming a W-curve."',
        pitfall: '顺序千万不能把 Crisis 和 Adjustment 写反——必须先跌入谷底（Crisis），才能爬坡调整（Adjustment）！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】What is the correct chronological order of the four stages in the U-curve pattern?',
        options: [
          { key: 'A', text: 'Crisis → Honeymoon → Adjustment → Biculturalism' },
          { key: 'B', text: 'Honeymoon → Adjustment → Crisis → Biculturalism' },
          { key: 'C', text: 'Honeymoon → Crisis → Adjustment → Biculturalism' },
          { key: 'D', text: 'Unexamined → Search → Achievement → Biculturalism' }
        ],
        answer: 'C',
        hint1_signal: '用首字母口诀“好车爱奔（H-C-A-B）”核对顺序！',
        hint2_formula: '1. Honeymoon → 2. Crisis → 3. Adjustment → 4. Biculturalism！',
        hint3_steps: [
          '1. PPT P33 官方编号：1. Honeymoon period → 2. Crisis period → 3. Adjustment period → 4. Biculturalism period。',
          '2. D 混入了 Unit 1 文化身份三阶段。',
          '3. 选 C！'
        ]
      }
    }
  }
];
