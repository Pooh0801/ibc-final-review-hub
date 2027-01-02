// 七章按分值排序完整小白知识卡（每卡均含：大白话定义 + 英文信号词 + 课本/PPT例子 + 易混对比 + 即学10秒小检验）
// + AB卷防漏必刷 18 题（与样卷 16 题合计 34 道核心题，每题均支持原位点译与四步秒杀错项排雷批注）
// + 40分主观大题极简背诵模板

window.IBC_V2_UNITS = [
  // ==================== UNIT 3 (30分 · 置顶第一核心) ====================
  {
    id: 'u3',
    code: 'Unit 3',
    pts: 30,
    pinned: true,
    title: '文化模式（高低语境 + Hofstede 五大文化维度）',
    priorityTip: '🔥 全卷第一大分仓（30分，占近1/3）！匹配10分 + 简答5分 + 案例半壁江山全在 U3，每个维度和长期取向都已配齐大白话、例子与易混对比！',
    visual: 'u3_core',
    knowledgeCards: [
      {
        id: 'kc-u3-1',
        title: '1. 高语境 vs 低语境文化（Hall’s High- & Low-Context）',
        plainDef: '人类学家 Edward T. Hall 提出“语境（Context）”即围绕事件、与事件意义密不可分的背景信息。高语境文化“话留半句”，信息藏在人际关系、环境和默契里；低语境文化“直来直去”，信息几乎全靠明面字句传递。',
        signals: '• High-context: rely on context / unspoken / listener reads between the lines / hints & euphemisms / silence & gestures / avoid direct conflict / homogeneous(同质化)\n• Low-context: rely on explicit words / speaker makes message clear / "no" means "no" / explicit rules / detailed information / address conflict directly',
        examples: '• 高语境代表：中国、日本、韩国、巴西/拉美、阿拉伯（例如巴西 Carlos 说“尽力而为+需要不可预见的灵活性”，其实在委婉打预防针说死排期做不到）。\n• 低语境代表：德国、美国、瑞士、加拿大、北欧（例如德国 Hans 把话当字面承诺，出事直接发正式邮件抄送高层）。',
        contrast: '⚖️ 两大必防易混点：① 沟通责任谁担？高语境由【听话人 Listener】负责读弦外之音；低语境由【说话人 Speaker】负责把话讲清楚！② 本班PPT P51特例红星：遇到原句 `"contracts tend to be brief and rely more on mutual trust"`，按老师PPT红字标答填 `Low-context`！',
        cardCheck: {
          stem: '【即学小检验】高语境文化在拒绝别人或遇到冲突时通常怎么做？',
          options: [
            { key: 'A', text: 'Avoid saying "no" directly, use hints, and avoid direct conflict（委婉暗示避冲突）' },
            { key: 'B', text: 'Say "no" bluntly and escalate via formal public emails（直说No并公开升级）' }
          ],
          answer: 'A',
          explain: '高语境重面子与长期关系，避免直说No和正面冲突；B是低语境（如德国Hans）的做法！'
        }
      },
      {
        id: 'kc-u3-2',
        title: '2. 个体主义 vs 集体主义 & 权力距离（Hofstede 维度 1 & 3）',
        plainDef: 'Hofstede 受 IBM 委托调查40多国十余万员工得出文化维度：① 个体主义看重“我个人目标优先”，对单一公司忠诚弱；集体主义看重“团队/家族利益优先”，组织照顾你、你拿忠诚回报组织。② 权力距离看“弱势下属对权力不平等的接受程度”：大权距默认上下级尊卑分明；小权距认为领导和员工平等，权力只有合法合理时才能用。',
        signals: '• Individualism: personal goals take priority / weak loyalty / frequently changing jobs\n• Collectivism: group priority over individuals / owe loyalty to groups / harmony & face-saving\n• Large Power Distance: accept hierarchy & unequal power / superiors vs. subordinates are different\n• Small Power Distance: power used ONLY when legitimate / flat management / ask "why"',
        examples: '• 个体主义例子：美国员工为了“个人职业成长（personal career growth）”频繁跳槽换雇主（样卷填空第2题）。\n• 大/小权距例子：北欧瑞典经理 Anna（小权距）让马来西亚工厂员工（大权距+集体主义）开大会当众质疑她，结果全场沉默（因为大权距下当众反驳领导＝大不敬且伤面子）。',
        contrast: '⚖️ 易混对比：看到“跳槽求个人发展 vs 顾全团队合作氛围”找 **Individualism / Collectivism**；看到“上下级服从命令不敢顶撞领导 vs 扁平管理追问Why”找 **Power Distance**！',
        cardCheck: {
          stem: '【即学小检验】在小权力距离（small power distance）文化中，员工如何看待上级的权力？',
          options: [
            { key: 'A', text: 'Power should be used only when it is legitimate, and employees often ask why' },
            { key: 'B', text: 'Superiors are naturally superior and must never be questioned' }
          ],
          answer: 'A',
          explain: '小权力距离认为权力仅在合法合理（legitimate）时可用，不盲从命令常问 why！'
        }
      },
      {
        id: 'kc-u3-3',
        title: '3. 不确定性规避 & 男性化 vs 女性化（Hofstede 维度 2 & 4）',
        plainDef: '① 不确定性规避（Uncertainty Avoidance, UA）衡量“面对未知和模糊有多慌”：高UA极度讨厌不确定，焦虑感高，必须靠严密规矩和详细计划才有安全感；低UA不怕冒险，觉得不一样的东西挺新奇。② 男性化（Masculinity）崇尚“活着为了工作”、竞争、成就、赚钱且男女分工森严；女性化（Femininity）崇尚“工作为了生活”、关爱他人、合作谦逊与生活平衡。',
        signals: '• High UA: lower tolerance for ambiguity(容忍度更低！) / higher anxiety / formal rules / "What is different is dangerous"\n• Low UA: open to change / fewer rigid rules / "What is different is curious"\n• Masculinity: live in order to work / ego enhancement / achievement, competition, material success, distinctive roles\n• Femininity: work in order to live / relationship enhancement / caring, cooperation, work-life balance, modesty',
        examples: '• 高UA例子：日本（PPT排名最高）新员工背100页员工手册；德国 Hans 画极其详细的甘特图死卡节点；高UA市场广告绝不能写 `"maybe / perhaps"`，要给终身质保和权威认证。低UA代表：新加坡（PPT排名最低）、美国。\n• 女性化例子：主打“爸爸的育儿日记（A Father’s Parenting Diary）”温情顾家广告主攻高 Femininity 市场。',
        contrast: '⚖️ 两个头号防反点：① **High UA ＝ Lower tolerance**（规避度越高 ＝ 对模糊容忍度越低，反比关系！）；② 盯死尾词：`live in order to WORK`（落脚工作）＝ Masculine；`work in order to LIVE`（落脚生活）＝ Feminine！',
        cardCheck: {
          stem: '【即学小检验】判断正误：Members of high uncertainty avoidance cultures have a higher tolerance for ambiguity.',
          options: [
            { key: 'A', text: '错误 (F) —— 高不确定性规避对模糊的容忍度更低 (LOWER tolerance)！' },
            { key: 'B', text: '正确 (T) —— 高配高就是对的' }
          ],
          answer: 'A',
          explain: '反比防呆铁律：越想规避不确定性（High UA），说明越受不了模糊（Lower tolerance），必判 F！'
        }
      },
      {
        id: 'kc-u3-4',
        title: '4. 长期取向 vs 短期取向（Hofstede 第5维度 Long-Term vs. Short-Term Orientation）',
        plainDef: '【薄弱点彻底补透】这是 Hofstede 后来研究东亚儒家社会补充的第 5 个文化维度，衡量一个社会是**“着眼长远未来、肯吃苦耐劳攒钱谋后代发展（长期取向）”**，还是**“着眼过去与眼下、看重传统体面与立竿见影的短期回报（短期取向）”**。',
        signals: '• Long-Term Orientation (LTO): future-oriented(面向未来) / perseverance & persistence(毅力坚持) / thrift & saving(节俭储蓄) / long-term relationship investment\n• Short-Term Orientation (STO): past & present oriented(看重当下) / quick results(追求快速短期回报) / fixed traditions & immediate social obligations',
        examples: '• 高长期取向例子：中国、日本、韩国——家庭省吃俭用高储蓄供孩子读书；企业做生意愿意先亏损铺垫3年建立长久合作关系，不急于一锤子买卖赚快钱。\n• 短期取向例子：美国、英国——华尔街和企业高管高度看重“每个季度的短期财报利润（quarterly quick results）”，希望投资立刻见效。',
        contrast: '⚖️ 极易混对比：【Long-Term Orientation（Hofstede第5维）】讲的是“人生和商业战略看未来10年毅力节俭 vs 看眼前季度快钱”；而【Unit 6 单多时制 M-time / P-time（Hall）】讲的是“每天开会办事是一次做一件事死卡钟点，还是同时做多件事弹性灵活”！（样卷案例第2问括号里同时提了俩，因为案例讲开会迟到15分钟接电话和甘特图，选 M-time vs P-time 最直接好写！）',
        cardCheck: {
          stem: '【即学小检验】A culture that strongly values thrift (saving), perseverance toward future rewards, and long-term business relationships scores high on:',
          options: [
            { key: 'A', text: 'Long-Term Orientation（长期取向）' },
            { key: 'B', text: 'Short-Term Orientation（短期取向）' }
          ],
          answer: 'A',
          explain: '看到 thrift（节俭）、perseverance（毅力）和 future rewards（未来回报），直接锁死 Long-Term Orientation！'
        }
      }
    ]
  },

  // ==================== UNIT 2 (18分 · 第二高分) ====================
  {
    id: 'u2',
    code: 'Unit 2',
    pts: 18,
    pinned: false,
    title: '沟通与跨文化商务沟通（9要素 · 噪音 · 4种交际形式 · 4技能）',
    priorityTip: '🔥 第二高分章（18分）！沟通9要素的编解码与三类噪音、跨文化交际4种形式的“国家/种族/民族/同文化”边界，全是客观题必考设障点！',
    visual: 'comm_9',
    knowledgeCards: [
      {
        id: 'kc-u2-1',
        title: '1. 沟通的定义、9大要素与噪音分类（Components & Noise）',
        plainDef: 'Communication 源于拉丁词 `communicare`（意为分享 to share）。一次完整双向沟通像寄收快递，包含 **9 个要素**：发送者（Sender）把想法**编码（Encoding）**成消息（Message），通过渠道（Channel）传给接收者（Receiver）进行**解码（Decoding）**，接收者再回传**反馈（Feedback）**；全程处在特定**语境（Context）**中，并受**噪音（Noise）**干扰。',
        signals: '• 9要素数字题：How many components → 选 **9**\n• Encoding: sender chooses words/gestures to send（发信人打包）\n• Decoding: receiver interprets symbols into meaning（收信人拆包）\n• Context: time, place, setting or situation（时间地点背景情境）\n• Noise: physiological(生理饥饿疲劳听力) / external(外部吵闹网络设备) / psychological(心理偏见) / **semantic noise(语义噪音：双方对同一词或行话理解不同——跨文化头号噪音源！)**',
        examples: '• 语义噪音例子：美国经理说 `"quite good"` 意思是“还挺好”，英国客户听成“勉强凑合”；或工程师满嘴技术行话（jargon）导致客户误解——都叫 **Semantic noise（语义噪音）**！\n• 生理 vs 外部噪音例子：谈判代表重感冒头疼听不清算“生理噪音”；会议室投影仪坏了、窗外施工打桩算“外部噪音”。',
        contrast: '⚖️ 头号换头陷阱：判断题最爱写 `"Decoding refers to the sender choosing words to send..."` → 发信人选词必须叫 **Encoding**，写 Decoding 一秒判 **F**！',
        cardCheck: {
          stem: '【即学小检验】跨文化沟通中，因双方对同一个词或专业术语理解不同而造成的最大干扰源叫什么？',
          options: [
            { key: 'A', text: 'Semantic noise（语义噪音）' },
            { key: 'B', text: 'Physiological noise（生理噪音）' }
          ],
          answer: 'A',
          explain: '词义理解偏差造成的干扰叫语义噪音（Semantic noise）；身体生病疲劳才叫生理噪音！'
        }
      },
      {
        id: 'kc-u2-2',
        title: '2. 跨文化交际的 4 种形式（International / Interracial / Interethnic / Intracultural）',
        plainDef: '四个词长得像双胞胎，其实只看前缀（`Inter-` 跨不同 vs `Intra-` 同一个内部）加上词根（国家政府、人种肤色、民族族群、同文化）就能100%分清；且同一个大型场合（如广交会）可同时重叠多种形式。',
        signals: '• International: between nations & governments / formal diplomatic rituals（国家政府间正式外交仪式）\n• Interracial: different races / physical biology / skin color（不同人种肤色之间，关键词 race）\n• Interethnic: different ethnic groups / cultural heritage（同一国家内不同民族背景之间，关键词 ethnic）\n• Intracultural: same culture / similar cultural background（同一文化内部，关键词 same culture）',
        examples: '• International 例子：国庆阅兵外交使节团、两国政府正式外交照会、三军仪仗队迎宾。\n• Interracial 例子：美国白人经理与非裔黑人客户谈合作（同一国籍但不同种族肤色 → 本班PPT P48填空原题填 `Interracial communication`！）。\n• Interethnic 例子：中国汉族与维吾尔族同事交流、加拿大英裔与法裔居民交流。\n• Intracultural 例子：中国北方一家人过年一起包饺子；**来自同一国家同一文化背景的两家本土公司谈生意（别班PPT P10专门点名：这属于族内沟通 Intracultural，不是跨文化！）**。',
        contrast: '⚖️ 易混对比：① `race` 看天生肤色人种（黑/白/黄），`ethnic` 看民族文化传统，两者都可能发生在**同一个国家内部**！② `Inter-` 是跨出去，`Intra-` 是自家人关起门包饺子！',
        cardCheck: {
          stem: '【即学小检验】两家同样来自中国本土、共享同一文化背景的企业在深圳洽谈业务，属于哪种沟通形式？',
          options: [
            { key: 'A', text: 'Intracultural communication（文化内/族内沟通）' },
            { key: 'B', text: 'International communication（跨国际沟通）' }
          ],
          answer: 'A',
          explain: '同国同文化内部交流 ＝ Intracultural（别班PPT P10钦定必防易错点）！'
        }
      },
      {
        id: 'kc-u2-3',
        title: '3. 跨文化商务沟通定义与四大黄金技能（4 Skills）',
        plainDef: '跨文化商务沟通是指来自不同文化背景的人在商务合作中产生的交流（文化可分全球、国家、区域、组织、群体、个人、生理7个层次）。要想谈成生意，必须践行四大核心技能。',
        signals: '• 1. Taking the time to learn（花时间主动学习对方文化）\n• 2. Reflecting on one’s own biases（自省自身文化偏见）\n• 3. Seeking assistance（向当地资深员工/HR/文化导师求助）\n• 4. Incorporating what we’ve learned（把学到的文化知识内化运用到行动中）',
        examples: '• 正面应用：外派经理上任前先学当地礼仪、遇阻请教本地HR、把大会点名批评改成私下1对1沟通（既能答单选，又能直接当30分案例第3问顾问建议写！）。\n• 反面排除项：`"Focusing on personal interests only"`（只顾个人私利）、`"Winning at all costs"`（不择手段赢）、`"Language proficiency only"`（只靠语言好）。',
        contrast: '⚖️ 考场妙用：案例题最后一问让你给冲突双方提建议，想不出词时直接套 `Taking time to learn` + `Seeking local assistance` + `Adapting communication style`，百试百灵！',
        cardCheck: {
          stem: '【即学小检验】外派经理在跨国管理受挫时，主动向当地资深经理和本地HR请教沟通规矩，体现了哪项技能？',
          options: [
            { key: 'A', text: 'Seeking assistance（寻求帮助）' },
            { key: 'B', text: 'Ethnocentrism（民族优越感）' }
          ],
          answer: 'A',
          explain: '向当地懂行的人请教协助 ＝ Seeking assistance！'
        }
      }
    ]
  },

  // ==================== UNIT 5 (16分 · 第三高分) ====================
  {
    id: 'u5',
    code: 'Unit 5',
    pts: 16,
    pinned: false,
    title: '跨文化商务言语沟通（四风格 · 语言变体全家族 · 五大翻译不对等）',
    priorityTip: '🔥 第三高分章（16分）！已把“方言/社会方言/皮钦语/通用语/行话/禁忌委婉语”和“五大翻译不对等”逐一补齐大白话定义、信号词、真实考例与对比！',
    knowledgeCards: [
      {
        id: 'kc-u5-1',
        title: '1. 言语沟通四大风格（Direct/Indirect & Self-enhancement/Self-effacement）',
        plainDef: '不同文化说话有两组反差画风：① 按“真实意图藏不藏”分：**直接风格（Direct）**有啥说啥、把要求和拒绝全摆在字面上；**间接风格（Indirect）**怕伤和气，把真意藏在暗示和套话里。② 按“夸自己还是谦虚”分：**自我提升风格（Self-enhancement）**大方晒个人资历业绩（欧美视为自信专业）；**自谦/自我贬低风格（Self-effacement）**谦虚放低自己、把功劳推给团队（东亚视为有教养）。',
        signals: '• Direct: clear, explicit, unambiguous / reveal speaker’s intentions clearly\n• Indirect: implicit, hints, coded messages / hide intentions to save face & harmony\n• Self-enhancement: boasting about / promoting one’s accomplishments and abilities\n• Self-effacement: humbling oneself / modest talk / self-deprecation（自嘲自贬）',
        examples: '• 中德碰撞真实案例：开启动会时，德国总监 Thomas 大晒个人全球大奖（`Self-enhancement`），中国李经理谦虚说“我经验粗浅，全靠贵方指教”（`Self-effacement`）——结果德国人误以为李经理没能力，中国人误以为德国总监太狂妄！中期出大问题时，中方委婉说 `"we have some difficulties"`（`Indirect` 严重警报暗语），德国人（`Direct`）按字面以为只是小事而漏掉警报！',
        contrast: '⚖️ 文化底座绑定：低语境 + 个体主义（美/德）→ 养成 **Direct + Self-enhancement**；高语境 + 集体主义（中/日/韩）→ 养成 **Indirect + Self-effacement**！',
        cardCheck: {
          stem: '【即学小检验】面试或商务自我介绍时公开展示并强调个人过往业绩与能力，属于哪种言语风格？',
          options: [
            { key: 'A', text: 'Self-enhancement style（自我提升风格）' },
            { key: 'B', text: 'Self-effacement style（自我贬低/自谦风格）' }
          ],
          answer: 'A',
          explain: 'enhance＝提升拔高，晒个人成就能力属于 Self-enhancement；谦虚放低自己才是 Self-effacement！'
        }
      },
      {
        id: 'kc-u5-2',
        title: '2. 语言变体全家族：方言 / 社会方言 / 皮钦语 / 通用语 / 行话 / 禁忌与委婉语',
        plainDef: '【薄弱点逐词讲透】为什么同样说语言会有各种变体？教材分两大类共6组词：\n① 按“说话人背景”分：**地域方言（Dialect）**是某个地理区域特有的口音词句；**社会方言（Sociolect）**是特定社会阶层或职业群体特有的说话腔调。\n② 按“交流场合需求”分：**皮钦语（Pidgin）**是两个语言不通的群体为临时做生意，把两种语言“掺和混搭”造出的极简混合语（没复杂语法、词汇极少）；**通用语（Lingua franca）**是不同母语国家之间借用一门现成的成熟国际大语种当沟通桥梁；**行话（Jargon）**是某个专业圈子内部用的技术黑话；**禁忌语（Taboos）**是冒犯无礼禁止直说的词，而**委婉语（Euphemisms）**是为了礼貌用来替代禁忌语的温和好听说法。',
        signals: '• Dialect: geographical origin / regional variety（地理区域）\n• Sociolect: social class / occupational group / social condition（社会阶层或职业身份）\n• Pidgin: mixes or blends two languages / simplified / NOT a standard complex language（两语混搭简化语）\n• Lingua franca: international means of communication（国际通用沟通工具）\n• Jargon: technical terms of a specific profession（特定职业专业技术用语）\n• Taboos vs. Euphemisms: offensive & impolite, avoided vs. polite counterpart exchanged for politeness',
        examples: '• Dialect 例子：中国的粤语（Cantonese）、闽南语、四川话。\n• Sociolect 例子：英国贵族上流阶层口音 vs 蓝领工人阶层用语。\n• Pidgin 钦定考例：**`"Long time no see"`**（早期华人与外国商人把中文语序和英文单词混搭出的经典洋泾浜皮钦语！）。\n• Lingua franca 钦定考例：现代跨国贸易韩国人与巴西人共用的 **English（英语）**，以及历史上的 **Latin（拉丁语）、French（法语）**——⚠️小测真题坑：**Italian（意大利语）从未当过国际通用语！**\n• Jargon 例子：程序员说的“解耦/抓包”、医生说的“室颤”、外贸说的“FOB离岸价”（外行听不懂会产生语义噪音）。\n• Taboo & Euphemism 例子：直说某人“死了（died）”或“被开除了（fired）”是冒犯的 Taboo，礼貌换成“去世了（passed away）”、“职业过渡（career transition）”就是 Euphemism。',
        contrast: '⚖️ 三组最易混秒分：① **Dialect(看老家地图) vs Sociolect(看社会阶层身份) vs Jargon(看行业专业技术黑话)**；② **Pidgin(把两门语言掰碎混搭造出的简化临时语，语法简单！) vs Lingua franca(直接拿英语/法语/拉丁语这种现成标准大语种当国际桥梁)**；③ **Taboos(坏词要避开) vs Euphemisms(好词拿来替)**！',
        cardCheck: {
          stem: '【即学小检验】"Long time no see"（混合中英造出的简化交流语）和 "医生/程序员圈子内部专用的技术术语" 分别属于什么？',
          options: [
            { key: 'A', text: 'Pidgin（皮钦语）与 Jargon（行话）' },
            { key: 'B', text: 'Lingua franca（通用语）与 Dialect（地域方言）' }
          ],
          answer: 'A',
          explain: '两语混搭简化出的 "Long time no see" 是 Pidgin；特定行业内部的技术用语是 Jargon！'
        }
      },
      {
        id: 'kc-u5-3',
        title: '3. 跨文化翻译五大不对等（5 Translation Problems）',
        plainDef: '两种语言互译之所以会翻车，是因为存在 5 类“找不到完全对等物（Lack of ___ equivalents）”的难题：从单个词不存在、成语不能按字面翻、语序颠倒意思全变，到外国人根本没见过那个实物，再到两边抽象思维完全不同。',
        signals: '• 1. Lack of vocabulary equivalents: word does not exist in another language（另一种语言里根本没这个词）\n• 2. Lack of idiomatic equivalents: meaning is NOT literal（成语俗语实际意思不是字面意思）\n• 3. Lack of grammatical / syntactic equivalents: word order & syntax alter meaning（词序和语法结构改变词义）\n• 4. Lack of experiential equivalents: unique cultural objects/practices requiring life experience（独特文化实物或习俗，没亲身经历过就不懂）\n• 5. Lack of conceptual equivalents: abstract ideas & different ways of thinking（抽象概念与思维方式不同）',
        examples: '• Vocabulary 例子：因纽特语里有十几个精细区分不同形态“雪”的词，英语/汉语里没有一一对应的单字。\n• Idiomatic 钦定考例：英语祝人演出成功说 **`"Break a leg!"`**（绝不能按字面翻成“打断一条腿”！）；中文说“力大如牛”，英语习语却说 `"strong as a horse"`。\n• Grammatical/Syntactic 例子：英汉定语语序和主动被动句式颠倒导致修饰对象理解错位。\n• Experiential 钦定考例：中国北方的 **`“火炕（heated brick bed）”`**（小测真题！没在北方冬天睡过砖砌烧火大炕的外国人缺乏相关生活实物经验）。\n• Conceptual 例子：中美文化对“自由（freedom）”、“隐私（privacy）”或中医“阴阳/上火”这种摸不着的抽象哲学观念理解完全不同。',
        contrast: '⚖️ 判断题两大高频换头坑：① 把 `word order（词序）` 塞给 idiomatic → 必判 **F**（词序归 `grammatical/syntactic`！）；② 把 `abstract ideas（抽象概念）` 塞给 experiential → 必判 **F**（摸得着的实物“火炕”归 `experiential`，摸不着的抽象观念归 `conceptual`！）',
        cardCheck: {
          stem: '【即学小检验】把英语俗语 "Break a leg!" 按字面错译成“打断腿”，以及外国人理解不了摸不着的抽象哲学概念“上火/阴阳”，分别属于哪两类不对等？',
          options: [
            { key: 'A', text: 'Idiomatic（习语不对等）与 Conceptual（概念不对等）' },
            { key: 'B', text: 'Grammatical（语法不对等）与 Experiential（经验不对等）' }
          ],
          answer: 'A',
          explain: '习语非字面选 Idiomatic；摸不着的抽象概念思维选 Conceptual（摸得着的北方“火炕”才选 Experiential）！'
        }
      }
    ]
  },

  // ==================== UNIT 1 (11分) ====================
  {
    id: 'u1',
    code: 'Unit 1',
    pts: 11,
    pinned: false,
    title: '文化、两大模型、文化变迁四推力与文化身份构成',
    priorityTip: '稳拿 11 分基础章！已把“文化变迁四大原因具体例子”、“冰山vs洋葱易混层”以及“文化身份的定义、三维构成与形成三阶段”全部补透！',
    visual: 'iceberg_onion',
    knowledgeCards: [
      {
        id: 'kc-u1-1',
        title: '1. 文化的特征、习得 3 途径 & 动态变迁 4 大原因（Learned & Dynamic）',
        plainDef: '【薄弱点补透】UNESCO 将文化定义为代表一个社会独特精神、物质、智识与情感特征的行为模式综合系统；Hofstede 称之为“心灵的软件”。文化有5大基本特征（习得性 learned、动态性 dynamic、渗透性 pervasive、整体性 integrated、适应性 adaptive），其中考试最核心考前两个：\n① **习得性（Learned）**：人不是天生自带文化的（NOT born with），靠社会化及 **3 条途径**后天学来。\n② **动态性（Dynamic）**：文化绝非静止不变（NOT static），而是受 **4 大推力**驱动随时间不断演变。',
        signals: '• 3条学习途径：through **proverbs**(谚语) / **stories**(故事) / **art**(艺术)\n• 4大动态变迁原因（T-D-C-E）：\n  1) **Technological invention**（技术发明）\n  2) **Disasters**（灾难：含自然灾害/瘟疫 + 人为战争）\n  3) **Cultural contact**（文化接触：跨国办展/办赛/餐饮传入）\n  4) **Environmental factors**（环境因素：气候地理与人口城市化）',
        examples: '• 3条学习途径例子：① 谚语 `proverbs`：“言必信，行必果”（重守诺）、“酒香不怕巷子深”（重品质）、`"Cheats never prosper"`（重诚实）；② 故事 `stories`：“凿壁借光”（勤奋）、罗宾汉劫富济贫；③ 艺术 `art`：**参观故宫（Forbidden City）、欣赏馆藏名画《清明上河图》**（小测真题：去故宫学文化选 `art`！）。\n• 4大变迁原因PPT官方配对例子：① **技术发明**：电力（electricity）、无人驾驶汽车（driverless cars）、视频会议（virtual conferences）；② **灾难**：地震摧毁古城、欧洲黑死病大瘟疫（Black Death）、二战（WWII）与鸦片战争；③ **文化接触**：中国进博会（CIIE）、奥运会（Olympic Games）、披萨寿司烤鸭跨国流行；④ **环境因素**：全球气候变化（climate change）、**城市化与人口密度扩张使农耕生活变工业城市生活（urbanization）**。',
        contrast: '⚖️ 两个极易分错的例子：① **黑死病（Black Death 瘟疫）和战争（WWII）** 在教材里都归入 **Disasters（灾难）**；② **城市化（urbanization）** 在本班PPT P13官方答案里归入 **Environmental factors（环境与人口居住因素）**，别误选技术发明！',
        cardCheck: {
          stem: '【即学小检验】在 PPT 第13页官方归类中，“举办进博会/奥运会”和“城市化（urbanization）”分别属于文化动态变迁的哪个原因？',
          options: [
            { key: 'A', text: 'Cultural contact（文化接触）与 Environmental factors（环境因素）' },
            { key: 'B', text: 'Technological invention（技术发明）与 Disasters（灾难）' }
          ],
          answer: 'A',
          explain: '跨国展会奥运促交流＝Cultural contact；人口扩张城市化与气候变化＝Environmental factors！'
        }
      },
      {
        id: 'kc-u1-2',
        title: '2. 冰山模型（Iceberg） vs 洋葱模型（Onion）',
        plainDef: '两个经典比喻帮小白看清文化的表里层次：① **冰山模型（Hall）**分两截——露出水面的只是看得见的一小角，藏在水下的巨大底座虽然肉眼看不见，却是真正决定行为的核心力量。② **洋葱模型**分四层——从最外层表皮一层层剥到最里层圆心：**象征符号 → 英雄人物 → 礼仪仪式 → 核心价值观**（越往里越难改变）。',
        signals: '• Iceberg: above the water (visible, easy to observe) vs. below the water (invisible, hard to observe, more powerful)\n• Onion (outside → core): 1. **Symbols** → 2. **Heroes** → 3. **Rituals** → 4. **Values** ("The deeper, the harder it is to change")',
        examples: '• 冰山例子：水上＝服饰（clothing）、美食（cuisine）、建筑（architecture）；水下＝社会规范（norms）、价值观（values）、信仰与宗教（beliefs）。\n• 洋葱四层例子：1. **Symbols（符号）**＝奥运五环图案（Olympic Rings）、国旗、汉字、剪纸；2. **Heroes（英雄）**＝孔子、岳飞、袁隆平、林肯；3. **Rituals（仪式）**＝春节、端午节集体活动、茶道、婚礼；4. **Values（价值观核心）**＝仁义礼智信、公平正义。',
        contrast: '⚖️ 易混防坑：① 判断题最爱把冰山水上水下说反（记住能拍出照片的吃穿住全在水上，脑子里的规价信全在水下）；② 奥运五环虽然“代表五大洲团结”，但五环本身是个**图案标志**，选第1层 **Symbol**；端午节春节过节活动选第3层 **Ritual**！',
        cardCheck: {
          stem: '【即学小检验】在洋葱模型中，“奥运五环图案”和“最深处最难改变的核心层”分别是哪一层？',
          options: [
            { key: 'A', text: 'Symbols（符号层）与 Values（价值观层）' },
            { key: 'B', text: 'Heroes（英雄层）与 Rituals（仪式层）' }
          ],
          answer: 'A',
          explain: '五环标志在最外层 Symbols；最深最难改的圆心是 Values！'
        }
      },
      {
        id: 'kc-u1-3',
        title: '3. 文化身份的定义、三维性质构成与形成三阶段（Cultural Identity）',
        plainDef: '【薄弱点补透】① **定义与构成**：文化身份是指个人对特定文化或民族群体的**归属感（sense of belonging）**——即把该文化的传统、语言、审美、思维方式与价值规范**内化（internalize）**为自我概念的一部分。它由 **3大性质构成**：**核心性（central）**、**动态性（dynamic，随阅历成长改变）**、**多面性（multifaceted，一人同时兼具多重身份，如既是大学教授又是母亲、妻子、中国女性）**。\n② **形成三阶段**：不会一夜建成，而是经历 **未审视 → 探索 → 达成** 三步成长。',
        signals: '• 定义词：sense of belonging to a particular culture or ethnic group / internalize beliefs and values\n• 三大性质：central, dynamic, and multifaceted component of self-concept\n• 三阶段：\n  1) **Unexamined cultural identity**：taken for granted / no interest / `"I don\'t care"`\n  2) **Cultural identity search**：explore and question / confused / `"Who am I?"`\n  3) **Cultural identity achievement**：clear, confident acceptance / proud / switch cultural frameworks appropriately',
        examples: '• Unexamined 例子：从未接触异文化的少年说“我干嘛要了解祖先历史？我根本不关心”。\n• Search 例子：少数族裔青年困惑发问“我身边全是不同文化的人，我想弄清我们民族经历了什么、我到底是谁”。\n• Achievement 例子：样卷单选第2题李娜在中加文化间自信切换；电影《楚门的世界》觉醒走出假世界重构自我的 Truman；自豪说出 `"I am proud of who I am"` 的日裔青年。',
        contrast: '⚖️ 跨章双胞胎对比：问 **`stage of cultural identity`（文化身份阶段，Unit 1）** → 最高阶段叫 **`Cultural Identity Achievement`**；问 **`stage of U-curve adaptation`（跨文化适应阶段，Unit 4）** → 最高阶段叫 **`Biculturalism period`**！看清题干问哪个词，绝不选串！',
        cardCheck: {
          stem: '【即学小检验】文化身份作为自我概念的重要组成部分，具有哪三大性质特征？',
          options: [
            { key: 'A', text: 'Central, dynamic, and multifaceted（核心的、动态的、多面的）' },
            { key: 'B', text: 'Innate, static, and single-layered（天生的、静止的、单一的）' }
          ],
          answer: 'A',
          explain: '文化身份具有核心性（central）、动态性（dynamic）和多重身份多面性（multifaceted）！'
        }
      }
    ]
  },

  // ==================== UNIT 4 (11分) ====================
  {
    id: 'u4',
    code: 'Unit 4',
    pts: 11,
    pinned: false,
    title: '跨文化沟通障碍与适应（情绪2坎 · 态度4坎 · 文化冲击全套 · U/W曲线）',
    priorityTip: '占 11 分（样卷考了1道判断+1道5分简答）！态度四道坎的精细差别、文化冲击“定义+症状+7形式”和U曲线第3阶段恢复期全在这里！',
    visual: 'u_curve',
    knowledgeCards: [
      {
        id: 'kc-u4-1',
        title: '1. 情绪性障碍（2+1道坎）与态度性障碍（4道坎每年必考！）',
        plainDef: '跨文化接触心理上先遇两类障碍：① **情绪性障碍**：因为摸不准新环境怎么运作（**不确定性 Uncertainty**，认知层面），导致心里高度紧张没法专心交流（**焦虑 Anxiety**，情绪层面，两者总是紧密交织），外加误以为外国人和自己想得一样（**假设相似 Assuming similarity**）。② **态度性障碍（4道坎）**：从拿自家标准挑刺，到贴群体固定标签，再到无脑厌恶和极端种族歧视。',
        signals: '• **Ethnocentrism（民族优越感/中心主义）**：own culture is superior / negatively judging another culture **by the standards of one’s own culture**（拿自家标准负面评判别国文化）\n• **Stereotyping（刻板印象）**：**fixed, oversimplified** belief / **negative OR positive** judgments about individuals based on group membership（按群体贴简单化标签，可正可负！）\n• **Prejudice（偏见）**：**irrational dislike, suspicion, or hatred** / judging someone **before you even meet them**（未见先判的情感厌恶猜疑）\n• **Racism（种族主义）**：one **race** superior or inferior / discrimination & violence based on race / **most extreme and harmful**（按种族歧视煽动仇恨，最极端有害）',
        examples: '• Ethnocentrism 课堂经典例子：1997年一位丹麦母亲把婴儿车留在纽约餐厅门外让孩子呼吸新鲜空气（在丹麦是安全育儿常识），美国路人却用美国标准直接报警判她“遗弃儿童”——这就是拿本文化标准去负面评判他国文化！\n• Stereotyping 正面标签例子：还没认识某个人，就断定“德国人都严谨守时”或“亚洲人数学都好”——虽然是好话，但属于固定简化群体标签，依然是 **Stereotyping**！',
        contrast: '⚖️ 四词一句话快刀切：拿自家尺子评别人文化＝`Ethnocentrism`；推断某群人都是啥样(可好可坏)＝`Stereotyping`；没见面就情感上讨厌仇视＝`Prejudice`；按肤色种族搞歧视迫害(最极端)＝`Racism`！',
        cardCheck: {
          stem: '【即学小检验】认为“所有德国工程师天生都严谨守时”（正面群体简化标签）和“用自己文化的标准去负面评判别国习俗”分别属于：',
          options: [
            { key: 'A', text: 'Stereotyping（刻板印象）与 Ethnocentrism（民族优越感）' },
            { key: 'B', text: 'Racism（种族主义）与 Language shock（语言冲击）' }
          ],
          answer: 'A',
          explain: '正面或负面的固定简化群体标签都是 Stereotyping；拿本文化标准负面评判他文化是 Ethnocentrism！'
        }
      },
      {
        id: 'kc-u4-2',
        title: '2. 文化冲击（定义+症状+7形式）与跨文化适应 U/W 曲线',
        plainDef: '① **文化冲击（Culture Shock）**是进入陌生文化时的创伤性焦虑困惑体验，表现为**身体与心理两类症状**，以及 **7 种具体形式**（样卷判断#2和简答#2连考！）。\n② **跨文化适应（Intercultural Adaptation）**是提升自身适配水平（fitness）以满足新文化环境要求的**长期过程**，遵循 **U 曲线 4 阶段**；等回国后还会再经历一次“逆向文化冲击”，连成 **W 曲线**。',
        signals: '• Culture shock 定义：traumatic (or painful) experience / anxiety, uncertainty, and confusion\n• 两类症状：Physical (insomnia 失眠, fatigue 疲劳, overeating 暴食, rash 皮疹) + Psychological (loneliness 孤独, disorientation 迷失, withdrawal 退缩)\n• 7种形式：language shock(语言), role shock(角色地位落差), transition shock(环境转换), culture fatigue(天天强撑适应累瘫), education shock(留学课堂不适), adjustment stress(持续适应压力), culture distance(母国与东道国差距大)\n• U曲线4阶段：1. **Honeymoon**(初到新鲜兴奋乐观) → 2. **Crisis**(谷底挫败排斥) → 3. **Adjustment**(**第3阶段＝recovery stage 恢复正常运转！**) → 4. **Biculturalism**(双文化自如)\n• W-curve: return home → **reverse culture shock**（回国逆向文化冲击）',
        examples: '• U曲线例子：留学生刚到英国第1周看啥都新鲜拍照发朋友圈（`Honeymoon`）→ 第3个月听不懂俚语、吃不惯饭、失眠想家觉得人人盯着自己（`Crisis` 谷底）→ 半年后摸清课堂规则交到朋友恢复正常运转（`Adjustment` 恢复期）→ 第2年在中英文化里都如鱼得水（`Biculturalism`）→ 毕业回国反而一时不习惯国内快节奏（`W-curve` 返乡冲击）。',
        contrast: '⚖️ 填空双胞胎防填反：题干问 `"process of increasing our level of fitness..."`（变好的适应过程）填 **`Intercultural adaptation`**；问 `"traumatic experience / feeling of anxiety and confusion..."`（痛苦感受）填 **`culture shock`**！问第3阶段恢复期（recovery stage）必选/必填 **`Adjustment`**！',
        cardCheck: {
          stem: '【即学小检验】两班PPT共同标红的高频考点：U 曲线的第 3 阶段（被称为 recovery stage 恢复期）英文名叫什么？',
          options: [
            { key: 'A', text: 'Adjustment period（调整期）' },
            { key: 'B', text: 'Honeymoon period（蜜月期）' }
          ],
          answer: 'A',
          explain: '第1阶段兴奋是 Honeymoon，第2阶段谷底是 Crisis，第3阶段恢复爬坡（recovery stage）是 Adjustment！'
        }
      }
    ]
  },

  // ==================== UNIT 6 (8分 + 案例10分) ====================
  {
    id: 'u6',
    code: 'Unit 6',
    pts: 8,
    pinned: false,
    title: '跨文化商务非言语沟通（3特征7功能 · 单多时制 · 空间 · 副语言）',
    priorityTip: '卷面客观题 8 分 + 样卷案例第2问整整 10 分（单多时制）！重点抓牢非言语“矛盾/补充/调节/替换”功能、M-time vs P-time 国家名单，以及副语言和半固定空间排雷！',
    knowledgeCards: [
      {
        id: 'kc-u6-1',
        title: '1. 非言语沟通 3 大特征与 7 种功能（Functions of Nonverbal Communication）',
        plainDef: '美国研究指出谈话中约 **93%** 的情感态度意义来自非言语行为（不使用文字的沟通）。它有 **3大特征**：更多是**潜意识的（subconscious，所以误会更难澄清）**、**连续不断的（continuous，说话有停顿但表情姿态一直在发信号）**、兼有自然天性与文化习得。它对言语起到 **7 种功能**。',
        signals: '• 1. **Replacing（替换）**：use nonverbal instead of words（全程不开口，用动作代替说词）\n• 2. **Regulating（调节）**：manage the flow of conversation / take a turn（管理谁先说谁后说的对话轮次）\n• 3. **Conveying（传达）**：show emotions and attitudes（传递情绪态度）\n• 4. **Modifying（修饰/转换）**：change degree/tone of words（改变话语轻重程度）\n• 5. **Repeating（重复）**：say the exact same thing as words（嘴上说了，动作又比划一遍同义内容）\n• 6. **Complementing（补充）**：add consistent meaning to words（与话语互相配合、锦上添花增温）\n• 7. **Contradicting（矛盾）**：say the **opposite** of words（动作发出的信号与嘴上字面意思完全相反！）',
        examples: '• Contradicting 钦定高频考例：嘴上说 **`"I\'m fine"` 却双手发抖泪流满面**，或喊“我没生气”却砸桌子红脸 → 言行相反选 **Contradicting**！\n• Complementing 考例：微笑着对客户说 **`"Hi! How are you?"`** → 微笑配合问候增加善意，选 **Complementing**！\n• Regulating 考例：开会时**举手示意轮到自己发言（raising hand to take a turn）** → 选 **Regulating**！\n• Replacing 考例：不说话直接点头代表“同意” → 选 **Replacing**！',
        contrast: '⚖️ 易混对比：笑着说“你好”不是 Repeating（微笑没法逐字翻译“你好”），而是给话语增添一致善意的 **Complementing（补充）**；说“三个”同时伸3根手指才是 **Repeating（重复）**！',
        cardCheck: {
          stem: '【即学小检验】开会时“举手申请发言轮次”和“嘴说 I\'m fine 却发抖流泪”分别体现了非言语的哪种功能？',
          options: [
            { key: 'A', text: 'Regulating（调节对话流）与 Contradicting（言行自相矛盾）' },
            { key: 'B', text: 'Replacing（替换）与 Complementing（补充）' }
          ],
          answer: 'A',
          explain: '举手控话轮＝Regulating；嘴硬说没事却流泪（言行相反）＝Contradicting！'
        }
      },
      {
        id: 'kc-u6-2',
        title: '2. 时间学（单时制 vs 多时制）、空间学（3类4区）与副语言',
        plainDef: '时间学（Chronemics）和空间学（Proxemics）都属于非言语沟通（判断必判 T！）：\n① **单维度时间（Monochronic, M-time）**把时间看成一条固定直线，一次只做一件事，死守日程表；**多维度时间（Polychronic, P-time）**把时间看成灵活循环，同时处理多件事，人情关系高于时间表。\n② **空间学（Proxemics）**分 3 类空间（固定建筑、半固定可移动家具、个人空间）和美国人际互动 4 大距离区。\n③ **副语言（Paralanguage）**专指除词语外的一切**嗓音特征**。',
        signals: '• **M-time**: doing **only one thing at a time** / **linear, fixed, inescapable** / strict punctuality → 典型国家：**Germany(德国), the U.S.(美国), Switzerland(瑞士), Austria(奥地利)**\n• **P-time**: involved with **many things at once** / **cyclical, flexible** / relationships over schedules → 典型国家：**Latin Americans(拉美如巴西), Arabs(阿拉伯), Indians(印度), Mediterranean(地中海)**\n• **Proxemics 3类空间**：Fixed-feature(建筑墙壁不可动) / **Semifixed-feature(可移动办公桌椅家具!)** / Personal space；**4距离区(近→远)**：Intimate(亲密) → Personal(个人) → Social(社交商务) → Public(公共)\n• **Paralanguage 副语言**：**stress & intonation(重音语调), speech rate(语速), volume(音量), pitch(音高)**',
        examples: '• M-time vs P-time 例子：样卷案例里德国 Hans 提前10分钟进会、画死甘特图（M-time）；巴西 Carlos 因同时接听重要电话晚15分钟上线还乐呵呵打招呼（P-time）。\n• 副语言排雷例子：语速太快显得紧张不可靠、语速适中偏慢显自信沉稳；重音位置不同整句话意思全变。**手势、鞠躬、办公室家具布局都不是副语言，只有语速、音量、语调才是副语言！**',
        contrast: '⚖️ 两大判断/单选高频坑：① **办公室桌椅家具摆放**因为可以搬动重排，属于 **Semifixed-feature space（半固定空间）**，写成 Fixed 必判 **F**！② `Chronemics`＝时间，`Proxemics`＝空间，千万别张冠李戴！',
        cardCheck: {
          stem: '【即学小检验】“办公室里可以挪动的桌椅屏风布局”和“说话时的语速与音量”分别属于什么概念？',
          options: [
            { key: 'A', text: 'Semifixed-feature space（半固定空间）与 Paralanguage（副语言）' },
            { key: 'B', text: 'Fixed-feature space（固定空间）与 Body language（肢体语言）' }
          ],
          answer: 'A',
          explain: '能搬动的办公家具是半固定空间（Semifixed）；语速和音量是嗓音副语言（Paralanguage）！'
        }
      }
    ]
  },

  // ==================== UNIT 8 (6分) ====================
  {
    id: 'u8',
    code: 'Unit 8',
    pts: 6,
    pinned: false,
    title: '跨文化商务营销（四国营销例子 · 广告三坑 · 标准化 vs 本土化优缺点与案例）',
    priorityTip: '【薄弱点全补齐】虽然只占6分（或简答替补），但已把“日/意/韩/美四国营销例子”、“国际广告三坑例子”以及“标准化vs本土化的理论依据、优缺点与沃尔玛/索尼正反案例”全部讲透！',
    knowledgeCards: [
      {
        id: 'kc-u8-1',
        title: '1. 四国营销风格（日 / 意 / 韩 / 美）与国际广告三大坑',
        plainDef: '【薄弱点补透】全球约 85% 新产品跨国推广失败不是因为质量差，而是没读懂当地文化：\n① **四国鲜明营销画风**：日本靠“细腻情感与团队和谐”，意大利靠“艺术颜值设计与融入环境”，韩国靠“紧追潮流趋势”，美国靠“狼性个体竞争与直给卖点”。\n② **国际广告最易踩的 3 个坑**：**语言翻译坑**、**符号手势颜色坑**、**仪式与宗教禁忌坑**。',
        signals: '• **Japanese marketing**: **emotion and sensitivity** / fosters **cooperation** / discourages individual competition / promotes **social & team harmony**\n• **Italian marketing**: heavy emphasis on **appearance and design** / **style and functions** / **integration into the environment**\n• **Korean marketing**: **follow the social trend** / quickly meet customers’ practical needs\n• **American marketing**: **fierce individual competition** / speed, scale & direct selling points\n• **国际广告三问题**：1. Language problems  2. Symbols & signs (gestures/colors)  3. Rituals & religion',
        examples: '• **日本营销例子**：日本销售团队不搞内部恶性抢单，讲究团结合作，广告靠温情细腻的情感共鸣把顾客需求放第一位。\n• **意大利营销例子**：**意大利咖啡品牌 LAVAZZA**、意式跑车与家具——把产品外观设计（appearance & design）当核心卖点，讲究机器摆进厨房像艺术品一样与环境融为一体。\n• **韩国营销例子**：韩妆品牌紧跟热播韩剧流行色，火速更新门店装潢和包装。\n• **美国营销例子**：可口可乐与百事可乐公开硬刚对比广告，销售员PK个人销冠排行榜。\n• **国际广告三坑真实例子**：① 语言坑：汽车品牌名翻成当地语意外变成“跑不动”；② 符号坑：圆圈OK手势在巴西无礼，颜色吉凶相反；③ 宗教仪式坑：**伊斯兰文化严禁在商业广告中使用先知/真主之名或清真寺图片；部分文化不允许儿童出现在商业广告中**。',
        contrast: '⚖️ 一秒区分四国单选：看到 `emotion / sensitivity / harmony` 秒选 **Japanese**（绝不选个体竞争！）；看到 `appearance and design` 秒选 **Italian**；看到 `follow the trend` 选 **Korean**；看到 `individual fierce competition` 选 **American**！',
        cardCheck: {
          stem: '【即学小检验】意大利咖啡品牌 LAVAZZA 高度重视产品的“外观设计（appearance and design）”及其与生活环境的融合，体现了哪国营销风格？',
          options: [
            { key: 'A', text: 'Italian style of marketing（意大利式营销）' },
            { key: 'B', text: 'Japanese style of marketing（日本式营销）' }
          ],
          answer: 'A',
          explain: '重外观设计（appearance & design）与环境融合＝意式营销；重情感敏感与团队合作和谐＝日式营销！'
        }
      },
      {
        id: 'kc-u8-2',
        title: '2. 标准化（Standardization） vs 本土化（Localization）：理论依据、优缺点与正反案例',
        plainDef: '【薄弱点补透】跨国营销两大核心路线：\n① **标准化（Standardization）**：全球所有国家卖同一款产品、用同一套广告。底气来自人类学家 Murdock 的**文化普遍性（Cultural universals）**——人类有基本生理相似性和普遍共同需求。\n② **本土化（Localization）**：到不同国家按当地价值观改产品、改广告口号（样卷单选#4！）。依据是 Hofstede 的**文化差异性（Cultural variations）**——各国在五大维度上差异显著。\n③ **最佳平衡口号**：**`"Thinking globally and acting locally"`（全球思考，本地行动）**。',
        signals: '• **Standardization** ← based on **Cultural universals** (modes of behavior common to all cultures, universal needs)\n  - **3大优点**：① `Significant cost savings`（规模效应大幅省成本）；② `Ensuring consistency`（保持全球品牌统一形象）；③ `Dissemination of corporate & national cultures`（传播企业与国家文化）。\n  - **2大缺点**：① `Ignores local cultural variations & taboos`（忽视当地文化差异禁忌）；② `Causes consumer resistance / market exit`（引发水土不服甚至退出市场）。\n• **Localization** ← based on **Cultural variations** (Hofstede’s cultural dimensions)\n  - **2大优点**：① `Meets local cultural values & needs`（契合当地价值观需求）；② `Reduces cultural barriers & wins market acceptance`（消除排斥打开销路）。\n  - **2大缺点**：① `Higher R&D, translation & review costs`（各国定制、翻译与审校投入大成本高）；② `Harder to maintain global brand consistency`（各国版本不一，难保持全球统一形象）。',
        examples: '• **标准化失败反例 —— 沃尔玛在德国（Walmart in Germany）**：沃尔玛收购德国本土超市后强行照搬美国标准化模式（逼高冷严谨的德国收银员对陌生顾客职业假笑、早会集体做美式喊口号操、忽视德国消费与工会传统），引发顾客员工双重不适，最终巨亏退出德国！（同理：巴黎迪士尼早期照搬美国禁售红酒巨亏）。\n• **本土化成功正例 —— 索尼在泰国（Sony in Thailand）**：索尼在泰国推广录音机时，起初直接播西方金发母亲形象广告无人问津；后来实施本土化，把广告主角换成**泰国本地母亲形象**，瞬间引发情感共鸣打开泰国市场！（同理：麦当劳在印度用素食/鸡肉汉堡替代牛肉）。',
        contrast: '⚖️ 优缺点“照镜子秒记法”：标准化的优点（省钱、一致）翻个面就是本土化的缺点（费钱、难一致）；本土化的优点（贴合当地文化）翻个面就是标准化的缺点（忽视当地差异）！背一边自动会两边！',
        cardCheck: {
          stem: '【即学小检验】“沃尔玛在德国强行照搬美国模式最终退出”与“索尼在泰国把广告西方母亲换成本地母亲打开市场”分别证明了什么？',
          options: [
            { key: 'A', text: '盲目标准化忽视文化差异的代价 vs 本土化契合当地文化的优势' },
            { key: 'B', text: '本土化一定会亏本 vs 标准化在任何国家都万能' }
          ],
          answer: 'A',
          explain: '沃尔玛德国案是盲目 Standardization 忽视差异的反例；索尼泰国案是 Localization 贴合当地的正例！'
        }
      }
    ]
  }
];

