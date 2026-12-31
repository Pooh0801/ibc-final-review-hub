window.IBC_MOCK_EXAM = {
  title: '期末全真配比 100 分模拟自测卷',
  subtitle: '严格按复习 PPT 第 2 页官方题型与分值组建（选择30 + 判断10 + 填空10 + 匹配10 + 理论10 + 案例30 = 100分）',
  disclaimer: '说明：本卷全部题目均依据《期末复习PPT》划定考点与《Quiz 1/2》题型难度原创提炼，用于考前全真自测与方法迁移，绝非声称押中考试原题。交卷后每一题均可展开完整「7步小白秒杀精讲」并自动记入错题本！',
  sections: [
    { id: 'sec-mcq', title: '一、Multiple-choice 选择题（15题 × 2分 = 30分）', type: 'mcq', totalPoints: 30 },
    { id: 'sec-tf', title: '二、True or False 判断题（5题 × 2分 = 10分，对选 T / 错选 F）', type: 'tf', totalPoints: 10 },
    { id: 'sec-fill', title: '三、Fill-in-the-Blank 填空题（5空 × 2分 = 10分）', type: 'fill', totalPoints: 10 },
    { id: 'sec-match', title: '四、Matching 匹配题（10个编号 × 1分 = 10分）', type: 'match', totalPoints: 10 },
    { id: 'sec-theory', title: '五、Theoretical Interpretation 理论题（2小题 × 5分 = 10分）', type: 'theory', totalPoints: 10 },
    { id: 'sec-case', title: '六、Case Study 案例分析题（2大题 × 15分 = 30分）', type: 'case', totalPoints: 30 }
  ],
  questions: [
    // ==================== 一、选择题 15 × 2 = 30分 ====================
    {
      id: 'mock-mcq-1',
      sectionId: 'sec-mcq',
      unit: 'u1',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 1 PPT P9冰山模型仿真题',
      stem: '1. According to the iceberg model of culture, which of the following elements lies "below the water" and is hard to observe?',
      options: [
        { key: 'A', text: 'Traditional clothing and fashion styles' },
        { key: 'B', text: 'Local cuisine and food ingredients' },
        { key: 'C', text: 'Core values, social norms, and beliefs' },
        { key: 'D', text: 'Palace architecture and office buildings' }
      ],
      answer: 'C',
      steps7: {
        step1_plain: '大白话读题：在文化冰山模型里，下面哪一项藏在“水下（below the water）”并且很难直接肉眼观察到？',
        step2_signals: [
          { word: 'iceberg model / "below the water"', meaning: '冰山模型的水下隐性部分', category: 'Unit 1 模型定位' },
          { word: 'hard to observe', meaning: '难以肉眼观察（深层思想观念）', category: '特征印证词' }
        ],
        step3_formula: {
          name: '冰山模型水上/水下二分公式',
          expression: '水上（easy to observe）= clothing, cuisine, architecture；水下（hard to observe）= norms, values, beliefs',
          symbolExplain: [
            '【肉眼能拍照片的】：衣服(A)、美食(B)、建筑(D) 全在水面以上',
            '【藏在脑子里的】：价值观、规范、信仰(C) 藏在水面以下'
          ],
          condition: '适用于冰山模型元素归类题。'
        },
        step4_walkthrough: [
          { action: '圈出题眼 `"below the water"`（水下难观察部分）。', why: '明确找隐性深层文化。' },
          { action: '排除肉眼可见的 A(服饰)、B(饮食)、D(建筑)。', why: '这三项正是 PPT P9 水上部分的三个原词例子！' },
          { action: '锁定 C. Core values, social norms, and beliefs！', why: '与 PPT P9 水下部分原词完全吻合。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'C. Core values, social norms, and beliefs',
          breakdowns: [
            { label: 'A / B / D（错）', detail: '服饰、饮食、建筑均属于冰山水上显性部分（above the water）。' },
            { label: 'C（对 ✅）', detail: '规范、价值观与信仰属于水下隐性底座（below the water）。' }
          ]
        },
        step6_summary: {
          mantra: '能拍照的在水上（衣食建筑），拍不到的在水下（规价信仰）！',
          variations: '变式：若问 "above the water and easy to observe"，则反选 clothing/cuisine/architecture。',
          pitfall: '看清题干问的是 above 还是 below！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】In the onion model, celebrating the Dragon Boat Festival together as a socially essential collective activity belongs to ____.',
          options: [
            { key: 'A', text: 'symbols' },
            { key: 'B', text: 'heroes' },
            { key: 'C', text: 'rituals' },
            { key: 'D', text: 'values' }
          ],
          answer: 'C',
          hint1_signal: '看到 collective activity（社会集体节庆礼仪活动：端午节）！',
          hint2_formula: '标志=Symbol，人物=Hero，节庆礼仪集体活动=Ritual，核心信仰=Value！',
          hint3_steps: [
            '1. 端午节、中秋节、茶道、婚礼等集体仪式活动属于洋葱第3层 rituals（仪式）。',
            '2. 选 C. rituals！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-2',
      sectionId: 'sec-mcq',
      unit: 'u1',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 1 PPT P12-13文化动态变迁仿真题',
      stem: '2. Widespread remote business negotiations enabled by virtual conferences and high-speed transport illustrate cultural change driven by ____.',
      options: [
        { key: 'A', text: 'natural disasters' },
        { key: 'B', text: 'technological invention' },
        { key: 'C', text: 'environmental climate shifts' },
        { key: 'D', text: 'unexamined cultural identity' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：因为有了视频会议（virtual conferences）和高速交通，跨国远程谈生意成了新常态——这是由四大文化变迁推力中的哪一个推动的？',
        step2_signals: [
          { word: 'virtual conferences / high-speed transport', meaning: '虚拟视频会议与高速交通（PPT P13 第6号原词！）', category: '例子信号' },
          { word: 'cultural change driven by', meaning: '文化变迁的推力（Unit 1 Part C 四大原因）', category: '考点定位' }
        ],
        step3_formula: {
          name: '文化变迁 T-D-C-E 归类公式',
          expression: 'virtual conferences / driverless cars / communication tools → Technological invention',
          symbolExplain: [
            '【virtual conferences】：PPT P13 官方答案将第(6)号 virtual conferences 明确划入 Technological invention！'
          ],
          condition: '适用于文化动态性4大原因归类题。'
        },
        step4_walkthrough: [
          { action: '识别题干关键词 `virtual conferences`（视频会议）和交通工具。', why: '它们属于通信与交通新科技。' },
          { action: '对照四选项，锁定 B. technological invention（技术发明）。', why: '排除天灾(A)、气候(C)和文化身份阶段(D)。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. technological invention',
          breakdowns: [
            { label: 'A（错）', detail: '自然灾害对应黑死病、火山地震。' },
            { label: 'B（对 ✅）', detail: '视频会议与交通发明属于技术发明推动文化变迁（PPT P13）。' },
            { label: 'C / D（错）', detail: 'C 对应气候变化与城市化；D 是文化身份第一阶段。' }
          ]
        },
        step6_summary: {
          mantra: '视频会议无人车，一律归入科技格（Technological invention）！',
          variations: '变式：若题干举出 Black Death 或 World War II，则选 Disasters。',
          pitfall: '别把视频会议误认为普通文化接触，PPT P13 钦定它属于技术发明！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】In PPT Page 13, "urbanization" and "climate change" are categorized under which driver of cultural change?',
          options: [
            { key: 'A', text: 'Technological invention' },
            { key: 'B', text: 'Disasters' },
            { key: 'C', text: 'Cultural contact' },
            { key: 'D', text: 'Environmental factors' }
          ],
          answer: 'D',
          hint1_signal: '看到 urbanization(5) 和 climate change(7)！',
          hint2_formula: '口诀：五七环境城与气 → Environmental factors！',
          hint3_steps: [
            '1. PPT P13 右下框明确将 (5) urbanization 和 (7) climate change 归入 Environmental factors。',
            '2. 选 D！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-3',
      sectionId: 'sec-mcq',
      unit: 'u2',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 2 PPT P15/P4沟通噪音与要素仿真题',
      stem: '3. In the communication process, when a receiver misinterprets a message because the sender uses unfamiliar technical jargon, this barrier is a type of ____.',
      options: [
        { key: 'A', text: 'feedback' },
        { key: 'B', text: 'channel' },
        { key: 'C', text: 'noise (specifically semantic noise)' },
        { key: 'D', text: 'intracultural encoding' }
      ],
      answer: 'C',
      steps7: {
        step1_plain: '大白话读题：在沟通过程中，因为发送者满嘴生僻专业黑话（jargon），导致接收者听不懂产生误解——这种阻碍沟通的干扰在沟通九要素里属于什么？',
        step2_signals: [
          { word: 'misinterprets / barrier', meaning: '误解、阻碍信息准确传递的干扰', category: '功能定性词' },
          { word: 'unfamiliar technical jargon', meaning: '听不懂的专业行话（词义理解障碍 = 语义噪音！）', category: '噪音细分信号' }
        ],
        step3_formula: {
          name: '沟通九要素之四类噪音（Noise）定位公式',
          expression: '阻碍信息传递的一切干扰 = Noise（外部噪音 External / 生理噪音 Physiological / 心理偏见 Psychological / 词义黑话不懂 Semantic）',
          symbolExplain: [
            '【Noise】：PPT P4 Part A 明确列出“噪音四类：外部·生理·心理·语义”',
            '【Semantic noise（语义噪音）】：因术语（jargon）、方言或词义理解不一致造成的干扰！'
          ],
          condition: '适用于考察沟通九要素中 Noise 及四类噪音辨析的题目。'
        },
        step4_walkthrough: [
          { action: '看核心结果：阻碍了接收者准确理解消息 → 在九要素中排除回应(A)和通道(B)。', why: '一切干扰因素统称 Noise。' },
          { action: '核对括号里的细分：因听不懂术语词义导致的正是语义噪音（semantic noise）。', why: '完美契合 PPT P4 噪音四分类。' },
          { action: '选 C！', why: '一步到位。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'C. noise (specifically semantic noise)',
          breakdowns: [
            { label: 'A. feedback（错）', detail: '反馈是接收者发回给发送者的回应信息。' },
            { label: 'B. channel（错）', detail: '渠道是传递媒介（如电话、邮件、面对面）。' },
            { label: 'C. noise（对 ✅）', detail: '干扰沟通准确性的障碍属于噪音，行话词义不通属于四类噪音中的语义噪音。' },
            { label: 'D（错）', detail: '生造拼凑词。' }
          ]
        },
        step6_summary: {
          mantra: '马路吵是外部噪，头疼饿是生理噪，怀偏见是心理噪，词不懂是语义噪——统统都是 Noise！',
          variations: '变式：若问接收者把收到的符号转化理解成意思的过程叫什么 → 选 Decoding（解码）！',
          pitfall: '别把 Noise 只当成“耳朵听到的装修吵闹声”，在传播学里偏见和术语听不懂都叫 Noise！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】In the communication model, the process by which the sender translates ideas into words or gestures to transmit a message is called ____.',
          options: [
            { key: 'A', text: 'Decoding' },
            { key: 'B', text: 'Encoding' },
            { key: 'C', text: 'Feedback' },
            { key: 'D', text: 'Noise' }
          ],
          answer: 'B',
          hint1_signal: '盯死主语 the sender（发送者把想法转化成词或手势发出去）！',
          hint2_formula: '发信选词叫编码（Sender → Encoding），收信读懂叫解码（Receiver → Decoding）！',
          hint3_steps: [
            '1. 动作发起人是 sender，把思想打包成语言/手势的过程是编码。',
            '2. 选 B. Encoding！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-4',
      sectionId: 'sec-mcq',
      unit: 'u2',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 2 PPT P18刻板印象正负双向考点',
      stem: '4. Believing that "all German engineers are naturally punctual and precise" before knowing an individual engineer personally is an example of ____.',
      options: [
        { key: 'A', text: 'stereotyping' },
        { key: 'B', text: 'racism' },
        { key: 'C', text: 'language shock' },
        { key: 'D', text: 'biculturalism' }
      ],
      answer: 'A',
      steps7: {
        step1_plain: '大白话读题：还没认识某个具体的德国工程师，就一概而论地认为“所有德国工程师天生都守时又严谨”（注意这是句夸人的好话标签！）——这属于什么？',
        step2_signals: [
          { word: '"all German engineers are..."', meaning: '对某个群体一刀切、固定简化的群体标签（哪怕是正面的夸奖！）', category: '经典陷阱题眼' }
        ],
        step3_formula: {
          name: '刻板印象“可正可负”识别公式',
          expression: 'negative OR positive fixed, oversimplified judgment based on group membership（正面或负面的固定群体标签）= Stereotyping！',
          symbolExplain: [
            '【PPT P18 紫字特别强调】：Stereotyping is **negative or positive** judgments made about individuals on the basis of group membership！很多小白以为只有骂人才算问题，其实正面的一刀切标签也是 Stereotyping（刻板印象）！'
          ],
          condition: '专考“正面群体标签算什么”的高区分度选择题！'
        },
        step4_walkthrough: [
          { action: '看到 `"all German engineers are..."`（给整个群体贴固定简化标签）。', why: '符合 fixed, oversimplified belief about a group。' },
          { action: '虽然 punctual and precise 是正面词，但回忆 PPT P18 紫字 `negative or positive judgments`——正面群体标签照样是刻板印象！', why: '偏见(Prejudice)通常是负面厌恶（irrational dislike/hatred），而刻板印象可正可负！' },
          { action: '锁定 A. stereotyping！', why: '排除种族歧视(B)、语言冲击(C)和双文化期(D)。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'A. stereotyping',
          breakdowns: [
            { label: 'A. stereotyping（对 ✅）', detail: 'PPT P18 明确定义：基于群体身份对个人做出的负面或正面（negative or positive）固定简化判断即为刻板印象。' },
            { label: 'B. racism（错）', detail: '种族主义是基于种族的优劣歧视与仇恨，与夸德国工程师严谨无关。' },
            { label: 'C / D（错）', detail: 'Unit 4 跨章无关概念。' }
          ]
        },
        step6_summary: {
          mantra: '不管夸人还是损人，只要说“某国人全都怎样”贴固定标签，一律选 Stereotyping！',
          variations: '变式：判断题若说 "Stereotypes are always negative beliefs about a group." → 秒判 F（因为也可以是 positive）！',
          pitfall: '千万记住：Prejudice 偏负面仇视，Stereotyping 既可正也可负！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：Stereotyping only refers to negative judgments about individuals and never includes positive judgments.',
          answer: 'F',
          hint1_signal: '看到 only negative ... never positive（绝对化限定词 only + never）！',
          hint2_formula: 'PPT P18 紫字原话：Stereotyping is negative OR positive judgments！',
          hint3_steps: [
            '1. 刻板印象既包含负面判断也包含正面判断（如“亚洲人数学都好”）。',
            '2. 题干说绝不包含正面判断，违背 PPT P18 定义，填 F！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-5',
      sectionId: 'sec-mcq',
      unit: 'u3',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3 PPT P21-22高低语境冲突态度题',
      stem: '5. When handling interpersonal disagreements at work, members of low-context cultures typically prefer to ____.',
      options: [
        { key: 'A', text: 'use silence and subtle hints to avoid direct conflict' },
        { key: 'B', text: 'address conflict directly and state issues clearly in words' },
        { key: 'C', text: 'rely entirely on listeners to guess their hidden displeasure' },
        { key: 'D', text: 'avoid saying "no" under any circumstances' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：在工作中遇到分歧冲突时，【低语境文化（low-context）】的人通常喜欢怎么处理？',
        step2_signals: [
          { word: 'disagreements / conflict', meaning: '分歧与冲突（对应 PPT P22 最后一行 Attitude toward Conflict）', category: '对比行定位' },
          { word: 'low-context cultures', meaning: '低语境文化（有话直说、就事论事刚正面）', category: '阵营词' }
        ],
        step3_formula: {
          name: '高低语境冲突处理对比公式',
          expression: 'High-context = Avoid direct conflict（回避直接冲突，给面子）；Low-context = Address conflict directly（直接面对并解决冲突）',
          symbolExplain: [
            '【Address conflict directly】：PPT P22 最后一行一字不差的原话（这里 address 作动词，意思是“着手处理、直接面对”）！'
          ],
          condition: '适用于考察 Unit 3 高低语境 6 维对比表的题目。'
        },
        step4_walkthrough: [
          { action: '确定主语是 `low-context cultures`（如德国、美国）。', why: '找直球明说派的做法。' },
          { action: '扫一眼 A(沉默暗示避冲突)、C(靠听者猜不满)、D(绝不说No)——这三条全是 PPT P21 高语境文化的原话！', why: '三个高语境选项同进同退，全部排除。' },
          { action: '锁定 B. address conflict directly and state issues clearly in words！', why: '完美对应 PPT P22 原文。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. address conflict directly and state issues clearly in words',
          breakdowns: [
            { label: 'A / C / D（错）', detail: '均属于高语境文化（High-context）回避正面冲突、含蓄保面子的表现。' },
            { label: 'B（对 ✅）', detail: 'PPT P22 原文：Address conflict directly & Information is clearly stated in words。' }
          ]
        },
        step6_summary: {
          mantra: '高语境避冲突（Avoid direct conflict），低语境直面解冲突（Address conflict directly）！',
          variations: '变式：注意动词 `address` 在商务英语里不是“家庭住址”，而是“处理、应对（deal with）”的意思！',
          pitfall: '别把 `address conflict` 看成“给冲突写地址”，认准 `address conflict directly` = 直接处理冲突！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】In high-context cultures, how do people usually refuse an unacceptable business request?',
          options: [
            { key: 'A', text: 'By shouting "No!" immediately at the table' },
            { key: 'B', text: 'By avoiding saying "no" directly and using hints or euphemisms' },
            { key: 'C', text: 'By filing a lawsuit first' },
            { key: 'D', text: 'By stating that only written words carry meaning' }
          ],
          answer: 'B',
          hint1_signal: '看清主语 high-context cultures + refuse（拒绝请求时怎么说）！',
          hint2_formula: 'PPT P21 第4行：People avoid saying "no" directly; use hints and euphemisms！',
          hint3_steps: [
            '1. 高语境文化为了维护关系与面子，避免生硬直说“No”，而是用暗示和委婉语。',
            '2. 选 B！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-6',
      sectionId: 'sec-mcq',
      unit: 'u3',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3 PPT P27不确定性规避国家排序题',
      stem: '6. Based on Hofstede’s Uncertainty Avoidance scale shown in the revision PPT, which of the following countries has a relatively LOW uncertainty avoidance index (feeling "what is different, is curious")?',
      options: [
        { key: 'A', text: 'Japan' },
        { key: 'B', text: 'Germany' },
        { key: 'C', text: 'Singapore' },
        { key: 'D', text: 'All of the above have extremely high anxiety toward change' }
      ],
      answer: 'C',
      steps7: {
        step1_plain: '大白话读题：根据复习 PPT 第27页那张竖轴国家对比图，下面哪个国家属于**低不确定性规避（Low U.A.）**——对新奇事物包容度高，觉得“不同即好奇”？',
        step2_signals: [
          { word: 'LOW uncertainty avoidance index', meaning: '低不确定性规避（位于 PPT P27 竖轴最下方 Low U.A. 一端！）', category: '坐标位置信号' },
          { word: 'Japan / Germany / Singapore', meaning: 'PPT P27 配图上从上到下依次标出的国家！', category: '原图考点' }
        ],
        step3_formula: {
          name: 'PPT P27 不确定性规避四国从高到低坐标梯队',
          expression: '[High U.A. 顶端] Japan（日本） > Germany（德国） > United States（美国） > Singapore（新加坡）[Low U.A. 底端]',
          symbolExplain: [
            '【原图还原】：PPT 第27页左下角那张黄色竖轴图从上（High U.A.）到下（Low U.A.）依次标了4个国家：Japan → Germany → United States → **Singapore**！'
          ],
          condition: '专门应对考 PPT 原图细节的高含金量选择题！'
        },
        step4_walkthrough: [
          { action: '调出 PPT P27 竖轴图记忆：最上面 High U.A. 是日本(A)和德国(B)。', why: '日本和德国都是出了名爱定严密规章制度的高UA国家，先排除 A、B。' },
          { action: '看竖轴最底端 Low U.A. 标着的国家：Singapore（新加坡）。', why: '新加坡作为多元文化自由贸易港，对新事物与差异包容度高，处在图的最底部 Low U.A.。' },
          { action: '锁定 C. Singapore！', why: '100% 源自 PPT P27 原图！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'C. Singapore',
          breakdowns: [
            { label: 'A. Japan（错）', detail: '日本排在 PPT P27 High U.A. 竖轴的最顶端第一名！' },
            { label: 'B. Germany（错）', detail: '德国紧随日本排在 High U.A. 上半区第二名。' },
            { label: 'C. Singapore（对 ✅）', detail: 'PPT P27 原图最底端 Low U.A. 代表国家正是 Singapore！' },
            { label: 'D（错）', detail: '与事实不符。' }
          ]
        },
        step6_summary: {
          mantra: 'PPT二十七页竖轴图：日（Japan）德（Germany）在上高规避，美（US）新（Singapore）在下低规避！',
          variations: '变式：若反过来问哪个国家 Uncertainty Avoidance 最高（highest），在四个国家里毫不犹豫选 Japan！',
          pitfall: '很多同学没留意 PPT P27 左下角小图里的4个国家名字，记住“日德高、美新低”，这张图再怎么考都稳赢！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】On the Uncertainty Avoidance scale in PPT Page 27, which country is positioned at the very top of High Uncertainty Avoidance?',
          options: [
            { key: 'A', text: 'Singapore' },
            { key: 'B', text: 'The United States' },
            { key: 'C', text: 'Japan' },
            { key: 'D', text: 'Sweden' }
          ],
          answer: 'C',
          hint1_signal: '问竖轴最顶端（very top of High U.A.）的国家！',
          hint2_formula: '口诀：日德在上高规避（日第一、德第二），美新在下低规避！',
          hint3_steps: [
            '1. PPT P27 图中 High U.A. 最顶部第一个箭头指向 Japan（日本）。',
            '2. 选 C. Japan！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-7',
      sectionId: 'sec-mcq',
      unit: 'u3',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3 PPT P25集体主义核心题',
      stem: '7. In collectivistic cultures, people count on their groups (such as family, relatives, and organizations) to look after them, and in exchange they believe they owe ____ to the groups.',
      options: [
        { key: 'A', text: 'frequent job-hopping' },
        { key: 'B', text: 'loyalty' },
        { key: 'C', text: 'ego enhancement' },
        { key: 'D', text: 'explicit legal penalties' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：在集体主义文化里，人们依靠家庭、亲戚和单位组织照顾自己；作为交换回报（in exchange），他们认为自己欠群体一份什么？',
        step2_signals: [
          { word: 'collectivistic cultures / count on their groups', meaning: '集体主义 / 依靠群体照顾（PPT P25 第二条原句！）', category: '原句定位' },
          { word: 'in exchange ... owe ____ to the groups', meaning: '作为交换亏欠群体【忠诚】！', category: '挖空词定位' }
        ],
        step3_formula: {
          name: '个人 vs 集体“忠诚度（Loyalty）”强弱公式',
          expression: 'Individualism = weak loyalty（忠诚度极弱，爱跳槽）；Collectivism = group looks after them ↔ owe LOYALTY to the groups（以忠诚回报群体）',
          symbolExplain: [
            '【owe loyalty to the groups】：PPT P25 最后一行原词！集体罩着你，你对集体忠心耿耿。'
          ],
          condition: '适用于个人主义与集体主义定义挖空或对比题。'
        },
        step4_walkthrough: [
          { action: '读出集体主义核心交换逻辑：组织照顾你 ↔ 你拿什么回报组织？', why: '语义直接指向忠诚。' },
          { action: '排除个人主义跳槽(A)、男性气质自我拔高(C)和法律罚则(D)。', why: 'A、C、D 全部违背集体主义重情义忠诚的原则。' },
          { action: '锁定 B. loyalty！', why: 'PPT P25 原文一字不差。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. loyalty',
          breakdowns: [
            { label: 'A（错）', detail: '频繁跳槽是 PPT P24 个人主义（Individualism）的例子。' },
            { label: 'B（对 ✅）', detail: 'PPT P25 原句：in exchange for that they tend to believe they owe loyalty to the groups.' },
            { label: 'C / D（错）', detail: '分别为男性气质与高UA/低语境干扰项。' }
          ]
        },
        step6_summary: {
          mantra: '个人主义忠诚弱（weak loyalty），集体主义还忠诚（owe loyalty）！',
          variations: '变式：如果此句挖空改成填空题，也要会默写 `loyalty`（l-o-y-a-l-t-y）！',
          pitfall: '别把 royal（皇家的 r-）和 loyal（忠诚的 l-）拼混！忠诚是 L 开头的 loyalty！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】Which of the following behaviors best reflects individualistic cultural values?',
          options: [
            { key: 'A', text: 'Staying loyal to one employer for life regardless of personal goals' },
            { key: 'B', text: 'Leaving one employer for another whenever a new group better suits personal goals' },
            { key: 'C', text: 'Always putting extended family interests ahead of personal wishes' },
            { key: 'D', text: 'Avoiding all personal recognition to maintain team harmony' }
          ],
          answer: 'B',
          hint1_signal: '找 individualistic（个人主义 —— PPT P24 最后一句原例）！',
          hint2_formula: 'PPT P24 原话：leaving one employer for another if a new group suits them！',
          hint3_steps: [
            '1. A、C、D 均体现集体主义的忠诚与群体优先。',
            '2. B 直接引用了 PPT P24 个人主义的跳槽原例。',
            '3. 选 B！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-8',
      sectionId: 'sec-mcq',
      unit: 'u3',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3 PPT P28大权力距离核心题',
      stem: '8. In large power distance cultures, how do superiors and subordinates typically view their relationship?',
      options: [
        { key: 'A', text: 'They consider each other to be fundamentally equal partners who can challenge anyone publicly' },
        { key: 'B', text: 'Superiors consider their subordinates to be different from themselves, and vice versa' },
        { key: 'C', text: 'Subordinates demand that managers justify every order before acting' },
        { key: 'D', text: 'Hierarchy is rejected as illegitimate in all organizations' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：在讲究等级权威的“大权力距离文化（large power distance）”里，上级领导和下属员工是怎么看待彼此关系的？',
        step2_signals: [
          { word: 'large power distance cultures', meaning: '高/大权力距离文化（PPT P28 BOSS坐高椅拉车图！）', category: '维度定位' },
          { word: 'superiors and subordinates', meaning: '上级与下属（PPT P28 第二段紫字原词！）', category: '原句线索' }
        ],
        step3_formula: {
          name: '大权力距离上下级定位公式',
          expression: 'Large PD = Accept power as part of society → Superiors consider subordinates DIFFERENT from themselves and vice versa（彼此视为不同等级的人）',
          symbolExplain: [
            '【vice versa】：反之亦然（上级觉得下属跟自己不是一个阶层，下属也觉得领导跟自己天生不同级）！'
          ],
          condition: '适用于考察 Power Distance 上下级心理认知的选择与判断题。'
        },
        step4_walkthrough: [
          { action: '锁定 `large power distance`（尊卑有别、接受等级）。', why: '排除讲平等质疑的小权力距离选项 A、C、D。' },
          { action: '核对 B 选项：`Superiors consider their subordinates to be different from themselves, and vice versa.`', why: '与 PPT P28 右下角原句一字不差！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. Superiors consider their subordinates to be different from themselves, and vice versa',
          breakdowns: [
            { label: 'A / C / D（错）', detail: '全部属于小权力距离（small power distance）的扁平平等特征。' },
            { label: 'B（对 ✅）', detail: 'PPT P28 原文再现，上下级均认同彼此的等级差异。' }
          ]
        },
        step6_summary: {
          mantra: '大权距里BOSS坐椅，上下互看天生不同级（different from themselves）！',
          variations: '变式：若题干换成 small power distance，则选 believe power should be used only when it is legitimate。',
          pitfall: '认准两个高频职场词：superiors = 上级；subordinates = 下属！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：Individuals from large power distance cultures accept unequal power distribution as a normal part of society.',
          answer: 'T',
          hint1_signal: '对照 PPT P28 第一句：Individuals from large power distance cultures accept power as part of society！',
          hint2_formula: '大权力距离接受权力等级作为社会的一部分 = T！',
          hint3_steps: [
            '1. 题干完全符合 PPT P28 大权力距离的核心定义。',
            '2. 填 T！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-9',
      sectionId: 'sec-mcq',
      unit: 'u4',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 4 PPT P6/P31文化冲击症状与阶段题',
      stem: '9. An expatriate manager who has lived abroad for three months begins experiencing insomnia, loneliness, frustration, and strong withdrawal from local people. Which stage of the U-curve is she most likely going through?',
      options: [
        { key: 'A', text: 'The honeymoon period' },
        { key: 'B', text: 'The crisis period' },
        { key: 'C', text: 'The adjustment period' },
        { key: 'D', text: 'The biculturalism period' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：一位外派女经理出国三个月后，开始失眠、孤独、挫败，还害怕躲避接触当地人——她正跌在 U 型曲线的哪一个阶段？',
        step2_signals: [
          { word: 'insomnia, loneliness, frustration, withdrawal', meaning: '失眠（身体症状）+ 孤独、挫败、退缩（心理症状）——PPT P6 文化冲击典型症状大爆发！', category: '谷底症状词' },
          { word: 'stage of the U-curve', meaning: 'U型曲线四阶段定位', category: '考点框架' }
        ],
        step3_formula: {
          name: 'U曲线症状定阶段公式',
          expression: '兴奋乐观(excited) → Honeymoon；失眠孤独挫败退缩(symptoms burst) → Crisis（谷底危机期）；慢慢回血学规矩(recovery) → Adjustment；双向自如(comfortable in both) → Biculturalism',
          symbolExplain: [
            '【insomnia & withdrawal】：PPT P6 Part C 明确列出的文化冲击身体症状（失眠）与心理症状（孤独、退缩），症状集中爆发正是 U 曲线最底部的 **Crisis period（危机期）**！'
          ],
          condition: '适用于给外派人员状态选 U 曲线阶段的案例型选择题。'
        },
        step4_walkthrough: [
          { action: '读出人物状态：失眠、孤独、挫败、逃避接触当地人（典型文化冲击发作，跌在心情最低谷）。', why: '显然已经过了开心的蜜月期(A)，也还没开始恢复回血(C)或圆满适应(D)。' },
          { action: '对应 PPT P33 U 曲线最底部的第 2 站：锁定 B. The crisis period！', why: '谷底危机期正是文化冲击最剧烈的阶段。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. The crisis period',
          breakdowns: [
            { label: 'A. Honeymoon（错）', detail: '蜜月期是兴奋好奇乐观，不会失眠退缩。' },
            { label: 'B. Crisis（对 ✅）', detail: '危机期处于U曲线最低谷，身心文化冲击症状集中爆发。' },
            { label: 'C. Adjustment（错）', detail: '调整期是已经开始积极适应并恢复信心的回升期。' },
            { label: 'D. Biculturalism（错）', detail: '双文化期已完全消除冲击，游刃有余。' }
          ]
        },
        step6_summary: {
          mantra: '开心好奇选蜜月，失眠挫败选危机（Crisis），回血学规选调整，如鱼得水双文化！',
          variations: '变式：若题干改成 "gradually learns local humor and begins solving daily problems smoothly"，则选 C. The adjustment period！',
          pitfall: '认识两个症状高频词：insomnia = 失眠（身体症状），withdrawal = 退缩封闭（心理症状）！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】In Unit 4 Part A, misjudging a foreign partner by assuming "people everywhere think and react just like me" is which emotional barrier?',
          options: [
            { key: 'A', text: 'Assuming similarity instead of difference' },
            { key: 'B', text: 'Biculturalism' },
            { key: 'C', text: 'Language shock' },
            { key: 'D', text: 'Polychronic perception' }
          ],
          answer: 'A',
          hint1_signal: '看到 assuming "people everywhere think just like me"（误以为天下人都跟自己一样）！',
          hint2_formula: 'PPT P6 Part A 第三个情感障碍原名：假设相似而非差异 = Assuming similarity instead of difference！',
          hint3_steps: [
            '1. 误以为他文化的人和处境比实际更像自己，对应 PPT P6 Part A "假设相似而非差异"。',
            '2. 选 A！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-10',
      sectionId: 'sec-mcq',
      unit: 'u5',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 5 PPT P35通用语定义题',
      stem: '10. When a Korean buyer and a Brazilian supplier conduct their entire trade negotiation in English, English functions as a ____ between them.',
      options: [
        { key: 'A', text: 'regional dialect' },
        { key: 'B', text: 'taboo' },
        { key: 'C', text: 'lingua franca' },
        { key: 'D', text: 'self-effacement style' }
      ],
      answer: 'C',
      steps7: {
        step1_plain: '大白话读题：韩国买家和巴西供应商母语都不是英语，但他们全程用英语谈跨国贸易——这时英语在他们之间充当了什么角色？',
        step2_signals: [
          { word: 'Korean buyer + Brazilian supplier ... in English', meaning: '不同母语者之间用第三门成熟国际语言做沟通桥梁', category: '场景应用信号' }
        ],
        step3_formula: {
          name: '国际共同桥梁语 = Lingua franca 公式',
          expression: 'A language used as an international means of communication between speakers of different native languages → Lingua franca（通用语）',
          symbolExplain: [
            '【Lingua franca】：PPT P35 译为“通用语言”，现代国际商务最典型的通用语就是 English！'
          ],
          condition: '适用于给跨国商务用英语交流场景或直接给定义选 Lingua franca 的题目。'
        },
        step4_walkthrough: [
          { action: '看场景：韩国人+巴西人用标准英语谈外贸。', why: '英语是现成的国际通用媒介，不是临时胡乱掺杂造出来的简化洋泾浜（且选项里也没放干扰项，更轻松）。' },
          { action: '排除地域方言(A)、禁忌语(B)和自谦风格(D)，锁定 C. lingua franca！', why: '完美呼应 Quiz 2 选择第4题考点。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'C. lingua franca',
          breakdowns: [
            { label: 'A. regional dialect（错）', detail: '方言是同一语言在某地理区域的分支。' },
            { label: 'B. taboo（错）', detail: '禁忌语是冒犯禁用的词。' },
            { label: 'C. lingua franca（对 ✅）', detail: '充当不同母语群体之间国际沟通工具的语言称为通用语（lingua franca）。' },
            { label: 'D（错）', detail: '属于言语表达风格而非语种角色。' }
          ]
        },
        step6_summary: {
          mantra: '两国母语各不同，共借英语谈合同，这座桥梁叫通用（Lingua franca）！',
          variations: '变式：如果改成早期港口商人把中文词序和英文单词临时混搭成 "No can do / Long time no see"，那就选 Pidgin！',
          pitfall: '区分：标准英语当国际桥梁 = Lingua franca；混搭简化语 = Pidgin！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】Translating the English idiom "Break a leg!" literally as "打断一条腿" instead of "祝演出成功" is caused by ____.',
          options: [
            { key: 'A', text: 'lack of idiomatic equivalents' },
            { key: 'B', text: 'lack of grammatical equivalents' },
            { key: 'C', text: 'chronemics' },
            { key: 'D', text: 'proxemics' }
          ],
          answer: 'A',
          hint1_signal: '看到 English idiom "Break a leg!" + meaning is NOT literal（意义不是字面的）！',
          hint2_formula: 'PPT P36 第二行：意义不是字面的习语俚语 = lack of idiomatic equivalents！',
          hint3_steps: [
            '1. "Break a leg" 是经典英语习语，实际含义与字面完全不同。',
            '2. 对应 PPT P36 lack of idiomatic equivalents，选 A！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-11',
      sectionId: 'sec-mcq',
      unit: 'u6',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 6 PPT P37非言语矛盾功能题',
      stem: '11. During a tense negotiation, a manager shouts "I am NOT angry at all!" while slamming his fist on the table with a red face. His nonverbal behavior performs the function of ____.',
      options: [
        { key: 'A', text: 'repeating' },
        { key: 'B', text: 'complementing' },
        { key: 'C', text: 'contradicting' },
        { key: 'D', text: 'regulating' }
      ],
      answer: 'C',
      steps7: {
        step1_plain: '大白话读题：谈判时经理嘴上大喊“我一点都没生气！”，手却啪地砸桌子、脸涨得通红——他的身体动作和嘴上说的话是什么关系？',
        step2_signals: [
          { word: '"I am NOT angry" vs. slamming fist with a red face', meaning: '嘴上说没生气 vs 动作明明气炸了（完全相反！）', category: '言行对比信号' }
        ],
        step3_formula: {
          name: 'PPT P37 言行一致/相反秒判公式',
          expression: '动作与话语一模一样 = Repeating；动作给话语锦上添花一致补充 = Complementing；动作与话语完全相反（Say the opposite of words）= Contradicting！',
          symbolExplain: [
            '【Contradicting（矛盾）】：PPT P37 第7格明确写着 `Say the opposite of words（和语言说相反的东西）`！'
          ],
          condition: '适用于非言语 7 大功能情景识别题。'
        },
        step4_walkthrough: [
          { action: '对比嘴上话（我不生气）与身体动作（砸桌子红脸=暴怒）。', why: '两边传达的信息南辕北辙、正相反对。' },
          { action: '对照 PPT P37 第7项功能：锁定 C. contradicting（矛盾）！', why: '印证 Quiz 2 判断第14题考点（send signals opposite to literal meaning）。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'C. contradicting',
          breakdowns: [
            { label: 'A. repeating（错）', detail: '重复是说“三个”同时伸3根手指。' },
            { label: 'B. complementing（错）', detail: '补充是方向一致（比如嘴上说“我真生气”同时拍桌子才叫补充；嘴上说“我不生气”却拍桌子就是矛盾！）。' },
            { label: 'C. contradicting（对 ✅）', detail: '非言语动作发出了与口头字面意思截然相反（opposite）的信号，属于矛盾功能。' },
            { label: 'D. regulating（错）', detail: '调节是管理谁先发言的对话秩序。' }
          ]
        },
        step6_summary: {
          mantra: '嘴说不气手砸桌，言行相反选矛盾（Contradicting）！',
          variations: '变式：如果不开口说话，别人问你行不行，你直接竖起大拇指或点头 → 全程没词代替说话，选 Replacing（替代）！',
          pitfall: '看清嘴里那句话带不带 NOT！“说生气+拍桌”是 Complementing；“说不生气+拍桌”才是 Contradicting！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】Without saying a single word, a buyer nods her head to indicate "yes" during a presentation. Which nonverbal function is this?',
          options: [
            { key: 'A', text: 'Replacing' },
            { key: 'B', text: 'Contradicting' },
            { key: 'C', text: 'Modifying' },
            { key: 'D', text: 'Complementing' }
          ],
          answer: 'A',
          hint1_signal: '看到 Without saying a single word（一个字都没说，用点头代替了说 Yes）！',
          hint2_formula: 'PPT P37 第1格：Use nonverbal instead of words（用非言语代替语言）= Replacing！',
          hint3_steps: [
            '1. 全程没有开口说话，直接用点头替代了口头词语 "yes"。',
            '2. 对应 Quiz 2 选择第8题考点，选 A. Replacing！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-12',
      sectionId: 'sec-mcq',
      unit: 'u6',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 6 PPT P8人际距离四区题',
      stem: '12. According to Edward T. Hall’s proxemics, which of the following lists the four interpersonal distance zones in correct order from closest to farthest?',
      options: [
        { key: 'A', text: 'Public → Social → Personal → Intimate' },
        { key: 'B', text: 'Intimate → Personal → Social → Public' },
        { key: 'C', text: 'Fixed → Semifixed → Personal → Cyclical' },
        { key: 'D', text: 'Personal → Intimate → Public → Social' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：根据霍尔的空间关系学（PPT 第8页 Part B 第三行），人际距离的“四个区域（Four Zones）”**从最近到最远（closest to farthest）**怎么排？',
        step2_signals: [
          { word: 'proxemics / four interpersonal distance zones', meaning: '空间关系学人际距离四区（PPT P8：亲密/个人/社交/公共）', category: '考点定位' },
          { word: 'from closest to farthest', meaning: '从最近排到最远（注意方向别排反！）', category: '排序方向词' }
        ],
        step3_formula: {
          name: '人际距离四区“由近及远”生活常识圈',
          expression: '贴身爱人(Intimate 亲密) → 熟人朋友(Personal 个人) → 商务同事谈判(Social 社交) → 舞台演讲大众(Public 公共)',
          symbolExplain: [
            '【PPT P8 原版顺序】：`Four Zones: Intimate / Personal / Social / Public` —— 本身就是按由近到远排好的！'
          ],
          condition: '适用于考察 Proxemics 四区顺序或商务谈判属于哪一区（Social zone）的题目。'
        },
        step4_walkthrough: [
          { action: '确认排序方向：`from closest to farthest`（最近 → 最远）。', why: '防住完全倒序的 A 选项！' },
          { action: '最近肯定是最亲密的人（Intimate 开头），最远肯定是大庭广众演讲（Public 结尾）。', why: '首尾一夹，A、C、D 全部淘汰！' },
          { action: '锁定 B. Intimate → Personal → Social → Public！', why: '与 PPT P8 导图顺序一模一样。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. Intimate → Personal → Social → Public',
          breakdowns: [
            { label: 'A（错）', detail: '这是从最远到最近的倒序，方向反了。' },
            { label: 'B（对 ✅）', detail: '亲密距离 → 个人距离 → 社交距离 → 公共距离，由近及远完全正确。' },
            { label: 'C（错）', detail: '混入了空间三分类（Fixed/Semifixed）和时间词（Cyclical）。' },
            { label: 'D（错）', detail: '顺序混乱。' }
          ]
        },
        step6_summary: {
          mantra: '由近到远四层圈：亲密（Intimate）→ 个人（Personal）→ 社交商务（Social）→ 公共演讲（Public）！',
          variations: '变式：若问正式商务洽谈（formal business meetings）通常保持在哪个距离区 → 选 Social zone（社交距离）！',
          pitfall: '看清题干写的是 closest to farthest（近到远）还是 farthest to closest（远到近）！'
        },
        step7_miniQuiz: {
          type: 'fill',
          stem: '【同类小自测】填空：The three types of space in proxemics are fixed-feature space, semifixed-feature space, and __________ space.',
          answer: 'personal',
          acceptedAnswers: ['personal'],
          hint1_signal: 'PPT P8 Part B 第二行空间三分类：固定 / 半固定 / ___空间！',
          hint2_formula: 'Fixed-feature + Semifixed-feature + Personal space（Quiz 2 填空第4题原题）！',
          hint3_steps: [
            '1. 空间关系学把空间分为固定特征空间、半固定特征空间和个人空间（personal space）。',
            '2. 空后已有 space，直接填 personal！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-13',
      sectionId: 'sec-mcq',
      unit: 'u8',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 8 PPT P41意大利营销风格题',
      stem: '13. When launching an espresso machine like Lavazza, emphasizing sleek product appearance, artistic style, functional excellence, and harmonious integration into the kitchen environment best exemplifies the ____.',
      options: [
        { key: 'A', text: 'Italian style of marketing' },
        { key: 'B', text: 'Japanese style of marketing' },
        { key: 'C', text: 'high uncertainty avoidance handbook model' },
        { key: 'D', text: 'self-effacement verbal style' }
      ],
      answer: 'A',
      steps7: {
        step1_plain: '大白话读题：推广像 Lavazza 这样的咖啡机时，重点突出产品高颜值外观设计、艺术风格、实用功能以及与环境融为一体——这最典型地体现了哪国营销风格？',
        step2_signals: [
          { word: 'Lavazza / appearance, artistic style, functional ... integration into environment', meaning: 'PPT P41 左下角蓝色链接词 LAVAZZA + 右侧全套红字！', category: '原片100%命中信号' }
        ],
        step3_formula: {
          name: 'PPT P41 意大利营销四词组定位法',
          expression: 'appearance and design + style and functions + integration into the environment (+ Lavazza) → Italian style of marketing！',
          symbolExplain: [
            '【LAVAZZA】：老师在 PPT 第41页比萨斜塔图片正下方专门放了“意大利咖啡LAVAZZA”案例链接！看到设计颜值+功能+融入环境，必选意大利式营销！'
          ],
          condition: '适用于 Unit 8 国家营销风格识别题。'
        },
        step4_walkthrough: [
          { action: '扫到题干里的 `Lavazza`、`appearance`、`style`、`integration into the ... environment`。', why: '四个 PPT P41 标志信号全部亮灯！' },
          { action: '直接锁定 A. Italian style of marketing！', why: '日本营销(B)讲的是情感敏感和销售团队内部和谐合作，不是外观设计融环境。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'A. Italian style of marketing',
          breakdowns: [
            { label: 'A. Italian style of marketing（对 ✅）', detail: 'PPT P41 红字原话：appearance and design + style and functions of a product and its integration into the environment。' },
            { label: 'B. Japanese style of marketing（错）', detail: '日本营销强调 emotion and sensitivity 以及销售团队的 cooperation and harmony（PPT P40）。' },
            { label: 'C / D（错）', detail: '无关跨章干扰项。' }
          ]
        },
        step6_summary: {
          mantra: '颜值设计融环境（外加Lavazza），闭眼秒选意大利（Italian marketing）！',
          variations: '变式：若题干换成 "discourages threatening individual competition and promotes harmony in the sales team based on emotion and sensitivity"，立选 Japanese style of marketing！',
          pitfall: '记住：之前学过 Italian 没当过国际通用语（Lingua franca 踢掉它），但在 Unit 8 讲颜值设计营销风格时，Italian 是绝对主角！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：The Japanese style of marketing encourages fierce individual competition within the sales team rather than harmony.',
          answer: 'F',
          hint1_signal: '警报！题干说日本营销 encourages fierce individual competition（鼓励激烈个人竞争）而不是和谐！',
          hint2_formula: 'PPT P40 红字：discourages threatening individual competition, and promotes harmony！',
          hint3_steps: [
            '1. 日本营销不鼓励（discourages）威胁性的个人竞争，而是促进团队合作与和谐（promotes harmony）。',
            '2. 题干完全说反，填 F！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-14',
      sectionId: 'sec-mcq',
      unit: 'u8',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 8 PPT P43标准化三大优势题',
      stem: '14. Keeping a single global product formula and unified ad campaign across 50 countries helps a multinational firm achieve all of the following advantages of Standardization EXCEPT ____.',
      options: [
        { key: 'A', text: 'significant cost savings' },
        { key: 'B', text: 'ensuring global brand consistency' },
        { key: 'C', text: 'dissemination of corporate and national cultures' },
        { key: 'D', text: 'automatic adaptation to every local cultural variation and taboo' }
      ],
      answer: 'D',
      steps7: {
        step1_plain: '大白话读题：50个国家卖同一款配方、播同一支广告（标准化营销 Standardization），能帮跨国公司实现下面所有好处，**唯独除了哪一项做不到（EXCEPT）**？',
        step2_signals: [
          { word: 'advantages of Standardization', meaning: 'PPT P43 标准化三大优势框', category: '考点定位' },
          { word: 'EXCEPT', meaning: '除了……之外（🚨反向提问词，选做不到的那项！）', category: '反向陷阱词' }
        ],
        step3_formula: {
          name: 'PPT P43 标准化三优势排除法',
          expression: 'Standardization 3 Advantages = ①Significant cost savings + ②Ensuring consistency + ③Dissemination of corporate & national cultures → 选除此三项之外的选项！',
          symbolExplain: [
            '【EXCEPT】：等于 NOT！A、B、C 正是 PPT P43 右侧三个深灰蓝方框里的原词，剩下的 D（自动适配各地文化差异与禁忌）恰恰是标准化做不到的短板！'
          ],
          condition: '适用于考察 Standardization 优势与局限的选择题。'
        },
        step4_walkthrough: [
          { action: '圈出大写反向词 `EXCEPT`（找不属于标准化优势的一项）。', why: '防止顺手误选 A。' },
          { action: '核对 A(显著省成本)、B(确保一致性)、C(传播企业与国家文化)——全是 PPT P43 原词。', why: '三项真优势全部排除。' },
          { action: '锁定 D. automatic adaptation to every local cultural variation and taboo！', why: '适配当地文化差异是 Localization（本土化）的功能，全球一刀切的标准化做不到。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'D. automatic adaptation to every local cultural variation and taboo',
          breakdowns: [
            { label: 'A / B / C（均属于标准化真优势，故不选）', detail: '完美对应 PPT P43 三个优势框原文。' },
            { label: 'D（对 ✅，符合 EXCEPT）', detail: '标准化最大的缺点正是忽视各地文化差异与禁忌，不可能自动适配所有本土差异。' }
          ]
        },
        step6_summary: {
          mantra: '标准化三宝：省钱、一致、传文化；一看到 EXCEPT，就把“适配本土差异”挑出来！',
          variations: '变式：若正向提问 "Which is a key advantage of localization?"，则选 adapting to local cultural variations and preferences！',
          pitfall: '注意 PPT P43 左框课件把 Advantages 多打了一个 a 印成了 "Aadvantages"，你写理论题时记得拼正确的 **Advantages**（一个A）！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】Why do many global food chains modify their menus in India (e.g., offering vegetarian burgers instead of beef)?',
          options: [
            { key: 'A', text: 'Because they practice Localization based on cultural and religious variations' },
            { key: 'B', text: 'Because they practice pure Standardization based on identical eating habits' },
            { key: 'C', text: 'Because India is a German-speaking low-context market' },
            { key: 'D', text: 'Because ethnocentrism requires respecting local taboos' }
          ],
          answer: 'A',
          hint1_signal: '看到 modify their menus（入乡随俗把牛肉汉堡改成素食汉堡适配印度宗教饮食差异）！',
          hint2_formula: '针对当地文化差异（cultural variations）改产品 = Localization（本土化）！',
          hint3_steps: [
            '1. 根据当地宗教文化差异调整菜单属于典型的本土化营销（Localization）。',
            '2. 理论根基正是 PPT P44 的 cultural variations，选 A！'
          ]
        }
      }
    },
    {
      id: 'mock-mcq-15',
      sectionId: 'sec-mcq',
      unit: 'u3',
      role: 'mock',
      type: 'mcq',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3+Unit 6跨章联动压轴选择题',
      stem: '15. Which combination of cultural traits is most commonly found together in traditional East Asian business settings (such as Japan or China)?',
      options: [
        { key: 'A', text: 'Low-context, high individualism, small power distance, and self-enhancement' },
        { key: 'B', text: 'High-context, collectivism, relatively large power distance, and indirect/self-effacement styles' },
        { key: 'C', text: 'Low-context, collectivism, blunt confrontation, and boasting personal awards' },
        { key: 'D', text: 'High-context, weak group loyalty, and ignoring all hierarchy or face-saving' }
      ],
      answer: 'B',
      steps7: {
        step1_plain: '大白话读题：这道压轴选择题帮你在进案例大题前打通任督二脉！在传统东亚商务环境（比如中国或日本）里，最常见的是哪一套“文化特征组合拳”？',
        step2_signals: [
          { word: 'East Asian business settings (Japan or China)', meaning: '东亚中日商务文化画像', category: '综合画像定位' }
        ],
        step3_formula: {
          name: '东西方跨文化“四大件套装”联动公式',
          expression: '东亚套装(中/日) = High-context + Collectivism + Large PD + Indirect & Self-effacement；欧美套装(美/德/瑞) = Low-context + Individualism + Small PD + Direct & Self-enhancement',
          symbolExplain: [
            '这套公式把 Unit 3（高低语境+Hofstede）和 Unit 5（言语风格）串成了一条铁链，记住这两套装备，不仅秒杀这道题，后面的30分案例题直接信手拈来！'
          ],
          condition: '适用于跨单元综合理解题与所有案例分析题！'
        },
        step4_walkthrough: [
          { action: '先看第1个词：东亚中日必是 `High-context`（高语境），瞬间砍掉 `Low-context` 开头的 A 和 C！', why: '第一个词就杀掉一半选项。' },
          { action: '对比 B 和 D：D 写着 `weak group loyalty`（对群体忠诚弱）和 `ignoring hierarchy`（无视等级面子），全写反了！', why: '东亚重集体忠诚、重等级权威与保全面子。' },
          { action: '锁定全员匹配的 B！', why: '高语境+集体主义+较大权力距离+间接与自谦风格，四位一体！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'B. High-context, collectivism, relatively large power distance, and indirect/self-effacement styles',
          breakdowns: [
            { label: 'A（错）', detail: '这是美国、瑞典等欧美国家的典型文化套装。' },
            { label: 'B（对 ✅）', detail: 'Unit 3 与 Unit 5 东亚商务文化特征的完美组合。' },
            { label: 'C / D（错）', detail: '内部特征自相矛盾。' }
          ]
        },
        step6_summary: {
          mantra: '东亚四件套：高语境、重集体、尊等级、话谦蓄；欧美四件套：低语境、重个人、扁平等、直晒绩！',
          variations: '变式：若题干把 East Asian 换成 American or Swedish，直接改选 A！',
          pitfall: '注意日本和德国在“高低语境/个人集体”上相反，但在“高不确定性规避（High UA）”上两国都很高（PPT P27），这点很微妙要记清！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】Which combination best characterizes Swedish or American workplace communication?',
          options: [
            { key: 'A', text: 'Low-context, individualism, small power distance, and direct communication' },
            { key: 'B', text: 'High-context, large power distance, and complete silence in meetings' },
            { key: 'C', text: 'Collectivism, self-effacement, and avoiding direct feedback' },
            { key: 'D', text: 'Polychronic time and high power distance hierarchy' }
          ],
          answer: 'A',
          hint1_signal: '这次问的是 Swedish or American（欧美套装）！',
          hint2_formula: '欧美四件套 = Low-context + Individualism + Small PD + Direct！',
          hint3_steps: [
            '1. 瑞典和美国职场均以低语境、个人主义、小权力距离与直接沟通为典型特征。',
            '2. 选 A！'
          ]
        }
      }
    },

    // ==================== 二、判断题 5 × 2 = 10分 ====================
    {
      id: 'mock-tf-1',
      sectionId: 'sec-tf',
      unit: 'u1',
      role: 'mock',
      type: 'tf',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 1 PPT P3/P14文化身份定义判断',
      stem: '16. Cultural identity refers to one\'s sense of belonging to a particular culture or ethnic group.',
      answer: 'T',
      steps7: {
        step1_plain: '大白话读题：文化身份（Cultural identity）是指一个人对特定文化或民族群体的**归属感（sense of belonging）**——对还是错（填 T 还是 F）？',
        step2_signals: [
          { word: 'Cultural identity', meaning: '文化身份（Unit 1 Part D）', category: '主语概念' },
          { word: 'sense of belonging to a particular culture or ethnic group', meaning: '对特定文化或民族群体的归属感（PPT P3 Part D“定义·归属感”！）', category: '正面原话信号' }
        ],
        step3_formula: {
          name: 'PPT 正面核心定义核对法',
          expression: 'Cultural identity = sense of belonging（归属感）→ 无偷换、无绝对词、100% 原话 → 填 T！',
          symbolExplain: [
            '【sense of belonging】：PPT P3 思维导图 Part D 第一分支明确写着“定义·归属感”，课本原句一字不差！'
          ],
          condition: '适用于基础定义核对类判断题。'
        },
        step4_walkthrough: [
          { action: '检查主语 `Cultural identity` 和核心表语 `sense of belonging`（归属感）。', why: '核对是否有概念调包。' },
          { action: '检查后半句 `to a particular culture or ethnic group`，无任何错误绝对词。', why: '与课本及 Quiz 1 判断第2题完全一致。' },
          { action: '填 T！', why: '考场答题卡记得写大写字母 T！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'T（正确）',
          breakdowns: [
            { label: '为什么对', detail: '完全符合 Unit 1 Part D 文化身份的标准定义（归属感 sense of belonging）。' }
          ]
        },
        step6_summary: {
          mantra: '文化身份归属感（sense of belonging），原话重现大胆填 T！',
          variations: '变式：若改成 "Cultural identity is innate and never changes over one\'s lifetime." → 文化身份是动态形成（三阶段）而非天生的，必判 F！',
          pitfall: '再提醒：考卷要求 right fill in \'T\', wrong fill in \'F\'，千万别手滑画勾 √！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：Unexamined cultural identity is the final stage where people feel proud and confident about their heritage.',
          answer: 'F',
          hint1_signal: '警报！主语是 Unexamined（未审视阶段），后面却说是 final stage（最后阶段）且自豪自信！',
          hint2_formula: 'Unexamined 是第1阶段（不在乎）；最后第3阶段自豪认同是 Achievement！',
          hint3_steps: [
            '1. Unexamined cultural identity 是第一阶段（"I don\'t care"）。',
            '2. 最终自豪接纳的阶段是 The achievement of cultural identity，故填 F！'
          ]
        }
      }
    },
    {
      id: 'mock-tf-2',
      sectionId: 'sec-tf',
      unit: 'u3',
      role: 'mock',
      type: 'tf',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3 PPT P26不确定性规避高频反比陷阱',
      stem: '17. Members of high uncertainty avoidance cultures have a high tolerance for ambiguity and rarely need formal rules.',
      answer: 'F',
      steps7: {
        step1_plain: '大白话读题：高不确定性规避文化（high uncertainty avoidance）的成员对模糊性有“很高的容忍度（high tolerance）”，而且“很少需要正式规则（rarely need formal rules）”——对还是错？',
        step2_signals: [
          { word: 'high uncertainty avoidance', meaning: '高不确定性规避（极度害怕模糊不确定！）', category: '主语维度' },
          { word: 'high tolerance / rarely need formal rules', meaning: '高容忍度 / 很少需要正式规则（两处全说反了！）', category: '双重反话证据' }
        ],
        step3_formula: {
          name: '不确定性规避反比防呆公式',
          expression: 'High UA = LOWER tolerance + GREATER need for formal rules → 题干写 high tolerance & rarely need rules 必判 F！',
          symbolExplain: [
            '【PPT P26 红字原话】：`have a lower tolerance for uncertainty and ambiguity ... greater need for formal rules`！老师最爱把 lower 改成 higher，把 greater 改成 less/rarely！'
          ],
          condition: 'Unit 3 判断题头号高频陷阱！'
        },
        step4_walkthrough: [
          { action: '看到主语 `high uncertainty avoidance`，心里默念“越规避 = 越怕模糊 = 容忍度越低 + 越爱死规矩”。', why: '先立住正确标尺。' },
          { action: '对比题干：`high tolerance`（反了！）+ `rarely need formal rules`（又反了！）。', why: '两处核心属性全部颠倒。' },
          { action: '果断填 F！', why: '一秒识破反话陷阱。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'F（错误）',
          breakdowns: [
            { label: '为什么错', detail: 'PPT P26 明确指出：高不确定性规避文化成员对不确定性和模糊性的容忍度更低（lower tolerance），焦虑水平更高，且更需要正式规则（greater need for formal rules）。' }
          ]
        },
        step6_summary: {
          mantra: '高规避（High UA）= 低容忍（Lower tolerance）+ 多规矩（More rules）；看到高配高直接打 F！',
          variations: '变式：若把句首 `high` 改成 `low`（低不确定性规避容忍度高、少死规矩），那就变成 T 了！',
          pitfall: '别顺着单词长得像（high 对 high）乱打勾，这里一定是反比关系！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：In masculine cultures, people tend to "work in order to live" and prioritize relationship enhancement over competition.',
          answer: 'F',
          hint1_signal: '主语是 masculine cultures（男性气质），后面却写 work in order to live + relationship enhancement！',
          hint2_formula: 'PPT P30：Masculine = live in order to work + ego enhancement；Feminine 才是 work in order to live + relationship enhancement！',
          hint3_steps: [
            '1. 题干把女性气质文化（feminine cultures）的两条特征张冠李戴到了男性气质文化上。',
            '2. 填 F！'
          ]
        }
      }
    },
    {
      id: 'mock-tf-3',
      sectionId: 'sec-tf',
      unit: 'u4',
      role: 'mock',
      type: 'tf',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 4 PPT P6焦虑与不确定性关系判断',
      stem: '18. In intercultural encounters, anxiety and uncertainty are closely intertwined—uncertainty is cognitive while anxiety is an emotional response.',
      answer: 'T',
      steps7: {
        step1_plain: '大白话读题：在跨文化接触中，焦虑（anxiety）和不确定性（uncertainty）是紧密交织在一起的——不确定性偏向“脑子里摸不准（认知）”，而焦虑偏向“心里发慌紧张（情绪反应）”——对还是错？',
        step2_signals: [
          { word: 'anxiety and uncertainty / closely intertwined', meaning: '焦虑与不确定性紧密交织（对应 Quiz 1 判断#10 inextricably bound up with each other）', category: '核心关系词' },
          { word: 'uncertainty (cognitive) / anxiety (emotional)', meaning: '不确定性无法解释预测（认知），焦虑过度关注紧张感（情感，PPT P6 Part A）', category: '精准解释' }
        ],
        step3_formula: {
          name: '焦虑+不确定性“连体婴”判定公式',
          expression: 'Anxiety(情绪心慌) + Uncertainty(脑子摸不准) = Inextricably bound up / intertwined（紧密交织互为因果）→ T！',
          symbolExplain: [
            '因为脑子里摸不准外国客户想干嘛（Uncertainty），心里才会越来越慌（Anxiety）；心里越慌就越没法冷静观察，反而更摸不准！所以两者永远绑在一起！'
          ],
          condition: '适用于 Unit 4 Part A 情感障碍判断题。'
        },
        step4_walkthrough: [
          { action: '核对两者的关系 `closely intertwined`（紧密交织）。', why: '与课本及 Quiz 1 判断第10题完全吻合。' },
          { action: '核对后半句属性：PPT P6 指出不确定性是“无法解释自己或他人的感受与行为（认知）”，焦虑是“过度关注紧张感（情绪）”。', why: '描述严密准确。' },
          { action: '填 T！', why: '稳拿2分。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'T（正确）',
          breakdowns: [
            { label: '为什么对', detail: '不确定性（认知层面的无法预测与解释）与焦虑（情绪层面的紧张不安）在跨文化交际中总是相伴相生、彼此交织。' }
          ]
        },
        step6_summary: {
          mantra: '焦虑（心慌）配不确定（脑懵），天生一对密不可分（T）！',
          variations: '变式：若考 Quiz 1 原句 "Anxiety and uncertainty are always inextricably bound up with each other." → 也是 T！',
          pitfall: '别一看到 inextricably（密不可分地）词长不认识就心虚判错，记住 anxiety + uncertainty 绑一起就是对（T）！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：Culture shock only produces psychological symptoms like loneliness and never causes physical symptoms like insomnia.',
          answer: 'F',
          hint1_signal: '看到 only psychological ... never physical（绝对词排除身体症状）！',
          hint2_formula: 'PPT P6 Part C 明确写着症状分两类——身体（失眠/疲劳/皮疹/暴食）· 心理（孤独/迷失/退缩/恐惧接触）！',
          hint3_steps: [
            '1. 文化冲击既有心理症状也有明显的身体生理症状（如失眠 insomnia、疲劳 fatigue）。',
            '2. 题干用 only 和 never 否定了身体症状，填 F！'
          ]
        }
      }
    },
    {
      id: 'mock-tf-4',
      sectionId: 'sec-tf',
      unit: 'u5',
      role: 'mock',
      type: 'tf',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 5 PPT P36翻译不对等偷换概念陷阱',
      stem: '19. Lack of idiomatic equivalents refers to translation difficulties caused solely by changes in word order and syntactic structure.',
      answer: 'F',
      steps7: {
        step1_plain: '大白话读题：这句话说“习语/俚语不对等（Lack of idiomatic equivalents）指的仅仅是因为**词序和句法结构改变**引起的翻译困难”——对还是错？',
        step2_signals: [
          { word: 'Lack of idiomatic equivalents', meaning: '习语/俚语不对等（本该是“意义不是字面的”！）', category: '主语概念' },
          { word: 'word order and syntactic structure', meaning: '词序与句法结构改变意义（这明明是 PPT P36 第三行 Grammatical / Syntactic 的定义！）', category: '换头术铁证' }
        ],
        step3_formula: {
          name: '五大翻译不对等防调包公式',
          expression: 'Idiomatic = meaning is NOT literal（意义非字面）；Grammatical / Syntactic = word order alters meaning（词序改变意义）→ 混搭必判 F！',
          symbolExplain: [
            '【PPT P36 原表对照】：第二行 `lack of idiomatic equivalents = 意义不是字面的`；第三行 `lack of grammatical / syntactic equivalents = 词序改变意义`！'
          ],
          condition: '直接对应 Quiz 2 判断第15题同款高频调包陷阱！'
        },
        step4_walkthrough: [
          { action: '看主语 `Lack of idiomatic equivalents`（习语不对等）。', why: '预期后面应该讲成语俗语非字面意思。' },
          { action: '看句尾却出现了 `word order and syntactic structure`（词序和句法结构）。', why: '抓获老师换头术！词序句法属于 `grammatical / syntactic equivalents`！' },
          { action: '果断填 F！', why: '快准狠！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'F（错误）',
          breakdowns: [
            { label: '为什么错', detail: '词序和句法功能改变词义属于“语法句法不对等（lack of grammatical / syntactic equivalents）”；而习语不对等（idiomatic）指的是俗语成语的实际含义并非字面意思（如 Break a leg）。' }
          ]
        },
        step6_summary: {
          mantra: '看见 word order（词序）只认 grammatical/syntactic，配给 idiomatic 立刻打 F！',
          variations: '变式：若把句首 `idiomatic` 改成 `grammatical / syntactic` → 立马变成 T！',
          pitfall: 'Unit 5 判断题最爱在这5兄弟内部串门换衣服，记住“习非字、语看序、经看物、概看思”12字真言永不迷路！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：A pidgin is a formal standard language with complex grammar rules and an extensive native vocabulary.',
          answer: 'F',
          hint1_signal: '看到夸 pidgin 是 formal standard language + complex grammar + extensive vocabulary！',
          hint2_formula: '皮钦语（Pidgin）是临时混搭的简化接触语言，绝不是语法复杂词汇丰富的标准语（Quiz 2 判断#1原题）！',
          hint3_steps: [
            '1. Pidgin 语法简化、词汇有限，仅用于跨语群体基本沟通。',
            '2. 题干完全说反，填 F！'
          ]
        }
      }
    },
    {
      id: 'mock-tf-5',
      sectionId: 'sec-tf',
      unit: 'u6',
      role: 'mock',
      type: 'tf',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 6 PPT P8/P39多时制与副语言判断',
      stem: '20. People from polychronic cultures (such as Latin Americans and Arabs) usually have a more flexible perception of time and attach less importance to strict punctuality.',
      answer: 'T',
      steps7: {
        step1_plain: '大白话读题：来自多维度时间（polychronic）文化的人（如拉丁美洲人和阿拉伯人），通常对时间的看法更灵活，且不太看重死板的守时——对还是错？',
        step2_signals: [
          { word: 'polychronic cultures (Latin Americans and Arabs)', meaning: '多时制文化及代表群体（PPT P39 粗体原词！）', category: '主语核对' },
          { word: 'more flexible perception of time / less importance to punctuality', meaning: '时间观更灵活、不太注重守时（PPT P39 两句红黑字原文！）', category: '特征核对' }
        ],
        step3_formula: {
          name: '多时制（P-time）三要素核对公式',
          expression: 'Polychronic = [Many things at once] + [Indians / Arabs / Latin Americans / Mediterranean] + [Cyclical, more flexible, less attention to punctuality] → 全中 = T！',
          symbolExplain: [
            'PPT P39 原话：`do not pay much attention to punctuality` + `Typical examples include Indians, Arabs, Latin Americans...` + `more flexible perception of time`！三处全对！'
          ],
          condition: '适用于考察 PPT P38–39 单多时制细节的判断题。'
        },
        step4_walkthrough: [
          { action: '核对国家例子：Latin Americans 和 Arabs 确实在 PPT P39 多时制名单里。', why: '没有混入德国、瑞士等单时制国家。' },
          { action: '核对时间特征：`more flexible perception of time`（更灵活）和不太看重死板守时（`less importance to strict punctuality`）。', why: '与 PPT P39 红字及 Quiz 2 判断第9题完全一致。' },
          { action: '填 T！', why: '10分判断题圆满收官！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'T（正确）',
          breakdowns: [
            { label: '为什么对', detail: '100% 贴合 PPT P39 多维度时间取向（Polychronic time）的定义、守时态度与代表人群。' }
          ]
        },
        step6_summary: {
          mantra: '印阿拉美地中海，多时灵活慢节拍（Polychronic + flexible = T）！',
          variations: '变式：若把句首 `polychronic` 改成 `monochronic`（说德国美国对守时毫不在意），那就变成 F 了！',
          pitfall: '区分 punctuality（守时）：M-time 重守时，P-time `do not pay much attention to punctuality`（不太注重守时）！'
        },
        step7_miniQuiz: {
          type: 'tf',
          stem: '【同类小自测】判断对错（T/F）：In spoken language, the meaning of the same words can vary significantly if the speaker’s stress or intonation changes.',
          answer: 'T',
          hint1_signal: '看到 stress or intonation changes（副语言的重音或语调改变）→ 同一句话的意思会随之改变！',
          hint2_formula: 'Quiz 2 判断第11题原意：副语言重音和语调不同会改变口语词句的实际意义 = T！',
          hint3_steps: [
            '1. 同一句“你真行”，重音和阴阳怪气的语调不同，意思可以从夸奖变成讽刺。',
            '2. 对应 Unit 6 Part C 副语言核心要点，填 T！'
          ]
        }
      }
    },

    // ==================== 三、填空题 5 × 2 = 10分 ====================
    {
      id: 'mock-fill-1',
      sectionId: 'sec-fill',
      unit: 'u1',
      role: 'mock',
      type: 'fill',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 1 PPT P10/P49洋葱模型核心填空',
      stem: '21. Culture is compared to a multilayered __________ with four layers from outside to inside: symbols, heroes, rituals, and values.',
      answer: 'onion',
      acceptedAnswers: ['onion'],
      grammarClue: '不定冠词 `a` + 形容词 `multilayered` 后面缺一个单数可数名词比喻物：onion！',
      spellingTip: 'o-n-i-o-n（洋葱）',
      steps7: {
        step1_plain: '大白话读题：文化被比作一颗多层次的【什么东西】，从外到里包含符号、英雄、仪式和价值观四层？',
        step2_signals: [
          { word: 'multilayered / four layers: symbols, heroes, rituals, and values', meaning: '多层次 + 符英仪价四层（PPT P10 红紫字全文！）', category: '一秒锁词信号' }
        ],
        step3_formula: {
          name: '四层符英仪价 = Onion 锁定公式',
          expression: 'multilayered + symbols, heroes, rituals, values → onion',
          symbolExplain: [
            'PPT P10 第一句红字：`Culture is also compared to an onion, because both are multilayered.`'
          ],
          condition: 'Unit 1 必拿分填空题（PPT P46 点名 Unit 1 填空重点）。'
        },
        step4_walkthrough: [
          { action: '看到 `multilayered`（多层的）和冒号后的 `symbols, heroes, rituals, and values`。', why: '四层结构唯独属于洋葱模型（冰山只有水上水下两部分）。' },
          { action: '确认空前有 `a multilayered`，只填单数名词 `onion`。', why: '无需加 model，因为句意是“被比作一颗多层的洋葱”。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'onion',
          breakdowns: [
            { label: '常见错法：填 iceberg', detail: '冰山只有两部分（above & below water），有四层（symbols/heroes/rituals/values）的一定是 onion！' }
          ]
        },
        step6_summary: {
          mantra: '看到四层符英仪价，onion 稳稳填进框！',
          variations: '变式：也有可能挖掉四层里的最核心一层：`symbols, heroes, rituals, and ______` → 记得填复数 `values`！',
          pitfall: '若挖掉四层之一，注意另外三个词都带复数 s（symbols, heroes, rituals），你填的第四个词也必须带 s（values）！'
        },
        step7_miniQuiz: {
          type: 'fill',
          stem: '【同类小自测】填空：In the four layers of the onion model (symbols, heroes, rituals, and __________), the deepest core layer is the hardest to change.',
          answer: 'values',
          acceptedAnswers: ['values'],
          hint1_signal: '清点洋葱四层 S-H-R-V，前三个都齐了，缺最深核心 V！',
          hint2_formula: '注意前面三个全是复数名词，并列第四个也必须填复数 values！',
          hint3_steps: [
            '1. PPT P10 四层原文：symbols, heroes, rituals, and values。',
            '2. 填 values！'
          ]
        }
      }
    },
    {
      id: 'mock-fill-2',
      sectionId: 'sec-fill',
      unit: 'u3',
      role: 'mock',
      type: 'fill',
      points: 2,
      sourceTag: '100分模拟卷 · 🔥Unit 3 PPT P26/P47不确定性规避核心填空',
      stem: '22. __________ __________ refers to the extent to which members of a culture feel threatened by ambiguous or unknown situations and rely on formal rules to reduce anxiety.',
      answer: 'Uncertainty avoidance',
      acceptedAnswers: ['uncertainty avoidance'],
      grammarClue: '句首两个横线提示是“两个单词组成的维度专有名词”，谓语是三单 `refers to` → Uncertainty avoidance！',
      spellingTip: 'Un-cer-tain-ty + a-void-ance（注意第二词结尾是 -ance！）',
      steps7: {
        step1_plain: '大白话读题：Hofstede 的哪个文化维度（两个英文词），指的是一个文化的成员对模糊未知情境感到受威胁、需要靠正式规则来降低焦虑的程度？',
        step2_signals: [
          { word: 'threatened by ambiguous or unknown situations', meaning: '害怕模糊或未知情境', category: '核心定义信号' },
          { word: 'rely on formal rules to reduce anxiety', meaning: '靠正式规则减少焦虑（PPT P26 & P47 双重题眼！）', category: '锁定词' }
        ],
        step3_formula: {
          name: 'Hofstede 四维度定义题眼秒填表',
          expression: 'personal goals/changing jobs → Individualism；ambiguous/unknown + rules/anxiety → Uncertainty avoidance；unequal power/hierarchy → Power distance；competition/live to work → Masculinity',
          symbolExplain: [
            '看到 `ambiguous / unknown / uncertainty` + `formal rules / anxiety`，闭眼默写 **Uncertainty avoidance**！'
          ],
          condition: 'PPT P47-48 官方填空题 #4 同源核心考点！'
        },
        step4_walkthrough: [
          { action: '抓题眼 `ambiguous or unknown situations`（模糊未知）和 `formal rules`（正式规则）。', why: '100% 锁定 Hofstede 第二维度“不确定性规避”。' },
          { action: '句首首字母大写，逐音节拼写：`Uncertainty avoidance`。', why: '特别检查 certainty 后面不漏 t-y，avoidance 结尾写 -ance。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'Uncertainty avoidance',
          breakdowns: [
            { label: '常见错法1：拼成 Uncertainly avoidance', detail: '第一个词是名词 Uncertainty（不确定性，结尾是 -ty），不是副词 -ly！' },
            { label: '常见错法2：拼成 Uncertainty avoidence', detail: 'avoid + ance = avoidance（是 a 不是 e）！' }
          ]
        },
        step6_summary: {
          mantra: '模糊未知靠规矩，Uncertainty（-ty）加 avoidance（-ance）两词拿满分！',
          variations: '变式：若题干换成 "accepting unequal distribution of power between superiors and subordinates"，则填 `Power distance`！',
          pitfall: '写完务必检查两个词尾：第一个词尾 `-ty`，第二个词尾 `-ance`！'
        },
        step7_miniQuiz: {
          type: 'fill',
          stem: '【同类小自测】填空：__________ __________ measures the extent to which less powerful members of organizations accept that power is distributed unequally.',
          answer: 'Power distance',
          acceptedAnswers: ['power distance'],
          hint1_signal: '看到 less powerful members ... accept that power is distributed unequally（PPT P5 导图原话：弱势成员对权力分配不均的接受程度）！',
          hint2_formula: 'unequal power = Power distance（权力距离）！',
          hint3_steps: [
            '1. 定义直接对应 Hofstede 第三维度 Power distance（PPT P5 & P28）。',
            '2. 填 Power distance！'
          ]
        }
      }
    },
    {
      id: 'mock-fill-3',
      sectionId: 'sec-fill',
      unit: 'u4',
      role: 'mock',
      type: 'fill',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 4 PPT P31/P50文化冲击核心填空',
      stem: '23. Entering an unfamiliar culture often triggers __________ __________, a traumatic experience marked by anxiety, confusion, and disorientation.',
      answer: 'culture shock',
      acceptedAnswers: ['culture shock', 'cultural shock'],
      grammarClue: '动词 `triggers` 后面接宾语名词短语（两个词）：`culture shock`（PPT P31 正文蓝框与 P50 红字标答均写作 `culture shock`）。',
      spellingTip: 'cul-ture + shock（s-h-o-c-k）',
      steps7: {
        step1_plain: '大白话读题：进入陌生的异国文化往往会引发【什么】（两个词），即一种伴随着焦虑、困惑与迷失方向的创伤性体验（traumatic experience）？',
        step2_signals: [
          { word: 'Entering an unfamiliar culture', meaning: '进入陌生新文化', category: '触发条件' },
          { word: 'traumatic experience / anxiety, confusion', meaning: '创伤性体验 / 焦虑与困惑（PPT P31 紫字 + P49 填空#3 双重原词！）', category: '一剑封喉题眼' }
        ],
        step3_formula: {
          name: '创伤性焦虑体验 = Culture shock 秒填公式',
          expression: 'traumatic experience + anxiety/confusion + entering a new/different culture → culture shock',
          symbolExplain: [
            '【traumatic experience】：PPT P31 专门用紫色加粗标出的灵魂题眼词，看到它 100% 填 `culture shock`！'
          ],
          condition: 'Unit 4 必背填空核心词。'
        },
        step4_walkthrough: [
          { action: '抓紫字级题眼 `traumatic experience`（创伤性体验）和 `anxiety, confusion`。', why: '区别于变好的过程（Intercultural adaptation），这里是痛苦冲击本身。' },
          { action: '按 PPT P31 正文及 P50 红字标答填入 `culture shock`。', why: '拼写简单准确，稳拿2分。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'culture shock',
          breakdowns: [
            { label: '常见错法：误填 intercultural adaptation', detail: '看同位语解释 `a traumatic experience`（一种创伤体验），适应不是创伤体验，文化冲击才是！' }
          ]
        },
        step6_summary: {
          mantra: '看见创伤（traumatic）和困惑（confusion），culture shock 秒填妥！',
          variations: '变式：如果挖掉 U 曲线第一阶段（initial excited & optimistic stage），记得填 `Honeymoon`！',
          pitfall: '写 `culture shock` 最标准（PPT P31 蓝框正文主语是 Culture shock，P50 红字答案也是 culture shock）！'
        },
        step7_miniQuiz: {
          type: 'fill',
          stem: '【同类小自测】填空：The final stage of the U-curve pattern, in which an individual functions comfortably in both the native and host cultures, is the __________ period.',
          answer: 'biculturalism',
          acceptedAnswers: ['biculturalism'],
          hint1_signal: '看到 final stage of the U-curve + functions comfortably in BOTH cultures（两种文化都自如）！',
          hint2_formula: 'Bi-(双) + cultural(文化) + -ism = biculturalism（PPT P33 第4阶段）！',
          hint3_steps: [
            '1. PPT P33 第4阶段名称为：4. Biculturalism period。',
            '2. 空后已有 period，横线填 Biculturalism / biculturalism！'
          ]
        }
      }
    },
    {
      id: 'mock-fill-4',
      sectionId: 'sec-fill',
      unit: 'u5',
      role: 'mock',
      type: 'fill',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 5 PPT P34/P50自谦言语风格核心填空',
      stem: '24. In many Asian collectivistic societies, speakers prefer the __________ verbal style, humbling themselves through modest talk rather than boasting.',
      answer: 'self-effacement',
      acceptedAnswers: ['self-effacement', 'self effacement'],
      grammarClue: '定冠词 `the` 与 `verbal style` 之间填风格名称：`self-effacement`（PPT P50 #4 官方红字原词！）。',
      spellingTip: 'self-ef-face-ment（self + 连字符 + ef + face脸 + ment！把自己的“脸面锋芒face”抹掉藏起来，超好记！）',
      steps7: {
        step1_plain: '大白话读题：在许多亚洲集体主义社会里，说话人偏爱【什么】言语风格——通过谦虚的话来放低自己（humbling themselves through modest talk），而不是吹嘘炫耀？',
        step2_signals: [
          { word: 'humbling themselves through modest talk', meaning: '通过谦逊话语放低自己（PPT P49 #4 原词再现！）', category: '黄金题眼' },
          { word: 'rather than boasting', meaning: '而不是自夸（排除了 self-enhancement！）', category: '反向确认词' }
        ],
        step3_formula: {
          name: '“藏起脸面（face）”拼写神记忆公式',
          expression: 'humbling + modest talk → self-effacement（拆字记忆：self + ef + FACE + ment = 把自己的face锋芒藏起来 = 自谦！）',
          symbolExplain: [
            '很多小白背十遍 `self-effacement` 老忘中间怎么拼——现在看中间藏着一个你小学就会的单词 **face（脸）**！前面加 `ef`，后面加 `ment`：`self-ef-face-ment`！这辈子再也拼不错了！'
          ],
          condition: 'PPT P49–50 官方填空原题级词汇！'
        },
        step4_walkthrough: [
          { action: '看到 `humbling themselves through modest talk`，一秒锁定“自我贬低/自谦风格”。', why: '与自夸的 self-enhancement 相对。' },
          { action: '用“藏脸法”写出拼写：`self` + `-` + `ef` + `face` + `ment` → `self-effacement`！', why: '双 f 不漏，a-c-e 不错，稳稳拿下最难拼的一空！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'self-effacement',
          breakdowns: [
            { label: '常见错法1：填反成 self-enhancement', detail: '题干明确写了 `rather than boasting`（而不是吹嘘），吹嘘才是 enhancement，谦虚必须是 effacement！' },
            { label: '常见错法2：少写一个 f 拼成 self-efacement', detail: '记住 `ef` + `face` 拼在一起自然就是两个 f（efface）！' }
          ]
        },
        step6_summary: {
          mantra: '谦虚低调不炫耀，self-ef-FACE-ment（藏起锋芒脸）拼写妙！',
          variations: '变式：若题干反过来写 "boasting about accomplishments rather than humbling oneself"，则填 `self-enhancement`！',
          pitfall: '写完低头数一下 `effacement` 里有没有两个 `f` 和一个完整的 `face`！'
        },
        step7_miniQuiz: {
          type: 'fill',
          stem: '【同类小自测】填空：Polite, mild expressions (such as "passed away" instead of "died") used to replace offensive taboos are called __________.',
          answer: 'euphemisms',
          acceptedAnswers: ['euphemisms', 'euphemism'],
          hint1_signal: '看到 Polite, mild expressions used to replace offensive taboos（用来替换冒犯禁忌语的礼貌温和表达）！',
          hint2_formula: '冒犯禁用=taboos；礼貌替身=euphemisms（PPT P35 Euphemism 委婉语）！',
          hint3_steps: [
            '1. 用来委婉替代禁忌语的礼貌说法叫委婉语（euphemism）。',
            '2. 主语 expressions 是复数，填 euphemisms（eu-phem-isms）最严谨！'
          ]
        }
      }
    },
    {
      id: 'mock-fill-5',
      sectionId: 'sec-fill',
      unit: 'u8',
      role: 'mock',
      type: 'fill',
      points: 2,
      sourceTag: '100分模拟卷 · Unit 8 PPT P44红字原句核心填空（P46划定Unit 8填空）',
      stem: '25. In intercultural marketing, while standardization relies on cultural universals, the view of __________ is based on cultural variations across countries.',
      answer: 'localization',
      acceptedAnswers: ['localization', 'localisation'],
      grammarClue: '介词 `of` 后面缺核心策略抽象名词，且前半句 `while standardization...` 已经给出了完美对称提示词！',
      spellingTip: 'lo-cal-i-za-tion（local 本地的 + ization 化，把前半句 standardization 的 standard 换成 local 即可！）',
      steps7: {
        step1_plain: '大白话读题：在跨文化营销里，标准化依赖的是文化普遍性，而【什么策略】的观点则是建立在各国“文化差异性（cultural variations）”的基础之上？（出自 PPT P44 最底下整行红字原句！）',
        step2_signals: [
          { word: 'while standardization relies on cultural universals', meaning: '前半句给了死对头 standardization 做对称参照！', category: '句内对称提示' },
          { word: 'the view of ______ is based on cultural variations', meaning: 'PPT P44 红字原句：The view of localization is based on cultural variations.！', category: '红字原句挖空' }
        ],
        step3_formula: {
          name: '句内借尾巴拼写秒杀法',
          expression: '前半句有 standard-ization + 后半句有 cultural variations → 把 standard 换成 local + 照抄 -ization = localization！',
          symbolExplain: [
            '【借尾巴防拼错】：前半句题干已经印好了 `standardization`，它的后缀 `-ization` 就在卷面上摆着！你只需要写个小学单词 `local`（本地的），再把 `-ization` 抄过来拼成 `localization`，100% 绝对不会拼错！'
          ],
          condition: 'PPT P46 明确点名填空看 Unit 8，而 PPT P44 这句红字是全章最核心的一句话！'
        },
        step4_walkthrough: [
          { action: '读后半句 `is based on cultural variations`（基于文化差异性）。', why: '一眼认出 PPT P44 底部红字金句。' },
          { action: '写下 `local`，再借前半句 `standardization` 的词尾 `-ization`，合体为 `localization`！', why: '既对仗工整又零拼写失误！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'localization',
          breakdowns: [
            { label: '常见错法：只写了形容词 local', detail: '`the view of ______` 与前半句名词 `standardization` 对称，必须写名词 `localization`（本土化）！' }
          ]
        },
        step6_summary: {
          mantra: '看见 cultural variations 找本土，local 借来 -ization 拼成 localization！',
          variations: '变式：如果老师反过来留出 `localization`，把前半句挖空成 `while __________ relies on cultural universals` → 那就照样借尾巴填 `standardization`！',
          pitfall: '美式拼写 `-ization`（PPT P44 原词 `Localization`）和英式 `-isation` 均可，按 PPT 写 `localization` 最地道！'
        },
        step7_miniQuiz: {
          type: 'fill',
          stem: '【同类小自测】填空：In business communication, posture, facial expressions, and paralanguage are all forms of __________ communication.',
          answer: 'non-verbal',
          acceptedAnswers: ['non-verbal', 'nonverbal'],
          hint1_signal: '看到姿势、面部表情、副语言 + ______ communication（PPT P47-48 填空#2 同款）！',
          hint2_formula: '不用文字的沟通统称 non-verbal（或 nonverbal）communication！',
          hint3_steps: [
            '1. 姿势、表情和副语言均属于非言语沟通。',
            '2. 填 non-verbal（或 nonverbal）！'
          ]
        }
      }
    },

    // ==================== 四、匹配题 10 × 1 = 10分 ====================
    {
      id: 'mock-match-1',
      sectionId: 'sec-match',
      unit: 'u3',
      role: 'mock',
      type: 'match',
      points: 10,
      sourceTag: '100分模拟卷 · 🔥PPT P51指定核心范围（Unit 3 Part A/C + Unit 5 Part A）全真10分匹配题',
      stem: '26. Sort the following 10 communication features and cultural practices into the two boxes below (1 point per number, 10 points in total).',
      boxes: [
        { id: 'boxA', title: 'Box A: High-Context / Collectivistic / Feminine / Indirect-Modest Pattern' },
        { id: 'boxB', title: 'Box B: Low-Context / Individualistic / Masculine / Direct-Enhancing Pattern' }
      ],
      items: [
        { num: 1, text: 'Listener reads between the lines from silence and gestures', answer: 'boxA' },
        { num: 2, text: 'Explicit written rules and detailed verbal information', answer: 'boxB' },
        { num: 3, text: 'Relying more on mutual trust in brief contracts (*PPT P51 red-star rule)', answer: 'boxB' },
        { num: 4, text: 'Humbling oneself through modest talk (self-effacement)', answer: 'boxA' },
        { num: 5, text: 'Boasting about personal accomplishments (self-enhancement)', answer: 'boxB' },
        { num: 6, text: 'Living in order to work, competition, and material success', answer: 'boxB' },
        { num: 7, text: 'Working in order to live, caring for others, and work–life balance', answer: 'boxA' },
        { num: 8, text: 'Avoiding saying "no" directly to preserve group harmony and face', answer: 'boxA' },
        { num: 9, text: 'Frequently changing employers for personal career growth', answer: 'boxB' },
        { num: 10, text: 'Homogeneous background where interpersonal relationships carry deep meaning', answer: 'boxA' }
      ],
      steps7: {
        step1_plain: '大白话读题：这道10分模拟匹配题严格按复习 PPT 第51页划定的范围（Unit 3 Part A 高低语境、Unit 3 Part C 文化维度、Unit 5 Part A 言语风格，外加那条最关键的红星提示！）出齐了10个编号！把属于“高语境/集体/柔性/委婉自谦”的放进 A 框，属于“低语境/个人/刚性/直白自夸（含PPT红星题）”的放进 B 框！',
        step2_signals: [
          { word: 'Box A vs. Box B (5 vs. 5)', meaning: '柔和含蓄关系派(A) vs 直白规则竞争派(B)', category: '双框总纲' },
          { word: '(3) Relying more on mutual trust', meaning: '🚨PPT P51 专门红字加星号特例：* Low-context cultures rely more on mutual trust → 必须放进 Low-context 所在的 Box B！', category: '头号防坑信号' }
        ],
        step3_formula: {
          name: '两轮清场 + 红星特例锁定法',
          expression: 'Box A(含蓄集体柔性自谦) = 1(听者悟沉默), 4(自谦), 7(work to live平衡), 8(避说No保和谐), 10(同质重关系) ｜ Box B(低语境个人刚性自夸) = 2(明规详信), 3(PPT红星Low-context mutual trust!), 5(自夸成就), 6(live to work竞争), 9(跳槽求个人成长)',
          symbolExplain: [
            '【第(3)号唯一特例再次加固】：全卷最容易放错的就是第(3)号 `Relying more on mutual trust`！因为老师在 PPT P51 专门用红字写明 `* Low-context cultures rely more on mutual trust.`，所以它铁板钉钉属于 **Low-context（Box B）**！'
          ],
          condition: '考前做对这10个编号，PPT P51–53 的全部匹配考点你就彻底通关了！'
        },
        step4_walkthrough: [
          { action: '第一轮先锁 PPT P52 高低语境原词：(1)沉默手势听者悟、(8)避说No、(10)同质重关系 → Box A；(2)明确规则详细信息 → Box B。', why: '先稳拿4分。' },
          { action: '第二轮单独处理 PPT P51 红星词：(3) Relying more on mutual trust → 严格按老师红星结论放进 Low-context 所在的 Box B！', why: '避开直觉陷阱，抢下最关键1分。' },
          { action: '第三轮锁 Unit 5 言语风格与个人主义：(4)自谦 modest talk → Box A；(5)自夸 boasting、(9)跳槽求个人成长 → Box B。', why: '再拿3分。' },
          { action: '第四轮锁 PPT P30/P53 刚柔维度：(6) live in order to work + 竞争物质 → Box B；(7) work in order to live + 关爱平衡 → Box A。清点 5+5=10！', why: '10分满分稳稳落袋！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'Box A: 1, 4, 7, 8, 10 ｜ Box B: 2, 3, 5, 6, 9',
          breakdowns: [
            { label: '如果错了第 (3) 号', detail: '立刻把 PPT P51 红字 `* Low-context cultures rely more on mutual trust.` 收藏进收藏夹考前再看一眼！' },
            { label: '如果错了第 (6)/(7) 号', detail: '再背口诀：落脚在 `to work` 是刚（Masculine → Box B）；落脚在 `to live` 是柔（Feminine → Box A）！' }
          ]
        },
        step6_summary: {
          mantra: '默契自谦顾生活（1,4,7,8,10）进A框；明规红星晒业绩、竞争跳槽（2,3,5,6,9）进B框！',
          variations: '变式：期末真题极可能从 PPT P52（高低语境10词）、PPT P53（刚柔文化10词）、Unit 4 Part C（文化冲击7形式）或 Unit 5 Part A（4种言语风格）里直接抽一组考10分，这四组本站题库已100%全覆盖！',
          pitfall: '写卷面答案时把数字写清楚（如 `1, 4, 7, 8, 10`），用逗号隔开，每填完一个编号在题干上打个小勾防漏填！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】根据本课复习 PPT 第51页红色星号特别提示，"* ______ cultures rely more on mutual trust" 横线处标准答案是：',
          options: [
            { key: 'A', text: 'Low-context' },
            { key: 'B', text: 'High-context' },
            { key: 'C', text: 'High uncertainty avoidance' },
            { key: 'D', text: 'Polychronic' }
          ],
          answer: 'A',
          hint1_signal: 'PPT P51 原版红星句 + Quiz 1 填空第1题黄底标答！',
          hint2_formula: '死记本课PPT第一依据：* Low-context cultures rely more on mutual trust！',
          hint3_steps: [
            '1. 复习 PPT P51 原文明确印着：* Low-context cultures rely more on mutual trust.',
            '2. 选 A. Low-context！'
          ]
        }
      }
    },

    // ==================== 五、理论题 2 × 5 = 10分 ====================
    {
      id: 'mock-theory-1',
      sectionId: 'sec-theory',
      unit: 'u3',
      role: 'mock',
      type: 'theory',
      points: 5,
      sourceTag: '100分模拟卷 · 🔥PPT P54 理论考纲母题精选 (1/2)：Hofstede四大文化维度',
      stem: '27. Theoretical Interpretation (Sub-topic 1, 5 points):\nBriefly explain the four cultural dimensions in Geert Hofstede’s cultural model with key contrasts.',
      rubricPoints: [
        { id: 'r1', label: '1. 点出学者与IBM调查背景 (1分)', keywords: 'Geert Hofstede / IBM / four cultural dimensions', text: '点出 Geert Hofstede 基于 IBM 跨国员工调查提出四大文化维度' },
        { id: 'r2', label: '2. Individualism vs. Collectivism (1分)', keywords: 'Individualism and collectivism / personal goals vs. group priority and loyalty', text: '个人主义（个人目标优先、群体忠诚弱）vs 集体主义（群体优先、以忠诚回报照顾）' },
        { id: 'r3', label: '3. Uncertainty Avoidance (1分)', keywords: 'Uncertainty avoidance / tolerance for ambiguity / formal rules', text: '不确定性规避：对未知模糊的容忍度（高UA焦虑高需正式规则，低UA包容好奇）' },
        { id: 'r4', label: '4. Power Distance (1分)', keywords: 'Power distance / unequal power / hierarchy vs. legitimate power', text: '权力距离：对权力分配不均的接受度（大权距接受等级，小权距强调权力合法性）' },
        { id: 'r5', label: '5. Masculinity vs. Femininity (1分)', keywords: 'Masculinity and femininity / competition, live to work vs. caring, work to live', text: '男性气质（竞争、成就、活着为工作）vs 女性气质（关怀、合作、工作为生活）' }
      ],
      sentenceTemplates: [
        'Based on his IBM research, Geert Hofstede proposed four cultural dimensions:',
        '(1) Individualism vs. Collectivism: prioritizing personal goals versus giving priority and loyalty to the group.',
        '(2) Uncertainty Avoidance: tolerance for ambiguity—high-UA cultures rely on formal rules, while low-UA cultures welcome differences.',
        '(3) Power Distance: acceptance of unequal power—large-PD cultures accept hierarchy, whereas small-PD cultures require legitimate power.',
        '(4) Masculinity vs. Femininity: masculine cultures value competition and "living to work", while feminine cultures value caring, cooperation, and "working to live".'
      ],
      modelAnswerEn: 'Based on his survey of IBM employees across 40 countries and regions, Geert Hofstede identified four cultural dimensions:\n(1) Individualism and collectivism: Individualism prioritizes personal goals with weak group loyalty, whereas collectivism prioritizes the group in exchange for loyalty.\n(2) Uncertainty avoidance: The degree of tolerance for uncertainty and ambiguity. High-UA cultures feel higher anxiety and need formal rules, while low-UA cultures are curious about differences.\n(3) Power distance: Acceptance of unequal power distribution. Large power distance cultures accept hierarchy as natural, whereas small power distance cultures believe power should be used only when legitimate.\n(4) Masculinity and femininity: Masculine cultures emphasize achievement, competition, and "living in order to work", while feminine cultures value caring, relationships, and "working in order to live".',
      modelAnswerCn: '基于在IBM开展的40个国家和地区员工调查，霍夫斯泰德提出了四大文化维度：（1）个人主义与集体主义：个人目标优先 vs 群体利益优先与忠诚；（2）不确定性规避：对未知与模糊的容忍度（高规避需正式规则降焦虑，低规避更开放好奇）；（3）权力距离：对权力不平等的接受度（大权距接受等级差异，小权距要求权力合法合理）；（4）男性气质与女性气质：前者重成就竞争与“活着为了工作”，后者重关怀关系与“工作为了生活”。',
      steps7: {
        step1_plain: '大白话读题：模拟卷理论第1小题（5分），直击全书第一重点 Unit 3 的 Hofstede 四大文化维度！试试不看提示，自己能不能默写出 I-U-P-M 四个英文维度名并各配半句对比解释！',
        step2_signals: [
          { word: 'four cultural dimensions / Geert Hofstede', meaning: 'PPT P54 第4号必背母题', category: '考纲母题' }
        ],
        step3_formula: {
          name: 'I-U-P-M 1+4 踩点自检公式',
          expression: '1句IBM总起(1分) + (1)IDV/COL(1分) + (2)UA(1分) + (3)PD(1分) + (4)MAS/FEM(1分) = 5分！',
          symbolExplain: [
            '作答完毕后对照上方5个得分点复选框逐一打勾，漏了哪个词立刻强化记忆！'
          ],
          condition: 'PPT P54 官方考纲核心题。'
        },
        step4_walkthrough: [
          { action: '先默写 I - U - P - M 四个首字母搭骨架。', why: '保证4个维度一个不漏。' },
          { action: '每个维度后用 versus / while 写半句正反对比关键词（如 personal goals vs. group loyalty）。', why: '简明扼要踩满5分。' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: 'I-U-P-M 四维度完整标题+一句话对比（见标准答案）',
          breakdowns: [
            { label: '自检重点', detail: '检查 Uncertainty avoidance、Individualism、Collectivism、Masculinity、Femininity 五个核心大词有没有拼错字母！' }
          ]
        },
        step6_summary: {
          mantra: 'I-U-P-M 分四行，每行一句对比王，五分稳稳入口囊！',
          variations: '变式：若考场上另一道题出的是 High-context and low-context culture（PPT P54 #3），记得用 Hall + Context vs Words + Listener vs Speaker + Japan vs Germany 四句搞定！',
          pitfall: '分点编号 (1)(2)(3)(4) 永远是英文简答题最讨阅卷老师喜欢的排版！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】Which letter acronym helps you check that you haven\'t missed any of Hofstede’s 4 dimensions in the PPT?',
          options: [
            { key: 'A', text: 'I - U - P - M (Individualism/Collectivism, Uncertainty Avoidance, Power Distance, Masculinity/Femininity)' },
            { key: 'B', text: 'S - H - R - V' },
            { key: 'C', text: 'H - C - A - B' },
            { key: 'D', text: 'T - D - C - E' }
          ],
          answer: 'A',
          hint1_signal: '区分四大口诀：S-H-R-V是洋葱四层，H-C-A-B是U曲线四阶段，T-D-C-E是文化动态四原因！',
          hint2_formula: 'Hofstede四维度 = I-U-P-M！',
          hint3_steps: [
            '1. I-U-P-M 精准对应 Hofstede 四大维度；B 是洋葱模型，C 是U曲线，D 是文化变迁四因素。',
            '2. 选 A！四个口诀放在一起刚好把全书四大四字考点一次理清！'
          ]
        }
      }
    },
    {
      id: 'mock-theory-2',
      sectionId: 'sec-theory',
      unit: 'u4',
      role: 'mock',
      type: 'theory',
      points: 5,
      sourceTag: '100分模拟卷 · 🔥PPT P54 理论考纲母题精选 (2/2)：冰山洋葱 / U曲线 / 标准化本土化实战抽检',
      stem: '28. Theoretical Interpretation (Sub-topic 2, 5 points):\nCompare the advantages and disadvantages of Standardization and Localization in intercultural marketing, and state their respective theoretical bases.',
      rubricPoints: [
        { id: 'r1', label: '1. 各自理论基础 (1分)', keywords: 'Standardization: cultural universals vs. Localization: cultural variations', text: '写出理论根基：标准化基于文化普遍性（cultural universals），本土化基于文化差异性（cultural variations）' },
        { id: 'r2', label: '2. 标准化三大优点 (1.5分)', keywords: 'significant cost savings / ensuring consistency / dissemination of corporate and national cultures', text: '写出标准化3优点（PPT P43）：显著节约成本、确保一致性、传播企业及国家文化' },
        { id: 'r3', label: '3. 标准化缺点 (0.75分)', keywords: 'ignores local cultural differences / causes resistance', text: '写出标准化缺点：忽视当地文化差异与偏好，易引发排斥水土不服' },
        { id: 'r4', label: '4. 本土化优点与缺点 (1.75分)', keywords: 'meets local needs, reduces barriers vs. higher costs, harder to keep global consistency', text: '写出本土化优点（契合当地需求、减少文化冲突）与缺点（改造成本高、难维持全球品牌一致性）' }
      ],
      sentenceTemplates: [
        'Theoretically, standardization is based on cultural universals, whereas localization is based on cultural variations.',
        'Standardization brings significant cost savings, ensures global consistency, and promotes the dissemination of corporate and national cultures, but it risks ignoring local cultural habits and causing resistance.',
        'Localization effectively meets local cultural preferences and reduces cultural barriers, yet it incurs higher adaptation costs and makes global brand consistency harder to maintain.'
      ],
      modelAnswerEn: 'Theoretically, standardization is based on cultural universals (common human needs), while localization is based on cultural variations across dimensions.\n(1) Standardization:\n- Advantages: Significant cost savings, ensuring brand consistency, and dissemination of corporate cultures and even national cultures.\n- Disadvantages: Ignoring local cultural differences and taboos, which may trigger consumer resistance.\n(2) Localization:\n- Advantages: Meeting local cultural preferences, reducing cultural barriers, and boosting local market acceptance.\n- Disadvantages: Higher R&D and marketing costs, and difficulty maintaining unified global brand consistency.',
      modelAnswerCn: '理论上，标准化基于文化普遍性（人类普遍需求），而本土化基于各国文化差异性。\n（1）标准化：优点是显著节约成本、确保一致性、传播企业乃至国家文化；缺点是忽视当地文化差异与禁忌，易遭抵制。\n（2）本土化：优点是贴合当地文化偏好、减少文化障碍、提升当地认可度；缺点是研发营销成本更高，且难维持全球统一品牌形象。',
      steps7: {
        step1_plain: '大白话读题：模拟卷理论第2小题（5分），抽检 PPT 第54页压轴第6母题——标准化与本土化营销的理论基础及优缺点！用我们教过的“照镜子互推法”，3句话就能写满全部采分点！',
        step2_signals: [
          { word: 'advantages and disadvantages / Standardization and Localization', meaning: 'PPT P54 #6 原题考点', category: '考纲母题' },
          { word: 'theoretical bases', meaning: '理论基础（universals vs. variations）', category: '加分题眼' }
        ],
        step3_formula: {
          name: '“地基对偶 + 优劣镜像”三句满分法',
          expression: '地基(universals vs variations) + 标准化(3优: cost savings/consistency/dissemination; 1劣: ignore local differences) + 本土化(优: meet local needs; 劣: higher costs & less consistency)',
          symbolExplain: [
            '记住一边，镜像翻转即出另一边！'
          ],
          condition: 'Unit 8 理论与案例双栖王牌模板。'
        },
        step4_walkthrough: [
          { action: '先写第1句理论根基：`cultural universals` vs `cultural variations`。', why: '精准回应题干 `state their respective theoretical bases`。' },
          { action: '写 Standardization 的 3 优 + 1 劣。', why: '把 PPT P43 三个框亮出来。' },
          { action: '镜像反转写出 Localization 的优（贴合当地）+ 2 劣（成本高、难统一）。', why: '四象限齐全，满分5分！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: '理论根基 + 双方优缺点四象限对照（见标准答案）',
          breakdowns: [
            { label: '自检提醒', detail: '确认没有把 universals 和 variations 配反，且两边都写了缺点（disadvantages）！' }
          ]
        },
        step6_summary: {
          mantra: '普遍配标准（省钱一致传文化，缺点忽视差异）；差异配本土（贴心好卖减冲突，缺点费钱难统一）！',
          variations: '变式：考前把本站 Unit 1（冰山洋葱、文化特征）、Unit 3（高低语境、Hofstede四维）、Unit 4（文化冲击U曲线）、Unit 8（标准化本土化）这 **6道大纲理论母题** 过一遍，10分理论题稳如泰山！',
          pitfall: '写 `significant cost savings` 记得 savings 加 s 或写 saving costs！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】PPT 第54页公开的 6 道期末理论大纲题（Theoretical Interpretation）不包含下列哪一项？',
          options: [
            { key: 'A', text: 'Iceberg Model & Onion Model / Characteristics of culture' },
            { key: 'B', text: 'High-context & low-context culture / Hofstede’s cultural dimensions' },
            { key: 'C', text: 'Culture shock U-curve 4 stages / Standardization & Localization pros and cons' },
            { key: 'D', text: 'Unit 7 Cross-cultural merger accounting formulas' }
          ],
          answer: 'D',
          hint1_signal: 'Unit 7 根本不在期末考试范围内！',
          hint2_formula: 'PPT P54 六大母题正好就是 A(第1、2题) + B(第3、4题) + C(第5、6题)！',
          hint3_steps: [
            '1. A、B、C 完整拼出了 PPT P54 的全部6道期末理论考纲母题。',
            '2. Unit 7 不在复习范围内，选 D！'
          ]
        }
      }
    },

    // ==================== 六、案例分析题 2 × 15 = 30分 ====================
    {
      id: 'mock-case-1',
      sectionId: 'sec-case',
      unit: 'u3',
      role: 'mock',
      type: 'case',
      points: 15,
      sourceTag: '100分模拟卷 · 🔥案例大题一（15分 · Unit 3置顶核心：高低语境+Hofstede多维度+Unit 2顾问建议）',
      stem: '29. Case Study Part A (15 points):\nScenario:\nA Dutch software company acquired a South Korean game studio in Seoul. The Dutch director, Lars, immediately introduced a "zero-hierarchy innovation workshop" and emailed a brief agenda stating: "In tomorrow’s meeting, junior developers must openly critique the senior directors\' product roadmap, and we will vote on radical creative changes immediately without lengthy rulebooks." At the workshop, however, none of the junior Korean developers criticized their directors; instead, they remained silent, avoided eye contact, and softly said the current roadmap "might need further careful study." Lars grew impatient and declared, "Silence means you have no ideas, so we will launch the unproven risky version next week!" Soon after, several key Korean team leaders submitted resignations.\n\nQuestions:\n1. Using Hofstede’s cultural dimensions (Power Distance, Collectivism/Individualism, and Uncertainty Avoidance) AND Hall’s High-/Low-context theory, analyse why the workshop failed and triggered resignations. (9 points)\n2. As an intercultural business consultant, provide three concrete suggestions to help Lars rebuild trust and gather feedback effectively in Seoul. (6 points)',
      rubricPoints: [
        { id: 'c1', label: 'Q1-① Case Summary 案情概括 (1.5分)', keywords: 'Dutch director Lars / zero-hierarchy critique & risky launch / Korean team stayed silent and resigned', text: '概括荷兰总监Lars推行零等级公开批评与激进冒险上线，导致韩国初级员工沉默、委婉推托并引发骨干辞职' },
        { id: 'c2', label: 'Q1-② Power Distance & Individualism/Collectivism 分析 (3分)', keywords: 'Netherlands: small power distance, individualistic vs. South Korea: large power distance, collectivistic / respect hierarchy, save senior directors\' face', text: '用权力距离与个人/集体主义分析：荷兰属小权距+个人主义（鼓励跨级公开批评），韩国属大权距+集体主义（敬重年长上司权威、维护团队面子与和谐，当众批领导等于冒犯羞辱）' },
        { id: 'c3', label: 'Q1-③ Uncertainty Avoidance 分析 (2分)', keywords: 'High Uncertainty Avoidance in South Korea / lower tolerance for unproven risk / need formal rules & careful study', text: '用不确定性规避分析：韩国不确定性规避较高，对未经验证的激进风险（unproven risky version without rulebooks）焦虑感强、容忍度低' },
        { id: 'c4', label: 'Q1-④ Hall 高低语境分析 (2.5分)', keywords: 'Low-context (Lars took silence literally) vs. High-context (Korean silence & "further careful study" = polite disagreement/discomfort, read between the lines)', text: '用高低语境分析：Lars按低语境把沉默当没想法，而高语境下韩国团队的沉默、避眼神及“需进一步审慎研究”实为极度不适与委婉反对' },
        { id: 'c5', label: 'Q2 三步跨文化顾问建议 (6分)', keywords: 'Taking time to learn (hierarchy, face, high-context cues) / Seeking assistance (Korean senior directors, HR) / Incorporating & adapting (private 1-on-1 with seniors, anonymous junior idea channels, detailed risk-control plans)', text: '套Unit 2三技能给具体方案：①花时间学习韩国等级面子与高语境暗示；②向韩国资深总监与本地HR求助；③调整机制（先私下与资深总监沟通、用匿名或小组渠道收集新人创意、提供详实风控测试方案降低高UA焦虑）' }
      ],
      fillTemplateEn: '【小白考场满分填空骨架 · Case A (15分)】\n1. Reasons Analysis (9 pts):\n- Case Summary: Dutch director Lars forced junior Korean staff to critique senior directors publicly and pushed an unproven risky launch without rules, causing silence and resignations.\n- Power Distance & Collectivism: The Netherlands features small power distance and individualism (open debate across ranks). South Korea features large power distance and collectivism, where juniors respect hierarchy and protect seniors\' face. Publicly criticizing directors was taboo.\n- Uncertainty Avoidance: Lars rejected rulebooks and forced an "unproven risky version", clashing with higher uncertainty avoidance in Korea, where teams need structured risk checks.\n- High- vs. Low-Context: Low-context Lars misread silence as "no ideas", whereas in high-context Korea, silence and "need further careful study" were polite signals of strong discomfort and disagreement.\n\n2. Consultant Advice (6 pts):\n- First, taking the time to learn: Understand Korean large power distance, face-saving, high-context hints, and risk sensitivity.\n- Second, seeking assistance: Partner with Korean senior directors and local HR as cultural bridges.\n- Third, incorporating what is learned: Consult senior directors privately first, collect junior ideas via anonymous forms or peer groups, and establish clear testing rules before launching new versions.',
      modelAnswerEn: '1. Core Cultural Reasons for Workshop Failure (9 points):\n- Case Summary: Dutch director Lars demanded public critique of senior directors by juniors and forced a risky launch without rulebooks, leading to silence, misunderstanding, and resignations in the Korean studio.\n- Hofstede’s Dimensions: (a) Power Distance & Collectivism: The Netherlands is small power distance and individualistic, valuing flat debate. South Korea is large power distance and collectivistic, emphasizing hierarchy, group harmony, and saving senior leaders\' face—so juniors could never publicly embarrass their directors. (b) Uncertainty Avoidance: Forcing an "unproven risky version" without formal rulebooks triggered high anxiety in a higher-UA team that values thorough verification.\n- Hall’s High-/Low-Context Theory: Coming from a low-context culture, Lars took words and silence at face value. In high-context South Korea, silence, avoiding eye contact, and saying "might need further careful study" were coded messages of discomfort and polite refusal, which Lars failed to read between the lines.\n\n2. Three Concrete Consultant Suggestions (6 points):\n- First, taking the time to learn: Lars should study South Korean hierarchy, face-saving norms, and high-context indirect signals rather than imposing Dutch flat practices.\n- Second, seeking assistance: He should enlist local senior directors and HR managers as cultural facilitators to guide decision-making.\n- Third, incorporating what is learned: Replace public cross-rank criticism with private consultations with senior directors, anonymous or small-group brainstorming for junior staff, and well-documented pilot testing to reduce uncertainty.',
      modelAnswerCn: '1. 工作坊失败及离职潮原因分析（9分）：\n- 案情概括：荷兰总监Lars强推“零等级公开批上级”与无规则激进冒险上线，导致韩国初级员工沉默回避并引发骨干辞职。\n- 霍夫斯泰德维度：①权力距离与集体主义：荷兰属小权力距离与个人主义，崇尚跨级公开辩论；韩国属大权力距离与集体主义，重长幼尊卑、和谐与保全面子，下属绝不会当众让总监下不来台。②不确定性规避：无规则强推“未经验证高风险版本”触碰了较高不确定性规避团队对正式规则与稳妥验证的需求。\n- 霍尔高低语境理论：低语境的Lars误把沉默当“没主意”；高语境的韩国团队用沉默、避开眼神和“需进一步审慎研究”传达强烈不适与委婉反对，Lars未能读懂弦外之音。\n\n2. 三条跨文化顾问落地建议（6分）：\n- ① 花时间学习（Taking the time to learn）：深入理解韩国等级秩序、面子文化、高语境委婉信号与风险规避心理；\n- ② 寻求帮助（Seeking assistance）：借助当地资深总监与HR作为沟通桥梁；\n- ③ 内化运用与机制改良（Incorporating what is learned）：会前先私下征询资深总监意见，对初级员工改用匿名提案或同级小组头脑风暴，并制定清晰的测试规程降低不确定性焦虑。',
      steps7: {
        step1_plain: '大白话读题：模拟卷案例大题一（15分）！荷兰总监 Lars 收购韩国首尔游戏工作室，干了三件踩雷的事：①逼年轻员工当众批评老总监；②听不懂韩国人说的“可能还需审慎研究”和全场沉默；③不要规章手册强推高风险未测试版本，结果老骨干集体辞职！你看，是不是把我们在 Unit 3 练过的【权力距离+集体主义+不确定性规避+高低语境】和 Unit 2【三步顾问建议】一次性全考到了！',
        step2_signals: [
          { word: 'Dutch (Netherlands) vs. South Korean (Seoul)', meaning: '西欧（小权距/个人/低语境）vs 东亚（大权距/集体/高语境/较高UA）', category: '文化坐标' },
          { word: 'juniors openly critique senior directors', meaning: '下级当众批上级 → Power Distance + Collectivism 面子冲突！', category: '信号1' },
          { word: 'silent / "might need further careful study"', meaning: '沉默+委婉推托 → High-context 委婉拒绝被 Low-context 误读！', category: '信号2' },
          { word: 'without rulebooks / unproven risky version', meaning: '不要手册强上高风险版 → 撞上 Uncertainty Avoidance！', category: '信号3' }
        ],
        step3_formula: {
          name: 'Unit 3 全满贯“4段原因 + 3步建议”秒杀模板',
          expression: 'Case Summary → Hofstede(PD+COL保面子 + UA怕无规冒险) → Hall(高语境沉默与“再研究”=委婉反对) → Advice(Learn + Seek local HR/seniors + Private/Anonymous/Pilot rules)',
          symbolExplain: [
            '题干括弧里点名了几个理论词，你就分几个小点一一对应写，阅卷老师按点打勾，想扣1分都找不到理由！'
          ],
          condition: '30分案例题最核心的跨国管理沟通母题！'
        },
        step4_walkthrough: [
          { action: '先写 1 句 Case Summary 复述 Lars 强推跨级批评与冒险上线引发沉默辞职。', why: '立住官方标答第一块牌子。' },
          { action: '写 Hofstede 三点：用 Large PD + Collectivism 解释不敢当众批总监（save face），用 High UA 解释抵触无手册高风险上线。', why: '题干括弧里点名的3个维度一个不落！' },
          { action: '写 Hall 高低语境：点破 `"might need further careful study"` 和 `silence` 是韩国高语境的委婉反对，Lars 低语境读不懂空气。', why: '扣紧案例引号原话证据！' },
          { action: '套 Unit 2 三技能写建议：先学文化 → 找韩国老总监/HR帮忙 → 改成私下问老总、匿名收新人点子、补齐风控测试规范。', why: '完美闭环拿满15分！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: '对照上方5个采分点自评打分（包含Summary、PD/COL、UA、高低语境、三步落地建议）',
          breakdowns: [
            { label: '高分秘诀', detail: '凡是案例里带双引号的原话（如 `"zero-hierarchy"`、`"might need further careful study"`、`"unproven risky version"`），在你的答案里引用1~2处，立刻证明你紧密结合了案例材料！' }
          ]
        },
        step6_summary: {
          mantra: '跨级批领导找权距集体，无规冒风险找不确定规避，沉默说再议找高低语境，三招学求改稳拿十五分！',
          variations: '变式：无论考欧美收购中日韩、还是收购马来西亚/墨西哥，这套四段+三建议骨架100%通用！',
          pitfall: '审题看到 `AND Hall’s High-/Low-context theory`，千万别只写完 Hofstede 就收笔，补上高低语境那两句多拿2.5分！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】在本案中，韩国团队说方案 "might need further careful study"（可能需要进一步审慎研究），在高语境文化里实际表达的是：',
          options: [
            { key: 'A', text: '热切赞同下周立刻上线' },
            { key: 'B', text: '保全面子、避免正面冲撞的委婉反对与风险担忧' },
            { key: 'C', text: '低语境的直接对抗宣言' },
            { key: 'D', text: '说明韩国员工完全没有职业技能' }
          ],
          answer: 'B',
          hint1_signal: '高语境经典委婉话术（hints and euphemisms）！',
          hint2_formula: '高语境不说No，说“再研究研究/有点难” = 委婉反对与顾虑！',
          hint3_steps: [
            '1. 高语境文化通过含蓄措辞避免当面冲突并给上级留面子。',
            '2. 选 B！'
          ]
        }
      }
    },
    {
      id: 'mock-case-2',
      sectionId: 'sec-case',
      unit: 'u8',
      role: 'mock',
      type: 'case',
      points: 15,
      sourceTag: '100分模拟卷 · 🔥案例大题二（15分 · Unit 5言语+Unit 6时间/非言语+Unit 8跨国营销大综合）',
      stem: '30. Case Study Part B (15 points):\nScenario:\nAn American fitness-drink company decided to expand into Latin America and East Asia using pure Standardization to save costs: its global English slogan boasted "Beat Your Rivals—Be the #1 Lone Wolf!", and it scheduled rigid 30-minute back-to-back distributor negotiations. During a meeting with Latin American distributors, the U.S. negotiator, Kevin, grew annoyed when local partners chatted warmly about family while taking phone calls, arriving 15 minutes late. Later, when meeting a Chinese distributor, Ms. Zhou, Kevin boasted loudly about his personal sales records with a fast speech rate and pointed his finger across the desk, while Ms. Zhou modestly praised her whole team and softly hinted that the "Lone Wolf" slogan might feel "a bit unfamiliar to local families." Kevin ignored her hint, launched the unchanged ad, and sales flopped in both regions.\n\nQuestions:\n1. Analyse the communication friction using Unit 6 Chronemics (M-time vs. P-time) for Latin America and Unit 5 Verbal Styles (Direct/Indirect & Self-enhancement/Self-effacement) for Ms. Zhou. (7 points)\n2. Using Unit 8 (Standardization vs. Localization) and Unit 6 Nonverbal skills (Paralanguage & Body Language), advise Kevin on how to redesign the marketing strategy and improve his negotiation behavior. (8 points)',
      rubricPoints: [
        { id: 'c1', label: 'Q1-① 拉美时间观冲突 M-time vs. P-time (3.5分)', keywords: 'Kevin (US): Monochronic time / M-time (linear, one thing at a time, strict 30-min schedules, punctuality) vs. Latin American partners: Polychronic time / P-time (many things at once, flexible time, relationship/family-first)', text: '用时间学分析拉美摩擦：美国Kevin属单时制（M-time：一次一事、线性死卡30分钟排期与守时），拉美伙伴属典型多时制（P-time，PPT P39原例：同时处理多事、时间灵活、关系与家庭寒暄优先于死板钟点）' },
        { id: 'c2', label: 'Q1-② 中方言语风格冲突 Self-enhancement/effacement + Direct/Indirect (3.5分)', keywords: 'Kevin: self-enhancement (boasting personal records) & direct vs. Ms. Zhou: self-effacement (modestly praising team) & indirect ("a bit unfamiliar" = polite warning that slogan clashes with collectivistic values)', text: '用言语风格分析中方摩擦：Kevin自我提升直球吹个人战绩，周女士用自谦风格夸团队并用间接风格委婉暗示（"a bit unfamiliar"实为警告“独狼争第一”广告违背集体家庭价值观），Kevin未听懂弦外之音' },
        { id: 'c3', label: 'Q2-① Unit 8 从盲目标准化转向本土化营销 (4分)', keywords: 'Over-standardization ignored cultural variations / shift to Localization: adapt "Lone Wolf" individualistic/masculine slogan to collectivistic harmony, family health, and local language', text: '营销改进（Unit 8）：摒弃盲目一刀切的标准化，基于文化差异性（cultural variations）实施本土化（Localization）——将个人主义“独狼击败对手”口号改为契合东亚与拉美集体主义的“家庭共享、团队健康与合作”本土化主题' },
        { id: 'c4', label: 'Q2-② Unit 6 副语言与肢体语言及排期调整 (4分)', keywords: 'Paralanguage: lower volume, slow speech rate / Body Language: stop finger-pointing, use open posture, warm smile, respectful eye contact / allow flexible P-time buffer for relationship-building', text: '谈判非言语改进（Unit 6）：①副语言放低音量、放慢语速；②肢体语言停止用手指指人（stop pointing finger），改用开放友善姿势与微笑；③时间安排上预留弹性缓冲时间寒暄建关系' }
      ],
      fillTemplateEn: '【小白考场满分填空骨架 · Case B (15分)】\n1. Friction Analysis (7 pts):\n- Chronemics in Latin America (Unit 6): Kevin follows Monochronic time (M-time)—linear, strict 30-minute schedules, doing one thing at a time. Latin Americans follow Polychronic time (P-time)—flexible perception of time, handling multiple tasks/calls at once, and prioritizing warm interpersonal relationships over strict punctuality.\n- Verbal Styles with Ms. Zhou (Unit 5): Kevin used self-enhancement (boasting personal sales) and a direct style, whereas Ms. Zhou used self-effacement (praising her team modestly) and an indirect style—her phrase "a bit unfamiliar" was a polite warning that the slogan did not fit local culture, which Kevin missed.\n\n2. Marketing & Nonverbal Advice (8 pts):\n- Marketing Localization (Unit 8): Pure standardization failed because it ignored cultural variations. Kevin should adopt localization—replacing the individualistic/masculine "Lone Wolf / Beat Rivals" slogan with collectivistic themes of family sharing, friendship, and teamwork in local languages.\n- Nonverbal & Time Adjustments (Unit 6): (a) Paralanguage: Lower his loud volume and slow down his fast speech rate. (b) Body Language: Stop pointing his finger across the desk; adopt an open posture, polite gestures, and warm facial expressions. (c) Schedule flexible buffer time for relationship-building.',
      modelAnswerEn: '1. Communication Friction Analysis (7 points):\n- Chronemics with Latin American Partners (3.5 pts): Kevin from the U.S. follows Monochronic time (M-time)—viewing time as linear and fixed, doing one thing at a time, and insisting on strict 30-minute schedules. Latin Americans exemplify Polychronic time (P-time, PPT p.39)—having a flexible perception of time, handling calls and conversations simultaneously, and prioritizing relationship-building over strict punctuality.\n- Verbal Styles with Chinese Distributor Ms. Zhou (3.5 pts): Kevin used the self-enhancement style (boasting personal records), whereas Ms. Zhou used the self-effacement style (modestly crediting her team). Moreover, Ms. Zhou used the indirect style: hinting that the slogan felt "a bit unfamiliar to local families" was a face-saving warning of cultural mismatch, which direct-style Kevin ignored.\n\n2. Marketing Strategy & Nonverbal Recommendations (8 points):\n- Shift from Pure Standardization to Localization (4 pts): While standardization saves costs, it failed here by ignoring cultural variations (Hofstede’s individualism/masculinity vs. collectivism). The brand should localize its campaign—translating ads into local languages and adapting the "Lone Wolf / Beat Rivals" message to highlight collective harmony, family wellness, and shared joy.\n- Nonverbal & Scheduling Improvements (4 pts):\n  * Paralanguage: Lower his loud volume and slow his rapid speech rate to sound respectful rather than aggressive.\n  * Body Language: Avoid aggressive gestures like pointing fingers across the desk; use an open posture, gentle eye contact, and friendly facial expressions.\n  * Time Management: Leave flexible buffer time between meetings for small talk and relationship-building.',
      modelAnswerCn: '1. 跨文化沟通摩擦分析（7分）：\n- 拉美谈判中的时间观冲突（Unit 6，3.5分）：美国谈判代表Kevin遵循单维度时间（M-time：线性固定、一次只做一件事、死卡30分钟排期与守时）；拉美合作伙伴是典型的多维度时间代表（P-time，PPT P39：时间观灵活、同时处理电话与交谈、把家庭寒暄与人际关系置于严格守时之上）。\n- 中方洽谈中的言语风格冲突（Unit 5，3.5分）：Kevin采用自我提升风格吹嘘个人业绩，周女士则采用自我贬低/自谦风格归功团队；同时周女士采用间接风格，委婉提示广告“对本地家庭有些陌生”实为文化水土不服的预警，被直接风格的Kevin忽视。\n\n2. 营销本土化与非言语改进建议（8分）：\n- 营销策略转向本土化（Unit 8，4分）：纯标准化因忽视各国文化差异（cultural variations）而失败。应推进本土化（Localization），改用当地语言，并将个人主义/男性气质浓厚的“击败对手·做第一独狼”口号调整为契合拉美与东亚集体主义文化的“家庭健康、团队分享与合作”。\n- 非言语与排期改进（Unit 6，4分）：①副语言（Paralanguage）：降低大嗓门音量、放慢过快语速；②肢体语言（Body Language）：改掉隔桌用手指指人的冒犯手势，采用开放姿态与温和表情；③时间安排：在会议间预留弹性缓冲时间用于寒暄建立信任关系。',
      steps7: {
        step1_plain: '大白话读题：模拟卷压轴第30题（15分）！把 Unit 5（言语风格）、Unit 6（单多时制+副语言+肢体语言）和 Unit 8（标准化vs本土化营销）融为一炉！美国饮料公司为省钱搞全球统一标准化，拿一句超个人主义的“打败对手做第一独狼”口号去拉美和东亚卖；谈判代表 Kevin 在拉美嫌人家迟到15分钟聊家常接电话（P-time），在中国又大嗓门快语速用手指着桌面自吹个人战绩，还不听周女士委婉劝告，结果销量惨败！按题干点名的模块逐块拆解，15分就像做填空题一样好拿！',
        step2_signals: [
          { word: 'U.S. rigid 30-min schedules vs. Latin American 15 min late, family chat, phone calls', meaning: '美国单时制 vs 拉美多时制（PPT P38-39 双双点名原例！）', category: 'Q1信号A' },
          { word: 'boasted personal sales vs. modestly praised team & "a bit unfamiliar"', meaning: '自夸 vs 自谦 + 委婉暗示警报（Unit 5 双对言语风格！）', category: 'Q1信号B' },
          { word: 'pure Standardization / "Lone Wolf" flopped', meaning: '盲目标准化忽视文化差异 → 需改用 Localization 本土化！', category: 'Q2信号A' },
          { word: 'boasted loudly, fast speech rate, pointed finger', meaning: '大声+快语速(副语言病症) + 手指指人(肢体手势病症) → 照镜子反过来改！', category: 'Q2信号B' }
        ],
        step3_formula: {
          name: '多模块拼图式大案例“指哪打哪”公式',
          expression: 'Q1 = [M-time vs P-time 拉美分析] + [Self-enhancement/effacement & Indirect 暗语中方分析] ｜ Q2 = [Unit 8 弃盲目标准化改本土化口号] + [Unit 6 降音量慢语速 + 停指手指改开放姿态 + 留时间Buffer]',
          symbolExplain: [
            '越是综合大题越容易拿高分！因为每个小采分点只有3~4分，只要把对应的专业术语（Monochronic/Polychronic, Self-enhancement/Self-effacement, Indirect, Localization, Cultural variations, Paralanguage, Body language）像贴标签一样贴上去并扣住案例词，每贴中一个标签就进账3分！'
          ],
          condition: '考前刷透本卷 Case A + Case B 两道大题，覆盖全书全部案例出题套路！'
        },
        step4_walkthrough: [
          { action: '第1问前半段写拉美：点出 U.S. = `M-time`（linear, one thing at a time, rigid 30-min schedule），Latin America = `P-time`（flexible, many things at once, relationship-oriented）。', why: '稳拿前3.5分。' },
          { action: '第1问后半段写周女士：点出 `Self-enhancement` vs `Self-effacement`，并点破 `"a bit unfamiliar"` 是 `Indirect style` 的礼貌预警。', why: '稳拿后3.5分。' },
          { action: '第2问前半段写营销：指出盲目 `Standardization` 忽视了 `cultural variations`，应实施 `Localization`，把“独狼争第一”改成契合集体主义的“家庭分享与团队合作”。', why: '稳拿4分营销策略分。' },
          { action: '第2问后半段照镜子改非言语：`Paralanguage`（lower volume, slow speech rate）+ `Body Language`（stop pointing finger, open posture & warm smile）+ 留日程缓冲。', why: '再拿4分，30分大案例圆满通关！' }
        ],
        step5_whyWrong: {
          finalAnswerDisplay: '对照上方4大采分模块逐条核对自评（M/P-time + 言语双风格 + 营销本土化 + 副语言与手势改进）',
          breakdowns: [
            { label: '防漏提醒', detail: '案例中特意写了 `pointed his finger across the desk`（隔桌用手指指人，这在许多文化中是非常无礼的肢体手势 Gesture），建议里写上一句 `avoid pointing fingers` 老师一眼就知道你读题极细！' }
          ]
        },
        step6_summary: {
          mantra: '拉美聊家常是多时（P-time），周总夸团队是自谦（Self-effacement），独狼广告要改本土（Localization），降音慢速收起指头笑开颜！',
          variations: '变式：至此整套 100 分全真配比模拟卷全部完成！你可以反复重刷错题，直到模拟总分稳定在 90+ 分！',
          pitfall: '大案例一定要按问题序号 `1.`、`2.` 分段加小标题作答，卷面越清爽，老师给分越慷慨！'
        },
        step7_miniQuiz: {
          type: 'mcq',
          stem: '【同类小自测】在本案中，拉美经销商一边热情聊家庭近况一边接电话、晚到15分钟，这在 Edward T. Hall 的理论中属于典型的：',
          options: [
            { key: 'A', text: 'Monochronic time (M-time)' },
            { key: 'B', text: 'Polychronic time (P-time)' },
            { key: 'C', text: 'Fixed-feature space' },
            { key: 'D', text: 'Linguistic sociolect' }
          ],
          answer: 'B',
          hint1_signal: '看到拉美经销商 + 同时处理多件事 + 重人际关系弹性时间！',
          hint2_formula: 'PPT P39：many things at once + flexible time + Latin Americans = Polychronic time (P-time)！',
          hint3_steps: [
            '1. 拉丁美洲是 PPT P39 点名的典型多时制（Polychronic time）文化代表。',
            '2. 选 B！'
          ]
        }
      }
    }
  ]
};
