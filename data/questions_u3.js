window.IBC_QUESTIONS_U3 = [
  {
    id: 'u3-mcq-1',
    unit: 'u3',
    role: 'example',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1问法 · PPT P22/P52核心考点题',
    stem: '_____ culture belongs to low-context culture.',
    options: [
      { key: 'A', text: 'Chinese' },
      { key: 'B', text: 'South Korean' },
      { key: 'C', text: 'German' },
      { key: 'D', text: 'Japanese' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '这题用大白话说就是：下面四个国家里，哪一个国家属于“有话直说、把意思全写在明面字句上”的【低语境文化（low-context culture）】？',
      step2_signals: [
        { word: 'low-context culture', meaning: '低语境文化（靠文字明说、重明确规则）', category: 'Unit 3 Part A 核心概念' },
        { word: 'Chinese / South Korean / German / Japanese', meaning: '四个国家文化选项（3个东亚 vs 1个西欧）', category: '国家归类信号' }
      ],
      step3_formula: {
        name: '高低语境国家阵营秒杀公式',
        expression: '东亚儒家圈（Chinese / Japanese / South Korean）= High-context；欧美日耳曼圈（German / American / Swiss）= Low-context',
        symbolExplain: [
          '【High-context 阵营】：中国、日本、韩国历史同质化高（homogeneous），说话委婉含蓄靠“读空气”',
          '【Low-context 阵营】：德国（German，PPT P52匹配原词！）、美国、瑞士靠语言明说和明确规则（explicit rules）'
        ],
        condition: '只要题目让你选哪个国家属于 High-context 或 Low-context，直接按“中日韩=高，德美瑞=低”一秒锁定！'
      },
      step4_walkthrough: [
        { action: '先看题干横线后面要找的阵营词：low-context culture（低语境文化）。', why: '先确认要找的是“直白明说派”，别看快了选成高语境。' },
        { action: '扫一眼 A(中国)、B(韩国)、D(日本)，发现这三个全是东亚邻居。', why: '单选题只有一个正确答案，三个同阵营的东亚国家必然同进同退，同时排除！' },
        { action: '锁定唯一属于西欧低语境代表国的 C. German（德国文化）。', why: 'PPT P52 Activity 2 官方把 German culture 明确归入 Low-context culture 框内。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. German',
        breakdowns: [
          { label: 'A. Chinese（错）', detail: '中国文化重人情面子与言外之意，是典型的高语境文化（High-context）。' },
          { label: 'B. South Korean（错）', detail: '韩国文化同样重等级默契与非言语暗示，属于高语境文化。' },
          { label: 'C. German（对 ✅）', detail: '德国人沟通直截了当、规则清晰、字面即本意，是PPT点名的低语境代表。' },
          { label: 'D. Japanese（错）', detail: 'PPT P52 第(1)号词条就是 Japanese culture，归在 High-context culture，最爱“读空气”。' }
        ]
      },
      step6_summary: {
        mantra: '中日韩高靠空气，德美瑞低看字句；三亚夹一欧，直接选欧洲！',
        variations: '变式1：题干把 low-context 改成 high-context，选项变成 American / German / Swiss / Japanese（反选 D）；变式2：问德国经理和日本员工开会为什么误会，先答两国分别是 low-context 和 high-context。',
        pitfall: '千万别把“地理纬度高低”和“语境高低”混为一谈！德国纬度高但属于【低语境 Low-context】！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】Which of the following cultures is a typical example of a high-context culture?',
        options: [
          { key: 'A', text: 'German culture' },
          { key: 'B', text: 'Swiss culture' },
          { key: 'C', text: 'Japanese culture' },
          { key: 'D', text: 'American culture' }
        ],
        answer: 'C',
        hint1_signal: '圈出题眼词：high-context culture（高语境文化）——要找靠默契和“读空气”的国家！',
        hint2_formula: '套阵营公式：中日韩 = High-context；德美瑞 = Low-context。',
        hint3_steps: [
          '1. 题干问的是 high-context culture（高语境文化）。',
          '2. 排除 A(德国)、B(瑞士)、D(美国) 三个欧美低语境国家。',
          '3. 锁定 C. Japanese culture（PPT P52 第1号高语境代表）！'
        ]
      }
    }
  },
  {
    id: 'u3-mcq-2',
    unit: 'u3',
    role: 'example',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1问法 · PPT P27红字原句题',
    stem: '"What is different is dangerous" is the view of people from ____ culture.',
    options: [
      { key: 'A', text: 'high-context' },
      { key: 'B', text: 'low-context' },
      { key: 'C', text: 'high uncertainty avoidance' },
      { key: 'D', text: 'low uncertainty avoidance' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '大白话翻译：“只要是不一样的东西，就是危险的！”——这种害怕陌生和未知的心态，来自哪种文化的人？',
      step2_signals: [
        { word: '"What is different is dangerous"', meaning: '“不同即危险”（PPT P27 Hofstede名言原句！）', category: '一剑封喉原句信号' },
        { word: 'dangerous', meaning: '危险的（说明极度害怕未知与差异，焦虑感高）', category: '情绪方向词' }
      ],
      step3_formula: {
        name: '不确定性规避（UA）名言配对公式',
        expression: '"What is different is dangerous"（怕不同）= High uncertainty avoidance；"What is different, is curious"（好奇不同）= Low uncertainty avoidance',
        symbolExplain: [
          '【different = 不确定/没见过的新事物】：讨论对“未知差异”怕不怕，只属于 Uncertainty avoidance 维度（直接排除高低语境 A、B）',
          '【dangerous（危险）】：越觉得危险 → 越想拼命规避风险 → 所以是 High（高）不确定性规避！'
        ],
        condition: '只要题干出现 dangerous 或 curious 配 different，或者谈对未知风险的恐惧/好奇，直接套此公式。'
      },
      step4_walkthrough: [
        { action: '先读引号里的关键词 different（不同/未知）和 dangerous（危险）。', why: '这讨论的是对待未知风险的态度，和说话含不含蓄（语境高低）无关，先砍掉 A 和 B。' },
        { action: '在 C（高不确定性规避）和 D（低不确定性规避）之间判断高低：觉得不同很“危险”，说明拼命想避开不确定性。', why: '越想避开（avoid），规避程度就越 High（高）！' },
        { action: '锁定 C. high uncertainty avoidance。', why: '完全对应 PPT P27 红字原句：high uncertainty — "what is different is dangerous."。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. high uncertainty avoidance',
        breakdowns: [
          { label: 'A. high-context（错）', detail: '高语境讲的是沟通含蓄靠背景，不是对未知事物的恐惧度。' },
          { label: 'B. low-context（错）', detail: '低语境讲的是说话直白靠字面，属于 Hall 的理论而非 Hofstede 这句名言。' },
          { label: 'C. high uncertainty avoidance（对 ✅）', detail: 'PPT P27 原句配对！高不确定性规避文化容忍度低、焦虑高，视异己与未知为危险。' },
          { label: 'D. low uncertainty avoidance（错）', detail: '低不确定性规避对应的是另一句："What is different, is curious."（不同即新奇）。' }
        ]
      },
      step6_summary: {
        mantra: '不同即危险（Dangerous）选 High UA；不同即好奇（Curious）选 Low UA！',
        variations: '变式：把题干名言换成 "What is different, is curious."，答案立刻变成 D. low uncertainty avoidance！',
        pitfall: '别把 High UA 理解成“高容忍度”！恰恰相反，High UA 是【低容忍度 lower tolerance】+【高恐惧危险】！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】According to Geert Hofstede, "What is different, is curious" reflects the attitude of ____ cultures.',
        options: [
          { key: 'A', text: 'large power distance' },
          { key: 'B', text: 'high uncertainty avoidance' },
          { key: 'C', text: 'low uncertainty avoidance' },
          { key: 'D', text: 'masculine' }
        ],
        answer: 'C',
        hint1_signal: '盯紧引号里的最后一个词：curious（好奇的）！',
        hint2_formula: 'Dangerous = High UA；Curious = Low UA！',
        hint3_steps: [
          '1. 看到 "What is different, is curious" 锁定 Hofstede 的不确定性规避维度。',
          '2. 把不同当成“新奇好玩（curious）”，说明不怕未知、规避度低。',
          '3. 选 C. low uncertainty avoidance！'
        ]
      }
    }
  },
  {
    id: 'u3-mcq-3',
    unit: 'u3',
    role: 'practice',
    type: 'mcq',
    points: 2,
    sourceTag: '参考Quiz1商务应用题 · PPT P26核心延伸',
    stem: 'When entering a high uncertainty avoidance market, a tech company should avoid:',
    options: [
      { key: 'A', text: 'Offering lifetime warranty services' },
      { key: 'B', text: 'Using vague terms like "maybe" or "perhaps" in advertisements' },
      { key: 'C', text: 'Specifying detailed penalty clauses in contracts' },
      { key: 'D', text: 'Obtaining product certifications from authoritative institutions' }
    ],
    answer: 'B',
    steps7: {
      step1_plain: '大白话读题：一家科技公司要进军一个“极度讨厌不确定、最怕没保障”的市场（高不确定性规避市场），下面哪件事是**千万不能干（should avoid）**的雷区？',
      step2_signals: [
        { word: 'high uncertainty avoidance market', meaning: '高不确定性规避市场（消费者怕风险、讨厌含糊、爱死规矩和保障）', category: '考点定位词' },
        { word: 'should avoid', meaning: '应该避免（🚨反向提问词！要选那个“会让当地人心里发慌”的错误做法！）', category: '反向陷阱词' }
      ],
      step3_formula: {
        name: '高不确定性规避（High UA）商业喜恶公式',
        expression: 'High UA 喜欢【保修/详规/权威认证】（消除不确定性 ✅）；最恨【模糊词 vague / maybe / perhaps】（制造不确定性 ❌ = Must Avoid！）',
        symbolExplain: [
          '【High UA 消费者痛点】：PPT P26 指出他们 lower tolerance for ambiguity（讨厌模糊）、greater need for formal rules（需要正式规则保障）',
          '【should avoid】：选那个制造 ambiguity（模棱两可）的选项！'
        ],
        condition: '适用于考 Hofstede 维度在广告、合同、管理中的实际商业应用题。'
      },
      step4_walkthrough: [
        { action: '先在题干最后一个词 avoid 下面画重点：我们要找“不能做的坏事”，不是好事！', why: '90%做错这道题的小白都是没看清 avoid，一上来看到 A 终身质保觉得很好就选了 A！' },
        { action: '逐个检查谁在“制造模糊”：A(终身保修)、C(合同写明详细违约条款)、D(拿权威机构认证) 全是在给顾客吃定心丸。', why: '这三项都能降低不确定性，是 High UA 市场最欢迎的做法。' },
        { action: '看 B：在广告里用 "maybe（也许）"、"perhaps（可能）" 这种含糊词（vague terms）。', why: '高不确定性规避的人最恨模棱两可，广告敢写“也许好用”，当地人绝对不敢买，所以必须 avoid（避免），选 B！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'B. Using vague terms like "maybe" or "perhaps" in advertisements',
        breakdowns: [
          { label: 'A. Offering lifetime warranty（错，这是该做的）', detail: '终身质保能极大消除顾客焦虑，是迎合 High UA 的正确操作，不是要 avoid 的事。' },
          { label: 'B. Using vague terms like "maybe"...（对 ✅，必须避免！）', detail: 'High UA 对模糊性（ambiguity）容忍度极低，含糊广告词正是必须避免的雷区。' },
          { label: 'C. Specifying detailed penalty clauses（错，这是该做的）', detail: '详细合同条款符合 High UA 对 formal rules（正式规则）的强烈需求。' },
          { label: 'D. Obtaining authoritative certifications（错，这是该做的）', detail: '权威认证符合 High UA 崇尚专家与绝对真理（absolute truth）的心理。' }
        ]
      },
      step6_summary: {
        mantra: '看到 avoid 先画叉！高规避怕模糊话，保修认证详细款，只有 maybe 不能发！',
        variations: '变式：如果题干改成 "should adopt / focus on"（应该采取什么做法），那答案就会反过来选详细规则/权威认证/终身保修。',
        pitfall: '漏看句尾的 avoid / not / except 是选择题头号杀手，读题最后两个词一定要慢半拍！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】In high Masculinity cultures, advertising campaigns are most likely to focus on:',
        options: [
          { key: 'A', text: 'Caring for the weak and modesty' },
          { key: 'B', text: 'Work-life balance and family leisure' },
          { key: 'C', text: 'Competition, material success, and achievement' },
          { key: 'D', text: 'Avoiding all individual performance rankings' }
        ],
        answer: 'C',
        hint1_signal: '圈出 high Masculinity cultures（高男性气质文化）+ focus on（这次是正向提问：主打什么卖点）！',
        hint2_formula: '套刚柔词性公式：硬词（竞争/物质成功/成就）= Masculinity；软词（关怀/谦逊/生活平衡）= Femininity。',
        hint3_steps: [
          '1. 题干正向问高男性气质文化（Masculinity）的广告主打什么。',
          '2. A(关怀与谦逊)和 B(工作生活平衡)都是 PPT P53 女性气质（Femininity）的词，排除；D(避免绩效排名)与高绩效导向相反，排除。',
          '3. 选 C. Competition, material success, and achievement（PPT P53 三大原词齐聚）！'
        ]
      }
    }
  },
  {
    id: 'u3-mcq-4',
    unit: 'u3',
    role: 'practice',
    type: 'mcq',
    points: 2,
    sourceTag: 'PPT P21-22 沟通责任核心对比题',
    stem: 'In high-context cultures, who carries the primary responsibility for understanding the unspoken meaning in communication?',
    options: [
      { key: 'A', text: 'The speaker, who must state every rule explicitly in words' },
      { key: 'B', text: 'The listener, who must read between the lines and understand the context' },
      { key: 'C', text: 'A legal lawyer, who drafts detailed written contracts' },
      { key: 'D', text: 'Neither the speaker nor the listener, because only words matter' }
    ],
    answer: 'B',
    steps7: {
      step1_plain: '大白话读题：在“话只说三分”的高语境文化里，沟通没听懂到底怪谁？主要由谁负责去悟出那些没明说的意思？',
      step2_signals: [
        { word: 'high-context cultures', meaning: '高语境文化', category: '阵营词' },
        { word: 'primary responsibility', meaning: '主要沟通责任（对应 PPT P21 Responsibility 这一栏！）', category: '考点精准行号' }
      ],
      step3_formula: {
        name: '高低语境“谁负责”反转公式',
        expression: 'High-context Responsibility = Listener（听话人读弦外之音 read between the lines）；Low-context Responsibility = Speaker（说话人把话讲清 make message clear）',
        symbolExplain: [
          '【read between the lines】：字里行间品出言外之意（读空气），这是高语境听者的必修课',
          '【make message clear】：把话掰开揉碎说清楚，这是低语境说者的责任'
        ],
        condition: '适用于考察高低语境 6 大对比维度中 Responsibility（沟通责任）的选择题、判断题与理论题。'
      },
      step4_walkthrough: [
        { action: '定位题干核心：high-context cultures + responsibility（高语境的沟通责任在谁）。', why: '直接调出 PPT P21 第3行 Responsibility 的原话记忆。' },
        { action: '对比 A（说话人必须明说）和 B（听话人必须读懂言外之意）。', why: '高语境里大家不好意思直说“No”，所以得靠听话人自己悟。' },
        { action: '锁定 B. The listener, who must read between the lines and understand the context。', why: '与 PPT P21 右栏英文一字不差！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'B. The listener, who must read between the lines and understand the context',
        breakdowns: [
          { label: 'A. The speaker...（错）', detail: '这是 PPT P22 低语境文化（Low-context）的沟通责任，张冠李戴了。' },
          { label: 'B. The listener...（对 ✅）', detail: 'PPT P21 原话：The listener must read between the lines and understand the context.' },
          { label: 'C. A legal lawyer...（错）', detail: '无中生有干扰项。' },
          { label: 'D. only words matter（错）', detail: '高语境里表情、语气、沉默和非言语比字面更重要，绝不是 only words matter。' }
        ]
      },
      step6_summary: {
        mantra: '高语境靠听者悟（Listener reads between lines），低语境靠说者明（Speaker makes clear）！',
        variations: '变式：改成 In low-context cultures, who carries the responsibility... 则选 The speaker must make the message clear and easy to understand。',
        pitfall: '我们平时习惯说“你没讲清楚怪你”，那是低语境思维；做题看到 high-context 一定要切换成“听者负责悟”！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：In low-context cultures, people tend to avoid saying "no" directly and rely heavily on hints and euphemisms.',
        answer: 'F',
        hint1_signal: '看主语是 low-context cultures，后面却接了 avoid saying "no" directly 和 hints/euphemisms！',
        hint2_formula: '高打太极（avoid "no"），低说NO（"no" means "no"）——头尾是不是装反了？',
        hint3_steps: [
          '1. 题干把“避免直接说不、靠暗示和委婉语”安在了 low-context 头上。',
          '2. 根据 PPT P21-22，avoid saying "no" 是 High-context；Low-context 是 "no" means "no"。',
          '3. 概念偷换，所以填 F！'
        ]
      }
    }
  },
  {
    id: 'u3-mcq-5',
    unit: 'u3',
    role: 'quiz',
    type: 'mcq',
    points: 2,
    sourceTag: 'PPT P29 小权力距离红字原句题',
    stem: 'According to Hofstede, members of small power distance cultures believe that power should be used ____.',
    options: [
      { key: 'A', text: 'whenever superiors want to show their higher social status' },
      { key: 'B', text: 'only when it is legitimate' },
      { key: 'C', text: 'to make subordinates completely obedient without asking why' },
      { key: 'D', text: 'as an unquestionable and natural part of social hierarchy' }
    ],
    answer: 'B',
    steps7: {
      step1_plain: '大白话读题：在“上下级讲究平等、不搞官威”的小权力距离文化（small power distance）里，人们认为手里的权力只有在什么时候才能用？',
      step2_signals: [
        { word: 'small power distance cultures', meaning: '小权力距离文化（平等、扁平、讲制度合理性）', category: '维度定位词' },
        { word: 'power should be used', meaning: '权力应该何时被使用（PPT P29 紫字原句前半截！）', category: '原句填空式选择' }
      ],
      step3_formula: {
        name: '大小权力距离核心信条公式',
        expression: 'Large PD = Accept power as part of society（认命接受等级）；Small PD = Power should be used ONLY when it is legitimate（权力合法合理才可用，常问Why）',
        symbolExplain: [
          '【legitimate】：合法的、正当合理的（不能靠官大一级压死人）',
          '【accept power as part of society】：大权力距离的特征（对应干扰项 D）'
        ],
        condition: '适用于考察 Power Distance 定义、上下级关系判断的选择题与判断题。'
      },
      step4_walkthrough: [
        { action: '看清题干问的是 small power distance（小权力距离），不是 large！', why: '先定准方向是“平等讲理派”。' },
        { action: '排除讲官威和盲从的 A（炫耀地位）、C（不准问why绝对服从）、D（天生接受等级）。', why: 'A、C、D 全部描述的是高/大权力距离（large power distance）。' },
        { action: '锁定 B. only when it is legitimate（只有在合法正当时才可使用）。', why: 'PPT P29 紫字加粗原话：believe power should be used only when it is legitimate.' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'B. only when it is legitimate',
        breakdowns: [
          { label: 'A（错）', detail: '用权力彰显等级地位属于大权力距离表现。' },
          { label: 'B（对 ✅）', detail: 'PPT P29 紫字原句：power should be used only when it is legitimate（合法正当）。' },
          { label: 'C（错）', detail: '小权力距离员工不会盲目服从（do not take orders at face value），反而经常问 why。' },
          { label: 'D（错）', detail: 'PPT P28 大权力距离原话：accept power as part of society。' }
        ]
      },
      step6_summary: {
        mantra: '大权距认等级（part of society），小权距讲合法（only when legitimate）！',
        variations: '变式：判断题考 "People in small power distance cultures may not take superiors\' orders at face value and they often ask why." → 完全正确，填 T！',
        pitfall: '生词 legitimate 一定要认得：意思是“合法的、正当的”（看到 small power distance 就找 legitimate）！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】In ____ cultures, superiors consider their subordinates to be fundamentally different from themselves and vice versa.',
        options: [
          { key: 'A', text: 'small power distance' },
          { key: 'B', text: 'large power distance' },
          { key: 'C', text: 'feminine' },
          { key: 'D', text: 'low-context' }
        ],
        answer: 'B',
        hint1_signal: '看到 superiors（上级）和 subordinates（下属）认为彼此“完全不同等级（different from themselves）”！',
        hint2_formula: '上下级尊卑有别 = Large power distance（PPT P28 原话）！',
        hint3_steps: [
          '1. 题干出自 PPT P28 原句：superiors consider their subordinates to be different from themselves and vice versa.',
          '2. 这种明显接受上下级身份等级差异的心态属于高/大权力距离。',
          '3. 选 B. large power distance！'
        ]
      }
    }
  },
  {
    id: 'u3-mcq-6',
    unit: 'u3',
    role: 'quiz',
    type: 'mcq',
    points: 2,
    sourceTag: 'PPT P30 刚柔文化口号辨析题',
    stem: 'According to Hofstede’s report, which of the following pairs correctly describes feminine cultures?',
    options: [
      { key: 'A', text: 'Live in order to work & ego enhancement' },
      { key: 'B', text: 'Work in order to live & ego enhancement' },
      { key: 'C', text: 'Work in order to live & relationship enhancement' },
      { key: 'D', text: 'Live in order to work & relationship enhancement' }
    ],
    answer: 'C',
    steps7: {
      step1_plain: '大白话读题：在 Hofstede 的理论里，哪一组词准确描述了温和顾家的【女性气质文化（feminine cultures）】？',
      step2_signals: [
        { word: 'feminine cultures', meaning: '女性气质文化（重生活质量、重人际关系）', category: '目标维度词' },
        { word: 'work in order to live / relationship enhancement', meaning: 'PPT P30 两组上下对称的四句口诀', category: '固定搭配信号' }
      ],
      step3_formula: {
        name: 'PPT P30 刚柔两组金句对称公式',
        expression: 'Masculine = [Live in order to WORK] + [EGO enhancement]；Feminine = [Work in order to LIVE] + [RELATIONSHIP enhancement]',
        symbolExplain: [
          '【看 in order to 后面的最终目的】：为了 WORK（工作至上）= Masculine；为了 LIVE（生活至上）= Feminine！',
          '【看 enhancement 前面的词】：EGO（自我争强好胜）= Masculine；RELATIONSHIP（维护人际关系）= Feminine！'
        ],
        condition: '专杀 PPT P30 这四句极易绕晕小白的英文短语组合题！'
      },
      step4_walkthrough: [
        { action: '先找 feminine cultures 的人生最终目的：工作只是手段，生活才是目的 → "work in order to live"。', why: '看 in order to 后面落脚在 live（生活），直接排除落脚在 work 的 A 和 D！' },
        { action: '再在 B 和 C 里挑第二个词：ego（自我膨胀争第一）还是 relationship（关爱人际关系）。', why: '女性气质文化重关怀与和谐，当然是 relationship enhancement（关系强化）。' },
        { action: '锁定 C. Work in order to live & relationship enhancement。', why: '两个短语完全匹配 PPT P30 feminine cultures 下面的两个打勾项！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'C. Work in order to live & relationship enhancement',
        breakdowns: [
          { label: 'A（错）', detail: '这是 PPT P30 masculine cultures（男性气质文化）的完整配对，刚好全反了。' },
          { label: 'B（错）', detail: '前半句对，后半句混入了男性气质的 ego enhancement（自我强化）。' },
          { label: 'C（对 ✅）', detail: '工作是为了生活 + 关系强化，100% 匹配 PPT P30 feminine cultures 原文！' },
          { label: 'D（错）', detail: '前半句混入了男性气质的 live in order to work。' }
        ]
      },
      step6_summary: {
        mantra: '落脚在 work + ego 是刚（Masculine）；落脚在 live + relationship 是柔（Feminine）！',
        variations: '变式：如果问广告用“奶爸育儿日记（A Father’s Parenting Diary）”当卖点主攻什么市场？爸爸顾家带娃=男女角色不死板+重家庭生活=填 Femininity！',
        pitfall: 'live in order to work 和 work in order to live 单词一模一样只是顺序颠倒，千万盯死最后一个词（to work 还是 to live）！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空：An advertisement using "A Father\'s Parenting Diary" as its selling point targets markets with high __________ cultural traits. (填 Masculinity 或 Femininity)',
        answer: 'Femininity',
        acceptedAnswers: ['femininity', 'feminine'],
        hint1_signal: '看到 Father’s Parenting Diary（爸爸写育儿日记）——打破“男主外女主内”的死板分工，重视家庭关爱！',
        hint2_formula: '重家庭生活与关爱他人、性别角色柔和重叠 = Femininity！',
        hint3_steps: [
          '1. 男性气质文化强调 distinctive gender roles（男拼事业女顾家），而女性气质文化重视家庭关怀与生活平衡。',
          '2. 父亲参与育儿的温情广告精准击中高女性气质文化市场。',
          '3. 填 Femininity！'
        ]
      }
    }
  },

  {
    id: 'u3-tf-1',
    unit: 'u3',
    role: 'example',
    type: 'tf',
    points: 2,
    sourceTag: '参考Quiz1判断 · PPT P21高低语境正反陷阱',
    stem: 'High-context culture attaches great importance to verbal information.',
    answer: 'F',
    steps7: {
      step1_plain: '大白话读题：这句话说“高语境文化非常看重嘴上说出来的语言文字信息（verbal information）”——对还是错（填 T 还是 F）？',
      step2_signals: [
        { word: 'High-context culture', meaning: '高语境文化（靠背景、默契和非言语）', category: '主语阵营' },
        { word: 'verbal information', meaning: '言语/字面文字信息（🚨注意不是 nonverbal！）', category: '偷换核心词' }
      ],
      step3_formula: {
        name: '判断题“双胞胎换头术”排雷公式',
        expression: 'High-context 重【context & non-verbal】；Low-context 才重【words / verbal information】→ 交叉配对必判 F！',
        symbolExplain: [
          '【verbal】= 语言字面的（不带 non- 前缀！）；【non-verbal】= 非言语的表情语气沉默',
          '主语写 High-context，宾语却写 verbal information，属于典型的“张冠李戴换头术”！'
        ],
        condition: '所有把 High-context 和 Low-context 特征互换的判断题，一律秒判 F。'
      },
      step4_walkthrough: [
        { action: '先切分主语和谓语宾语：主语是 High-context culture，后面说它高度重视 verbal information（言语字面信息）。', why: '看清是 verbal 还是 nonverbal，差一个前缀意思完全相反！' },
        { action: '核对 PPT P21-22：高语境是 "Much information is not spoken" 且重视 non-verbal；低语境才是 "Rely on words / Words carry most of the meaning"。', why: '题干把低语境的特点安到了高语境头上。' },
        { action: '果断填大写字母 F！', why: '记住 PPT P2 考纲要求：wrong fill in \'F\'（别画 ×）。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'F（错误）',
        breakdowns: [
          { label: '为什么错（错因定位）', detail: '概念偷换！重视 verbal information（字面言语信息）的是 Low-context culture；High-context culture 重视的是 context（语境关系）和 non-verbal cues（表情、语气、沉默）。' },
          { label: '怎么改才对', detail: '把 High-context 改成 Low-context，或者把 verbal information 改成 context and nonverbal information，句子才成立。' }
        ]
      },
      step6_summary: {
        mantra: '高看语境非言语（nonverbal），低看字面言语词（verbal）；高配 verbal 必打 F！',
        variations: '变式：如果改成 "In low-context cultures, words carry most of the meaning." → 这就是 PPT P22 原话，填 T！',
        pitfall: '考场眼花把 verbal 看成 nonverbal！遇到 verbal 先用笔尖确认前面有没有 non-！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：In high-context cultures, facial expressions, tone, silence, and eye contact carry much meaning.',
        answer: 'T',
        hint1_signal: '看主语 high-context cultures，后面列的是表情、语气、沉默、眼神（全是非言语线索）！',
        hint2_formula: 'High-context 配 non-verbal cues = 原装正配！',
        hint3_steps: [
          '1. 题干完全出自 PPT P21 Non-verbal Communication 一栏原句。',
          '2. 高语境文化确实极度依赖表情、语气、沉默、手势和眼神传意。',
          '3. 填 T！'
        ]
      }
    }
  },
  {
    id: 'u3-tf-2',
    unit: 'u3',
    role: 'practice',
    type: 'tf',
    points: 2,
    sourceTag: '参考Quiz1判断 · PPT P25原句验证',
    stem: 'Collectivism is characterized by a social framework that gives a group priority over each individual in it.',
    answer: 'T',
    steps7: {
      step1_plain: '大白话读题：集体主义（Collectivism）的特点是社会框架把“群体利益”放在每个“个人”之上——对还是错？',
      step2_signals: [
        { word: 'Collectivism', meaning: '集体主义', category: '主语概念' },
        { word: 'gives a group priority over each individual', meaning: '让群体优先于其中的每个个人（PPT P25 第一条原句！）', category: '定义核对词' }
      ],
      step3_formula: {
        name: 'priority（优先级）前后顺序判定公式',
        expression: 'gives [A] priority over [B] = A 优先于 B → Group over Individual = Collectivism (T)；Personal goals over Group = Individualism (T)',
        symbolExplain: [
          '【priority over】：排在 over 前面的是老大（优先），排在 over 后面的是老二',
          '这里 group 在前、individual 在后 = 群体第一 = Collectivism，严丝合缝！'
        ],
        condition: '适用于考察 Individualism 和 Collectivism 定义中谁优先于谁的判断题。'
      },
      step4_walkthrough: [
        { action: '看主语：Collectivism（集体主义）。', why: '集体主义的核心就是“团队/群体老大，个人老二”。' },
        { action: '检查 priority over 前后的词：gives a group（群体）priority over each individual（个人）。', why: '顺序没有被老师调包颠倒！' },
        { action: '与 PPT P25 第一条红字定义完全一致，填 T！', why: '正统PPT原话真命题。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'T（正确）',
        breakdowns: [
          { label: '为什么对', detail: 'PPT P25 原文一字不差："Collectivism is characterized by a social framework that gives a group priority over each individual in it."' },
          { label: '小心老师的改字陷阱', detail: '如果老师把句首的 Collectivism 改成 Individualism，或者把后面改成 gives each individual priority over a group，那就变成 F 了！' }
        ]
      },
      step6_summary: {
        mantra: 'over 前面是老大！Group 在前配集体（Collectivism），Personal 在前配个人（Individualism）！',
        variations: '变式："The loyalty of collectivists to a given group is very weak." → 错（F）！对群体忠诚度很弱（very weak）是 PPT P24 个人主义者（individualists）的特征！',
        pitfall: '一定要看清 over 前后两个名词有没有被对调！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：The loyalty of collectivists to their family or organization is very weak, and they prioritise personal goals.',
        answer: 'F',
        hint1_signal: '主语是 collectivists（集体主义者），后面却写 loyalty is very weak（忠诚很弱）+ personal goals！',
        hint2_formula: '忠诚弱+个人目标优先是 Individualism（PPT P24），不是 Collectivism！',
        hint3_steps: [
          '1. 根据 PPT P24-25，集体主义者依赖群体照顾并以忠诚回报（owe loyalty to the groups）。',
          '2. 忠诚弱、个人目标优先是个人主义者（individualists）的特征。',
          '3. 概念偷换，填 F！'
        ]
      }
    }
  },
  {
    id: 'u3-tf-3',
    unit: 'u3',
    role: 'quiz',
    type: 'tf',
    points: 2,
    sourceTag: '参考Quiz1判断 · PPT P28-29权力距离延伸',
    stem: 'People in small power distance cultures may not take superiors\' orders at face value and they often ask why.',
    answer: 'T',
    steps7: {
      step1_plain: '大白话读题：在小权力距离文化里，下属不会对领导的命令“照单全收盲目听从（take at face value）”，而是经常会追问“为什么要这么做”——对还是错？',
      step2_signals: [
        { word: 'small power distance cultures', meaning: '小权力距离文化（崇尚平等协商与权力合法性）', category: '主语维度' },
        { word: 'not take superiors\' orders at face value / ask why', meaning: '不盲从表面命令，常问为什么', category: '行为表现' }
      ],
      step3_formula: {
        name: '权力距离职场行为映射公式',
        expression: 'Small PD = 平等协商 + 权力需合理(legitimate) + 敢问Why / 敢质疑；Large PD = 敬畏权威 + 听命执行 + 不当众质疑',
        symbolExplain: [
          '【take ... at face value】：字面意思是“按票面价值照收”，引申为“不加思考盲目听从”',
          '小权力距离认为领导和员工是平等伙伴，命令合理才执行，所以 not take at face value & ask why 完全符合逻辑！'
        ],
        condition: '适用于判断不同权力距离下员工对老板命令反应的题目。'
      },
      step4_walkthrough: [
        { action: '先确认文化类型：small power distance（小权力距离，如瑞典、丹麦、美国）。', why: '看清是 small 而不是 large。' },
        { action: '理解后半句行为：不会盲从上级命令，经常问为什么（often ask why）。', why: '对应 PPT P29 "believe power should be used only when it is legitimate"（只有合理合法才服从）。' },
        { action: '逻辑与课本完全吻合，填 T！', why: '这也是瑞典经理 Anna 期待员工自由质疑她的文化根源。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'T（正确）',
        breakdowns: [
          { label: '为什么对', detail: '小权力距离强调平等与合理性，下属习惯理解原因后再执行，常问 why。' },
          { label: '短语积累', detail: 'take orders at face value = 盲目照字面听命；前面加了 may not（不一定盲从），所以完全正确！' }
        ]
      },
      step6_summary: {
        mantra: '小权距爱问 Why，大权距点脑袋！',
        variations: '变式：如果把题干里的 small 改成 large（大权力距离下属经常当众质问领导为什么），那就变成 F 了！',
        pitfall: '别不认识 at face value 被吓住，盯住最后四个字 "they often ask why" 就能轻松判对！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（T/F）：Members of high uncertainty avoidance cultures have a higher tolerance for uncertainty and ambiguity.',
        answer: 'F',
        hint1_signal: '警报！主语是 high uncertainty avoidance，后面竟然写 higher tolerance（更高容忍度）！',
        hint2_formula: '回想反比防呆公式：High UA = LOWER tolerance（越规避=容忍度越低）！',
        hint3_steps: [
          '1. PPT P26 红字原话：Members of high uncertainty avoidance cultures have a LOWER tolerance for uncertainty and ambiguity.',
          '2. 题干把 lower 偷换成了 higher，正反颠倒！',
          '3. 秒判 F！'
        ]
      }
    }
  },

  {
    id: 'u3-fill-1',
    unit: 'u3',
    role: 'example',
    type: 'fill',
    points: 2,
    sourceTag: 'PPT P47-48 填空官方原题 #1',
    stem: 'American employees frequently changing jobs for "personal career growth" reflects __________ values.',
    answer: 'individualism',
    acceptedAnswers: ['individualism', 'individualistic'],
    grammarClue: '横线后是名词 values，PPT P48 红色标准答案给的是名词作定语：individualism（若写 individualistic 也可理解，但考场优先按 PPT 红字写 individualism！）',
    spellingTip: '拆音节记：in-di-vi-du-al-ism（individual 个人 + ism 主义）',
    steps7: {
      step1_plain: '大白话读题：美国员工为了“个人职业成长”频繁跳槽换工作，这体现了哪种文化价值观？',
      step2_signals: [
        { word: 'American employees / changing jobs', meaning: '美国员工频繁跳槽（对应 PPT P24 leaving one employer for another！）', category: 'PPT原例信号' },
        { word: '"personal career growth"', meaning: '个人职业成长（对应 PPT P24 personal goals take priority！）', category: '黄金题眼' }
      ],
      step3_formula: {
        name: '填空题“题眼回想+PPT原词锁定”公式',
        expression: 'changing jobs（跳槽忠诚弱）+ personal growth/goals（个人优先）→ 100% 对应 PPT P24 & P48 红字答案：individualism',
        symbolExplain: [
          '【changing jobs】：PPT P24 第3点明确举例 "leaving one employer for another"（离开一个雇主去另一个雇主）',
          '【PPT P48 标准词形】：虽然语法上 individualistic values 也通，但老师 PPT P48 红字公布的标准答案是 **individualism**，考场写 individualism 最稳拿满分！'
        ],
        condition: 'PPT P47-48 官方期末填空练习第1题，必背原题级考点！'
      },
      step4_walkthrough: [
        { action: '先抓引号里的核心词 "personal career growth"（个人成长）和前面的 "frequently changing jobs"（频繁换工作）。', why: '个人目标高于公司忠诚度，直接锁定 Hofstede 第一维度的“个人主义”。' },
        { action: '核对 PPT P48 红字答案词形：individualism。', why: '严格对齐老师评分标准答案口径。' },
        { action: '默写检查拼写：in-di-vi-du-al-ism，确认没有漏掉 u 或 l。', why: '填空题拼错一个字母就可能扣分，慢写3秒保2分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'individualism',
        breakdowns: [
          { label: '常见错法1：写成 collectivism', detail: '完全写反！集体主义强调对组织忠诚（owe loyalty），不会以个人跳槽为典型特征。' },
          { label: '常见错法2：拼错成 indivisualism 或 individualizm', detail: '注意中间是 d-u-a-l（不是 s），结尾是 -ism（不是 -izm）。' },
          { label: '常见错法3：写成 egoism（利己主义）', detail: '脱离了本课 Hofstede 四大维度专业术语，得不到分，必须写 individualism！' }
        ]
      },
      step6_summary: {
        mantra: '美国员工爱跳槽，个人成长最重要，PPT红字记心牢：individualism！',
        variations: '变式：如果改成日本员工终身服务一家企业、把公司利益放个人之上，那就填 collectivism！',
        pitfall: '首字母句中大小写均可，但拼写 in-di-vi-du-al-ism 的 du 千万别漏！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空（PPT P47-48 官方原题 #4）：________ refers to the degree to which members of a culture feel uncomfortable with uncertainty and rely on rules and structures to reduce ambiguity.',
        answer: 'Uncertainty avoidance',
        acceptedAnswers: ['uncertainty avoidance'],
        hint1_signal: '题干自带答案线索词：feel uncomfortable with uncertainty（对不确定性感到不舒服）+ rely on rules to reduce ambiguity（靠规则减少模糊）！',
        hint2_formula: '句首作主语 + 定义“多怕不确定性、靠规则减模糊” = Hofstede 第二维度 Uncertainty avoidance！',
        hint3_steps: [
          '1. 题干里已经直接出现了 uncertainty 和 reduce ambiguity（规避模糊不确定）。',
          '2. 对应 PPT P48 第4题红字标准答案：Uncertainty avoidance（句首 U 大写）。',
          '3. 检查 avoidance 拼写：avoid + ance（不是 -ence）！'
        ]
      }
    }
  },
  {
    id: 'u3-fill-2',
    unit: 'u3',
    role: 'practice',
    type: 'fill',
    points: 2,
    sourceTag: '🚨PPT P51红星特例 + Quiz1填空#1',
    stem: 'In __________ cultures, contracts tend to be brief and rely more on mutual trust.',
    answer: 'Low-context',
    acceptedAnswers: ['low-context', 'low context'],
    grammarClue: '横线修饰名词 cultures，且在介词 In 后面，填复合形容词 Low-context（注意中间连字符 -）。',
    spellingTip: 'Low-context（L-o-w 连字符 c-o-n-t-e-x-t）',
    steps7: {
      step1_plain: '大白话读题：在哪种文化里，商业合同往往比较简短，并且“更依赖相互信任（rely more on mutual trust）”？（🚨高度警报：这是老师 PPT P51 专门打红星强调的特殊必背口径题！）',
      step2_signals: [
        { word: 'rely more on mutual trust', meaning: '更依赖相互信任（🚨PPT P51 红字原话：* Low-context cultures rely more on mutual trust.！）', category: 'PPT红星强制口径' },
        { word: 'contracts tend to be brief', meaning: 'Quiz 1 填空第1题完全相同的原句前半截', category: '真题复现信号' }
      ],
      step3_formula: {
        name: 'PPT P51 红星特例强制锁定公式',
        expression: '看到 "rely more on mutual trust" → 无脑按老师 PPT P51 红星结论 & Quiz 1 标准答案填：Low-context！',
        symbolExplain: [
          '【为什么老师专门在 PPT P51 打红星？】：因为如果凭一般人直觉猜，很容易误猜成 High-context；但本教材/课程题库的标准答案明确把 "rely more on mutual trust" 定为 **Low-context**（Quiz 1 官方标答黄底高亮也是 Low-context）！',
          '【应试第一铁律】：期末改卷唯一依据是任课老师PPT公布的答案口径，老师特意标红星就是怕你填反丢2分！'
        ],
        condition: '只要考卷上出现 "rely more on mutual trust"，无论是填空、判断还是匹配，一律认准 Low-context！'
      },
      step4_walkthrough: [
        { action: '一眼扫到句尾五个词：rely more on mutual trust。', why: '触发 PPT P51 红字星号警报！' },
        { action: '收起自己的日常瞎猜，直接调取 PPT P51 红字原句：* Low-context cultures rely more on mutual trust.', why: '以老师PPT第一依据为准，确保考场阅卷100%判对。' },
        { action: '规范写下 Low-context（带上连字符）。', why: '与 Quiz 1 Answer 官方答案黄底词完全一致。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'Low-context',
        breakdowns: [
          { label: '头号易错点：误填 High-context', detail: '没看老师复习PPT第51页红星备注的同学几乎全军覆没填了 High-context，而 Quiz 1 标准答案和复习 PPT P51 都明确指定为 Low-context！记住这个独家提分密码，白捡别人丢掉的2分！' },
          { label: '拼写注意：漏掉连字符或拼错 context', detail: '写成 Low-context 最标准，context 结尾是 -text（文本）。' }
        ]
      },
      step6_summary: {
        mantra: 'PPT五十一页红星亮：看到 mutual trust 别乱想，直接填上 Low-context 最稳当！',
        variations: '变式1：判断题考 "Low-context cultures rely more on mutual trust." → 按 PPT P51 红字必判 T！变式2：Matching 匹配题若词条里有 "mutual trust"，按 PPT P51 放进 Low-context 框！',
        pitfall: '这是全书唯一一处“反直觉但老师在PPT上明牌给答案”的地方，专门记牢它就是降维打击！'
      },
      step7_miniQuiz: {
        type: 'tf',
        stem: '【同类小自测】判断对错（按本课PPT P51红星口径填 T/F）：Low-context cultures rely more on mutual trust.',
        answer: 'T',
        hint1_signal: '整句话就是 PPT P51 红字星号那一行原话！',
        hint2_formula: 'PPT P51 原文：* Low-context cultures rely more on mutual trust. → 原句重现必为 T！',
        hint3_steps: [
          '1. 核对复习 PPT 第51页红色星号提示原句，一字不差。',
          '2. 考试以复习PPT口径为最高依据。',
          '3. 填 T！'
        ]
      }
    }
  },
  {
    id: 'u3-fill-3',
    unit: 'u3',
    role: 'quiz',
    type: 'fill',
    points: 2,
    sourceTag: '参考Quiz1填空#3 · PPT P26应用变形',
    stem: 'Japanese companies requiring new hires to memorize a 100-page Employee Handbook demonstrate a __________ uncertainty avoidance index.',
    answer: 'high',
    acceptedAnswers: ['high', 'high uncertainty avoidance'],
    grammarClue: '横线后面已经给出了 uncertainty avoidance index，所以横线只需填程度形容词 high（如果没给后面三个词，则填 High Uncertainty Avoidance）。',
    spellingTip: 'high（h-i-g-h）；若考完整短语注意 avoidance 是 -ance 结尾。',
    steps7: {
      step1_plain: '大白话读题：日本公司要求新员工把整整 100 页的《员工手册》背下来（生怕出一点岔子），这体现了【高】还是【低】的不确定性规避指数？',
      step2_signals: [
        { word: 'Japanese companies', meaning: '日本企业（PPT P27 竖轴最顶端 High U.A. 第一名就是 Japan！）', category: '国家坐标信号' },
        { word: 'memorize a 100-page Employee Handbook', meaning: '背诵100页员工手册（极致依赖正式规则 formal rules）', category: '行为证据词' }
      ],
      step3_formula: {
        name: '死规矩/厚手册 = High UA 秒填公式',
        expression: 'Japan（日本）+ 100-page Handbook / formal rules（厚手册严规矩）→ High uncertainty avoidance',
        symbolExplain: [
          '【100-page Handbook】：对应 PPT P26 "greater need for formal rules"（更需要正式规则来消除一切不确定性）',
          '【看清横线后有什么词】：横线后已有 uncertainty avoidance index，千万别重复抄一遍导致语法变成 a high uncertainty avoidance uncertainty avoidance index！只填 high！'
        ],
        condition: '适用于给企业规章/手册/保修案例填 High 或 Low（或完整维度名）的填空题。'
      },
      step4_walkthrough: [
        { action: '先看国家和做法：日本公司 + 背100页员工手册 → 极度靠细则消除不确定性 → 锁定 High UA。', why: 'PPT P26-27 明确把 Japan 列在 High U.A. 榜首。' },
        { action: '检查横线前后单词：`a __________ uncertainty avoidance index.`', why: '后面已经印了 uncertainty avoidance，所以空格只缺形容词 high！' },
        { action: '填入 high。', why: '既精准又符合英文句子语法。' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'high（注：若试卷空后无维度名，则填 High uncertainty avoidance）',
        breakdowns: [
          { label: '常见错法1：填 low', detail: '做反了！低不确定性规避（如新加坡）讨厌繁琐死板手册，高规避才爱厚手册。' },
          { label: '常见错法2：不看空后单词重复多写', detail: '填空一定要读完横线右边紧挨着的词，缺啥补啥！' }
        ]
      },
      step6_summary: {
        mantra: '日本德国厚手册，规避指数一定 High；看清横线右邻居，不重不漏最厉害！',
        variations: '变式：若考墨西哥商务晚宴上下属只敢拘谨敬畏或特定等级礼仪，体现权力距离维度（High/Large Power Distance）。',
        pitfall: '看清题目是用 high/low（常配 uncertainty avoidance）还是 large/small（PPT里常配 power distance，虽 high/low PD 也通用，按PPT写 large/small 最地道）。'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空：According to Hofstede, cultures that live in order to work and value competition and material success are called __________ cultures.',
        answer: 'masculine',
        acceptedAnswers: ['masculine', 'masculinity'],
        hint1_signal: '看到 live in order to work + competition + material success（PPT P30 & P53 硬核三连）！',
        hint2_formula: '修饰名词 cultures 用形容词 masculine（PPT P30 红字标题就是 masculine cultures）！',
        hint3_steps: [
          '1. "live in order to work" 是 PPT P30 masculine cultures 的第一条定义。',
          '2. 横线后是名词 cultures，填形容词 masculine 最地道（填 masculinity 也可识别）。',
          '3. 检查拼写：mas-cu-line！'
        ]
      }
    }
  },

  {
    id: 'u3-match-1',
    unit: 'u3',
    role: 'example',
    type: 'match',
    points: 10,
    sourceTag: '🔥PPT P52 官方原版 Matching 必练母题',
    stem: 'According to the features of high-context and low-context cultures, sort the 10 words and phrases into the two boxes (1 point per number, 10 points in total).',
    boxes: [
      { id: 'high', title: 'High-context culture（高语境文化）' },
      { id: 'low', title: 'Low-context culture（低语境文化）' }
    ],
    items: [
      { num: 1, text: 'Japanese culture', answer: 'high' },
      { num: 2, text: 'German culture', answer: 'low' },
      { num: 3, text: 'words', answer: 'low' },
      { num: 4, text: 'gestures', answer: 'high' },
      { num: 5, text: 'homogeneous', answer: 'high' },
      { num: 6, text: 'silence', answer: 'high' },
      { num: 7, text: 'detailed information', answer: 'low' },
      { num: 8, text: 'interpersonal relationships', answer: 'high' },
      { num: 9, text: 'explicit rules', answer: 'low' },
      { num: 10, text: 'environment', answer: 'high' }
    ],
    steps7: {
      step1_plain: '大白话读题：这是复习 PPT 第52页整页放出来的官方 Matching 样题！给你 10 个词条（每选对1个得1分，共10分），让你把它们分别装进【高语境文化】和【低语境文化】两个盒子里。注意这题不是五五开，而是 **6 个高语境 vs 4 个低语境**！',
      step2_signals: [
        { word: 'high-context vs. low-context', meaning: '两大分类框：靠空气默契 vs 靠文字明规', category: '分类框标题' },
        { word: 'homogeneous / explicit rules / environment', meaning: '(5)同质化的、(9)明确规则、(10)环境——小白最容易卡壳的3个词', category: '难点攻坚词' }
      ],
      step3_formula: {
        name: 'Matching 两轮清场秒杀套路（先明牌、后推理）',
        expression: '第一轮锁4个低语境明牌【(2)German + (3)words + (7)detailed info + (9)explicit rules】；其余6个【日/手势/同质/沉默/关系/环境】全归高语境！',
        symbolExplain: [
          '【为什么 (5) homogeneous（同质化的）归高语境？】：因为大家民族背景、生活习惯高度同质化（像日本），所以一个眼神就懂，不需要把话说透！',
          '【为什么 (10) environment（环境）归高语境？】：PPT P5 写明高语境“信息内化于人与环境”，靠周围环境场合传意！',
          '【数量提醒】：千万别强迫症非要凑成 5:5！PPT P52 官方红字答案就是 **High: 1,4,5,6,8,10（6个）**，**Low: 2,3,7,9（4个）**！'
        ],
        condition: 'PPT P51 点名必考 Unit 3 Part A Matching，这道 PPT P52 原题每个词都必须滚瓜烂熟！'
      },
      step4_walkthrough: [
        { action: '第一轮先挑“国家明牌”：(1) Japanese culture → 放进 High；(2) German culture → 放进 Low。', why: '最熟的两个国家先拿稳 2 分，绝对不会错。' },
        { action: '第二轮挑“文字规则明牌”：(3) words（文字）、(7) detailed information（详细信息）、(9) explicit rules（明确规则）→ 全放进 Low！', why: '这三个词全在讲“用文字把规则细节写得明明白白”，正是低语境的核心。' },
        { action: '第三轮挑“非言语与关系明牌”：(4) gestures（手势）、(6) silence（沉默）、(8) interpersonal relationships（人际关系）→ 全放进 High！', why: 'PPT P5 & P21 明确指出高语境重人际关系、手势和沉默。' },
        { action: '第四轮收尾两个抽象词：(5) homogeneous（同质化群体心有灵犀）和 (10) environment（信息藏在环境里）→ 全放进 High！清点总数 6+4=10！', why: '10个编号全部归位，不重不漏稳拿 10 分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'High-context: 1, 4, 5, 6, 8, 10 ｜ Low-context: 2, 3, 7, 9',
        breakdowns: [
          { label: '最易错词 (5) homogeneous', detail: '小白不认识 homogeneous（同质的、单一民族背景的）容易乱猜 Low。记住：hom(相同)=大家一样有默契=High-context！' },
          { label: '最易错词 (9) explicit rules', detail: 'explicit = 明确写出来的（反义词是 implicit 隐含的）。明确写出的死规矩属于 Low-context！' },
          { label: '大坑预警：硬凑 5对5', detail: '很多同学看左边6个右边4个心里发慌，硬把 (5) 或 (10) 挪去右边凑5:5，白白丢分！信实力，别凑数！' }
        ]
      },
      step6_summary: {
        mantra: '低语境就四个：德国(2)文字(3)详信(7)明规(9)；剩下日手同沉关环六个全归高！',
        variations: '变式：如果老师把 PPT P51 的红星词 "mutual trust" 或 "speaker’s responsibility" 加进来，记得放进 Low-context；如果加 "listener reads between the lines" 或 "euphemisms"，放进 High-context！',
        pitfall: 'explicit（明确的 → Low）和 implicit（含蓄隐含的 → High）只差前两个字母，一定要看清词头是 ex- 还是 im-！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】在高低语境 Matching 题中，"homogeneous"（同质化的）和 "explicit rules"（明确的规则）分别属于哪一类？',
        options: [
          { key: 'A', text: '两者都属于 High-context culture' },
          { key: 'B', text: 'homogeneous 属于 High-context；explicit rules 属于 Low-context' },
          { key: 'C', text: 'homogeneous 属于 Low-context；explicit rules 属于 High-context' },
          { key: 'D', text: '两者都属于 Low-context culture' }
        ],
        answer: 'B',
        hint1_signal: '回想刚背的两个难点词：hom(大家都一样所以有默契) vs explicit(明明白白写出来的规则)！',
        hint2_formula: '同质默契 = High；明文规则 = Low！',
        hint3_steps: [
          '1. homogeneous（社会同质化程度高）使人们共享背景默契，属于 High-context（PPT P52 #5）。',
          '2. explicit rules（明确规则）把一切写在明处，属于 Low-context（PPT P52 #9）。',
          '3. 选 B！'
        ]
      }
    }
  },
  {
    id: 'u3-match-2',
    unit: 'u3',
    role: 'practice',
    type: 'match',
    points: 10,
    sourceTag: '🔥PPT P53 官方原版 Matching 必练母题',
    stem: 'Sort the following 10 words and phrases into Masculinity and Femininity cultures according to their characteristics (1 point per number, 10 points in total).',
    boxes: [
      { id: 'mas', title: 'Masculinity（男性气质文化）' },
      { id: 'fem', title: 'Femininity（女性气质文化）' }
    ],
    items: [
      { num: 1, text: 'Achievement', answer: 'mas' },
      { num: 2, text: 'Caring for others', answer: 'fem' },
      { num: 3, text: 'distinctive roles', answer: 'mas' },
      { num: 4, text: 'Quality of relationships', answer: 'fem' },
      { num: 5, text: 'Material success', answer: 'mas' },
      { num: 6, text: 'Cooperation', answer: 'fem' },
      { num: 7, text: 'Work–life balance', answer: 'fem' },
      { num: 8, text: 'Competition', answer: 'mas' },
      { num: 9, text: 'Modesty', answer: 'fem' },
      { num: 10, text: 'High performance orientation', answer: 'mas' }
    ],
    steps7: {
      step1_plain: '大白话读题：这是复习 PPT 第53页整页给出的第二道官方 Matching 原题！把 10 个特征词分进【男性气质文化（Masculinity）】和【女性气质文化（Femininity）】两个框里，这道题刚好是 **5 对 5** 对称分布！',
      step2_signals: [
        { word: 'Masculinity vs. Femininity', meaning: '刚性争胜文化 vs 柔性关怀文化', category: '分类框标题' },
        { word: 'distinctive roles / Modesty / High performance orientation', meaning: '(3)鲜明区分的性别角色、(9)谦逊、(10)高绩效导向——最易犹豫的3个词', category: '难点词' }
      ],
      step3_formula: {
        name: '“硬五软五”刚柔秒配公式',
        expression: '硬五（成就1 / 角色分明3 / 物质成功5 / 竞争8 / 高绩效10）→ Masculinity；软五（关爱他人2 / 关系质量4 / 合作6 / 工作生活平衡7 / 谦逊9）→ Femininity',
        symbolExplain: [
          '【为什么 (3) distinctive roles 归 Masculinity？】：PPT P5 写明男性气质文化讲究“性别角色分工明确（男主刚强拼搏、女主温柔顾家，角色截然分开 distinctive）”！',
          '【为什么 (9) Modesty（谦逊）归 Femininity？】：男性气质讲 ego enhancement（自我拔高争强），女性气质讲低调谦和（modesty）！'
        ],
        condition: 'PPT P51 点名必考 Unit 3 Part C Matching，这道 PPT P53 原题直接背熟即拿满分！'
      },
      step4_walkthrough: [
        { action: '第一轮挑“狼性打工人四件套”：(1) Achievement（成就）、(5) Material success（物质成功）、(8) Competition（竞争）、(10) High performance orientation（高绩效导向）→ 全放 Masculinity！', why: '全是拼业绩、争输赢、赚钱的硬核指标。' },
        { action: '第二轮挑“温情生活四件套”：(2) Caring for others（关爱他人）、(4) Quality of relationships（人际关系质量）、(6) Cooperation（合作）、(7) Work–life balance（工作生活平衡）→ 全放 Femininity！', why: '全是重感情、重合作、重生活的柔性指标。' },
        { action: '第三轮处理最后两个词：(3) distinctive roles（男女分工界限分明）→ 放 Masculinity；(9) Modesty（谦逊不张扬）→ 放 Femininity。', why: '核对数量：Masculinity = 1, 3, 5, 8, 10（奇数全在这边只把7和8换了一下！）；Femininity = 2, 4, 6, 7, 9！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'Masculinity: 1, 3, 5, 8, 10 ｜ Femininity: 2, 4, 6, 7, 9',
        breakdowns: [
          { label: '易错词 (3) distinctive roles', detail: '小白容易不理解什么叫 distinctive roles（截然不同的男女社会角色）。记住：大男子主义分男活女活 = Masculinity；男女都能带娃做家务（overlapping roles）才算 Femininity！' },
          { label: '记忆神巧合', detail: '在原题编号里，1,3,5 + 8,10 是 Masculinity；2,4,6 + 7,9 是 Femininity，但考场老师可能打乱编号顺序，所以一定要认英文词本身！' }
        ]
      },
      step6_summary: {
        mantra: '成(1)角(3)钱(5)竞(8)绩(10)归刚（Masculinity）；爱(2)关(4)合(6)平(7)谦(9)归柔（Femininity）！',
        variations: '变式：如果加入 PPT P30 的 "live in order to work" 和 "ego enhancement" → 归 Masculinity；加入 "work in order to live" 和 "relationship enhancement" → 归 Femininity！',
        pitfall: '绝对不要靠原题数字奇偶死背！考试一旦把 (7) 和 (8) 换个序号就会全错，必须认准单词意思归类！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】在 Masculinity 与 Femininity 的特征对比中，"distinctive roles" 和 "Modesty" 分别属于：',
        options: [
          { key: 'A', text: 'distinctive roles → Masculinity；Modesty → Femininity' },
          { key: 'B', text: 'distinctive roles → Femininity；Modesty → Masculinity' },
          { key: 'C', text: '两者都属于 Masculinity' },
          { key: 'D', text: '两者都属于 Femininity' }
        ],
        answer: 'A',
        hint1_signal: 'distinctive roles = 男女角色分得清清楚楚；Modesty = 谦虚不拔高自我！',
        hint2_formula: '角色分明归刚（Masculinity），低调谦逊归柔（Femininity）！',
        hint3_steps: [
          '1. 男性气质文化强调鲜明的性别角色分工（distinctive roles → Masculinity）。',
          '2. 女性气质文化反对争强好胜，推崇谦逊合作（Modesty → Femininity）。',
          '3. 选 A！'
        ]
      }
    }
  },

  {
    id: 'u3-theory-1',
    unit: 'u3',
    role: 'example',
    type: 'theory',
    points: 5,
    sourceTag: '🔥PPT P54 理论大纲第3母题（5分必背）',
    stem: 'Theoretical Interpretation: Explain High-context culture and Low-context culture, and compare their major differences with examples. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '1. 提出者与定义 (1分)', keywords: 'Edward T. Hall / context / background information', text: '点出 Edward T. Hall 的语境概念（围绕事件的信息）' },
      { id: 'r2', label: '2. 高语境核心特征 (1.5分)', keywords: 'rely on context / unspoken / listener reads between the lines / non-verbal / avoid saying no or direct conflict', text: '写出高语境：依赖语境关系、听者读弦外之音、委婉避冲突、重视表情沉默' },
      { id: 'r3', label: '3. 低语境核心特征 (1.5分)', keywords: 'rely on words / clearly stated / speaker makes clear / explicit rules / direct', text: '写出低语境：依赖文字语言、说者讲清楚、"no" means "no"、直面冲突重规则' },
      { id: 'r4', label: '4. 典型国家举例 (1分)', keywords: 'Japan / China vs. Germany / the United States', text: '举出高语境代表（中国/日本）与低语境代表（德国/美国）' }
    ],
    sentenceTemplates: [
      '【定义开头句】Proposed by Edward T. Hall, high-context and low-context cultures describe how much people rely on context versus words in communication.',
      '【高语境要点句】In high-context cultures, people rely on context and relationships; much information is unspoken, the listener must read between the lines, and people use hints and nonverbal cues to avoid direct conflict.',
      '【低语境对比句】In contrast, in low-context cultures, people rely on explicit words; the speaker is responsible for making messages clear, "no" means "no", and conflicts are addressed directly.',
      '【满分收尾例句】For example, Chinese and Japanese cultures are high-context, whereas German and American cultures are low-context.'
    ],
    modelAnswerEn: 'Proposed by Edward T. Hall, high-context and low-context cultures refer to how much meaning comes from surrounding context versus explicit words. In high-context cultures, communication relies heavily on context, interpersonal relationships, and nonverbal cues (such as tone and silence); the listener must read between the lines, and people avoid saying "no" or having direct conflicts. In contrast, in low-context cultures, information is clearly stated in words, the speaker is responsible for making the message clear, explicit rules are valued, and people address conflict directly. For example, Japan and China are typical high-context cultures, while Germany and the United States are low-context cultures.',
    modelAnswerCn: '由爱德华·霍尔提出，高语境与低语境文化描述了人们在沟通中依赖背景语境还是明确文字的程度。在高语境文化中，沟通高度依赖语境、人际关系和非言语线索（如语气与沉默），由听话人负责领会言外之意，人们避免直接说“不”和正面冲突。相反，在低语境文化中，信息用语言明确表达，说话人负责把信息讲清楚，重视明确规则并直接处理冲突。例如，日本和中国是典型的高语境文化，而德国和美国是低语境文化。',
    steps7: {
      step1_plain: '大白话读题：这是 PPT 第54页列出的第3道期末理论大纲题（5分）！让你用几句简单的英文解释什么是“高语境文化”和“低语境文化”，对比它们的核心区别并举个国家例子。',
      step2_signals: [
        { word: 'High-context and low-context culture', meaning: 'PPT P54 原题标题 #3', category: '考纲直击母题' },
        { word: 'compare / examples (5 points)', meaning: '对比特征 + 国家举例（按 D-K-E-X 四步正好4句话拿满5分）', category: '得分点结构' }
      ],
      step3_formula: {
        name: '理论题 D-K-E-X 四句满分模板',
        expression: '第1句点 Hall 与 Context vs Words(1分) + 第2句写 High 3个词(1.5分) + 第3句 In contrast 写 Low 3个词(1.5分) + 第4句 For example 中日 vs 德美(1分) = 5分！',
        symbolExplain: [
          '【High 必踩3词】：rely on context, listener reads between the lines, nonverbal cues / avoid direct conflict',
          '【Low 必踩3词】：rely on words, speaker makes message clear, address conflict directly',
          '【衔接神词】：用一句 "In contrast," 把高低语境对称串起来，老师批改最舒服！'
        ],
        condition: '专用于 PPT P54 第3母题（亦可直接搬进任何涉及高低语境的30分案例题 Theory Explanation 段！一背两用！）。'
      },
      step4_walkthrough: [
        { action: '第1步（写定义 D）：写 1 句点出提出者 Edward T. Hall，说明两者区别在于靠 context 还是靠 words。', why: '亮出学者名和核心二分法，稳拿印象分 1 分。' },
        { action: '第2步（写高语境 K+E1）：挑 PPT P21 最短最好背的3个点——rely on context、listener reads between the lines、avoid direct conflict。', why: '不需要把PPT 6行全背完，写出沟通核心+沟通责任+冲突态度3个核心点就够满分采分点！' },
        { action: '第3步（写低语境 K+E2）：用 In contrast 开头，把上一句反过来写——rely on words、speaker makes message clear、"no" means "no"。', why: '正反镜像写法，省一半脑容量！' },
        { action: '第4步（写例子 X）：For example, China and Japan are high-context, while Germany and the U.S. are low-context.', why: '一句话收尾，补齐最后 1 分举例分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '见上方4句英文标准满分模板（D-K-E-X四步踩点）',
        breakdowns: [
          { label: '常见失分1：只写了一边，忘了对比', detail: '只背了高语境忘了写 In contrast 低语境，直接丢一半分数！' },
          { label: '常见失分2：把 listener 和 speaker 写反', detail: '记住高语境是 listener 悟，低语境是 speaker 讲清，写反会扣准确性分。' },
          { label: '常见失分3：忘了举国家例子', detail: '理论题最后随手加一句 China/Japan vs Germany/US 只要5秒钟，能多保住1分！' }
        ]
      },
      step6_summary: {
        mantra: '一句霍尔定乾坤，二写高境靠听人，三写低境靠字准，四举中日对德美！',
        variations: '变式：这段4句标准答案不仅能答5分理论题，如果30分大案例考到中日韩 vs 欧美沟通误会，直接把这4句原封不动抄进案例题的 Theory Explanation 部分，一鱼两吃！',
        pitfall: 'Edward T. Hall 别写成 Hofstede！高低语境是 Hall（霍尔）提的，四大文化维度才是 Hofstede（霍夫斯泰德）提的！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】在作答 High-context and Low-context culture 理论题时，提出这一理论的学者是谁？',
        options: [
          { key: 'A', text: 'Geert Hofstede' },
          { key: 'B', text: 'Edward T. Hall' },
          { key: 'C', text: 'Abraham Lincoln' },
          { key: 'D', text: 'Alfred Kroeber' }
        ],
        answer: 'B',
        hint1_signal: '回想 PPT P5 思维导图第一行：《Beyond Culture》的作者！',
        hint2_formula: '高低语境 + 单多时制 + 空间学 = Edward T. Hall；IBM四大文化维度 = Geert Hofstede！',
        hint3_steps: [
          '1. 高低语境概念由人类学家 Edward T. Hall 在《Beyond Culture》中提出。',
          '2. Geert Hofstede 提出的是四大文化维度（IDV, UA, PD, MAS）。',
          '3. 选 B. Edward T. Hall！'
        ]
      }
    }
  },
  {
    id: 'u3-theory-2',
    unit: 'u3',
    role: 'practice',
    type: 'theory',
    points: 5,
    sourceTag: '🔥PPT P54 理论大纲第4母题（5分必背）',
    stem: 'Theoretical Interpretation: Briefly introduce the four dimensions of Hofstede’s cultural model. (5 points)',
    rubricPoints: [
      { id: 'r1', label: '1. 背景来源一句话 (1分)', keywords: 'Geert Hofstede / IBM / four cultural dimensions', text: '点出荷兰学者 Geert Hofstede 基于 IBM 跨国调查提出四大维度' },
      { id: 'r2', label: '2. 维度1：个人主义与集体主义 (1分)', keywords: 'Individualism and collectivism / personal goals vs. group priority and loyalty', text: '写出 Individualism and collectivism 及核心对比（个人目标优先 vs 群体优先与忠诚）' },
      { id: 'r3', label: '3. 维度2：不确定性规避 (1分)', keywords: 'Uncertainty avoidance / tolerance for uncertainty and ambiguity / formal rules', text: '写出 Uncertainty avoidance 及含义（对模糊与未知的容忍度及对规则的需求）' },
      { id: 'r4', label: '4. 维度3：权力距离 (1分)', keywords: 'Power distance / unequal power distribution / hierarchy vs. legitimate power', text: '写出 Power distance 及含义（对权力分配不均与等级差距的接受程度）' },
      { id: 'r5', label: '5. 维度4：男性气质与女性气质 (1分)', keywords: 'Masculinity and femininity / live to work, competition vs. work to live, caring and cooperation', text: '写出 Masculinity and femininity 及对比（竞争成就 live to work vs 关怀合作 work to live）' }
    ],
    sentenceTemplates: [
      '【背景总起句】Based on a large survey at IBM, Dutch expert Geert Hofstede identified four major cultural dimensions:',
      '【维度1】1. Individualism vs. Collectivism: whether personal goals take priority over group goals, or groups take priority in exchange for loyalty.',
      '【维度2】2. Uncertainty Avoidance: the degree of tolerance for uncertainty and ambiguity (high UA cultures need formal rules, while low UA cultures are open to differences).',
      '【维度3】3. Power Distance: the extent to which people accept unequal power distribution (large PD accepts hierarchy, while small PD requires legitimate use of power).',
      '【维度4】4. Masculinity vs. Femininity: masculine cultures emphasize competition, achievement, and "living to work", whereas feminine cultures value caring, cooperation, and "working to live".'
    ],
    modelAnswerEn: 'Based on his IBM research across 40 countries and regions, Geert Hofstede proposed four cultural dimensions:\n(1) Individualism and collectivism: Individualism prioritizes personal goals with weak group loyalty, whereas collectivism gives group priority over individuals in exchange for loyalty.\n(2) Uncertainty avoidance: The tolerance for uncertainty and ambiguity. High UA cultures have higher anxiety and need formal rules ("what is different is dangerous"), while low UA cultures are more open ("what is different is curious").\n(3) Power distance: How people view unequal power. Large power distance cultures accept hierarchy as part of society, while small power distance cultures believe power should be used only when legitimate.\n(4) Masculinity and femininity: Masculine cultures focus on achievement, competition, and "living in order to work", while feminine cultures emphasize caring, relationships, and "working in order to live".',
    modelAnswerCn: '基于在IBM覆盖40个国家和地区的调查，霍夫斯泰德提出了四大文化维度：（1）个人主义与集体主义：个人主义将个人目标置于群体之上，而集体主义群体优先并以忠诚相回报；（2）不确定性规避：对未知与模糊的容忍度，高规避焦虑高、依赖正式规则，低规避更包容新奇；（3）权力距离：对权力不平等的态度，大权力距离接受等级差异，小权力距离认为权力仅在合法时可用；（4）男性气质与女性气质：前者重成就、竞争与“活着为了工作”，后者重关怀、关系与“工作为了生活”。',
    steps7: {
      step1_plain: '大白话读题：这是 PPT 第54页列出的第4道期末理论大纲题（5分）！让你把 Hofstede 的“四大文化维度”报上名来，并且每个维度用一句话讲清是什么意思。',
      step2_signals: [
        { word: 'dimensions of Hofstede’s cultural model', meaning: 'PPT P54 原题标题 #4', category: '考纲直击母题' },
        { word: 'four dimensions (5 points)', meaning: '1句总起(1分) + 4个维度各1分 = 整整齐齐5分！', category: '踩点算分' }
      ],
      step3_formula: {
        name: 'Hofstede 四维度“1+4 编号清单”满分法',
        expression: '总起句(IBM调查4维度) + (1) IDV/COL(个人vs群体) + (2) UA(未知容忍度与规则) + (3) PD(等级vs合法权力) + (4) MAS/FEM(竞争work vs 关怀live)',
        symbolExplain: [
          '【排版加分秘籍】：千万别糊成一整坨段落！像标准答案那样标上 (1)(2)(3)(4) 分行写，阅卷老师1秒扫完4个标题直接打5分满分！',
          '【首字母防漏口诀】：I-U-P-M（爱优品美：Individualism, Uncertainty avoidance, Power distance, Masculinity）！'
        ],
        condition: '适用于 PPT P54 第4母题，同时也是所有30分案例题的总武器库！'
      },
      step4_walkthrough: [
        { action: '先在草稿纸默写4个首字母 I - U - P - M，确保4个维度一个不漏。', why: '漏写一个维度就直接丢1分，先列提纲最稳。' },
        { action: '写1句总起：Geert Hofstede identified four cultural dimensions based on his IBM research.', why: '拿稳第1分背景分。' },
        { action: '分行写 (1)~(4)，每个维度先写英文专有名词加冒号，再接半句“A重什么 vs B重什么”的极简对比。', why: '结构清晰、关键词突出，哪怕语法简单也能拿满5分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: 'I-U-P-M 四维度分行作答（见上方标准答案）',
        breakdowns: [
          { label: '常见失分1：只写了4个名词，没写一句解释', detail: 'Theoretical Interpretation（理论阐释）不能只列标题，只写4个词通常只给2~2.5分，每个词后面补一句10个词的短解释就能拿满5分！' },
          { label: '常见失分2：超纲乱写长期导向/放纵约束', detail: '虽然 Hofstede 后来扩展过6维度，但本课复习 PPT P23 & P44 明确只考这 **4个核心维度**，先把这4个写扎实！' }
        ]
      },
      step6_summary: {
        mantra: 'I-U-P-M 四把尺：一分个人与集体，二看未知怕不怕，三量权力大与小，四比竞争和顾家！',
        variations: '变式：案例题若问 "Using Hofstede’s cultural dimensions theory, analyse..."，你就从这4把尺子里挑出和案例最贴切的 2 把（最常挑 PD + IDV/COL 或 UA）展开写即可！',
        pitfall: 'Uncertainty avoidance 的 avoidance 结尾是 -ance；Masculinity and femininity 拼写别漏掉中间的 i-n-i！'
      },
      step7_miniQuiz: {
        type: 'fill',
        stem: '【同类小自测】填空：During the 1980s, Geert Hofstede was employed by ______ to do a cross-cultural survey of over 100,000 workers in 40 countries and regions.',
        answer: 'IBM',
        acceptedAnswers: ['ibm'],
        hint1_signal: '回想 PPT P23 第一段那个全球著名的科技巨头公司缩写（三个大写字母）！',
        hint2_formula: '1980s + Geert Hofstede + 100,000 workers in 40 countries = IBM！',
        hint3_steps: [
          '1. PPT P23 原文：Geert Hofstede was employed by IBM to do a research.',
          '2. 填 IBM！'
        ]
      }
    }
  },

  {
    id: 'u3-case-1',
    unit: 'u3',
    role: 'example',
    type: 'case',
    points: 15,
    sourceTag: '🔥参考Quiz1官方案例标答骨架 · Unit 3+Unit 2王牌母题',
    stem: 'Scenario:\nA Swedish company acquired a Malaysian factory. The Swedish headquarters dispatched a young project manager, Anna, who wished to implement "flat management". At the first all-staff meeting, Anna addressed the Malaysian team: "I want everyone to speak freely. Regardless of position, anyone can challenge my proposals or share better ideas at any time. We make decisions collectively." However, the room fell silent. Senior local managers looked uncomfortable, and no one spoke. Anna felt deeply perplexed and frustrated.\n\nQuestions:\n1. Using Hofstede\'s cultural dimensions theory, analyse the core reasons behind the silence during the meeting. (9 points)\n2. If you were a cross-cultural consultant, what specific advice would you give Anna to more effectively stimulate engagement within the Malaysian team? (6 points)',
    rubricPoints: [
      { id: 'c1', label: 'Q1-① Case Summary 案情一句话概括 (1.5分)', keywords: 'Swedish manager Anna / flat management / challenge her / Malaysian team fell silent', text: '概括瑞典经理Anna在马来西亚工厂推扁平管理鼓励公开质疑，结果全场沉默尴尬' },
      { id: 'c2', label: 'Q1-② Theory 点明理论与具体维度 (2.5分)', keywords: 'Hofstede’s cultural dimensions / power distance / individualism vs. collectivism', text: '明确指出运用 Hofstede 文化维度理论，核心是 Power distance（权力距离）和 Individualism vs. Collectivism（个人与集体主义）' },
      { id: 'c3', label: 'Q1-③ Theory Explanation 对比两国维度特征 (2.5分)', keywords: 'Sweden: small/low power distance, individualistic vs. Malaysia: large/high power distance, collectivistic, hierarchy, save face', text: '对比瑞典（小权力距离+个人主义：平等质疑、直抒己见）与马来西亚（大权力距离+集体主义：尊重等级、保全面子、避免公开冲突）' },
      { id: 'c4', label: 'Q1-④ Case to Theory 扣回案例解释沉默真因 (2.5分)', keywords: 'openly challenging a boss is disrespectful / silence meant discomfort, not agreement', text: '扣回案例：在马来西亚当众质疑领导是不尊重且让资深经理丢面子，沉默不是没想法或同意，而是不适与顾虑' },
      { id: 'c5', label: 'Q2 顾问具体建议（套Unit 2三步技能，6分）', keywords: 'Taking the time to learn / Seeking assistance (local managers, HR) / Incorporating what is learned (private consultation, small groups, anonymous feedback)', text: '分3点给落地建议：①花时间学习当地等级与面子文化；②向当地资深经理/HR求助；③调整管理方式（私下征求资深经理意见、小组或匿名反馈、循序渐进）' }
    ],
    fillTemplateEn: '【小白照抄填空模板 · 第1问 (9分)】\n• [开头句 Case Summary]: In this case, [Anna], a manager from [Sweden], tried to implement ["flat management"] and asked employees to [challenge her openly], but the [Malaysian] team [fell silent and looked uncomfortable].\n• [点理论句 Theory]: This can be explained by [Hofstede’s cultural dimensions theory], specifically [power distance] and [individualism versus collectivism].\n• [释理论句 Theory Explanation]: [Sweden] is a [small power distance and individualistic] culture where people speak openly and question bosses freely. In contrast, [Malaysia] is a [large power distance and collectivistic] culture where people respect hierarchy, save face, and avoid public conflict.\n• [扣案例句 Case to Theory]: Therefore, [Anna’s] flat style fits [Sweden] rather than [Malaysia]. For Malaysian employees, [openly challenging a superior in public] is disrespectful. Their [silence] did not mean agreement; it meant [discomfort and face-saving].\n\n【小白照抄填空模板 · 第2问 (6分)】\n• [建议1 - Learn]: First, taking the time to learn: [Anna] should learn [Malaysian] culture first, understanding its high power distance, hierarchy, and face-saving values.\n• [建议2 - Seek assistance]: Second, seeking assistance: She should ask [local senior managers, HR, or cultural mentors] for advice on local communication norms.\n• [建议3 - Incorporate & Adapt]: Third, incorporating what she has learned: She should adapt her approach by [consulting senior managers privately first, using small-group discussions or anonymous feedback boxes], and introducing participation gradually.',
    modelAnswerEn: '1. Core Reasons Analysis (9 points):\n- Case Summary: A Swedish company acquired a Malaysian factory. The Swedish manager Anna promoted "flat management" and invited everyone to challenge her openly, but the Malaysian staff fell silent and senior managers felt uncomfortable.\n- Theory: Hofstede’s cultural dimensions theory—specifically Power Distance and Individualism vs. Collectivism (also linked with High-/Low-context communication).\n- Theory Explanation: Sweden features small power distance and individualism, where equality is valued and employees openly question superiors. Conversely, Malaysia features large power distance and collectivism, where people accept hierarchy, respect authority, save face, and avoid public confrontation.\n- Case to Theory: Anna’s flat management fits Sweden, not Malaysia. Asking Malaysian subordinates to publicly challenge their boss violates hierarchy and threatens senior managers\' face. Thus, the silence meant discomfort and respect for hierarchy rather than agreement or lack of ideas.\n\n2. Cross-Cultural Consultant Advice (6 points):\n- First, taking the time to learn: Anna should study Malaysian cultural norms (high power distance, face-saving, and group harmony) instead of assuming Swedish flat management works universally.\n- Second, seeking assistance: Anna can consult local senior managers, HR staff, or cultural mentors to learn appropriate ways to gather feedback and make decisions in Malaysia.\n- Third, incorporating what she has learned: Adapt her management style—consult local senior managers privately before meetings, invite senior managers to speak first, collect ideas via small groups or anonymous channels, and build open participation step by step.',
    modelAnswerCn: '1. 沉默核心原因分析（9分）：\n- 案情概括：瑞典公司收购马来西亚工厂，瑞典经理Anna推行“扁平化管理”，鼓励员工不分职位当众质疑她，结果全场沉默、当地高管神情不安。\n- 运用理论：霍夫斯泰德文化维度理论——核心为“权力距离（Power Distance）”与“个人主义 vs 集体主义（Individualism vs. Collectivism）”。\n- 理论对比解释：瑞典属于小权力距离与个人主义文化，员工习惯平等表达、公开质疑上级；马来西亚属于大权力距离与集体主义文化，人们尊重等级权威、注重保全面子（save face）与群体和谐，回避公开冲突。\n- 结合案例分析：Anna的做法契合瑞典却水土不服于马来西亚。在马来西亚当众反驳领导被视为不敬，也会让当地资深经理丢面子。因此全场沉默并非赞同或没想法，而是出于不安与对等级礼仪的顾虑。\n\n2. 跨文化顾问建议（6分，直接套Unit 2四大沟通技能）：\n- ① 花时间学习（Taking the time to learn）：先主动了解马来西亚高权力距离、重等级与重面子的文化，不盲目照搬瑞典模式；\n- ② 寻求帮助（Seeking assistance）：向当地资深经理、HR或文化导师请教适合当地的沟通与决策方式；\n- ③ 内化运用与调整（Incorporating what we’ve learned）：因地制宜改进互动机制——会前私下征求资深经理意见、会上请资深经理先发言、采用小组讨论或匿名意见渠道收集点子，循序渐进提升参与度。',
    steps7: {
      step1_plain: '大白话读题：这是老师在 Quiz 1 标准答案里亲自示范过官方评分格式的王牌母题！讲的是北欧瑞典年轻经理 Anna 去东南亚马来西亚工厂搞“扁平管理”，让大家开大会随便反驳她，结果台下鸦雀无声。第1问让你用 Hofstede 理论分析“为啥全场沉默”（9分）；第2问让你当顾问给 Anna 支3招“怎么让大家愿意开口”（6分）。',
      step2_signals: [
        { word: 'Swedish (Sweden) vs. Malaysian (Malaysia)', meaning: '北欧（小权距+个人主义）vs 东南亚（大权距+集体主义）', category: '国籍文化坐标' },
        { word: '"flat management" / "Regardless of position, challenge my proposals"', meaning: '扁平管理、不分职位当众挑战领导 → 直接撞上 Power Distance 枪口！', category: '冲突导火索' },
        { word: 'make decisions collectively / room fell silent / Senior local managers uncomfortable', meaning: '当众表决、全场沉默、老经理尴尬 → 撞上 Collectivism 面子与等级！', category: '案例证据词' }
      ],
      step3_formula: {
        name: '老师官方“4+3”满分案例公式（Quiz 1 Answer 原版结构！）',
        expression: 'Q1(原因) = ①Case Summary + ②Theory(PD + IDV/COL) + ③Theory Explanation(A国 vs B国) + ④Case to Theory(沉默=不适与护面子) ｜ Q2(建议) = ①Taking time to learn + ②Seeking assistance + ③Incorporating(私下/匿名/小组)',
        symbolExplain: [
          '【为什么一定要写这4个英文小标题？】：因为老师发给你们的 Quiz 1 官方参考答案就是按 `Case Summary` → `Theory` → `Theory Explanation` → `Case to Theory` 这四个黄底标题给分的！你卷面上直接写出这四个小标题，阅卷老师就像看到标准答案本人一样痛快给满分！',
          '【为什么第2问写 Learn / Seek assistance / Incorporate？】：这正是 Unit 2 PPT P4 的跨文化商务沟通技能，也是老师官方标答第2问的原版三个小标题！'
        ],
        condition: '通杀所有“外派经理开会冷场/推行母国制度受阻/跨国上下级冲突”的30分案例题！'
      },
      step4_walkthrough: [
        { action: '第1步：圈出案例里的双方和核心冲突——Anna(Swedish, flat management, challenge me) vs Malaysian team(fell silent, senior managers uncomfortable)。', why: '花1分钟把等会儿要填进模板的案例证据词圈出来。' },
        { action: '第2步：锁定第1问的2把尺子——看到“不分职位挑战领导”锁 Power Distance；看到“公开争论 vs 顾全资深经理面子和谐”锁 Individualism vs. Collectivism。', why: '题干指定了 Using Hofstede’s cultural dimensions theory，选这两个维度最精准！' },
        { action: '第3步：按 Case Summary → Theory → Theory Explanation → Case to Theory 四段填空写出第1问（记住金句：The silence did not mean agreement; it meant discomfort!）。', why: '层层递进，既背了理论又紧扣了“为什么沉默”。' },
        { action: '第4步：按 Taking the time to learn → Seeking assistance → Incorporating what we’ve learned 三点写出第2问具体落地方案（私下问老经理、匿名反馈、小组讨论）。', why: '既有PPT理论高度，又有接地气的可执行动作，稳拿满分！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '严格采用「4段原因分析 + 3步沟通技能建议」官方满分结构（见上方英文模板）',
        breakdowns: [
          { label: '常见失分1：只写了一个维度', detail: '9分的大题如果只写 Power Distance 会略显单薄，加上 Individualism vs. Collectivism（集体主义重面子与和谐，不搞公开对抗）双剑合璧才能拿满9分！' },
          { label: '常见失分2：审错题用错了理论', detail: '第1问明确写了 "Using Hofstede’s cultural dimensions theory"，如果你整篇只写 Hall 的高低语境而不写 Hofstede 的维度，会偏离题干指令（高低语境只能作为顺带补充，主角必须是 Hofstede 四维度）！' },
          { label: '常见失分3：第2问建议太空洞', detail: '只写 "Anna should respect Malaysian culture" 只能得1~2分；写出“私下征求资深经理意见（consult senior managers privately）+ 匿名收集意见（anonymous feedback）”才是高分杀手锏！' }
        ]
      },
      step6_summary: {
        mantra: '案例先写四小标：概括、点题、对比、扣材料；建议再写三技能：先学、求助、改小招（私下+匿名）！',
        variations: '变式：把瑞典换成美国/德国/荷兰，把马来西亚换成中国/日本/韩国/墨西哥，剧情还是“新官上任开会让大家畅所欲言提反对意见结果冷场”，这套模板连标点符号都不用改，直接换国籍人名秒杀！',
        pitfall: '审题时一定要看清老师有没有指定理论（如 Using Hofstede’s theory 还是 Hall’s high/low-context theory；若没指定，你可以两个一起上，分数更稳）！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】在上面 Anna 与马来西亚团队的案例中，员工全场沉默（silence）的真正跨文化原因是什么？',
        options: [
          { key: 'A', text: '马来西亚员工完全同意 Anna 的所有提议，没有任何新想法' },
          { key: 'B', text: '大权力距离与集体主义文化下，当众质疑上级被视为不敬且有损面子与和谐，沉默代表不适而非赞同' },
          { key: 'C', text: '马来西亚属于低语境与高个人主义文化，员工只喜欢写邮件单挑' },
          { key: 'D', text: '瑞典属于大权力距离文化，Anna 说话声音太小大家没听清' }
        ],
        answer: 'B',
        hint1_signal: '回想老师标答金句：The silence did not mean agreement. It meant discomfort!',
        hint2_formula: 'Malaysia = Large PD + Collectivism → 不当众顶撞上级、保全面子！',
        hint3_steps: [
          '1. A 正是低语境经理常犯的误判（把沉默误当成同意或没能力）。',
          '2. C 和 D 把两国文化属性完全说反了。',
          '3. B 准确点出了 Large Power Distance + Collectivism 下尊重权威与顾全面子的核心机制！'
        ]
      }
    }
  },
  {
    id: 'u3-case-2',
    unit: 'u3',
    role: 'quiz',
    type: 'case',
    points: 15,
    sourceTag: 'PPT核心考点原创同类训练题（非原题 · 训练高低语境+UA谈判案例）',
    stem: 'Scenario:\nAn American clean-energy firm sent its sales director, Mark, to Tokyo to negotiate a joint-venture agreement with Mr. Sato from a Japanese corporation. On the first morning, Mark skipped small talk and presented a proposal demanding a clear "Yes or No" by Friday. During the meeting, Mr. Sato smiled politely, nodded quietly, and finally said, "Your proposal is very interesting, though implementing it right away may be a little difficult." Mark excitedly reported to his U.S. headquarters that the deal was almost signed! Two weeks later, however, Mr. Sato’s team sent over a 90-page risk-check questionnaire and politely declined to sign by Mark’s deadline. Mark felt misled and angry.\n\nQuestions:\n1. Using Edward T. Hall’s high-/low-context theory and Hofstede’s Uncertainty Avoidance dimension, explain why Mark misjudged Mr. Sato’s response and why the Japanese team sent a 90-page risk questionnaire. (9 points)\n2. What practical communication advice would you offer Mark for future negotiations with Japanese partners? (6 points)',
    rubricPoints: [
      { id: 'c1', label: 'Q1-① Case Summary 概括误解经过 (1.5分)', keywords: 'American Mark / demanded quick Yes or No / Japanese Mr. Sato / "a little difficult" / 90-page risk questionnaire', text: '概括美国总监Mark催要明确答复，把佐藤先生的委婉拒绝误当快签约，随后日方发来90页风险问卷并拒绝仓促签约' },
      { id: 'c2', label: 'Q1-② Hall 高低语境对比与扣案例 (4分)', keywords: 'Low-context (US: rely on words, "no" means "no") vs. High-context (Japan: avoid saying "no" directly, hints/euphemisms, listener reads between the lines)', text: '用高低语境分析：美国低语境靠字面直说Yes/No；日本高语境避免直接说No以顾全面子，"a little difficult"实为委婉拒绝，Mark没读懂言外之意' },
      { id: 'c3', label: 'Q1-③ Hofstede 不确定性规避对比与扣案例 (3.5分)', keywords: 'Uncertainty Avoidance / Japan: high UA (lower tolerance for risk, formal rules) vs. US: relatively lower UA', text: '用不确定性规避分析：日本是极高不确定性规避（High UA，PPT P27榜首），对风险容忍度低，签约前必须靠90页详尽规则与风险排查消除不确定性' },
      { id: 'c4', label: 'Q2 实用谈判建议 (6分)', keywords: 'read between the lines / build interpersonal trust first / prepare detailed risk & certification documents / avoid rushing for an immediate "yes or no"', text: '给出3条针对性建议：①学会倾听高语境委婉信号与非言语细节；②先花时间建立人际关系而非跳过寒暄逼问Yes/No；③提前准备详尽的数据、权威认证与风险预案满足日方高UA需求' }
    ],
    fillTemplateEn: '【小白照抄填空模板 · 第1问 (9分)】\n• [开头句 Case Summary]: In this scenario, American director [Mark] pushed for a quick "Yes or No" and mistook Japanese partner [Mr. Sato’s] polite words ("a little difficult") for agreement, while the Japanese team required a [90-page risk questionnaire].\n• [点理论句 Theory]: This misunderstanding stems from [Edward T. Hall’s high- and low-context cultures] and [Hofstede’s Uncertainty Avoidance dimension].\n• [高低语境分析]: First, the U.S. is a [low-context] culture where people say what they mean and "no" means "no". Japan is a [high-context] culture where people avoid saying "no" directly, use hints and euphemisms to preserve harmony, and expect the listener to read between the lines. Thus, Mr. Sato’s ["a little difficult"] was actually a polite refusal, which Mark took too literally.\n• [不确定性规避分析]: Second, Japan has a much higher [Uncertainty Avoidance] index than the U.S. (having lower tolerance for ambiguity and higher anxiety about risk). Therefore, the Japanese team needed a [90-page risk-check questionnaire] and formal rules before committing.\n\n【小白照抄填空模板 · 第2问 (6分)】\n• [建议1 - 读懂高语境信号]: First, learn high-context communication cues: Mark should pay attention to hints, hesitations, and silence instead of forcing a direct "Yes or No" on the spot.\n• [建议2 - 先建关系后谈事]: Second, invest time in relationship-building: Do not skip small talk or rush deadlines; build long-term interpersonal trust with Japanese partners first.\n• [建议3 - 满足高UA保障]: Third, reduce uncertainty proactively: Prepare detailed technical documents, authoritative certifications, and clear risk-control plans in advance to reassure high-UA partners.',
    modelAnswerEn: '1. Reasons for Misjudgment & Risk Questionnaire (9 points):\n- Case Summary: American director Mark pushed for an immediate "Yes or No" and misinterpreted Mr. Sato’s polite remark ("a little difficult") as near-agreement, whereas the Japanese side sent a 90-page risk questionnaire and declined the rushed deadline.\n- Hall’s High-/Low-Context Analysis: The U.S. is a low-context culture that relies on explicit words where "no" means "no". Japan is a high-context culture where people avoid direct conflict and avoid saying "no" directly, using hints and euphemisms instead, while expecting the listener to read between the lines. Mr. Sato’s smile, nod, and phrase "a little difficult" were polite face-saving signals of refusal/serious concern, which Mark misread literally.\n- Hofstede’s Uncertainty Avoidance Analysis: According to Hofstede (PPT p.27), Japan ranks very high in uncertainty avoidance compared with the U.S. High-UA cultures have a lower tolerance for risk and ambiguity and a strong need for formal rules and thorough verification—explaining the 90-page risk-check questionnaire before signing.\n\n2. Practical Advice for Mark (6 points):\n- First, take the time to learn high-context cues: Read between the lines (recognizing phrases like "a little difficult" as polite hesitation) and avoid forcing a blunt "Yes or No" at meetings.\n- Second, build interpersonal relationships first: High-context cultures value relationships; Mark should engage in relationship-building and seek local cultural assistance rather than rushing straight to ultimatums.\n- Third, prepare comprehensive risk assurances: To satisfy Japan’s high uncertainty avoidance, provide detailed data, authoritative product certifications, and clear risk-management clauses upfront.',
    modelAnswerCn: '1. 误判原因与90页问卷分析（9分）：\n- 案情概括：美国总监Mark逼要快速“Yes或No”，把日本佐藤先生客气的“可能有点困难”误当成快要签约，而日方随后发来90页风险核查问卷并拒绝仓促签约。\n- 霍尔高低语境分析：美国属低语境文化，靠字面表达，“不”就是“不”；日本属高语境文化，为维护面子与和谐避免直接说“No”，多用暗示与委婉语，由听者负责体会言外之意。佐藤的礼貌微笑点头与“有点困难”实为委婉回绝/重大顾虑，Mark按低语境字面误读了信号。\n- 霍夫斯泰德不确定性规避分析：日本属于极高不确定性规避文化（PPT P27排在顶端，远高于美国），对未知风险容忍度低、焦虑度高，极度依赖正式规则与严密核查，因此签约前必须用90页风险问卷消除不确定性。\n\n2. 给Mark的谈判建议（6分）：\n- ① 学会识别高语境弦外之音：留意委婉措辞、沉默与非言语信号，不强逼对方当场说Yes/No；\n- ② 先建立人际关系并寻求本土协助：不跳过寒暄直接施压，尊重高语境长期关系导向；\n- ③ 主动提供详尽保障方案：针对高不确定性规避心理，提前准备详实数据、权威机构认证与完善的风险控制条款。',
    steps7: {
      step1_plain: '大白话读题：这道原创综合案例专门帮一鸣把 Unit 3 最核心的两大武器（Hall的高低语境 + Hofstede的不确定性规避）串起来实战演练！美国总监 Mark 去东京谈合资，一上来不寒暄逼人家周五前给“Yes or No”，日本佐藤先生微笑说“这很有趣，不过马上实施可能有点小困难”，Mark居然以为稳了！结果两周后收到90页风险调查表还被婉拒。问：① 为啥Mark听错了话、日方为啥发90页风险表？② 以后跟日本客户谈判该咋办？',
      step2_signals: [
        { word: 'American (Mark) vs. Tokyo / Japanese (Mr. Sato)', meaning: '美（低语境+较低UA）vs 日（高语境+极高UA，PPT P27 & P52双料榜首！）', category: '国籍双定位' },
        { word: 'demanding a clear "Yes or No" vs. "may be a little difficult"', meaning: '直球逼问 vs 委婉拒绝（PPT P21: avoid saying "no" directly; use hints and euphemisms）', category: '高低语境铁证' },
        { word: '90-page risk-check questionnaire', meaning: '90页风险核查问卷（PPT P26: lower tolerance for uncertainty, need formal rules）', category: '高UA铁证' }
      ],
      step3_formula: {
        name: '双理论并列案例拆解公式',
        expression: 'Case Summary → 理论1(Hall高低语境 → 解释为何误把“有点难”当同意) → 理论2(Hofstede UA → 解释为何要90页风险表) → 3条一一对应建议(听弦外音+建关系+给详实风控资料)',
        symbolExplain: [
          '【一因对一果】：题干第1问其实问了两件怪事（①为啥听错话 ②为啥发90页问卷），正好用 Hall 高低语境解释怪事①，用 Hofstede 高不确定性规避解释怪事②，严丝合缝！',
          '【建议一一呼应】：前面找出了“不懂委婉语、不建关系、没给足风险保障”3个病根，第2问就对应开出这3副药！'
        ],
        condition: '适用于任何同时指定 Hall + Hofstede（或未指定理论但同时出现“委婉拒绝对话 + 严苛规章风控”线索）的30分大案例！'
      },
      step4_walkthrough: [
        { action: '第1步：审清第1问指定的两个理论名称——Hall’s high-/low-context theory 和 Hofstede’s Uncertainty Avoidance。', why: '两个理论名就是两个现成的得分段落小标题，绝对不能漏掉任何一个！' },
        { action: '第2步：在 Hall 段落里，引用案例原话 `"a little difficult"`，点破这是日本高语境 `avoid saying "no" directly` 的委婉拒绝（polite refusal），而美国低语境 Mark 按字面当真了。', why: '有理论原词 + 有案例引号证据 = 满分绑定！' },
        { action: '第3步：在 UA 段落里，引用案例细节 `90-page risk-check questionnaire`，点破日本是 `high uncertainty avoidance`（对风险容忍度低），需要详尽规则降低焦虑。', why: '精准解释了90页问卷的文化根源。' },
        { action: '第4步：第2问分 First / Second / Third 写出“听弦外之音不逼问Yes/No、先建人际关系、提前准备详尽风控与权威认证”。', why: '3点6分，每点2分，清晰好批改！' }
      ],
      step5_whyWrong: {
        finalAnswerDisplay: '双理论分段作答 + 三点对应建议（见上方照抄模板与中英标答）',
        breakdowns: [
          { label: '常见失分1：把两个理论混在一团写', detail: '高低语境讲的是“话怎么说（含蓄vs直白）”，不确定性规避讲的是“风险怕不怕（要不要90页风控表）”，分成两小段写最清晰！' },
          { label: '常见失分2：误以为微笑点头就是同意', detail: '在高语境东亚文化里，微笑点头往往只是礼貌表示“我在听（I hear you）”或缓解尴尬，绝不等于“我同意签字（I agree）”！' }
        ]
      },
      step6_summary: {
        mantra: '日本人说“有点难”，高语境里就是“不”；九十页表查风险，高规避里求稳固！',
        variations: '变式：如果案例把日本换成中国（如 Quiz 2 中国团队说“有一些困难 some difficulties”，德国经理 Thomas 没当回事导致延期），同样是用 High-context / Indirect style 来解释这句“暗语警报”！',
        pitfall: '写日本和美国的不确定性规避对比时，记得 PPT P27 的高低顺序：Japan (High UA) 高于 United States (relatively Low UA)！'
      },
      step7_miniQuiz: {
        type: 'mcq',
        stem: '【同类小自测】在高语境商务谈判（如日本或中国）中，对方微笑着说 "Implementing this right away might be a little difficult"，通常真实含义是什么？',
        options: [
          { key: 'A', text: '完全同意马上签字，只是客套一下' },
          { key: 'B', text: '为了保全面子而发出的委婉拒绝或严重问题预警（coded refusal / warning）' },
          { key: 'C', text: '典型低语境的直接对抗表达' },
          { key: 'D', text: '说明对方属于极低不确定性规避文化' }
        ],
        answer: 'B',
        hint1_signal: '高语境铁律：People avoid saying "no" directly; use hints and euphemisms!',
        hint2_formula: '高语境里“有点难 / 我再考虑一下” = 顾及双方脸面的委婉“不”或重大阻力预警！',
        hint3_steps: [
          '1. 高语境文化极力避免当面说“No”引发尴尬与冲突。',
          '2. 用 "a little difficult" 暗示方案行不通或存在重大障碍，期待听话人自己领会（read between the lines）。',
          '3. 选 B！'
        ]
      }
    }
  }
];