// ==================== 第二部分：AB卷防漏必刷 18 题（每题标签严格对齐所属单元，总题数 16 + 18 = 34 题！） ====================
window.IBC_AB_TWIN_QUESTIONS = [
  // ---------- Unit 3 (4题) ----------
  {
    id: 'ab-u3-1',
    group: 'ab',
    unit: 'u3',
    type: 'match',
    points: 10,
    tag: 'Unit 3 · 🔥AB卷头号匹配双胞胎 (10分｜本班PPT P52＝别班PPT P11)',
    stemSegments: [
      {
        en: 'According to the features of high-context and low-context cultures, fill in the two boxes with the serial numbers (1)–(10) of the following words and phrases (10 points).',
        cn: '根据高语境文化与低语境文化的特征，将下列10个词或短语的序号 (1)–(10) 填入对应的两个方框中（共10分）。'
      }
    ],
    boxes: [
      { id: 'high', title: 'High-context culture（高语境）' },
      { id: 'low', title: 'Low-context culture（低语境）' }
    ],
    items: [
      { num: 1, en: 'Japanese culture', cn: '日本文化（典型东亚高语境代表）', answer: 'high' },
      { num: 2, en: 'German culture', cn: '德国文化（典型西欧低语境代表）', answer: 'low' },
      { num: 3, en: 'words', cn: '字面语言文字（低语境主要靠字面传意）', answer: 'low' },
      { num: 4, en: 'gestures', cn: '手势动作（高语境高度依赖非言语线索）', answer: 'high' },
      { num: 5, en: 'homogeneous', cn: '同质化的（社会成员背景相似有默契，不用明说就懂）', answer: 'high' },
      { num: 6, en: 'silence', cn: '沉默（高语境中沉默蕴含丰富深意）', answer: 'high' },
      { num: 7, en: 'detailed information', cn: '详细精确的信息（低语境要求把细节全部讲明）', answer: 'low' },
      { num: 8, en: 'interpersonal relationships', cn: '长期人际关系网络（高语境靠关系维持默契）', answer: 'high' },
      { num: 9, en: 'explicit rules', cn: '明确写下的规则（低语境凡事立明文规矩）', answer: 'low' },
      { num: 10, en: 'environment', cn: '周围物理环境与场合（高语境信息藏在环境里）', answer: 'high' }
    ],
    annotation: {
      signals: [
        { word: 'high-context vs. low-context', mean: '靠语境默契关系(高) vs 靠文字明规细节(低)' },
        { word: 'homogeneous / explicit rules / environment', mean: '(5)同质化、(9)明文规则、(10)环境——三大胜负手词汇' }
      ],
      conceptAndFormula: '锁定【Unit 3 高低语境10词官方匹配】→ 秒杀公式：先挑出 4 个低语境铁磁【(2)German + (3)words + (7)detailed info + (9)explicit rules】，其余 6 个【1, 4, 5, 6, 8, 10】全部归入高语境！',
      whyWrong: [
        '✅ 标准答案：High-context 填 `1, 4, 5, 6, 8, 10`（6个）；Low-context 填 `2, 3, 7, 9`（4个）——本班PPT P52红字原版答案！',
        '❌ 头号大坑（强迫症硬凑5对5）：很多同学看左边6个右边4个心里发慌，硬把 `(5) homogeneous` 或 `(10) environment` 塞去右边——错！`homogeneous`（社会同质化高所以心有灵犀）和 `environment`（关注周围环境胜过字面言语）100%属于高语境！',
        '❌ 词汇认错 `explicit rules`：`explicit` 是“明明白白写出来的”（归 Low），它的反义词 `implicit`（隐含不说的）才归 High！'
      ],
      applySimilar: '同类题一眼套用：样卷考了 P53【刚柔文化 5:5】，另一套平行卷极大概率就考这道 P52【高低语境 6:4】！两道10分匹配题全掌握，考场闭眼拿满10分！'
    },
    quickCheck: {
      stem: '【同类10秒快测】在高低语境匹配中，"(5) homogeneous" 和 "(9) explicit rules" 分别归哪一边？',
      options: [
        { key: 'A', text: 'homogeneous → High-context；explicit rules → Low-context' },
        { key: 'B', text: 'homogeneous → Low-context；explicit rules → High-context' }
      ],
      answer: 'A',
      explain: '同质化有默契(homogeneous)归高语境；明文死规矩(explicit rules)归低语境！'
    }
  },
  {
    id: 'ab-u3-2',
    group: 'ab',
    unit: 'u3',
    type: 'fill',
    points: 2,
    tag: 'Unit 3 · 本班PPT P48官方填空原题 #4（补齐样卷印重空位）',
    stemSegments: [
      {
        en: '________ refers to the degree to which members of a culture feel uncomfortable with uncertainty and rely on rules and structures to reduce ambiguity.',
        cn: '________ 是指一个文化的成员对不确定性感到不舒服，并依赖规则和结构来减少模糊性的程度。'
      }
    ],
    answer: 'Uncertainty avoidance',
    acceptedAnswers: ['uncertainty avoidance'],
    annotation: {
      signals: [
        { word: 'uncomfortable with uncertainty', mean: '对不确定性感到不适焦虑' },
        { word: 'rely on rules ... to reduce ambiguity', mean: '靠正式规则来规避减少模糊' }
      ],
      conceptAndFormula: '锁定【Unit 3 Hofstede 不确定性规避】→ 秒杀公式：题干自带 `uncertainty` + `reduce ambiguity` ＝ 句首直接默写两词专有名词 `Uncertainty avoidance`！',
      whyWrong: [
        '✅ 标准答案 `Uncertainty avoidance`：本班复习PPT第48页第4题红字标准答案。',
        '❌ 拼写踩坑1 `Uncertainly avoidance`：第一个词是名词 `Uncertainty`（结尾是 `-ty`），不是副词 `-ly`！',
        '❌ 拼写踩坑2 `Uncertainty avoidence`：第二个词 `avoid + ance` 结尾是 `-ance`（是 `a` 不是 `e`）！',
        '❌ 概念混淆 `Power distance`：权力距离讲的是上下级等级不平等（unequal power），讲害怕未知靠规则的是 `Uncertainty avoidance`！'
      ],
      applySimilar: '同类题一眼套用：若题干问“弱势成员对权力分配不均的接受程度（accept unequal power distribution）”→ 填 `Power distance`！'
    },
    quickCheck: {
      stem: '【同类10秒快测】当科技公司进入高不确定性规避（High UA）市场时，广告宣传最应该避免（should avoid）什么？',
      options: [
        { key: 'A', text: 'Using vague words like "maybe" or "perhaps" in advertisements（用“也许/可能”等模糊词）' },
        { key: 'B', text: 'Offering lifetime warranty and authoritative certifications（提供终身质保与权威认证）' }
      ],
      answer: 'A',
      explain: '高UA消费者极度讨厌模糊（ambiguity），最忌讳广告写 maybe/perhaps（Quiz 1第11题原题）！'
    }
  },
  {
    id: 'ab-u3-3',
    group: 'ab',
    unit: 'u3',
    type: 'mcq',
    points: 2,
    tag: 'Unit 3 · Hofstede金句 + 刚柔取向 + 长期取向综合辨析',
    stemSegments: [
      {
        en: '"What is different is dangerous" reflects ____ cultures, while valuing thrift, perseverance, and future rewards reflects ____.',
        cn: '“凡是不同的就是危险的”反映了 ____ 文化；而看重节俭、毅力与长远未来回报则体现了 ____。'
      }
    ],
    options: [
      { key: 'A', en: 'high uncertainty avoidance; Long-Term Orientation', cn: '高不确定性规避；长期取向' },
      { key: 'B', en: 'low uncertainty avoidance; Short-Term Orientation', cn: '低不确定性规避；短期取向' },
      { key: 'C', en: 'small power distance; Masculinity', cn: '小权力距离；男性化文化' },
      { key: 'D', en: 'low-context; Individualism', cn: '低语境；个体主义' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: '"What is different is dangerous"', mean: '视差异未知为危险（高UA名言）' },
        { word: 'thrift, perseverance, and future rewards', mean: '节俭、毅力与面向未来回报（第5维长期取向核心词！）' }
      ],
      conceptAndFormula: '锁定【Unit 3 Hofstede 第2维 & 第5维】→ 秒杀公式：Dangerous ＝ High UA（Curious ＝ Low UA）；Thrift(节俭) + Perseverance(毅力) + Future(未来) ＝ Long-Term Orientation！',
      whyWrong: [
        '✅ A（对）：两班PPT重点金句二合一！怕未知选 `high uncertainty avoidance`，重节俭毅力与未来选 `Long-Term Orientation`。',
        '❌ B（错）：完全写反！低不确定性规避的名言是 `"What is different, is curious"`，短期取向看重当下快速结果（quick results）。',
        '❌ C / D（错）：小权力距离讲权力合法性（legitimate），男性化讲 `live in order to work`，均与两空题眼无关。'
      ],
      applySimilar: '同类题一眼套用：别班PPT第12页特别提醒另一单选易错点——看到 `"work in order to live"`（工作是为了生活+关系质量）必选 **Femininity（女性化）**，千万别选成 Masculinity！'
    },
    quickCheck: {
      stem: '【同类10秒快测】Which cultural dimension emphasizes "working in order to live" and quality of relationships rather than "living in order to work"?',
      options: [
        { key: 'A', text: 'Femininity（女性化文化）' },
        { key: 'B', text: 'Masculinity（男性化文化）' }
      ],
      answer: 'A',
      explain: '落脚在 to live（生活第一）＝ Femininity；落脚在 to work（工作第一）＝ Masculinity！'
    }
  },
  {
    id: 'ab-u3-4',
    group: 'ab',
    unit: 'u3',
    type: 'fill',
    points: 2,
    tag: 'Unit 3 · 🚨本班PPT P51红星特例填空（Quiz 1原题）',
    stemSegments: [
      {
        en: 'In __________ cultures, contracts tend to be brief and rely more on mutual trust.',
        cn: '在 __________ 文化中，商业合同往往较简短，且更依赖相互信任。（本班复习PPT第51页专门标红星的特殊口径原题！）'
      }
    ],
    answer: 'Low-context',
    acceptedAnswers: ['low-context', 'low context'],
    annotation: {
      signals: [
        { word: 'rely more on mutual trust', mean: '更依赖相互信任（本班PPT P51红字星号原句！）' }
      ],
      conceptAndFormula: '锁定【Unit 3 本班PPT P51红星特例】→ 秒杀铁律：只要考卷出现原句 `"rely more on mutual trust"`，无脑按本班PPT P51红字 `* Low-context cultures rely more on mutual trust.` 填 `Low-context`！',
      whyWrong: [
        '✅ 标准答案 `Low-context`：你们班 Quiz 1 填空第1题黄底官方标答 + 期末复习PPT第51页专门打红星提醒的原话答案。',
        '❌ 头号直觉陷阱 `High-context`：没看本班复习PPT第51页红星提示的人凭直觉全填了 High-context 而丢分！既然任课老师特意在PPT打红星亮了底牌，考场遇到这句原话务必按老师标答写 `Low-context`！'
      ],
      applySimilar: '同类题一眼套用：唯独看到 `"rely more on mutual trust"` 这句红星原话锁 `Low-context`；其余凡说“信息靠文字明说、明确规则”也是 `Low-context`，凡说“话留半句靠听者悟、靠沉默手势”锁 `High-context`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】判断对错（T/F）：In high-context cultures, most of the information is explicitly stated in written words.",
      "answer": "F",
      "explain": "靠明确文字明说（explicitly stated in words）是 Low-context（低语境）的特征，高语境信息藏在关系与背景里，判 F！"
    }
  },

  // ---------- Unit 2 (3题) ----------
  {
    id: 'ab-u2-1',
    group: 'ab',
    unit: 'u2',
    type: 'mcq',
    points: 2,
    tag: 'Unit 2 · 沟通九要素与语义噪音必考题',
    stemSegments: [
      {
        en: 'There are ____ components in the communication process, and misunderstanding caused by different interpretations of the same word or jargon is called ____.',
        cn: '沟通过程一共包含 ____ 个要素；因双方对同一个词或行话理解不同而引起的误解叫做 ____。'
      }
    ],
    options: [
      { key: 'A', en: '9; semantic noise', cn: '9个要素；语义噪音' },
      { key: 'B', en: '8; physiological noise', cn: '8个要素；生理噪音' },
      { key: 'C', en: '7; external noise', cn: '7个要素；外部噪音' },
      { key: 'D', en: '10; feedback', cn: '10个要素；反馈' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'components in the communication process', mean: '沟通要素总数（发编信渠收解反+语境噪音＝9！）' },
        { word: 'different interpretations of the same word or jargon', mean: '对同一词或专业行话词义理解不同' }
      ],
      conceptAndFormula: '锁定【Unit 2 沟通九要素 & 噪音分类】→ 秒杀公式：沟通要素总数必选 `9`（千万别把PPT流程图里同框的 Channel 和 Message 数成1个变成8！）；词义/行话不懂必选 `semantic noise（语义噪音）`！',
      whyWrong: [
        '✅ A. 9; semantic noise（对）：Quiz 1第3题考了要素数量 `9`；别班PPT第9页点名“双方对同一词理解不同＝语义噪音（跨文化最大噪音源）”。',
        '❌ B（错）：`8` 是漏数了同框要素的经典错数；`physiological noise` 指饥饿、疲劳、耳背等身体生理不适。',
        '❌ C（错）：`7` 是文化七层次或非言语七功能的数字；`external noise` 指马路施工、灯光网络等外部环境干扰。',
        '❌ D（错）：数字与概念均不符。'
      ],
      applySimilar: '同类题一眼套用：马路吵选 `external noise`；头疼发烧选 `physiological noise`；心怀偏见选 `psychological noise`；词义/术语理解不一致选 `semantic noise`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】开会时窗外修路电钻声太吵导致听不清对方讲话，属于哪类噪音？",
      "options": [
        {
          "key": "A",
          "text": "External / physical noise（外部物理噪音）"
        },
        {
          "key": "B",
          "text": "Semantic noise（语义噪音）"
        }
      ],
      "answer": "A",
      "explain": "马路施工、杂音属于外部物理噪音 External noise；听不懂行话或对同一词理解不同才是语义噪音 Semantic noise！"
    }
  },
  {
    id: 'ab-u2-2',
    group: 'ab',
    unit: 'u2',
    type: 'mcq',
    points: 2,
    tag: 'Unit 2 · 跨文化交际四种形式设障题（别班PPT P10＋本班PPT P48）',
    stemSegments: [
      {
        en: 'Business negotiation between two local firms sharing the same culture in one country is ____ communication, whereas exchanging messages between people of different races is ____ communication.',
        cn: '同一国家内共享同一种文化的两家本土企业谈生意属于 ____ 沟通；而不同人种（races）之间互发消息属于 ____ 沟通。'
      }
    ],
    options: [
      { key: 'A', en: 'intracultural; interracial', cn: '文化内（族内）沟通；跨种族沟通' },
      { key: 'B', en: 'international; interethnic', cn: '跨国际沟通；跨民族沟通' },
      { key: 'C', en: 'interethnic; intracultural', cn: '跨民族沟通；文化内沟通' },
      { key: 'D', en: 'interracial; international', cn: '跨种族沟通；跨国际沟通' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'sharing the same culture in one country', mean: '同一文化内部（前缀 Intra-！）' },
        { word: 'different races', mean: '不同种族/人种（词根 racial → Interracial！）' }
      ],
      conceptAndFormula: '锁定【Unit 2 四种沟通形式】→ 秒杀公式：same culture（同文化/包饺子/同国两本土公司）＝ `Intracultural`；different races ＝ `Interracial`；国家政府间正式外交仪式 ＝ `International`；同国不同民族族群 ＝ `Interethnic`！',
      whyWrong: [
        '✅ A（对）：完美命中别班PPT P10易错提示（同国同文化两公司做生意属族内沟通 `intracultural`）及本班PPT P48填空第5题（different races 填 `Interracial communication`，注意拼写是双 `r`：Inte-rr-acial！）。',
        '❌ B / D（错）：`international` 强调不同国家或政府间的跨国正式交流，不能用于同国两家企业。',
        '❌ C（错）：把两空顺序颠倒且混淆了民族（ethnic）与种族（race）。'
      ],
      applySimilar: '同类题一眼套用：若判断题问“广交会（Canton Fair）上的对话可同时被称为 international, interracial and interethnic communication”（Quiz 1判断#7）→ 同一场景可多重叠加，秒判 `T`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】填空（本班PPT P48第5题）：________ communication occurs when the sender and the receiver exchanging messages are from different races.",
      "answer": "Interracial",
      "acceptedAnswers": [
        "interracial"
      ],
      "explain": "看到 different races（不同种族）→ 秒填 Interracial（注意中间是两个 r：Inte-rr-acial）！"
    }
  },
  {
    id: 'ab-u2-3',
    group: 'ab',
    unit: 'u2',
    type: 'tf',
    points: 2,
    tag: 'Unit 2 · 编解码偷换概念经典判断（Quiz 1原题）',
    stemSegments: [
      {
        en: 'Decoding refers to the activity during which the sender must choose certain words or nonverbal methods to send an intended message.',
        cn: '解码（Decoding）是指发送者（sender）必须挑选特定词语或非言语方式把预期消息发出去的活动。'
      }
    ],
    answer: 'F',
    annotation: {
      signals: [
        { word: 'Decoding', mean: '句首主语写的是“解码”（收信人干的活）' },
        { word: 'the sender ... to send', mean: '后面描述的却是“发送者选词发送”（编码干的活！）' }
      ],
      conceptAndFormula: '锁定【Unit 2 Encoding vs. Decoding】→ 秒杀公式：Sender（发送者打包发出）＝ `Encoding`；Receiver（接收者拆包读懂）＝ `Decoding` → 交叉配对一秒判 F！',
      whyWrong: [
        '✅ 标准答案 F（该句错误）：老师把 `Encoding`（编码）的定义整个换头安到了 `Decoding`（解码）身上（Quiz 1判断第6题原题）。',
        '❌ 为什么小白容易误判 T：只看后半句“发送者选词发消息”觉得很通顺就打勾，忘了回头核对句首第一个词到底是 `Encoding` 还是 `Decoding`！'
      ],
      applySimilar: '同类题一眼套用：做所有定义类判断题，永远只干一件事——用手指同时按住【句首主语词】和【句中核心动作词】看配不配对！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】判断对错（T/F）：Encoding is an internal activity in which the receiver interprets the message.",
      "answer": "F",
      "explain": "接收者解读信息（receiver interprets）是解码 Decoding！发送者选词打包才是编码 Encoding，再次偷换概念，判 F！"
    }
  },

  // ---------- Unit 5 (3题) ----------
  {
    id: 'ab-u5-1',
    group: 'ab',
    unit: 'u5',
    type: 'mcq',
    points: 2,
    tag: 'Unit 5 · 皮钦语 / 通用语 / 行话 / 社会方言全辨析（Quiz 2高频）',
    stemSegments: [
      {
        en: 'A simplified contact language that mixes or blends two languages (e.g., "Long time no see") is a ____, whereas technical terms used only by insiders of a specific profession are called ____.',
        cn: '为方便交流而混合两种语言形成的简化接触语（如 "Long time no see"）叫做 ____；而仅在特定职业圈内部使用的专业技术用语叫做 ____。'
      }
    ],
    options: [
      { key: 'A', en: 'pidgin; jargon', cn: '皮钦语（洋泾浜语）；行话（专业术语）' },
      { key: 'B', en: 'lingua franca; dialect', cn: '国际通用语；地域方言' },
      { key: 'C', en: 'sociolect; euphemism', cn: '社会方言；委婉语' },
      { key: 'D', en: 'dialect; taboo', cn: '地域方言；禁忌语' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'mixes or blends two languages / "Long time no see"', mean: '混搭两门语言的简化语 ＝ Pidgin' },
        { word: 'technical terms ... of a specific profession', mean: '特定职业的技术用语 ＝ Jargon' }
      ],
      conceptAndFormula: '锁定【Unit 5 语言变体6兄弟】→ 一词一锁：混搭两语简化("Long time no see")＝`Pidgin`；职业技术黑话＝`Jargon`；地域口音(粤语)＝`Dialect`；社会阶层腔＝`Sociolect`；国际通用大语种(英/法/拉丁，无意大利语!)＝`Lingua franca`！',
      whyWrong: [
        '✅ A. pidgin; jargon（对）：完全命中两班PPT定义与 Quiz 2 第2、3题考例。',
        '❌ B（错）：`lingua franca`（通用语）是拿英语、法语、拉丁语这种现成成熟大语种做国际桥梁，不是混搭造新词；`dialect` 是按地理位置分的地域方言。',
        '❌ C（错）：`sociolect` 强调与“社会阶层（social class）”挂钩的群体语言变体；`euphemism` 是礼貌替代禁忌语的委婉语。',
        '❌ D（错）：地域方言与禁忌语均不符合题干描述。'
      ],
      applySimilar: '同类题一眼套用：① 判断题若说 `"A pidgin is a standard language with complex grammar and rich vocabulary"`（Quiz 2判断#1）→ 秒判 `F`（皮钦语语法极简词汇少）；② 单选问哪门语言**没当过**通用语（NOT a lingua franca）→ 秒选 `Italian`（意大利语）！'
    },
    quickCheck: {
      stem: '【同类10秒快测】Which of the following languages has NOT historically been used as an international lingua franca?',
      options: [
        { key: 'A', text: 'Italian（意大利语）' },
        { key: 'B', text: 'Latin, French, or English（拉丁语、法语或英语）' }
      ],
      answer: 'A',
      explain: 'Quiz 2原题：拉丁语、法语、英语都当过国际通用语，唯独 Italian（意大利语）没当过！'
    }
  },
  {
    id: 'ab-u5-2',
    group: 'ab',
    unit: 'u5',
    type: 'mcq',
    points: 2,
    tag: 'Unit 5 · 五大翻译不对等精准秒分（Quiz 2真题）',
    stemSegments: [
      {
        en: 'In cross-cultural translation, explaining the northern Chinese item "火炕" (heated brick bed) involves a lack of ____ equivalents, while translating "Break a leg!" involves a lack of ____ equivalents.',
        cn: '在跨文化翻译中，向外国人解释中国北方的“火炕”涉及缺乏 ____ 对等；而翻译英语俗语 "Break a leg!"（祝演出成功）涉及缺乏 ____ 对等。'
      }
    ],
    options: [
      { key: 'A', en: 'experiential; idiomatic', cn: '相应经验对等；习惯用语（习语）对等' },
      { key: 'B', en: 'conceptual; grammatical and syntactic', cn: '抽象概念对等；语法句法对等' },
      { key: 'C', en: 'idiomatic; vocabulary', cn: '习语对等；词汇对等' },
      { key: 'D', en: 'syntactic; experiential', cn: '句法对等；经验对等' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: '"火炕" (unique cultural object)', mean: '没亲身睡过体验过的独特文化实物 ＝ Experiential' },
        { word: '"Break a leg!" (non-literal idiom)', mean: '实际意思不是字面“打断腿”的习语 ＝ Idiomatic' }
      ],
      conceptAndFormula: '锁定【Unit 5 五个翻译问题】→ 15字秒杀诀：缺词选 `Vocabulary`、习语非字面选 `Idiomatic`、词序改变意思选 `Grammatical/Syntactic`、独特实物("火炕")选 `Experiential`、抽象思维观念选 `Conceptual`！',
      whyWrong: [
        '✅ A. experiential; idiomatic（对）：“火炕”需亲身生活经验（Quiz 2选择#5原题），`"Break a leg"` 属非字面习语。',
        '❌ B（错）：`conceptual` 指摸不着的抽象哲学思维概念（如“自由/阴阳”），不能和摸得着的砖砌“火炕”混为一谈；`grammatical/syntactic` 指词序（word order）改变词义。',
        '❌ C / D（错）：类型配对错位。'
      ],
      applySimilar: '同类题一眼套用：若填空题列出前四个不对等，让你补第5个 `and lack of ________ equivalents`（Quiz 2填空#3）→ 记得默写 `conceptual`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】填空（Quiz 2原题）：Five translation problems are lack of vocabulary, idiomatic, grammatical-syntactical, experiential, and ________ equivalents.",
      "answer": "conceptual",
      "acceptedAnswers": [
        "conceptual"
      ],
      "explain": "五大翻译不对等最后一个压轴词：抽象概念与思维不对等 → conceptual！"
    }
  },
  {
    id: 'ab-u5-3',
    group: 'ab',
    unit: 'u5',
    type: 'fill',
    points: 2,
    tag: 'Unit 5 · 本班PPT P48官方填空原题 #3（兼Quiz 2原题）',
    stemSegments: [
      {
        en: 'Expressions that should be avoided because they are offensive and impolite are called ________.',
        cn: '因为冒犯且不礼貌、从而应该避免使用的表达叫做 ________。'
      }
    ],
    answer: 'taboos',
    acceptedAnswers: ['taboos', 'taboo'],
    annotation: {
      signals: [
        { word: 'should be avoided', mean: '应该避免禁用' },
        { word: 'offensive and impolite', mean: '冒犯且无礼的' }
      ],
      conceptAndFormula: '锁定【Unit 5 禁忌语 vs 委婉语】→ 秒杀公式：offensive + should be avoided（冒犯该禁用）＝ 必填 `taboos`（1个b、2个o）！',
      whyWrong: [
        '✅ 标准答案 `taboos`：本班PPT P48第3题红字标答（主语 `Expressions ... are called` 是复数，填复数 `taboos` 最严谨，单数 `taboo` 亦兼容）。',
        '❌ 易混反填 `euphemisms`：委婉语（euphemisms）是为了礼貌拿来**替换使用**的好词，冒犯**禁止使用**的才是 `taboos`！',
        '❌ 拼写踩坑 `tabboos`：记住只有 1 个 `b`、2 个 `o`（`ta-boo-s`）！'
      ],
      applySimilar: '同类题一眼套用：若填空考 `"A language variety associated with a particular social class or occupational group is called a ________"`（Quiz 2填空#1）→ 填 `sociolect`（社会方言）！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】用 \"pass away\" 代替直白刺耳的 \"die\"（死亡），或者用 \"senior citizens\" 代替 \"old people\"，这种礼貌替代词叫什么？",
      "options": [
        {
          "key": "A",
          "text": "Euphemisms（委婉语）"
        },
        {
          "key": "B",
          "text": "Taboos（禁忌语）"
        }
      ],
      "answer": "A",
      "explain": "冒犯禁用的雷区词叫 taboos（禁忌语）；礼貌好听的替代词叫 euphemisms（委婉语）！"
    }
  },

  // ---------- Unit 1 (2题) ----------
  {
    id: 'ab-u1-1',
    group: 'ab',
    unit: 'u1',
    type: 'mcq',
    points: 2,
    tag: 'Unit 1 · 洋葱四层 & 学文化三途径高频题（Quiz 1＋别班PPT P7）',
    stemSegments: [
      {
        en: 'In the Onion Model, collective festival activities like the Spring Festival belong to ____, and visitors to the Forbidden City mainly learn culture through ____.',
        cn: '在文化洋葱模型中，像春节、端午这样的集体节庆活动属于 ____；而参观故宫的游客主要通过 ____ 学习文化。'
      }
    ],
    options: [
      { key: 'A', en: 'rituals; art', cn: '仪式层（第3层）；艺术途径' },
      { key: 'B', en: 'symbols; proverbs', cn: '象征符号层（第1层）；谚语途径' },
      { key: 'C', en: 'values; stories', cn: '价值观层（第4层）；故事途径' },
      { key: 'D', en: 'heroes; teachers', cn: '英雄层（第2层）；教师（非三大途径）' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'collective festival activities (Spring Festival)', mean: '社会集体节庆礼仪活动 ＝ Rituals' },
        { word: 'the Forbidden City', mean: '故宫建筑与馆藏名画《清明上河图》＝ Art' }
      ],
      conceptAndFormula: '锁定【Unit 1 洋葱四层 & 学文化三途径】→ 秒杀公式：图案旗帜(五环)选 `Symbols`、人物选 `Heroes`、节庆礼仪(春节/端午)选 `Rituals`、核心信仰选 `Values`；学文化三路：格言选 `proverbs`、典故选 `stories`、故宫名画选 `art`！',
      whyWrong: [
        '✅ A. rituals; art（对）：别班PPT P7专门标明“春节、端午等集体活动＝3 仪式 Rituals”；Quiz 1第2题钦定去故宫学文化选 `art`。',
        '❌ B（错）：`symbols` 是奥运五环、国旗等表层标志；`proverbs` 是“言必信行必果”等谚语。',
        '❌ C（错）：`values` 是最深层的仁义礼智信等价值观；`stories` 是“凿壁借光”等故事。',
        '❌ D（错）：`heroes` 是孔子岳飞等榜样人物；`teachers` 不在教材三大载体途径（proverbs, stories, art）之内。'
      ],
      applySimilar: '同类题一眼套用：若单选把主语换成 `The Olympic Rings`（奥运五环图案，Quiz 1第1题）→ 秒选 `symbol`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】在洋葱模型中，奥运五环（The Olympic Rings）和端午赛龙舟分别属于哪一层？",
      "options": [
        {
          "key": "A",
          "text": "Olympic Rings → Symbols（象征符号层）；赛龙舟节庆 → Rituals（仪式层）"
        },
        {
          "key": "B",
          "text": "Olympic Rings → Values（价值观层）；赛龙舟节庆 → Heroes（英雄层）"
        }
      ],
      "answer": "A",
      "explain": "看一眼就认得的图案标志归最外层 Symbols；集体节庆礼仪活动归第3层 Rituals！"
    }
  },
  {
    id: 'ab-u1-2',
    group: 'ab',
    unit: 'u1',
    type: 'fill',
    points: 2,
    tag: 'Unit 1 · 本班PPT P50官方填空原题 #1',
    stemSegments: [
      {
        en: 'The ______ model compares culture to an onion with visible and invisible layers.',
        cn: '______ 模型将文化比作一颗具有可见外层与不可见内层的洋葱。'
      }
    ],
    answer: 'onion',
    acceptedAnswers: ['onion'],
    annotation: {
      signals: [
        { word: 'compares culture to an onion / layers', mean: '题干后半句直接自剧透了答案词 onion（多层洋葱）！' }
      ],
      conceptAndFormula: '锁定【Unit 1 两大文化模型填空】→ 秒杀公式：看到 multilayered / four layers / onion ＝ 填 `onion`；看到 above and below the water ＝ 填 `iceberg`！',
      whyWrong: [
        '✅ 标准答案 `onion`：本班复习PPT第50页第1题官方红字标答，题干自带答案白送2分！',
        '❌ 粗心错填 `iceberg`：冰山只有水上水下两部分（two parts），一层包一层（layers）比作洋葱的只能填 `onion`！',
        '❌ 拼写踩坑 `union`：洋葱开头是 `o`（`o-n-i-o-n`），不是 `u`！'
      ],
      applySimilar: '同类题一眼套用：顺记文化动态变迁4大原因（T-D-C-E）归类——视频会议/无人车归 `Technological invention`，黑死病/地震/二战归 `Disasters`，进博会/奥运会归 `Cultural contact`，气候变化/城市化(urbanization)归 `Environmental factors`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】远程视频会议（virtual conferences）和自动驾驶改变人们的工作出行习惯，属于文化动态变迁4大原因中的哪一个？",
      "options": [
        {
          "key": "A",
          "text": "Technological invention（技术发明）"
        },
        {
          "key": "B",
          "text": "Cultural contact（文化接触，如奥运会/进博会）"
        }
      ],
      "answer": "A",
      "explain": "视频会议、新交通通信工具属于技术发明 Technological invention；进博会、奥运会促进各国交流才属于 Cultural contact！"
    }
  },

  // ---------- Unit 4 (2题 · 标签严格锁定 Unit 4) ----------
  {
    id: 'ab-u4-1',
    group: 'ab',
    unit: 'u4',
    type: 'mcq',
    points: 2,
    tag: 'Unit 4 · 态度性沟通障碍四选一（两班PPT必考高频）',
    stemSegments: [
      {
        en: 'Which attitudinal barrier refers to negatively judging aspects of another culture by the standards of one’s own culture?',
        cn: '哪一种态度性障碍指的是“用自己文化的标准去负面评判另一种文化的某些方面”？'
      }
    ],
    options: [
      { key: 'A', en: 'Ethnocentrism', cn: '民族优越感/民族中心主义（拿本文化尺子负面衡量他文化）' },
      { key: 'B', en: 'Stereotyping', cn: '刻板印象（基于群体身份对个体作固定、过度简化的正/负判断）' },
      { key: 'C', en: 'Prejudice', cn: '偏见（先入为主、毫无根据的非理性厌恶、猜疑或仇恨）' },
      { key: 'D', en: 'Racism', cn: '种族主义（基于种族优劣的歧视与仇恨，四种里最极端有害）' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'negatively judging ... another culture', mean: '负面评价别国文化' },
        { word: 'by the standards of one’s own culture', mean: '用自己文化的标准当尺子（一剑封喉原句！）' }
      ],
      conceptAndFormula: '锁定【Unit 4 态度性障碍四道坎】→ 四题通杀公式：自家标准评他文化＝`Ethnocentrism`；固定简化群体标签(可正可负)＝`Stereotyping`；未见先判非理性厌恶＝`Prejudice`；种族歧视最极端＝`Racism`！',
      whyWrong: [
        '✅ A. Ethnocentrism（对）：Quiz 1第7题原题，与两班PPT定义一字不差（如美国人用本国标准把餐厅外晒太阳的丹麦婴儿判为遗弃）。',
        '❌ B. Stereotyping（错）：刻板印象题眼是 `fixed, oversimplified belief` 或 `negative or positive judgments based on group membership`（推断某群人都是啥样）。',
        '❌ C. Prejudice（错）：偏见题眼是 `irrational dislike, suspicion, or hatred` 或 `judging someone before you even meet them`（情感上的无脑厌恶）。',
        '❌ D. Racism（错）：种族主义题眼必须带 `race` + `discrimination / most extreme and harmful`。'
      ],
      applySimilar: '同类题一眼套用：这4个选项在卷面上永远捆绑出现，背熟上面4组英文题眼，抽中任意一个都能3秒拿分！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】认为“某国人全都天生数学好”这种基于群体身份对个体的固定简化标签（可正可负），属于哪一种障碍？",
      "options": [
        {
          "key": "A",
          "text": "Stereotyping（刻板印象）"
        },
        {
          "key": "B",
          "text": "Ethnocentrism（民族中心主义）"
        }
      ],
      "answer": "A",
      "explain": "看到 fixed/oversimplified belief 或 positive or negative judgments based on group membership → 秒选 Stereotyping！"
    }
  },
  {
    id: 'ab-u4-2',
    group: 'ab',
    unit: 'u4',
    type: 'fill',
    points: 2,
    tag: 'Unit 4 · 🔥两班PPT双双点名高频填空：U曲线恢复期与跨文化适应',
    stemSegments: [
      {
        en: 'In the U-curve pattern of intercultural adaptation, the third stage—also called the recovery stage where people start functioning normally—is the __________ period.',
        cn: '在跨文化适应的 U 型曲线模式中，被称为“恢复期（人们开始能正常生活运转）”的第三阶段是 __________ 期。'
      }
    ],
    answer: 'adjustment',
    acceptedAnswers: ['adjustment', 'the adjustment'],
    annotation: {
      signals: [
        { word: 'U-curve pattern / third stage', mean: 'U曲线第3个台阶' },
        { word: 'recovery stage / functioning normally', mean: '从谷底爬坡恢复正常运转的阶段' }
      ],
      conceptAndFormula: '锁定【Unit 4 跨文化适应 U 曲线四阶段】→ 秒杀公式：1.初到兴奋乐观＝`Honeymoon` → 2.跌谷底痛苦冲击＝`Crisis` → 3.恢复正常运转(recovery stage)＝`Adjustment` → 4.两国自如＝`Biculturalism`！',
      whyWrong: [
        '✅ 标准答案 `adjustment`：别班PPT第14页专门标黄“填空高频：第三阶段是 Adjustment 调整期”，Quiz 1单选第8题也考了它！',
        '❌ 易混错填1 `biculturalism`：双文化期是第4阶段（已经完全康复圆满），“正在从危机谷底爬坡恢复（recovery）”是第3阶段 `adjustment`！',
        '❌ 易混错填2 `honeymoon`：蜜月期是刚来第1阶段（`initial phase: excited, curious, optimistic` —— 若考第1阶段才填 `Honeymoon`！）。'
      ],
      applySimilar: '同类题一眼套用：顺记本班PPT P50另一道必背填空——`"__________ refers broadly to the process of increasing our level of fitness to meet the demands of a new cultural environment"` → 填 `Intercultural adaptation`（注意拼写 `adapt-ation`）！'
    },
    quickCheck: {
      stem: '【同类10秒快测】填空（本班PPT P50原题）：__________ refers broadly to the process of increasing our level of fitness to meet the demands of a new cultural environment.',
      answer: 'Intercultural adaptation',
      acceptedAnswers: ['intercultural adaptation'],
      explain: '看到 increasing our level of fitness（提升适应新文化环境能力的过程）→ 填 Intercultural adaptation！'
    }
  },

  // ---------- Unit 6 (2题) ----------
  {
    id: 'ab-u6-1',
    group: 'ab',
    unit: 'u6',
    type: 'mcq',
    points: 2,
    tag: 'Unit 6 · 🔥别班PPT P16点名单选高频：非言语七大功能',
    stemSegments: [
      {
        en: 'Saying "I’m fine" while one’s hands are trembling and tears are falling demonstrates the nonverbal function of ____.',
        cn: '嘴上说着“我没事（I’m fine）”，却双手发抖、眼泪直流，这体现了非言语沟通的 ____ 功能。'
      }
    ],
    options: [
      { key: 'A', en: 'complementing', cn: '补充（动作与话语一致配合，如笑着说“你好”）' },
      { key: 'B', en: 'contradicting', cn: '矛盾（非言语信号与嘴上字面意思完全相反！）' },
      { key: 'C', en: 'regulating', cn: '调节（管理对话轮次，如举手申请发言）' },
      { key: 'D', en: 'replacing', cn: '替换（不开口说话，直接用点头/手势代替词语）' }
    ],
    answer: 'B',
    annotation: {
      signals: [
        { word: 'Saying "I’m fine"', mean: '嘴上字面意思说“我很好没事”' },
        { word: 'hands trembling and tears falling', mean: '身体动作却暴露出极度悲伤难受（正相反对！）' }
      ],
      conceptAndFormula: '锁定【Unit 6 非言语七大功能】→ 秒杀公式：言行相反("I\'m fine"配流泪)＝`contradicting`；笑着问好添温度＝`complementing`；举手控话轮＝`regulating`；不说话只点头＝`replacing`；边说“三”边比3根手指＝`repeating`！',
      whyWrong: [
        '✅ B. contradicting（对）：别班PPT第16页原版高频考例！非言语传递的信息与言语字面完全相反（opposite of words），叫“自相矛盾”。',
        '❌ A. complementing（错）：补充要求情绪方向一致（如笑着说 `"Hi! How are you?"`，Quiz 2第10题选 `complementing`）。',
        '❌ C. regulating（错）：调节用于控制交谈节奏与发言顺序（如举手要发言 `take a turn`，Quiz 2第9题选 `regulating`）。',
        '❌ D. replacing（错）：替换前提是**没开口说话**（takes the place of words），这里嘴上已经说了 `"I\'m fine"`，不能选替换！'
      ],
      applySimilar: '同类题一眼套用：先看“开没开口说话”——没开口选 `replacing`（或举手控场选 `regulating`）；开了口再看“顺着说还是反着做”——顺着微笑问好选 `complementing`，反着流泪拍桌选 `contradicting`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】开会时员工不插话，而是“举手示意自己想接着发言（take a turn）”，体现了非言语的什么功能？",
      "options": [
        {
          "key": "A",
          "text": "Regulating（调节对话轮次）"
        },
        {
          "key": "B",
          "text": "Contradicting（矛盾相反）"
        }
      ],
      "answer": "A",
      "explain": "Quiz 2单选第9题原题：控制发言顺序与话轮（turn-taking）→ 秒选 Regulating！"
    }
  },
  {
    id: 'ab-u6-2',
    group: 'ab',
    unit: 'u6',
    type: 'mcq',
    points: 2,
    tag: 'Unit 6 · 🔥别班PPT P17点名单选排雷：副语言 + 空间 + 单时制',
    stemSegments: [
      {
        en: 'Which of the following belongs to Paralanguage, and which space category does movable office furniture belong to?',
        cn: '下列哪一项属于副语言（Paralanguage）？而办公室里可移动的桌椅家具布局又属于哪一类空间？'
      }
    ],
    options: [
      { key: 'A', en: 'Speech rate and volume; Semifixed-feature space', cn: '语速与音量；半固定特征空间' },
      { key: 'B', en: 'Hand gestures and bowing; Fixed-feature space', cn: '手势与鞠躬；固定特征空间' },
      { key: 'C', en: 'Eye contact; Chronemics', cn: '眼神接触；时间学' },
      { key: 'D', en: 'Office architecture; Intimate zone', cn: '办公大楼建筑；亲密距离区' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'Paralanguage', mean: '副语言（闭上眼只用耳朵听得见的嗓音属性）' },
        { word: 'movable office furniture', mean: '可搬动重排的办公家具陈设' }
      ],
      conceptAndFormula: '锁定【Unit 6 副语言 & 空间三分类】→ 秒杀公式：副语言只认嗓门4宝【语速 speech rate、音量 volume、音高 pitch、重音语调 stress & intonation】；墙体建筑是 `Fixed`，能搬动的办公家具是 `Semifixed`！',
      whyWrong: [
        '✅ A（对）：别班PPT第17页原话“手势、办公室布局、鞠躬都不是副语言，语速与音量才是”；Quiz 2判断第10题专门考了办公家具属于 `Semifixed-feature space`（写成 Fixed 必判 F！）。',
        '❌ B（错）：手势和鞠躬属于肢体语言（Body language），固定空间（Fixed-feature）指砸不动的建筑墙壁。',
        '❌ C / D（错）：眼神和大楼建筑均不是嗓音副语言。'
      ],
      applySimilar: '同类题一眼套用：再记牢别班PPT同页另一高频单选——“德国人和美国人严格按日程、一次只做一件事”＝ **Monochronic（单维度时间）**；“印度人、阿拉伯人、拉丁美洲人同时处理多事、关系优先”＝ **Polychronic（多维度时间）**！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】判断对错（T/F，Quiz 2原题）：The arrangement of movable furniture in an office is an example of fixed-feature space.",
      "answer": "F",
      "explain": "砸不动的建筑墙壁才是 fixed-feature space；可搬动的办公桌椅家具属于 semifixed-feature space（半固定空间），判 F！"
    }
  },

  // ---------- Unit 8 (2题) ----------
  {
    id: 'ab-u8-1',
    group: 'ab',
    unit: 'u8',
    type: 'mcq',
    points: 2,
    tag: 'Unit 8 · 🔥两班PPT共同点名必考：四国营销风格区分',
    stemSegments: [
      {
        en: 'The Japanese style of marketing is fundamentally based on ____, whereas the Italian style (such as Lavazza coffee) places heavy emphasis on ____.',
        cn: '日本式营销从根本上建立在 ____ 之上；而意大利式营销（如 Lavazza 咖啡）则高度重视产品的 ____。'
      }
    ],
    options: [
      { key: 'A', en: 'emotion, sensitivity, cooperation, and harmony; appearance and design', cn: '情感、敏感性、合作与和谐；产品外观与设计' },
      { key: 'B', en: 'fierce individual competition; team modesty', cn: '激烈的个体竞争；团队谦逊' },
      { key: 'C', en: 'product appearance and design; fierce individual competition', cn: '产品外观与设计；激烈的个体竞争' },
      { key: 'D', en: 'following pop trends only; ignoring environmental integration', cn: '仅追逐流行趋势；忽视与环境融合' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'Japanese style of marketing', mean: '日本营销（重细腻情感、促合作保团队社会和谐）' },
        { word: 'Italian style (Lavazza)', mean: '意式营销（把外观颜值设计当核心卖点并融入环境）' }
      ],
      conceptAndFormula: '锁定【Unit 8 四国营销风格】→ 一词秒选：日本＝`emotion, sensitivity, cooperation, harmony`；意大利＝`appearance and design`；韩国＝`follow the trend`；美国＝`individual fierce competition`！',
      whyWrong: [
        '✅ A（对）：别班PPT第18页特别叮嘱：“单选记住这一句就够：日本式营销主要关注情绪、敏感、合作与社会和谐，而不是产品外观或个体竞争！”本班PPT P40-41红字同样完全一致！',
        '❌ B / C（错）：`fierce individual competition`（激烈个体竞争）是美式营销（American style），日本营销恰恰**不鼓励（discourages）**威胁性的个人竞争！C还把日意搞反了。',
        '❌ D（错）：紧追流行趋势（follow the trend）是韩式营销（Korean style），且意式营销非常看重产品与环境的融合（integration into the environment）。'
      ],
      applySimilar: '同类题一眼套用：不管单考日本、单考意大利还是四国混考，认准 `emotion/harmony → Japanese`、`appearance/design → Italian` 稳拿满分！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】鼓励高度个人主义与激烈竞争（high individualism & fierce competition）的是哪国营销风格？紧追流行趋势（follow the trend）的又是哪国？",
      "options": [
        {
          "key": "A",
          "text": "激烈个人竞争 → American style（美式）；紧追流行趋势 → Korean style（韩式）"
        },
        {
          "key": "B",
          "text": "激烈个人竞争 → Japanese style（日式）；紧追流行趋势 → Italian style（意式）"
        }
      ],
      "answer": "A",
      "explain": "美式拼个体竞争，韩式追潮流趋势，日式重情感合作和谐，意式重外观设计（Lavazza）！"
    }
  },
  {
    id: 'ab-u8-2',
    group: 'ab',
    unit: 'u8',
    type: 'mcq',
    points: 2,
    tag: 'Unit 8 · 标准化/本土化理论依据、沃尔玛/索尼案例与全球口号',
    stemSegments: [
      {
        en: 'Standardization is theoretically based on ____ (though Walmart failed in Germany by ignoring local differences), while the famous slogan balancing global unity and local adaptation is "____".',
        cn: '标准化在理论上建立在 ____ 基础之上（尽管沃尔玛在德国因忽视当地差异而失败）；而兼顾全球统一与本地适应的著名全球营销口号是“____”。'
      }
    ],
    options: [
      { key: 'A', en: 'cultural universals; Thinking globally and acting locally', cn: '文化普遍性；全球思考，本地行动' },
      { key: 'B', en: 'cultural variations; Winning at all costs', cn: '文化差异性；不惜一切代价取胜' },
      { key: 'C', en: 'religious taboos; Copying home rules everywhere', cn: '宗教禁忌；到处照搬母国规则' },
      { key: 'D', en: 'culture shock; Living in order to work', cn: '文化冲击；活着为了工作' }
    ],
    answer: 'A',
    annotation: {
      signals: [
        { word: 'Standardization is theoretically based on', mean: '标准化的理论地基（Murdock 文化普遍性）' },
        { word: 'famous slogan', mean: '别班PPT P19 全球营销核心口号' }
      ],
      conceptAndFormula: '锁定【Unit 8 标准化 vs 本土化】→ 秒杀公式：`Standardization` 基于 `Cultural universals`（普遍共同需求，省成本）；`Localization` 基于 `Cultural variations`（Hofstede文化差异，成本高但贴心）；口号＝`"Thinking globally and acting locally"`！',
      whyWrong: [
        '✅ A（对）：两班PPT核心汇总！标准化依据文化普遍性（universals），口号是“全球思考，本地行动”。',
        '❌ B（错）：`cultural variations`（文化差异性）是 **Localization（本土化）** 的理论依据（本班PPT P44红字：`The view of localization is based on cultural variations`），不能配给标准化！',
        '❌ C / D（错）：沃尔玛德国退市正是到处照搬母国规则失败的反面教材；宗教禁忌属于国际广告三大坑之一（语言、符号、仪式宗教）。'
      ],
      applySimilar: '同类题一眼套用：若填空考 `"The view of __________ is based on cultural variations"` → 秒填 `localization`；若考 `"Modes of behavior common to all cultures are cultural __________"` → 秒填 `universals`！'
    },
    quickCheck: {
      "stem": "【同类10秒快测】填空（本班PPT P44红字原句）：The view of __________ is based on cultural variations.",
      "answer": "localization",
      "acceptedAnswers": [
        "localization"
      ],
      "explain": "看到 based on cultural variations（基于文化差异性）→ 秒填 localization！（基于 cultural universals 才填 standardization）"
    }
  }
];

