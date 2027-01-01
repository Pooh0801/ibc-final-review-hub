// 极简减负版核心数据：1. 样卷全卷逐题精讲 (16道)  2. 七章按分值救命卡+AB卷防漏必刷题 (18道)  3. 40分大题极简背诵模板

window.IBC_V2_META = {
  totalCoreQuestions: 34,
  examInfo: {
    duration: '120 分钟',
    format: '全英文闭卷 · 所有答案写在答题纸上（AB卷平行命题）',
    timePlan: '客观题60分(约40分钟) → 简答题10分(约25分钟) → 案例题30分(约45分钟) → 检查(10分钟)',
    unitWeights: [
      { id: 'u3', code: 'Unit 3', name: '文化模式', pts: 30, tag: '🔥 第一高分 · 占近1/3' },
      { id: 'u2', code: 'Unit 2', name: '沟通与跨文化沟通', pts: 18, tag: '🔥 第二高分' },
      { id: 'u5', code: 'Unit 5', name: '言语沟通与翻译', pts: 16, tag: '🔥 第三高分' },
      { id: 'u1', code: 'Unit 1', name: '文化与模型', pts: 11, tag: '基础稳拿' },
      { id: 'u4', code: 'Unit 4', name: '沟通障碍与适应', pts: 11, tag: '简答高频' },
      { id: 'u6', code: 'Unit 6', name: '非言语与时空', pts: 8, tag: '案例必用' },
      { id: 'u8', code: 'Unit 8', name: '跨文化营销', pts: 6, tag: '单选必考' }
    ]
  }
};