// ==================== 第三部分：40分主观大题极简背诵模板（6道简答母题＋3块案例万能积木，完整保留！） ====================
window.IBC_SUBJECTIVE_CHEATS = {
  shortAnswers: [
    {
      id: 'sa-1',
      badge: '🔥 样卷真题 #1（5分）｜本班PPT P54 #3',
      title: '1. 高语境 vs 低语境文化对比（Hall’s High- & Low-Context）',
      promptEn: 'Compare and contrast Hall’s high-context and low-context communication styles, including their definition, characteristics and representative countries.',
      lines: [
        { en: '1. Definition: Proposed by Edward T. Hall, they describe whether meaning relies mainly on surrounding context or on explicit words.', cn: '定义（1分）：由霍尔提出，指沟通意义主要依赖背景语境还是明确文字。' },
        { en: '2. High-context: Information lies in relationships and context; listeners read between the lines, silence matters, and people avoid direct conflict.', cn: '高语境特征（1.5分）：信息藏在关系语境里，听者读弦外之音，重沉默，避正面冲突。' },
        { en: '3. Low-context: Information is clearly stated in words; speakers make messages clear, value explicit rules, and address conflict directly.', cn: '低语境特征（1.5分）：信息用文字明说，说者讲清楚，重明文规则并直面冲突。' },
        { en: '4. Countries: China, Japan, and Brazil are high-context, while Germany and the U.S. are low-context.', cn: '代表国家（1分）：中国、日本、巴西属高语境；德国、美国属低语境。' }
      ]
    },
    {
      id: 'sa-2',
      badge: '🔥 样卷真题 #2（5分）｜Unit 4 核心',
      title: '2. 文化冲击的定义、症状与形式（Culture Shock）',
      promptEn: 'Please retell the definition, symptoms and forms of culture shock.',
      lines: [
        { en: '1. Definition: Culture shock refers to the traumatic experience of anxiety and confusion when entering a different culture.', cn: '定义（1.5分）：文化冲击是进入不同文化时可能经历的焦虑与困惑等创伤性体验。' },
        { en: '2. Symptoms: It includes physical symptoms (insomnia, fatigue, overeating) and psychological symptoms (loneliness, disorientation, withdrawal).', cn: '症状（1.5分）：包含身体症状（失眠、疲劳、暴食）和心理症状（孤独、迷失、退缩）。' },
        { en: '3. Forms: Common forms include language shock, role shock, transition shock, and culture fatigue.', cn: '形式（2分）：常见形式有语言冲击、角色冲击、转换（过渡）冲击和文化疲劳。' }
      ]
    },
    {
      id: 'sa-3',
      badge: '🔄 AB卷头号替补（两班PPT共同钦定简答模板！）',
      title: '3. 跨文化适应 U 曲线四阶段 + W 曲线（U-curve Adaptation）',
      promptEn: 'Define intercultural adaptation and explain the 4 stages of the U-curve pattern.',
      lines: [
        { en: '1. Definition: Intercultural adaptation is the process of increasing our level of fitness to meet the demands of a new cultural environment.', cn: '定义（1分）：跨文化适应是提升自身适配能力以满足新文化环境要求的过程。' },
        { en: '2. Stage 1 & 2: (1) Honeymoon period (feeling excited and curious); (2) Crisis period (hitting bottom with frustration and culture shock).', cn: '前两阶段（1.5分）：(1)蜜月期（新鲜兴奋）；(2)危机期（跌入谷底遭遇挫败与文化冲击）。' },
        { en: '3. Stage 3 & 4: (3) Adjustment period (recovery stage, functioning normally); (4) Biculturalism period (comfortable in both cultures).', cn: '后两阶段（1.5分）：(3)调整期（恢复期，开始正常运转）；(4)双文化期（两种文化自如切换）。' },
        { en: '4. W-curve: The U-curve extends to a W-curve when returnees experience reverse culture shock back home.', cn: '延伸（1分）：回国后再经历一次逆向文化冲击，就扩展为 W 曲线。' }
      ]
    },
    {
      id: 'sa-4',
      badge: '🔄 AB卷替补（别班PPT P6专配5分简答模板 + 本班PPT P54 #2）',
      title: '4. 文化的特征及例子（Characteristics of Culture）',
      promptEn: 'What are the major characteristics of culture? Explain with examples.',
      lines: [
        { en: '1. Overview: Culture is learned and dynamic (as well as pervasive, integrated, and adaptive).', cn: '总括（1分）：文化是后天习得的、动态变化的（同时具渗透性、整体性与适应性）。' },
        { en: '2. Culture is learned: People are not born with culture; we learn it through proverbs (e.g., honesty sayings), stories, and art (e.g., the Forbidden City).', cn: '习得性与例子（2分）：人并非天生自带文化，而是通过谚语、故事和艺术（如故宫文物书画）习得。' },
        { en: '3. Culture is dynamic: Culture changes over time due to technological invention (e.g., virtual conferences), disasters, cultural contact (e.g., Olympic Games), and environmental factors.', cn: '动态性与4推力例子（2分）：文化随时间变化，由技术发明（如视频会议）、灾难、文化接触（如奥运会）和环境因素推动。' }
      ]
    },
    {
      id: 'sa-5',
      badge: '🔄 AB卷替补（本班PPT P54 #1 & #4）',
      title: '5. 冰山模型与洋葱模型 / Hofstede 文化维度',
      promptEn: 'Explain the Iceberg & Onion Models OR the dimensions of Hofstede’s cultural model.',
      lines: [
        { en: '• [Iceberg & Onion]: In the Iceberg Model, clothing, food, and architecture are visible above water, while norms, values, and beliefs are hidden below water. The Onion Model has 4 layers from outside to core: symbols, heroes, rituals, and values (the deeper, the harder to change).', cn: '冰山与洋葱：冰山水上衣食建筑可见，水下规范价值观信仰难见；洋葱由外到内四层为符号、英雄、仪式、价值观（越深越难改）。' },
        { en: '• [Hofstede Dimensions]: Hofstede identified (1) Individualism vs. Collectivism (personal vs. group goals), (2) Uncertainty Avoidance (tolerance for ambiguity & need for rules), (3) Power Distance (acceptance of hierarchy), (4) Masculinity vs. Femininity (live to work vs. work to live), and (5) Long-Term Orientation (future perseverance & thrift).', cn: 'Hofstede维度：(1)个体与集体主义 (2)不确定性规避 (3)权力距离 (4)男性化与女性化 (5)长期取向（着眼未来毅力节俭）。' }
      ]
    },
    {
      id: 'sa-6',
      badge: '🔄 AB卷替补（本班PPT P54 #6）',
      title: '6. 标准化 vs 本土化营销的优缺点（Standardization vs. Localization）',
      promptEn: 'Explain the advantages and disadvantages of standardization and localization in intercultural marketing.',
      lines: [
        { en: '1. Theoretical basis: Standardization is based on cultural universals, whereas localization is based on cultural variations.', cn: '理论依据（1分）：标准化基于文化普遍性，本土化基于文化差异性。' },
        { en: '2. Standardization: Advantages are significant cost savings, brand consistency, and spreading corporate culture; disadvantage is ignoring local differences (e.g., Walmart failed in Germany).', cn: '标准化优缺点（2分）：优点是省成本、保一致、传文化；缺点是忽视当地差异易水土不服（如沃尔玛退出德国）。' },
        { en: '3. Localization: Advantage is meeting local values and winning acceptance (e.g., Sony localized ads in Thailand); disadvantages are higher costs and harder global consistency.', cn: '本土化优缺点（2分）：优点是契合当地需求打开市场（如索尼泰国换本地母亲广告）；缺点是成本高、难维持全球统一。' }
      ]
    }
  ],
  caseUniversalBlocks: [
    {
      title: '积木 1｜第1问：高低语境 + Hofstede维度冲突（10分万能填空句）',
      en: 'Yes, cultural theories explain their conflict.\n• High-/Low-Context: [A方如Germany/Hans] is a low-context culture (relying on explicit written rules and addressing conflict directly), whereas [B方如Brazil/Carlos] is a high-context culture (valuing harmony, using indirect hints like "[抄案例委婉原话]", and preferring private face-saving communication).\n• Hofstede Dimensions: They differ in Uncertainty Avoidance ([A人名] needs strict schedules/Gantt charts, while [B人名] accepts flexibility) and Individualism vs. Collectivism / Power Distance ([A人名] focuses on task accountability, while [B人名] prioritizes group harmony, hierarchy, and face).',
      cn: '只把括号里的 [人名国籍] 和 [案例原话细节] 换掉，不管是德国Hans×巴西Carlos、加拿大Lisa×韩国Park、还是瑞典Anna×马来西亚，第1问10分稳拿！'
    },
    {
      title: '积木 2｜第2问：单时制 M-time vs 多时制 P-time（10分万能填空句）',
      en: 'According to Edward T. Hall’s Chronemics (Monochronic vs. Polychronic Time):\n• [A人名] ([德国/美国]) follows Monochronic time (M-time): viewing time as linear and fixed, doing one thing at a time, and insisting on strict punctuality and timetables (e.g., [抄案例数字：10 mins early / detailed Gantt chart]).\n• [B人名] ([巴西/拉美/亚洲]) follows Polychronic time (P-time): viewing time flexibly, handling many things at once, and putting relationships above schedules (e.g., [抄案例数字：15 mins late for an important call / unforeseen flexibility]).',
      cn: '只要案例里出现“迟到、接电话、进度表延期”，整段套上去填进案例里的数字，10分稳稳到手！'
    },
    {
      title: '积木 3｜第3问：跨文化顾问 3 条具体双向建议（10分万金油！）',
      en: 'As an intercultural consultant, I would give three specific pieces of advice:\n1. First, adapt communication and escalation styles: [A人名] should discuss problems privately first to protect face before copying senior management, while [B人名] should report delay risks early and explicitly instead of using hints.\n2. Second, build buffer time into schedules: Keep key milestones in the plan, but add 3–5 days of flexible buffer time before deadlines to bridge M-time and P-time differences.\n3. Third, take time to learn and set a shared protocol: Both sides should learn each other’s cultural norms, spend a few minutes building rapport at meetings, and agree upfront on clear check-in rules.',
      cn: '背熟这 1-2-3 三条短句（①先私下沟通保面子+明确提前预警；②排期加3-5天buffer缓冲期；③互学文化+会前寒暄定共同公约），任何合作冲突案例最后一问都能拿满高分！'
    }
  ]
};