// ==================== 第一部分：样卷全卷 16 题逐题手把手吃透 ====================
// 注：严格忽略样卷照片上的手写笔迹，所有答案均依据教材与两班复习PPT独立核定！
window.IBC_SAMPLE_QUESTIONS = [
  // ---------- I. 单选题 (样卷印出5道代表母题，正式卷共15题×2分=30分) ----------
  {
    id: 'sp-mcq-1',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷母题 1–5｜正式卷 15题×2分=30分）',
    unit: 'u2',
    type: 'mcq',
    points: 2,
    tag: '样卷单选第1题 · Unit 2 (18分重点章)',
    stem: '1. Which element of the communication process refers to the response or reaction of the receiver?',
    options: [
      { key: 'A', text: 'Sender（发送者）' },
      { key: 'B', text: 'Message（消息内容）' },
      { key: 'C', text: 'Feedback（反馈）' },
      { key: 'D', text: 'Noise（噪音干扰）' }
    ],
    optionRaw: [
      { key: 'A', text: 'Sender' },
      { key: 'B', text: 'Message' },
      { key: 'C', text: 'Feedback' },
      { key: 'D', text: 'Noise' }
    ],
    answer: 'C',
    plainAsk: '沟通过程里，“接收者（receiver）给出的回应或反应”叫什么要素？',
    signals: [
      { en: 'response or reaction', cn: '回应或反应' },
      { en: 'of the receiver', cn: '接收者发回来的' }
    ],
    formula: '看到 response / reaction of receiver（接收者的回应）→ 1秒锁死 Feedback（反馈）！',
    steps: [
      '抓题眼：题干问的是 receiver（听话/收信的人）听完后的 response（回应）。',
      '对号入座：A是发信人，B是发的内容，D是干扰噪音，只有 C. Feedback 是“回馈/回应”。'
    ],
    abSwap: '🔄 AB卷换词预警：如果把题干换成 "the setting, time, place or situation where communication takes place"（沟通发生的时间地点场景）→ 选 Context（语境）！如果问发信人把想法变成词 → 选 Encoding（编码）！',
    quickCheck: {
      stem: '【10秒变式快测】Which element refers to the setting or situation within which communication takes place?',
      options: [
        { key: 'A', text: 'Channel' },
        { key: 'B', text: 'Context' },
        { key: 'C', text: 'Feedback' },
        { key: 'D', text: 'Decoding' }
      ],
      answer: 'B',
      explain: '看到 setting or situation（时间地点背景场景）→ 直接选 B. Context！'
    }
  },
  {
    id: 'sp-mcq-2',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷母题 1–5｜正式卷 15题×2分=30分）',
    unit: 'u1',
    type: 'mcq',
    points: 2,
    tag: '样卷单选第2题 · Unit 1 (11分)',
    stem: '2. Li Na grew up in China but moved to Canada for university. She now feels equally comfortable in both Chinese and Canadian social settings and can switch between cultural frameworks appropriately. Which stage of cultural identity does this best represent?',
    options: [
      { key: 'A', text: 'Unexamined Cultural Identity' },
      { key: 'B', text: 'Cultural Identity Search' },
      { key: 'C', text: 'Cultural Identity Achievement' },
      { key: 'D', text: 'Cultural Identity Resistance' }
    ],
    optionRaw: [
      { key: 'A', text: 'Unexamined Cultural Identity' },
      { key: 'B', text: 'Cultural Identity Search' },
      { key: 'C', text: 'Cultural Identity Achievement' },
      { key: 'D', text: 'Cultural Identity Resistance' }
    ],
    answer: 'C',
    plainAsk: '李娜在中国长大、去加拿大读大学，现在在两边文化里都游刃有余、切换自如——这代表“文化身份”的哪个阶段？',
    signals: [
      { en: 'equally comfortable / switch appropriately', cn: '成熟自信、自如切换' },
      { en: 'stage of cultural identity', cn: '问文化身份三阶段' }
    ],
    formula: '文化身份3阶段：不在乎 = Unexamined；迷茫找自己 = Search；成熟自信达成 = Achievement（D根本不存在）！',
    steps: [
      '先踢假选项：课本里文化身份只有3个阶段（A未审视 → B探索 → C达成），D（Resistance）是编出来凑数的，先踢掉！',
      '看状态：她已经“equally comfortable（两边都很自在成熟）”，走完了探索期，到达最高第3阶段 C. Achievement！'
    ],
    abSwap: '🔄 AB卷换词预警：① 如果题干说某人 "takes culture for granted / shows no interest"（觉得理所当然不关心）→ 选 A. Unexamined；② 注意区分：如果题干问的是 **U-curve adaptation（跨文化适应U曲线）** 而不是 cultural identity，两边自如那个阶段叫 **Biculturalism period**！',
    quickCheck: {
      stem: '【10秒变式快测】If a teenager says "I never think about my cultural background; I just don\'t care," which stage of cultural identity is he in?',
      options: [
        { key: 'A', text: 'Unexamined Cultural Identity' },
        { key: 'B', text: 'Cultural Identity Search' },
        { key: 'C', text: 'Cultural Identity Achievement' },
        { key: 'D', text: 'Crisis Period' }
      ],
      answer: 'A',
      explain: '看到 "don\'t care / never think about"（毫不关心未审视）→ 选第1阶段 A. Unexamined！'
    }
  },
  {
    id: 'sp-mcq-3',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷母题 1–5｜正式卷 15题×2分=30分）',
    unit: 'u2',
    type: 'mcq',
    points: 2,
    tag: '样卷单选第3题 · Unit 2 跨文化商务沟通核心',
    stem: '3. Intercultural business negotiation success depends mostly on which of the following aspects?',
    options: [
      { key: 'A', text: 'Winning at all costs' },
      { key: 'B', text: 'Building trust and understanding cultural expectations' },
      { key: 'C', text: 'Language proficiency only' },
      { key: 'D', text: 'Avoiding emotional expression' }
    ],
    optionRaw: [
      { key: 'A', text: 'Winning at all costs' },
      { key: 'B', text: 'Building trust and understanding cultural expectations' },
      { key: 'C', text: 'Language proficiency only' },
      { key: 'D', text: 'Avoiding emotional expression' }
    ],
    answer: 'B',
    plainAsk: '跨文化商务谈判想要成功，最主要靠下面哪一点？（常识+排除极端词直接白捡2分！）',
    signals: [
      { en: 'Intercultural business ... success', cn: '跨文化商务成功关键' },
      { en: 'at all costs / only', cn: 'A和C里的极端绝对词（一眼假！）' }
    ],
    formula: '选择题排雷法：带 at all costs（不惜一切代价赢）、only（只靠个人利益/语言）的极端项全错；选带 trust + cultural understanding 的正向项！',
    steps: [
      '踢极端词：A“不择手段赢”太霸道，C“只靠外语好（only）”太绝对，D“完全回避情感”不符合日本/拉美重情感文化。',
      '锁正向解：B“建立信任并理解对方的文化期待（Building trust and understanding cultural expectations）”完全契合跨文化沟通宗旨！'
    ],
    abSwap: '🔄 AB卷换词预警：本班小测考过反向问法 "Which is NOT a tip for effective intercultural business communication?" → 选带 only 的 "Focusing on personal interests only"！',
    quickCheck: {
      stem: '【10秒变式快测】Which of the following is NOT an effective skill for intercultural business communication?',
      options: [
        { key: 'A', text: 'Taking the time to learn the other culture' },
        { key: 'B', text: 'Focusing on personal interests only' },
        { key: 'C', text: 'Seeking local assistance' },
        { key: 'D', text: 'Incorporating what we have learned' }
      ],
      answer: 'B',
      explain: '看到 NOT + 选项里的 personal interests only（只顾私利），一秒选 B！'
    }
  },
  {
    id: 'sp-mcq-4',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷母题 1–5｜正式卷 15题×2分=30分）',
    unit: 'u8',
    type: 'mcq',
    points: 2,
    tag: '样卷单选第4题 · Unit 8 (6分必考题)',
    stem: '4. A company uses different advertising slogans in different countries to resonate with local values. This is an example of:',
    options: [
      { key: 'A', text: 'Standardization strategy' },
      { key: 'B', text: 'Cost-saving strategy' },
      { key: 'C', text: 'Localization strategy' },
      { key: 'D', text: 'Centralized strategy' }
    ],
    optionRaw: [
      { key: 'A', text: 'Standardization strategy' },
      { key: 'B', text: 'Cost-saving strategy' },
      { key: 'C', text: 'Localization strategy' },
      { key: 'D', text: 'Centralized strategy' }
    ],
    answer: 'C',
    plainAsk: '一家公司在不同国家用“不同的广告口号”来贴合“当地价值观”——这叫什么策略？',
    signals: [
      { en: 'different advertising slogans in different countries', cn: '不同国家用不同广告' },
      { en: 'local values', cn: '贴合本地价值观（直接对应 Local-ization！）' }
    ],
    formula: '看到 different + local（入乡随俗改广告/改产品）= Localization（本地化）；看到 same / identical + cost savings（全球统一同一套）= Standardization（标准化）！',
    steps: [
      '抓题干尾词 `local values`（本地价值观）和前面的 `different`（不同国家不同口号）。',
      '单词自己对上了：`local` → C. `Localization strategy`（本地化策略）！'
    ],
    abSwap: '🔄 AB卷换词预警：① 若改成 "uses the exact same advertisement worldwide to reduce costs" → 选 A. Standardization；② Unit 8 另一道高频单选：日本式营销重什么？选 **emotion, sensitivity, cooperation, social harmony**！意式营销重什么？选 **appearance and design**！',
    quickCheck: {
      stem: '【10秒变式快测】Japanese style of marketing is fundamentally based on ____.',
      options: [
        { key: 'A', text: 'fierce individual competition' },
        { key: 'B', text: 'emotion, sensitivity, cooperation, and harmony' },
        { key: 'C', text: 'product appearance and design only' },
        { key: 'D', text: 'standardized legal contracts' }
      ],
      answer: 'B',
      explain: '两班PPT共同强调：日本营销 = 情感与敏感性（emotion & sensitivity）+ 合作与和谐（cooperation & harmony）！'
    }
  },
  {
    id: 'sp-mcq-5',
    group: 'sample',
    sectionTitle: '一、Multiple-choice 单选题（样卷母题 1–5｜正式卷 15题×2分=30分）',
    unit: 'u6',
    type: 'mcq',
    points: 2,
    tag: '样卷单选第5题 · Unit 6 (8分核心词根)',
    stem: '5. Chronemics is the study of how cultures perceive and use:',
    options: [
      { key: 'A', text: 'Personal space' },
      { key: 'B', text: 'Time' },
      { key: 'C', text: 'Body language' },
      { key: 'D', text: 'Voice tones' }
    ],
    optionRaw: [
      { key: 'A', text: 'Personal space' },
      { key: 'B', text: 'Time' },
      { key: 'C', text: 'Body language' },
      { key: 'D', text: 'Voice tones' }
    ],
    answer: 'B',
    plainAsk: 'Chronemics（时间学）这门学科研究的是人们怎么看待和使用什么？',
    signals: [
      { en: 'Chronemics', cn: '词头 Chron- = 时间（就像手表计时码表叫 chronograph！）' }
    ],
    formula: '死记这对双胞胎：Chronemics = Time（时间）；Proxemics = Space（空间）；Paralanguage = Voice tones/volume/rate（嗓音副语言）！',
    steps: [
      '认词头：`Chron-` 代表时间（比如单时制 Mono-chronic、多时制 Poly-chronic 后半截都是它！）。',
      '直接选 B. Time！（A 个人空间对应的是 Proxemics）。'
    ],
    abSwap: '🔄 AB卷换词预警：B卷极易把题干首词换成 **Proxemics** is the study of... → 那时就选 **Space / Personal space**！或者在判断题里说 "Proxemics and Chronemics both belong to nonverbal communication" → 判 **T**！',
    quickCheck: {
      stem: '【10秒变式快测】Proxemics is the study of how people perceive and use ____ in communication.',
      options: [
        { key: 'A', text: 'Time' },
        { key: 'B', text: 'Space' },
        { key: 'C', text: 'Grammar' },
        { key: 'D', text: 'Idioms' }
      ],
      answer: 'B',
      explain: 'Prox-(接近/距离) → Proxemics 研究的是 B. Space（空间）！'
    }
  },

  // ---------- II. 判断题 (🚨样卷照片手写答案3道全错，此处重磅纠偏！) ----------
  {
    id: 'sp-tf-1',
    group: 'sample',
    sectionTitle: '二、True or False 判断题（🚨注意：照片手写答案3题全错！对填 T / 错填 F｜正式卷 5题×2分=10分）',
    unit: 'u1',
    type: 'tf',
    points: 2,
    tag: '🚨样卷判断第1题 · 照片手写T是错的！正解是 F',
    stem: '1. Culture is static and does not change over time.',
    answer: 'F',
    handwrittenWarning: '⚠️ 照片上别人手写填了 T（完全写反了！）—— 千万别信手写笔迹！正确答案是 F！',
    plainAsk: '“文化是静止不变的（static），不会随时间改变”——对还是错？',
    signals: [
      { en: 'static', cn: '静止不变的（反义词是 dynamic 动态的！）' },
      { en: 'does not change over time', cn: '不随时间变化' }
    ],
    formula: 'Unit 1 两大铁律：文化是后天学的（Learned ≠ born with），文化是动态变化的（Dynamic ≠ static）→ 说 static / does not change 必判 F！',
    steps: [
      '抓错词：`static`（静止）和 `does not change`（不变）。',
      '对照PPT原话：`Cultures are dynamic, constantly changing over time.`（文化不断变化），所以这句话100%是错的，填大写 **F**！'
    ],
    abSwap: '🔄 AB卷同源必防：另一句最爱考的Unit 1错话是 `"We are born with culture."`（我们生下来就有文化）→ 同样必判 **F**！',
    quickCheck: {
      stem: '【10秒变式快测】判断对错（T/F）：We are born with culture.',
      answer: 'F',
      explain: '文化不是天生的（not born with / not innate），而是后天习得的（learned），必填 F！'
    }
  },
  {
    id: 'sp-tf-2',
    group: 'sample',
    sectionTitle: '二、True or False 判断题（🚨注意：照片手写答案3题全错！对填 T / 错填 F｜正式卷 5题×2分=10分）',
    unit: 'u4',
    type: 'tf',
    points: 2,
    tag: '🚨样卷判断第2题 · 照片手写F是错的！正解是 T',
    stem: '2. Culture shock commonly takes forms such as language shock, role shock, transition shock and culture fatigue.',
    answer: 'T',
    handwrittenWarning: '⚠️ 照片上别人手写填了 F（又写错了！）—— 别班PPT第14页和本班PPT第32页原话就是这四种形式！正确答案是 T！',
    plainAsk: '“文化冲击常见的形式包括：语言冲击、角色冲击、过渡/转换冲击和文化疲劳”——对还是错？',
    signals: [
      { en: 'such as', cn: '例如（举例列举常见形式，不需要把7个全列完也算对！）' },
      { en: 'language shock, role shock, transition shock, culture fatigue', cn: '两班PPT完全一致的四大文化冲击形式原词！' }
    ],
    formula: '核对文化冲击形式清单（语言/角色/过渡/文化疲劳 + 教育/适应压力/文化距离）：四个词全在清单里 + such as 举例 = 100% 正确（T）！',
    steps: [
      '逐词核对：`language shock`（语言冲击✅）、`role shock`（角色冲击✅）、`transition shock`（过渡冲击✅）、`culture fatigue`（文化疲劳✅）。',
      '别班王老师PPT第14页标题甚至直接叫《文化冲击的四种形式》并一字不差列了这4个词！同时这也是本卷后面简答第2题的官方答案！果断填 **T**！'
    ],
    abSwap: '🔄 一箭双雕提醒：直接把这题干里的 4 个词（`language shock, role shock, transition shock, culture fatigue`）背下来——待会儿样卷第五大题第2小题（5分简答题：retell forms of culture shock）直接原封不动抄上去就得分！',
    quickCheck: {
      stem: '【10秒变式快测】判断对错（T/F）：When people return home after living abroad for a long time, they will never experience any culture shock.',
      answer: 'F',
      explain: '看到 never 警报！回国后还会经历一次“逆向/返乡文化冲击”（形成 W 曲线），所以填 F！'
    }
  },
  {
    id: 'sp-tf-3',
    group: 'sample',
    sectionTitle: '二、True or False 判断题（🚨注意：照片手写答案3题全错！对填 T / 错填 F｜正式卷 5题×2分=10分）',
    unit: 'u3',
    type: 'tf',
    points: 2,
    tag: '🚨样卷判断第3题 · 照片手写T是错的！正解是 F（Quiz 1原题重现！）',
    stem: '3. High-context culture attaches great importance to verbal information.',
    answer: 'F',
    handwrittenWarning: '⚠️ 照片上别人手写填了 T（连错3道！）—— 这道题和你们班 Quiz 1 判断第5题一字不差，老师官方标答就是 F！',
    plainAsk: '“高语境文化非常重视嘴上说出来的字面言语信息（verbal information）”——对还是错？',
    signals: [
      { en: 'High-context culture', cn: '高语境文化（中日韩：话留半句靠读空气和非言语）' },
      { en: 'verbal information', cn: '字面言语信息（注意前面没有 non-！）' }
    ],
    formula: '高语境重【context 语境 & non-verbal 非言语】；低语境（Low-context）才重【verbal / words 字面言语】→ 高配 verbal 必判 F！',
    steps: [
      '看清单词是 `verbal`（字面语言），不是 `nonverbal`！',
      '高语境话不说明靠默契眼神，低语境才靠 verbal words。头尾装反了，填 **F**！'
    ],
    abSwap: '🔄 AB卷换词预警：如果把句首改成 `Low-context culture` attaches great importance to verbal information，或者把句尾改成 `nonverbal information and context`，那就变成 **T** 了！',
    quickCheck: {
      stem: '【10秒变式快测】判断对错（T/F）：Proxemics (space) and Chronemics (time) both belong to nonverbal communication.',
      answer: 'T',
      explain: '别班PPT第16页点名“判断题高频”：空间学与时间学都属于非言语沟通，填 T！'
    }
  },

  // ---------- III. 填空题 (样卷5空×2分=10分，前4空与本班PPT练习100%重合！) ----------
  {
    id: 'sp-fill-1',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷 5空×2分=10分｜与本班PPT P47–50高度重合！）',
    unit: 'u5',
    type: 'fill',
    points: 2,
    tag: '样卷填空第1题 ＝ 本班PPT P50原题！',
    stem: '1. The ________ verbal style emphasizes humbling oneself through modest talk and self-deprecation.',
    answer: 'self-effacement',
    acceptedAnswers: ['self-effacement', 'self effacement'],
    wordBankHint: '拆字神记忆：self + - + ef + face(脸) + ment → 把自己的脸面锋芒藏起来 = 自谦风格！',
    plainAsk: '哪种言语风格强调“通过谦虚的话语和自嘲自贬来放低自己（humbling oneself）”？',
    signals: [
      { en: 'humbling oneself / modest talk', cn: '谦虚放低自己（东亚自谦画风）' },
      { en: '______ verbal style', cn: 'Unit 5 四大言语风格之一' }
    ],
    formula: '看到 humbling oneself + modest talk → 必填 self-effacement！（反义词：看到 boasting accomplishments 自夸成就 → 填 self-enhancement）',
    steps: [
      '认题眼：`humbling oneself`（谦卑自抑）+ `modest talk`（谦虚话）。',
      '防拼错写法：先写 `self-`，再写 `ef` + `face`（脸）+ `ment` = **`self-effacement`**（双 f 绝不会漏！）。'
    ],
    abSwap: '🔄 AB卷双胞胎：如果B卷改成反义句 "emphasizes boasting about one’s accomplishments and abilities"（夸耀自己的成就能力）→ 把中间换成 enhance，填 **`self-enhancement`**！',
    quickCheck: {
      stem: '【10秒拼写快测】填空：Expressions that should be avoided because they are offensive and impolite are called ________. (本班PPT P48原题)',
      answer: 'taboos',
      acceptedAnswers: ['taboos', 'taboo'],
      explain: '因冒犯无礼必须避开的表达叫禁忌语：taboos（1个b，2个o）！'
    }
  },
  {
    id: 'sp-fill-2',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷 5空×2分=10分｜与本班PPT P47–50高度重合！）',
    unit: 'u3',
    type: 'fill',
    points: 2,
    tag: '样卷填空第2&3题 ＝ 本班PPT P48第1题一字不差！（样卷排版印重了两次）',
    stem: '2. (样卷第2、3题同题印重) American employees frequently changing jobs for "personal career growth" reflects __________ values.',
    answer: 'individualism',
    acceptedAnswers: ['individualism', 'individualistic'],
    wordBankHint: '拼写拆分：in-di-vi-du-al（个人）+ ism（主义）= individualism（本班PPT P48红字原词！）',
    plainAsk: '美国员工为了“个人职业成长”频繁跳槽换工作，体现了哪种文化价值观？（注：样卷上老师排版不小心把这道题连印了第2、3两遍，足见它是题库头号必考句！）',
    signals: [
      { en: 'American / frequently changing jobs', cn: '美国员工频繁跳槽（对单一公司忠诚弱）' },
      { en: '"personal career growth"', cn: '个人成长优先' }
    ],
    formula: '看到 changing jobs + personal growth/goals → 按老师PPT红字标答直接填 individualism！',
    steps: [
      '抓引号关键词 `"personal career growth"`（个人目标优先于组织）。',
      '对应 Hofstede 第一维度：默写 **`individualism`**（注意中间 `d-u-a-l` 别漏字母 u）。'
    ],
    abSwap: '🔄 补齐样卷因印重占掉的第3空席位：本班PPT同页紧挨着的另外两道必背填空是 **① `Uncertainty avoidance`**（对不确定性不舒服、靠规则减模糊）和 **② `Honeymoon` / `Adjustment`**（U曲线第1兴奋阶段 / 第3恢复阶段）！点下面快测顺手练掉！',
    quickCheck: {
      stem: '【10秒补位快测】填空：________ refers to the degree to which members of a culture feel uncomfortable with uncertainty and rely on rules to reduce ambiguity.',
      answer: 'Uncertainty avoidance',
      acceptedAnswers: ['uncertainty avoidance'],
      explain: '题干自带 uncertainty + reduce ambiguity → 填 Uncertainty avoidance（注意 avoidance 结尾是 -ance）！'
    }
  },
  {
    id: 'sp-fill-4',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷 5空×2分=10分｜与本班PPT P47–50高度重合！）',
    unit: 'u6',
    type: 'fill',
    points: 2,
    tag: '样卷填空第4题 ＝ 本班PPT P48第2题一字不差！',
    stem: '4. In business communication, eye contact, posture, and gestures belong to ______ communication.',
    answer: 'non-verbal',
    acceptedAnswers: ['non-verbal', 'nonverbal'],
    wordBankHint: 'non-verbal（或 nonverbal 均可，千万看清横线后面是 communication，别误填成 body！）',
    plainAsk: '眼神接触、身体姿势和手势，统统属于【什么】沟通？',
    signals: [
      { en: 'eye contact, posture, and gestures', cn: '眼神、姿势、手势（全是不开口说话的动作）' },
      { en: '______ communication', cn: '空后跟的是 communication' }
    ],
    formula: '看到眼神/姿势/手势/表情 + ______ communication → 秒填 non-verbal（或 nonverbal）！',
    steps: [
      '确认眼神、姿势、手势都不使用文字，属于非言语范畴。',
      '看清后面印着 `communication`（英语不说 body communication！），按本班PPT P48红字填 **`non-verbal`**（不带连字符 `nonverbal` 也算对）。'
    ],
    abSwap: '🔄 AB卷双胞胎：如果考单多时制填空 "two ways of understanding time: monochronic time and ______ time" → 把词头 mono 换成 poly，填 **`polychronic`**！',
    quickCheck: {
      stem: '【10秒变式快测】填空：According to Edward T. Hall, the two ways of understanding time are monochronic time and __________ time.',
      answer: 'polychronic',
      acceptedAnswers: ['polychronic'],
      explain: '直接照抄前面的 -chronic，把 mono-(单) 换成 poly-(多) → polychronic！'
    }
  },
  {
    id: 'sp-fill-5',
    group: 'sample',
    sectionTitle: '三、Fill-in-the-Blank 填空题（样卷 5空×2分=10分｜与本班PPT P47–50高度重合！）',
    unit: 'u5',
    type: 'fill',
    points: 2,
    tag: '样卷填空第5题 · Unit 5 (16分重点章)',
    stem: '5. The _______ verbal style is characterized by clear, explicit, and unambiguous statements.',
    answer: 'direct',
    acceptedAnswers: ['direct'],
    wordBankHint: '小学基础词：d-i-r-e-c-t（直接风格 Direct verbal style！）',
    plainAsk: '以“清晰、明确、毫不含糊的表达（clear, explicit, unambiguous）”为特点的，是哪种言语沟通风格？',
    signals: [
      { en: 'clear, explicit, and unambiguous', cn: '清晰、直白、不绕弯子' },
      { en: '______ verbal style', cn: 'Unit 5 言语风格（Direct vs. Indirect）' }
    ],
    formula: '言语风格就两对：① 夸自己/谦虚 = self-enhancement / self-effacement；② 说话直白清晰(clear/explicit) = direct，说话委婉绕弯(hints/implicit) = indirect！',
    steps: [
      '看到第1题已经考了 `self-effacement`，这道题同样问 `______ verbal style`，但关键词是 `clear, explicit, unambiguous`（直截了当说清楚）。',
      '直接填入最简单的 6 个字母单词：**`direct`**！'
    ],
    abSwap: '🔄 AB卷双胞胎：如果B卷把后面改成 "hiding true intentions through hints, euphemisms, and ambiguous statements to save face" → 加前缀 in-，填 **`indirect`**！',
    quickCheck: {
      stem: '【10秒变式快测】填空：The _______ verbal style hides the speaker\'s true intentions in hints and coded messages to avoid confrontation.',
      answer: 'indirect',
      acceptedAnswers: ['indirect'],
      explain: '把真实意图藏在暗示里避免冲突 = indirect（间接风格）！'
    }
  },

  // ---------- IV. 匹配题 (样卷10分原题 ＝ 本班PPT P53一字不差！) ----------
  {
    id: 'sp-match-1',
    group: 'sample',
    sectionTitle: '四、Noun Matching 名词匹配题（样卷 10分原题 ＝ 本班PPT P53 一字不差！）',
    unit: 'u3',
    type: 'match',
    points: 10,
    tag: '🔥样卷匹配原题 (10分) · Unit 3 核心必拿满！',
    stem: 'Fill in the two boxes with the serial numbers (1)–(10) according to the characteristics of Masculinity and Femininity cultures (1 point per number, 10 points in total).',
    boxes: [
      { id: 'mas', title: 'Masculinity（男性化/刚性文化）' },
      { id: 'fem', title: 'Femininity（女性化/柔性文化）' }
    ],
    items: [
      { num: 1, text: 'Achievement（成就导向）', answer: 'mas' },
      { num: 2, text: 'Caring for others（关爱他人）', answer: 'fem' },
      { num: 3, text: 'distinctive roles（男女社会角色截然分明）', answer: 'mas' },
      { num: 4, text: 'Quality of relationships（注重人际关系质量）', answer: 'fem' },
      { num: 5, text: 'Material success（物质与金钱成功）', answer: 'mas' },
      { num: 6, text: 'Cooperation（合作）', answer: 'fem' },
      { num: 7, text: 'Work–life balance（工作与生活平衡）', answer: 'fem' },
      { num: 8, text: 'Competition（竞争）', answer: 'mas' },
      { num: 9, text: 'Modesty（谦逊低调）', answer: 'fem' },
      { num: 10, text: 'High performance orientation（高绩效导向）', answer: 'mas' }
    ],
    plainAsk: '把 10 个词条的序号 (1)~(10) 分进【男性化文化 Masculinity】和【女性化文化 Femininity】两个框里！不考拼写，选对1个号就拿1分，10分最好拿！',
    signals: [
      { en: 'Masculinity vs. Femininity', cn: '卷王争胜刚性派 vs 温柔生活关怀派（刚好 5 对 5！）' }
    ],
    formula: '硬五归 Masculinity【成就(1)、角色分明(3)、物质成功(5)、竞争(8)、高绩效(10)】；软五归 Femininity【关爱(2)、关系质量(4)、合作(6)、工作生活平衡(7)、谦逊(9)】！',
    steps: [
      '第一轮先捡明牌“狼性词”：(1)Achievement、(5)Material success、(8)Competition、(10)High performance → 全进左框 Masculinity。',
      '第二轮捡明牌“温情词”：(2)Caring、(4)Relationships、(6)Cooperation、(7)Work-life balance、(9)Modesty → 全进右框 Femininity。',
      '第三轮唯独防错第(3)号 `distinctive roles`（男主外女主内角色界限分明）→ 属于左框 Masculinity！最后清点：左 `1, 3, 5, 8, 10`（5个），右 `2, 4, 6, 7, 9`（5个），交卷稳拿10分！'
    ],
    abSwap: '🚨【AB卷最大机密】：这道题来自本班PPT P53；而别班王老师PPT P11 提醒匹配题考 **High-context vs. Low-context**（正好就是本班PPT P52 那道10词匹配题）！说明 **A/B两套卷极可能一卷考“刚柔文化(P53)”、另一卷考“高低语境(P52)”**！去【第2步：U3救命卡】把高低语境那道双胞胎匹配也点一遍，无论抽到A卷还是B卷，这10分你都锁死了！',
    quickCheck: {
      stem: '【10秒防坑快测】在上面10个词里，最容易放错的 "(3) distinctive roles" 和 "(9) Modesty" 分别放哪个框？',
      options: [
        { key: 'A', text: '(3) 放 Masculinity；(9) 放 Femininity' },
        { key: 'B', text: '(3) 放 Femininity；(9) 放 Masculinity' }
      ],
      answer: 'A',
      explain: '男女角色界限分明(distinctive roles)归 Masculinity；谦逊温和(Modesty)归 Femininity！记住别死背数字顺序，考试防打乱序号，要认英文词本身！'
    }
  },

  // ---------- V. 理论简答题 (样卷 2小题×5分=10分) ----------
  {
    id: 'sp-theory-1',
    group: 'sample',
    sectionTitle: '五、Theoretical Interpretation 理论简答题（样卷 2小题×5分=10分｜每题只需背4句极简英文！）',
    unit: 'u3',
    type: 'theory',
    points: 5,
    tag: '🔥样卷简答第1题 (5分) ＝ 本班PPT P54母题#3（Unit 3核心）',
    stem: '1. Compare and contrast Hall’s high-context and low-context communication styles, including their definition, characteristics and representative countries. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '① 定义 Definition (1分)', keywords: 'Edward T. Hall / context vs. explicit words', text: '点出 Hall：信息靠背景语境（context）还是靠明确文字（words）' },
      { id: 'r2', label: '② 高语境特征 High-context (1.5分)', keywords: 'unspoken / listener reads between the lines / nonverbal, silence / avoid saying no or direct conflict', text: '依赖语境与关系、听者领会言外之意、重非言语沉默、委婉避冲突' },
      { id: 'r3', label: '③ 低语境特征 Low-context (1.5分)', keywords: 'clearly stated in words / speaker makes message clear / explicit rules / address conflict directly', text: '信息用文字明说、说者负责讲清、重明确规则、直接处理冲突' },
      { id: 'r4', label: '④ 代表国家 Countries (1分)', keywords: 'China, Japan, Korea / Germany, the U.S., Switzerland', text: '高语境代表：中国、日本（或韩国/巴西）；低语境代表：德国、美国（或瑞士/加拿大）' }
    ],
    modelAnswerEn: '1. Definition: Proposed by Edward T. Hall, high-context and low-context cultures describe how much meaning comes from surrounding context versus explicit words.\n2. High-context characteristics: Information lies in context and relationships; the listener must read between the lines, nonverbal cues (like silence) matter, and people avoid saying "no" or direct conflict.\n3. Low-context characteristics: Information is clearly stated in words; the speaker makes the message clear, explicit rules are valued, and conflicts are addressed directly.\n4. Representative countries: China and Japan are high-context, while Germany and the United States are low-context.',
    modelAnswerCn: '1. 定义：由霍尔提出，指沟通意义主要依赖背景语境还是明确文字。\n2. 高语境特征：信息藏在语境和关系中，听者读弦外之音，重非言语和沉默，避免直说“No”与正面冲突。\n3. 低语境特征：信息靠文字明说，说者负责讲清，重明确规则并直接面对冲突。\n4. 代表国家：中国、日本属高语境；德国、美国属低语境。',
    plainAsk: '对比霍尔的高语境与低语境沟通风格，必须写到题干点名的 3 件事：①定义 ②各自特征 ③代表国家（5分）。',
    signals: [
      { en: 'definition, characteristics and representative countries', cn: '题干把3个采分点明明白白喂到嘴边了！' }
    ],
    formula: '4句傻瓜满分骨架：① Hall定义(靠context还是靠words) → ② High特征(unspoken + listener悟 + avoid conflict) → ③ Low特征(in words + speaker讲清 + explicit rules) → ④ 国家(China/Japan vs Germany/US)！',
    steps: [
      '照着题干要求的3块列小标题 `1. Definition`、`2. Characteristics`、`3. Countries`，改卷老师一眼看清直接给满5分！',
      '而且背熟这4句话血赚：本卷下一道 **30分大案例的第1问** 又考了一遍高低语境，你直接把这几句搬过去就能连拿两次分！'
    ],
    abSwap: '🔄 AB卷双胞胎：如果B卷考同属 Unit 3 的 **Hofstede 四/五维度**（本班PPT P54母题#4），去【第3步：40分大题模板】背那4句 `I-U-P-M` 短句即可！',
    quickCheck: {
      stem: '【10秒踩点快测】高低语境的“沟通责任（谁负责懂）”是怎么分的？',
      options: [
        { key: 'A', text: '高语境由 Listener（听话人）负责悟；低语境由 Speaker（说话人）负责讲清楚' },
        { key: 'B', text: '高语境由 Speaker 负责讲清；低语境由 Listener 负责猜' }
      ],
      answer: 'A',
      explain: '高怪听者（Listener reads between the lines），低怪说者（Speaker makes message clear）！'
    }
  },
  {
    id: 'sp-theory-2',
    group: 'sample',
    sectionTitle: '五、Theoretical Interpretation 理论简答题（样卷 2小题×5分=10分｜每题只需背4句极简英文！）',
    unit: 'u4',
    type: 'theory',
    points: 5,
    tag: '🔥样卷简答第2题 (5分) · 题干画线3个词：definition + symptoms + forms',
    stem: '2. Please retell the definition, symptoms and forms of culture shock. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '① 定义 Definition (1.5分)', keywords: 'traumatic experience / anxiety and confusion / entering a different culture', text: '进入不同文化时经历的创伤性体验（伴随焦虑与困惑）' },
      { id: 'r2', label: '② 症状 Symptoms (1.5分)', keywords: 'Physical symptoms (insomnia, fatigue) / Psychological symptoms (loneliness, withdrawal, disorientation)', text: '分身体症状（失眠、疲劳等）和心理症状（孤独、迷失、退缩等）' },
      { id: 'r3', label: '③ 形式 Forms (2分)', keywords: 'language shock, role shock, transition shock, culture fatigue', text: '写出核心形式（直接抄本卷判断题第2题那4个词：language shock, role shock, transition shock, culture fatigue！）' }
    ],
    modelAnswerEn: '1. Definition: Culture shock refers to the traumatic experience of anxiety and confusion when an individual enters a different culture.\n2. Symptoms: It includes physical symptoms (such as insomnia, fatigue, and overeating) and psychological symptoms (such as loneliness, disorientation, and withdrawal).\n3. Forms: Common forms include language shock, role shock, transition shock, culture fatigue, education shock, adjustment stress, and culture distance.',
    modelAnswerCn: '1. 定义：文化冲击是指个人进入不同文化时可能经历的焦虑、困惑等创伤性体验。\n2. 症状：分为身体症状（如失眠、疲乏、暴食）和心理症状（如孤独、迷失方向、退缩回避）。\n3. 形式：常见形式包括语言冲击、角色冲击、过渡冲击、文化疲劳（以及教育冲击、适应压力、文化距离）。',
    plainAsk: '复述“文化冲击（culture shock）”的三个画线要点：①定义 ②症状 ③常见形式（5分）。',
    signals: [
      { en: 'definition, symptoms and forms (均带下划线)', cn: '严格按这3个画线词分3行写，缺一个扣1.5分！' }
    ],
    formula: '3句满分法：① 定义背 traumatic experience when entering a different culture；② 症状分 Physical(insomnia/fatigue) + Psychological(loneliness/withdrawal)；③ 形式直接抄前面判断第2题题干那4个词！',
    steps: [
      '考场神技巧：如果做这题时一时忘掉 Forms 怎么拼，翻回试卷第2页看 **判断题第2题题干**，上面明明白白印着 `language shock, role shock, transition shock and culture fatigue`！借卷面原词白拿2分！',
      '症状一定记得分成身体（`physical: insomnia, fatigue`）和心理（`psychological: loneliness, withdrawal`）两半写，显得极专业！'
    ],
    abSwap: '🔄 AB卷双胞胎：两班PPT都把这题的姊妹题列为必背——**跨文化适应 U-curve 四阶段（1. Honeymoon → 2. Crisis → 3. Adjustment → 4. Biculturalism + 回国 W-curve）**！去【第3步】把这姊妹俩一起背熟，Unit 4 简答稳拿满分！',
    quickCheck: {
      stem: '【10秒踩点快测】下列哪一组正确区分了文化冲击的“身体症状”与“心理症状”？',
      options: [
        { key: 'A', text: 'Physical: insomnia & fatigue ｜ Psychological: loneliness & withdrawal' },
        { key: 'B', text: 'Physical: language shock ｜ Psychological: dialect & jargon' }
      ],
      answer: 'A',
      explain: '失眠(insomnia)和疲劳(fatigue)是身体症状；孤独(loneliness)和退缩(withdrawal)是心理症状！'
    }
  },

  // ---------- VI. 案例分析大题 (样卷30分压轴大题：拆成3道10分小问逐一喂饭级带做！) ----------
  {
    id: 'sp-case-1',
    group: 'sample',
    sectionTitle: '六、Case Study 样卷 30 分大案例（德国 Hans vs. 巴西 Carlos · 3问×10分逐问手把手拆透！）',
    unit: 'u3',
    type: 'case',
    points: 10,
    tag: '🔥样卷案例第1问 (10分) · 高低语境(5分) + Hofstede维度(5分)',
    stem: '【样卷案例背景（3问共用）】\n德国工程公司 "Precision Tech"（项目经理 Hans）与巴西供应商 "Vital Parts"（联系人 Carlos）合作新项目，约好周一早 9:00 视频开会：\n• 迟到风波：Hans 提前10分钟进会议室；9:00整巴西没人来，直到 9:15 Carlos 才乐呵呵上线说："Sorry we\'re a bit late, we had an important call."\n• 排期分歧：Hans 拿出极其详细的甘特图（detailed Gantt chart），要求每个节点必须严格准时；Carlos 回答 "We\'ll do our best"，但强调在巴西执行项目常需应对 "some unforeseen flexibility（一些不可预见的灵活性）"。\n• 升级冲突：几周后关键零件晚交了 3 天。Hans 非常不满，发了一封严厉的正式邮件并**抄送双方高层领导（copying senior management）**。Carlos 觉得 Hans 小题大做、破坏合作氛围，他更希望通过**私下沟通（private communication）**而非正式告状升级来解决问题。现在双方关系紧绷。\n\n【第 1 问 (10 marks)】：\n1. Please analyze:\n(1) if Hall’s high context and low context culture theory can influence the conflicts between two parties?\n(2) which Hofstede\'s cultural dimension likely show significant differences between the German and Brazilian sides in this case, leading to their different understandings of schedules and problem-solving approaches?',
    rubricPoints: [
      { id: 'c1', label: '(1) 明确回答 Yes + 德国 Hans 低语境分析 (2.5分)', keywords: 'Yes / Germany (Hans): low-context / explicit words, detailed Gantt chart, formal email copying senior management, address conflict directly', text: '先答 Yes！德国 Hans 属低语境：靠明文甘特图契约、把"do our best"当字面承诺，出事直接发正式邮件抄送高层直面冲突' },
      { id: 'c2', label: '(1) 巴西 Carlos 高语境分析 + 扣案例冲突 (2.5分)', keywords: 'Brazil (Carlos): high-context / relationships, hints ("do our best" & "unforeseen flexibility" = polite warning), avoid direct conflict, prefer private communication to save face', text: '巴西/拉美 Carlos 属高语境：重人际氛围，用"do our best + unforeseen flexibility"委婉暗示死排期太难，且偏好私下沟通保面子而非公开告状' },
      { id: 'c3', label: '(2) Hofstede维度1：Uncertainty Avoidance 不确定性规避 (2.5分)', keywords: 'Uncertainty Avoidance / Hans: high UA (detailed Gantt chart, strict milestones, low tolerance for delay) vs. Carlos: comfortable with "unforeseen flexibility"', text: '不确定性规避差异：德国 Hans 高UA（靠详尽甘特图与严苛节点消除风险，晚3天就极度焦虑）；巴西方在执行中更能容忍"不可预见的灵活性"' },
      { id: 'c4', label: '(2) Hofstede维度2：Individualism vs. Collectivism 个人与集体主义 (2.5分)', keywords: 'Individualism vs. Collectivism / Germany: individualistic (task-oriented, formal escalation) vs. Brazil: collectivistic (cooperative atmosphere, harmony, private face-saving)', text: '个人主义 vs 集体主义：德国偏个人主义（对事不对人，按规矩抄送高层追责）；巴西偏集体主义（重团队关系与合作氛围，抄送高层等于当众伤面子破坏关系）' }
    ],
    fillTemplateEn: '【小白考场照抄模板 · 第1问 (10分，分(1)(2)两段写最清爽！)】\n(1) Yes, Hall’s high- and low-context theory strongly influences their conflict.\n- Germany (Hans) is a low-context culture that relies on explicit written rules, detailed Gantt charts, and direct conflict resolution. Thus, Hans took Carlos’s words literally and sent a formal email copying senior management.\n- Brazil (Carlos) is a high-context culture that values interpersonal relationships and harmony. Carlos’s phrase "We’ll do our best" with "unforeseen flexibility" was a polite hint that strict deadlines might slip, and he preferred private communication to save face rather than formal escalation.\n\n(2) Two Hofstede dimensions show key differences:\n- Uncertainty Avoidance: Hans reflects high uncertainty avoidance, needing a detailed Gantt chart and strict milestones to avoid ambiguity, whereas Carlos accepts "unforeseen flexibility" in execution.\n- Individualism vs. Collectivism: Individualistic Hans focuses on tasks and formal accountability, while collectivistic Carlos prioritizes the cooperative atmosphere, trust, and resolving issues privately to preserve relationships.',
    modelAnswerEn: '(1) Hall’s High- and Low-Context Theory (5 marks):\nYes, it directly shapes their conflict. Germany is a low-context culture where messages are explicit, rules are written down, and conflicts are addressed directly. Therefore, Hans relied on a detailed Gantt chart, treated "We’ll do our best" as a binding promise, and formally escalated the 3-day delay by emailing senior management. Conversely, Brazil (Latin America) is a high-context culture where relationships and harmony come first and people avoid blunt "no" answers. Carlos’s remark about "unforeseen flexibility" was an indirect warning, and he expected private, face-saving communication rather than public escalation.\n\n(2) Hofstede’s Cultural Dimensions (5 marks):\nFirst, Uncertainty Avoidance: Hans shows high uncertainty avoidance—relying on strict schedules and detailed Gantt charts with low tolerance for unexpected delays—whereas Carlos treats "unforeseen flexibility" as normal in project execution.\nSecond, Individualism vs. Collectivism: Germany is more individualistic and task-oriented (using formal escalation to enforce accountability), while Brazil is collectivistic and relationship-oriented (viewing copying senior bosses as damaging face and the cooperative atmosphere).',
    modelAnswerCn: '（1）霍尔高低语境理论分析（5分）：\n是的，该理论直接影响了双方冲突。德国属低语境文化，重明文细则并直接处理冲突，因此Hans依赖详尽甘特图，将“尽力而为”当成准时承诺，并在延期3天时发正式邮件抄送双方高层。相反，巴西（拉美）属高语境文化，重人际和谐且避免直接说“不”，Carlos提“不可预见的灵活性”实为委婉预警，且习惯通过私下沟通保全面子，因而认为抄送高层破坏了合作氛围。\n（2）霍夫斯泰德文化维度分析（5分）：\n① 不确定性规避（Uncertainty Avoidance）：Hans体现高不确定性规避，需靠详细甘特图和严格节点消除不确定性；Carlos则更能接纳执行中的灵活变动。\n② 个人主义与集体主义（Individualism vs. Collectivism）：德国偏个人主义与任务导向（按制度公开追责）；巴西偏集体主义与关系导向（看重合作气氛与面子，反感正式升级告状）。',
    plainAsk: '第1问占 10 分，拆成两个 5 分小问：(1) 霍尔的高低语境理论能不能解释他俩的冲突？(2) Hofstede 的哪个文化维度能解释他俩对“排期”和“解决问题方式”的分歧？',
    signals: [
      { en: 'German (Hans) vs. Brazilian (Carlos)', cn: '德国（低语境+高UA+个人主义）vs 巴西拉美（高语境+重关系集体主义）' },
      { en: 'detailed Gantt chart / copying senior management', cn: '详尽甘特图、发邮件抄送双方大领导 = 低语境 + 高UA + 任务导向' },
      { en: '"We\'ll do our best" + "unforeseen flexibility" / private communication', cn: '委婉暗示 + 希望私下沟通保面子 = 高语境 + 集体主义重和谐' }
    ],
    formula: '王老师PPT第21页保底铁律：「每一问先写理论定义，再扣案例细节」！(1)先答 Yes + 德Low vs 巴High + 扣邮件抄送vs私下沟通；(2)答 Uncertainty Avoidance(扣甘特图vs灵活性) + Individualism/Collectivism(扣正式追责vs合作氛围)！',
    steps: [
      '看清 (1) 是个一般疑问句（`if ... can influence`），第一句一定要先写 **`Yes, it can.`**！再写德国=Low-context、巴西=High-context，把案例里的 `"unforeseen flexibility"` 和 `copying senior management vs. private communication` 填进去，5分到手！',
      '看 (2) 问“对排期的理解（schedules → 对应 **Uncertainty Avoidance** 甘特图死规矩 vs 灵活应对）”和“解决问题方式（problem-solving → 对应 **Individualism vs. Collectivism** 公开追责任务优先 vs 私下沟通保关系面子）”，两个维度一写，另外5分稳稳锁死！'
    ],
    abSwap: '🔄 AB卷案例通用秘籍：不管案例考的是【德国Hans vs 巴西Carlos】、【加拿大Lisa vs 韩国Park（别班PPT P11点名！）】还是【瑞典Anna vs 马来西亚团队】，第1问永远是这套 **Low-context vs High-context + Hofstede (PD / IDV-COL / UA)** 模板，只换人名国籍就能通杀！',
    quickCheck: {
      stem: '【10秒案例排雷】在本案中，Carlos 说 "We\'ll do our best, but execution requires some unforeseen flexibility"，在高语境文化里真实意思是：',
      options: [
        { key: 'A', text: '100%保证一秒不差按甘特图交货' },
        { key: 'B', text: '委婉暗示死板排期太理想化，实际可能会有变动延期（避免直接说No伤和气）' }
      ],
      answer: 'B',
      explain: '高语境文化不直接说No，用“尽力而为+需要灵活性”委婉打预防针，低语境的Hans没听出弦外之音！'
    }
  },
  {
    id: 'sp-case-2',
    group: 'sample',
    sectionTitle: '六、Case Study 样卷 30 分大案例（德国 Hans vs. 巴西 Carlos · 3问×10分逐问手把手拆透！）',
    unit: 'u6',
    type: 'case',
    points: 10,
    tag: '🔥样卷案例第2问 (10分) · 题干直接喂答案：Monochronic vs. Polychronic Time！',
    stem: '【样卷案例 · 第 2 问 (10 marks)】：\n2. Using theories related to time perception (e.g., Monochronic vs. Polychronic Time, or Long-term vs. Short-term Orientation), explain the cultural roots of the conflict between Hans and Carlos in project management and communication. (10 marks)',
    rubricPoints: [
      { id: 'c1', label: '① 点明理论：霍尔时间学 M-time vs. P-time (2分)', keywords: 'Edward T. Hall / Chronemics / Monochronic time (M-time) vs. Polychronic time (P-time)', text: '明确指出采用霍尔时间观念理论中的单维度时间（M-time）与多维度时间（P-time）' },
      { id: 'c2', label: '② 德国 Hans = 单时制 M-time 定义 + 案例证据 (4分)', keywords: 'Germany (Hans): Monochronic time / linear, fixed, one thing at a time, strict punctuality / logged in 10 mins early, detailed Gantt chart, upset by 3-day delay', text: '解释 M-time（线性固定、一次一事、严守时间表），并扣住 Hans 提前10分钟入会、做详细甘特图、对迟到15分钟和晚交3天极度不满' },
      { id: 'c3', label: '③ 巴西 Carlos = 多时制 P-time 定义 + 案例证据 (4分)', keywords: 'Brazil / Latin America (Carlos): Polychronic time / flexible, many things at once, relationships over schedules / 15 mins late due to "an important call", "unforeseen flexibility"', text: '解释 P-time（拉美典型代表：时间灵活弹性、同时处理多事、人际关系优先于死板日程），并扣住 Carlos 因接重要电话晚到15分钟仍热情打招呼、强调不可预见的灵活性' }
    ],
    fillTemplateEn: '【小白考场照抄模板 · 第2问 (10分，题干括号里都把英文词印给你抄了！)】\nThis conflict is rooted in Edward T. Hall’s Monochronic Time (M-time) versus Polychronic Time (P-time) in chronemics:\n1. Germany (Hans) follows Monochronic Time (M-time): People view time as linear and fixed, do one thing at a time, and value strict punctuality and schedules. In the case, Hans logged in 10 minutes early, relied on a strict Gantt chart, and viewed a 15-minute meeting delay or 3-day delivery delay as a serious failure.\n2. Brazil (Carlos, Latin America) follows Polychronic Time (P-time): People have a flexible perception of time, handle multiple tasks at once, and put relationships above rigid timetables. In the case, Carlos joined 15 minutes late because of "an important call," greeted Hans cheerfully without seeing it as disrespectful, and asked for "unforeseen flexibility."',
    modelAnswerEn: 'The conflict stems from Edward T. Hall’s Chronemics—specifically Monochronic Time (M-time) versus Polychronic Time (P-time):\n1. Hans (Germany — Monochronic Time): M-time cultures view time as linear, fixed, and inescapable, doing one thing at a time and attaching high importance to punctuality and schedules. Supporting case details: Hans logged into the meeting 10 minutes early, enforced a rigid Gantt chart where every milestone had to be met on time, and treated the 3-day delay as a severe crisis.\n2. Carlos (Brazil / Latin America — Polychronic Time): P-time cultures view time flexibly, handle multiple matters simultaneously, and prioritize interpersonal relationships over strict schedules. Supporting case details: Carlos arrived 15 minutes late because he was handling "an important call" concurrently, greeted Hans cheerfully, and emphasized that execution in Brazil requires "unforeseen flexibility". Thus, what Hans saw as unprofessional tardiness, Carlos saw as normal flexible multitasking.',
    modelAnswerCn: '该冲突源于爱德华·霍尔时间学中的“单维度时间（M-time）”与“多维度时间（P-time）”差异：\n1. 德国 Hans（单时制 M-time）：将时间视为线性、固定的资源，一次只专注一件事，极度看重守时与日程表。案例佐证：Hans提前10分钟进会议室、用详细甘特图死卡节点，把晚到15分钟和延期3天视为严重失职。\n2. 巴西 Carlos（拉丁美洲典型多时制 P-time）：时间观念灵活弹性，习惯同时处理多件事，人际关系优先于死板时间表。案例佐证：Carlos因同时接听“一通重要电话”晚到15分钟仍热情问候，并强调执行需要“不可预见的灵活性”。双方时间底层逻辑冲突导致了管理摩擦。',
    plainAsk: '第2问又占整整 10 分！而且老师心地太善良了——题干括号里直接把 `Monochronic vs. Polychronic Time` 拼好印在卷子上了！让你用它解释 Hans 和 Carlos 在时间与项目管理上的冲突根源！',
    signals: [
      { en: 'Monochronic vs. Polychronic Time (题干自带拼写！)', cn: '直接选括号里这一对写，最好写、和两班PPT P38-39/P17 100%对口！' },
      { en: '10 minutes early & 3 days late vs. 9:15 "had an important call"', cn: '提前10分钟严守节点 vs 接电话同时处理多事迟到15分钟！' }
    ],
    formula: '三段拿满10分：① 点题 Hall’s M-time vs P-time(2分) → ② 写 Hans = M-time(linear + one thing at a time + 提前10分钟&甘特图, 4分) → ③ 写 Carlos = P-time(flexible + many things at once + 接电话迟到15分钟&要灵活性, 4分)！',
    steps: [
      '二选一策略：题干括号给了 `Monochronic vs. Polychronic Time` 或 `Long-term vs. Short-term`，**无脑选前者（M-time vs P-time）**！因为两班PPT都把“德国=单时制、拉丁美洲(巴西)=多时制”当看板原例讲！',
      '记住一定要把案例里的数字填进去（`10 minutes early`、`9:15 / important call`、`3 days late`），有理论+有案例数字=铁打的10分！'
    ],
    abSwap: '🔄 考场偷乐技巧：万一前面填空题考到了 `monochronic / polychronic` 不会拼，直接翻到最后这一页案例第2问的题干括号里照着抄！整张卷子到处是宝藏！',
    quickCheck: {
      stem: '【10秒案例核对】Carlos 开会迟到15分钟是因为 "we had an important call"，这直接印证了 Polychronic time（多时制）的哪条核心定义？',
      options: [
        { key: 'A', text: 'Being involved with many things at once & flexible perception of time（同时处理多事且时间观灵活）' },
        { key: 'B', text: 'Doing only one thing at a time linearly（线性一次只做一件事）' }
      ],
      answer: 'A',
      explain: '一边有9点的会、一边接重要电话还觉得很正常，正是 P-time 同时处理多事、时间灵活的铁证！'
    }
  },
  {
    id: 'sp-case-3',
    group: 'sample',
    sectionTitle: '六、Case Study 样卷 30 分大案例（德国 Hans vs. 巴西 Carlos · 3问×10分逐问手把手拆透！）',
    unit: 'u2',
    type: 'case',
    points: 10,
    tag: '🔥样卷案例第3问 (10分) · 给双方提 3 条具体跨文化顾问建议',
    stem: '【样卷案例 · 第 3 问 (10 marks)】：\n3. If you were an intercultural consultant, what three specific pieces of advice would you give to Hans and Carlos to improve their collaborative communication and ensure the project runs smoothly? (10 marks)',
    rubricPoints: [
      { id: 'c1', label: 'Advice 1：沟通方式双向适配（先私下沟通保面子 + 风险明说不打太极，3.5分）', keywords: 'private communication first / avoid immediate formal escalation / Carlos state delays explicitly instead of vague hints', text: '对Hans：遇延期先私下电话/视频沟通，别一上来群发高层伤面子；对Carlos：有延期风险用明确数字提前直说，别只说"尽力而为"暗示' },
      { id: 'c2', label: 'Advice 2：时间排期折中（保留关键节点 + 预留弹性缓冲期 Buffer，3.5分）', keywords: 'buffer time / flexible buffer zones in Gantt chart / heads-up rule for meeting delays', text: '融合M-time与P-time：在甘特图关键里程碑前预留3–5天缓冲期（buffer time）吸收意外变动，并约定开会若晚到提前发消息告知' },
      { id: 'c3', label: 'Advice 3：建立共同沟通公约与互学信任（Learn & Shared Protocol，3分）', keywords: 'take time to learn each other’s culture / set clear escalation & check-in rules / build interpersonal trust', text: '双方先学习彼此文化（Unit 2技能），会前留5分钟寒暄维系合作氛围，共同商定清晰的汇报与问题升级流程（escalation protocol）' }
    ],
    fillTemplateEn: '【小白考场照抄模板 · 第3问 (10分，写 First / Second / Third 三条，记得同时给 Hans 和 Carlos 支招！)】\nAs an intercultural consultant, I would give Hans and Carlos three specific pieces of advice:\n1. First, adapt communication and conflict styles (Private First & Explicit Warnings): Hans should discuss delays with Carlos privately via video/phone call first instead of immediately copying senior management, preserving Carlos’s face and cooperative harmony. Meanwhile, Carlos should state potential delays clearly and early rather than using vague hints like "we’ll do our best."\n2. Second, build buffer time into schedules (Combine M-time & P-time): They should keep clear key milestones in the Gantt chart for Hans, but add 3–5 days of flexible buffer time before major deadlines to handle "unforeseen flexibility" in Brazil, and send a quick message if a meeting call runs late.\n3. Third, take time to learn and set a shared communication protocol: Both sides should learn each other’s cultural norms, spend a few minutes building rapport at meetings, and agree upfront on when formal escalation is necessary.',
    modelAnswerEn: 'As an intercultural consultant, I would offer three specific recommendations to Hans and Carlos:\n1. Balance Direct Accountability with Face-Saving Private Communication: Before copying senior management in formal emails, Hans should first contact Carlos privately (e.g., a quick 1-on-1 call) to diagnose the delay and protect cooperative harmony. Conversely, Carlos should practice more explicit low-context reporting—flagging specific risks and exact delay days early instead of relying on hints like "we’ll do our best."\n2. Create a Hybrid Schedule with Buffer Time (Bridging M-time and P-time): Keep clear final milestones in the Gantt chart to satisfy German M-time precision, while adding a 3-to-5-day buffer period before key handoffs to accommodate Brazilian P-time flexibility. Also agree on a 5-minute courtesy notice if an urgent call delays a meeting.\n3. Establish Mutual Cultural Learning and a Shared Working Protocol: Both teams should take time to learn each other’s cultural expectations, reserve a few minutes at the start of video calls for relationship-building, and co-design a clear escalation protocol so neither side feels blindsided.',
    modelAnswerCn: '作为跨文化顾问，我会给Hans和Carlos提出以下三条具体建议：\n1. 沟通与冲突处理双向调整（先私下沟通保面子 + 明确预警不靠猜）：Hans遇到延期应先与Carlos私下电话或视频沟通查明原因，避免第一时间抄送双方高层伤及面子与合作氛围；同时Carlos应改掉含蓄暗示，一旦预见延期就用具体天数提前明说，而非只说“尽力而为”。\n2. 排期融合M-time与P-time（关键节点+弹性缓冲期）：保留甘特图的核心里程碑以满足德方对确定性的需求，但在关键交付前预留3～5天缓冲时间（buffer time）以应对巴西现场的突发弹性；若开会因急电晚到，提前发简短消息知会。\n3. 开展文化互学并制定共同沟通公约：双方主动学习彼此文化习惯（Unit 2沟通技能），每次视频会前留几分钟寒暄增进信任，并事先共同约定清晰的日常核对与升级汇报规则。',
    plainAsk: '第3问占最后 10 分！让你当跨文化顾问，给 **Hans 和 Carlos 两个人** 提 **3 条具体建议（three specific pieces of advice）**，帮他们把合作理顺！',
    signals: [
      { en: 'three specific pieces of advice', cn: '必须清清楚楚标出 1 / 2 / 3 三条具体建议（别糊成一段！）' },
      { en: 'to Hans and Carlos', cn: '注意是给两个人的建议！两边各让一步（双向奔赴）比只劝一个人分数高得多！' }
    ],
    formula: '案例3个槽点正好变3条建议：① 槽点“发邮件抄送高层 vs 委婉暗示” → 建议1：Hans先私下沟通保面子 + Carlos提前明说风险；② 槽点“死甘特图 vs 迟到要弹性” → 建议2：甘特图加3-5天缓冲期(buffer time) + 迟到提前发消息；③ 槽点“互相不理解” → 建议3：互学文化 + 留5分钟寒暄建信任 + 定共同汇报规则！',
    steps: [
      '小白最爽发现：第3问根本不用凭空瞎编！你就看案例那3个小黑圆点里他俩吵了哪3件事，**一事开一剂药**，刚好凑够 1、2、3 三条具体建议！',
      '每条建议带上英文亮眼词：`1. private communication + clear early warning`；`2. buffer time in the Gantt chart`；`3. learn each other’s culture + shared protocol` —— 10分稳拿8.5~10分！'
    ],
    abSwap: '🏆 至此整张样卷（单选+判断+填空+匹配+2道简答+30分大案例）你已经从头到尾拆透了！接下来再去【第2步】花40分钟把AB卷可能换考的18道同母体防漏题刷一遍，期末直接稳过拿高分！',
    quickCheck: {
      stem: '【10秒高分意识快测】写案例第3问顾问建议时，下面哪种写法得分最高？',
      options: [
        { key: 'A', text: '只写一句空话："Hans and Carlos should respect each other and communicate better."' },
        { key: 'B', text: '分1/2/3三点，结合案例细节双向支招：先私下沟通+明确预警、甘特图预留buffer缓冲期、互学文化定沟通公约' }
      ],
      answer: 'B',
      explain: '王老师PPT明确强调“每点都要有案例依据，分点作答”！按 B 分三点写具体动作，阅卷老师按点给满10分！'
    }
  }
];
