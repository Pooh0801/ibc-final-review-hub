(function () {
  'use strict';

  const STORAGE_KEY = 'IBC_YIMING_REVIEW_V1';

  const ERROR_REASONS = [
    '信号词没认出',
    '概念张冠李戴',
    '反向词/绝对词陷阱',
    '英文拼写或单复数失误',
    'PPT红星特殊口径未记牢',
    '案例未紧扣材料证据'
  ];

  const TYPE_META = {
    mcq: { label: '选择题', short: '选择', weight: 30 },
    tf: { label: '判断题', short: '判断', weight: 10 },
    fill: { label: '填空题', short: '填空', weight: 10 },
    match: { label: 'Matching匹配题', short: '匹配', weight: 10 },
    theory: { label: '理论简答题', short: '理论', weight: 10 },
    case: { label: '案例分析题', short: '案例', weight: 30 }
  };

  const ROLE_META = {
    example: '母题手把手例题',
    practice: '巩固闯关练习',
    quiz: '本单元达标小测',
    mock: '100分全真模拟卷'
  };

  const ALL_UNITS = window.IBC_UNITS || [];
  const TYPE_GUIDES = window.IBC_TYPE_GUIDES || [];
  const UNIT_QUESTIONS = [
    ...(window.IBC_QUESTIONS_U3 || []),
    ...(window.IBC_QUESTIONS_U1_U2_U4 || []),
    ...(window.IBC_QUESTIONS_U5_U6_U8 || [])
  ];
  const MOCK_EXAM = window.IBC_MOCK_EXAM || { sections: [], questions: [] };
  const ALL_QUESTIONS = [...UNIT_QUESTIONS, ...(MOCK_EXAM.questions || [])];

  const QUESTION_MAP = {};
  ALL_QUESTIONS.forEach(q => { QUESTION_MAP[q.id] = q; });

  const UNIT_MAP = {};
  ALL_UNITS.forEach(u => { UNIT_MAP[u.id] = u; });

  function defaultState() {
    return {
      tab: 'home', // 'home' | 'u3' | 'units' | 'practice' | 'tools'
      activeUnitId: 'u1',
      unitSubTab: 'lecture', // 'lecture' | 'cards' | 'examples' | 'quiz'
      u3SubTab: 'lecture',
      practiceMode: 'types', // 'types' | 'mock'
      activeType: 'case', // highlight case & mcq first or user choice
      toolsSubTab: 'wrong', // 'wrong' | 'fav' | 'guide'
      wrongFilterUnit: 'all',
      wrongFilterType: 'all',
      wrongFilterReason: 'all',
      lastStudy: null,
      readLectures: {},
      answers: {},
      miniAnswers: {},
      wrongBook: {},
      favorites: {},
      mockSubmitted: false,
      mockHistory: []
    };
  }

  let state = loadState();
  let searchOpen = false;
  let searchQuery = '';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota errors
    }
  }

  function recordResume(title, navPatch) {
    state.lastStudy = Object.assign({ title, updatedAt: Date.now() }, navPatch);
    saveState();
  }

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeText(s) {
    return String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[\u2010-\u2015]/g, '-')
      .replace(/\s+/g, ' ');
  }

  function normalizeLoose(s) {
    return normalizeText(s).replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function checkFillCorrect(q, inputVal) {
    const clean = normalizeText(inputVal);
    const loose = normalizeLoose(inputVal);
    if (!clean) return false;
    const candidates = [q.answer, ...(q.acceptedAnswers || [])];
    return candidates.some(c => normalizeText(c) === clean || normalizeLoose(c) === loose);
  }

  function guessDefaultErrorReason(q) {
    if (q.id === 'u3-fill-2' || (q.stem && q.stem.indexOf('mutual trust') !== -1)) {
      return 'PPT红星特殊口径未记牢';
    }
    if (q.type === 'fill') return '英文拼写或单复数失误';
    if (q.type === 'case') return '案例未紧扣材料证据';
    if (q.type === 'tf') return '反向词/绝对词陷阱';
    if (q.stem && /\b(NOT|EXCEPT|avoid)\b/i.test(q.stem)) return '反向词/绝对词陷阱';
    return '概念张冠李戴';
  }

  function getProgressStats() {
    const totalQ = ALL_QUESTIONS.length;
    let answeredQ = 0;
    let correctQ = 0;
    ALL_QUESTIONS.forEach(q => {
      const a = state.answers[q.id];
      if (a && a.submitted) {
        answeredQ++;
        if (a.isCorrect) correctQ++;
      }
    });

    const unitStats = {};
    ALL_UNITS.forEach(u => {
      const uQs = ALL_QUESTIONS.filter(q => q.unit === u.id);
      const done = uQs.filter(q => state.answers[q.id] && state.answers[q.id].submitted).length;
      const lectureRead = !!state.readLectures[u.id];
      const totalItems = uQs.length + 1;
      const doneItems = done + (lectureRead ? 1 : 0);
      unitStats[u.id] = {
        totalQ: uQs.length,
        doneQ: done,
        lectureRead,
        pct: totalItems ? Math.round((doneItems / totalItems) * 100) : 0
      };
    });

    const typeStats = {};
    Object.keys(TYPE_META).forEach(t => {
      const tQs = ALL_QUESTIONS.filter(q => q.type === t);
      const done = tQs.filter(q => state.answers[q.id] && state.answers[q.id].submitted).length;
      typeStats[t] = {
        total: tQs.length,
        done,
        pct: tQs.length ? Math.round((done / tQs.length) * 100) : 0
      };
    });

    const overallTotal = totalQ + ALL_UNITS.length;
    const overallDone = answeredQ + Object.keys(state.readLectures).length;
    const overallPct = overallTotal ? Math.round((overallDone / overallTotal) * 100) : 0;

    const activeWrongCount = Object.keys(state.wrongBook).filter(id => state.wrongBook[id] && !state.wrongBook[id].resolved).length;

    return { totalQ, answeredQ, correctQ, overallPct, unitStats, typeStats, activeWrongCount };
  }

  // ==================== VISUAL SVG DIAGRAMS ====================
  function renderVisualDiagram(visualType) {
    if (visualType === 'iceberg_onion') {
      return `
        <div class="diagram-box" aria-label="文化冰山模型与洋葱四层模型图解">
          <svg viewBox="0 0 680 250" width="680" height="250" role="img">
            <!-- Iceberg Left -->
            <rect x="10" y="10" width="320" height="230" rx="12" fill="#F4F8FA" stroke="#CBDCE6"/>
            <text x="170" y="34" text-anchor="middle" font-size="14" font-weight="bold" fill="#183244">文化冰山模型 Iceberg Model (PPT P9)</text>
            <polygon points="170,48 122,115 218,115" fill="#FFFFFF" stroke="#2D7D9A" stroke-width="2"/>
            <polygon points="122,115 74,218 266,218 218,115" fill="#B8DCE8" stroke="#1E5F78" stroke-width="2"/>
            <line x1="26" y1="115" x2="314" y2="115" stroke="#0F6B8A" stroke-width="2.5" stroke-dasharray="6,4"/>
            <text x="52" y="108" font-size="12" font-weight="bold" fill="#0F6B8A">水面</text>
            <text x="170" y="86" text-anchor="middle" font-size="12" font-weight="bold" fill="#183244">水上显性 (易观察)</text>
            <text x="170" y="104" text-anchor="middle" font-size="12" fill="#32556B">服饰·饮食·建筑</text>
            <text x="170" y="156" text-anchor="middle" font-size="13" font-weight="bold" fill="#103647">水下隐性底座 (难观察但强大)</text>
            <text x="170" y="178" text-anchor="middle" font-size="12" fill="#174459">Norms 规范 · Values 价值观</text>
            <text x="170" y="198" text-anchor="middle" font-size="12" fill="#174459">Beliefs 信仰</text>

            <!-- Onion Right -->
            <rect x="350" y="10" width="320" height="230" rx="12" fill="#FDF7F2" stroke="#E8D4C5"/>
            <text x="510" y="34" text-anchor="middle" font-size="14" font-weight="bold" fill="#4A2511">文化洋葱四层 Onion Model (PPT P10)</text>
            <circle cx="510" cy="138" r="92" fill="#FCE8D8" stroke="#C86432" stroke-width="1.8"/>
            <circle cx="510" cy="146" r="68" fill="#F8CFAF" stroke="#C86432" stroke-width="1.8"/>
            <circle cx="510" cy="154" r="45" fill="#F2AE7E" stroke="#B54D1B" stroke-width="1.8"/>
            <circle cx="510" cy="162" r="24" fill="#CE4A18" stroke="#8C2D09" stroke-width="1.8"/>
            <text x="510" y="65" text-anchor="middle" font-size="12" font-weight="bold" fill="#6E2E10">1. Symbols 符号 (五环/国旗/服饰)</text>
            <text x="510" y="95" text-anchor="middle" font-size="12" font-weight="bold" fill="#6E2E10">2. Heroes 英雄 (孔子/岳飞/林肯)</text>
            <text x="510" y="124" text-anchor="middle" font-size="12" font-weight="bold" fill="#59220A">3. Rituals 仪式 (节庆/婚礼)</text>
            <text x="510" y="166" text-anchor="middle" font-size="12" font-weight="bold" fill="#FFFFFF">Values</text>
            <text x="510" y="224" text-anchor="middle" font-size="12" font-weight="bold" fill="#A6360E">越往核心越难改 (The deeper, the harder)</text>
          </svg>
        </div>`;
    }
    if (visualType === 'comm_9') {
      return `
        <div class="diagram-box" aria-label="沟通九要素流程图">
          <svg viewBox="0 0 680 185" width="680" height="185" role="img">
            <rect x="8" y="8" width="664" height="169" rx="12" fill="#F5FAF8" stroke="#C4DDD6"/>
            <text x="340" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#17463C">Context 语境/场景 (8) — 沟通发生的背景情境 | ⚠️ 共 9 大要素！</text>
            <rect x="24" y="62" width="92" height="44" rx="8" fill="#187865" />
            <text x="70" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#FFF">1. Sender</text>
            <rect x="138" y="62" width="102" height="44" rx="8" fill="#E3F3EE" stroke="#187865" stroke-width="1.6"/>
            <text x="189" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#135A4C">2. Encoding</text>
            <rect x="262" y="54" width="156" height="58" rx="8" fill="#FFF6E5" stroke="#C98218" stroke-width="1.8"/>
            <text x="340" y="78" text-anchor="middle" font-size="12" font-weight="bold" fill="#8A5207">3. Message 信息</text>
            <text x="340" y="98" text-anchor="middle" font-size="12" font-weight="bold" fill="#8A5207">4. Channel 渠道</text>
            <rect x="440" y="62" width="102" height="44" rx="8" fill="#E3F3EE" stroke="#187865" stroke-width="1.6"/>
            <text x="491" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#135A4C">5. Decoding</text>
            <rect x="564" y="62" width="92" height="44" rx="8" fill="#187865" />
            <text x="610" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#FFF">6. Receiver</text>
            <!-- Arrows -->
            <line x1="116" y1="84" x2="136" y2="84" stroke="#187865" stroke-width="2"/>
            <line x1="240" y1="84" x2="260" y2="84" stroke="#187865" stroke-width="2"/>
            <line x1="418" y1="84" x2="438" y2="84" stroke="#187865" stroke-width="2"/>
            <line x1="542" y1="84" x2="562" y2="84" stroke="#187865" stroke-width="2"/>
            <!-- Noise & Feedback -->
            <rect x="275" y="124" width="130" height="32" rx="6" fill="#FDECEC" stroke="#C93B4B"/>
            <text x="340" y="144" text-anchor="middle" font-size="12" font-weight="bold" fill="#A62634">9. Noise 噪音四类</text>
            <path d="M 610 108 L 610 162 L 70 162 L 70 110" fill="none" stroke="#187865" stroke-width="1.8" stroke-dasharray="5,4"/>
            <text x="165" y="155" font-size="12" font-weight="bold" fill="#187865">← 7. Feedback 反馈 (双向闭环)</text>
          </svg>
        </div>`;
    }
    if (visualType === 'context_compare') {
      return `
        <div class="diagram-box" aria-label="高低语境核心速览图">
          <svg viewBox="0 0 680 155" width="680" height="155" role="img">
            <rect x="10" y="10" width="320" height="135" rx="12" fill="#FFF4EE" stroke="#E5B299"/>
            <text x="170" y="36" text-anchor="middle" font-size="14" font-weight="bold" fill="#B33C14">高语境 High-Context (中/日/韩)</text>
            <text x="170" y="62" text-anchor="middle" font-size="12" fill="#4A2511">• 靠背景关系与默契 (Rely on context)</text>
            <text x="170" y="84" text-anchor="middle" font-size="12" fill="#4A2511">• 听话人负责悟 (Listener reads between lines)</text>
            <text x="170" y="106" text-anchor="middle" font-size="12" fill="#4A2511">• 避说No/重沉默手势/避冲突 (homogeneous)</text>
            <text x="170" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#B33C14">PPT P52编号：1, 4, 5, 6, 8, 10</text>

            <rect x="350" y="10" width="320" height="135" rx="12" fill="#F0F8F6" stroke="#A6D4C9"/>
            <text x="510" y="36" text-anchor="middle" font-size="14" font-weight="bold" fill="#146354">低语境 Low-Context (德/美/瑞)</text>
            <text x="510" y="62" text-anchor="middle" font-size="12" fill="#123831">• 靠明面语言文字 (Rely on words)</text>
            <text x="510" y="84" text-anchor="middle" font-size="12" fill="#123831">• 说话人负责讲清 (Speaker makes clear)</text>
            <text x="510" y="106" text-anchor="middle" font-size="12" fill="#123831">• 直说No/明确规则详细信息/直面冲突</text>
            <text x="510" y="128" text-anchor="middle" font-size="12" font-weight="bold" fill="#C92A3E">★ PPT P51红星：Rely more on mutual trust!</text>
          </svg>
        </div>`;
    }
    if (visualType === 'hofstede_4d') {
      return `
        <div class="diagram-box" aria-label="霍夫斯泰德四维度与PPT P27不确定性规避国家梯队图">
          <svg viewBox="0 0 680 180" width="680" height="180" role="img">
            <rect x="10" y="10" width="420" height="160" rx="12" fill="#FFFFFF" stroke="#DDD5C7"/>
            <text x="220" y="34" text-anchor="middle" font-size="14" font-weight="bold" fill="#1F2937">Hofstede 四大文化维度速记尺 (I-U-P-M)</text>
            <text x="28" y="62" font-size="12" font-weight="bold" fill="#187865">1. IDV vs COL：</text>
            <text x="135" y="62" font-size="12" fill="#374151">个人目标跳槽 (美/瑞) ↔ 群体优先还忠诚 (中/马)</text>
            <text x="28" y="90" font-size="12" font-weight="bold" fill="#C8461E">2. UA 规避度：</text>
            <text x="135" y="90" font-size="12" fill="#374151">高UA=容忍低/爱规矩/危险 ↔ 低UA=好奇包容</text>
            <text x="28" y="118" font-size="12" font-weight="bold" fill="#187865">3. PD 权力距：</text>
            <text x="135" y="118" font-size="12" fill="#374151">大权距=认等级不顶撞 ↔ 小权距=权力需合法/问Why</text>
            <text x="28" y="146" font-size="12" font-weight="bold" fill="#C8461E">4. MAS vs FEM：</text>
            <text x="135" y="146" font-size="12" fill="#374151">刚=Live to work/竞争成就 ↔ 柔=Work to live/关怀平衡</text>

            <rect x="444" y="10" width="226" height="160" rx="12" fill="#FFF9EB" stroke="#E5CC92"/>
            <text x="557" y="32" text-anchor="middle" font-size="13" font-weight="bold" fill="#7C4D08">PPT P27 UA 国家高低梯队</text>
            <line x1="505" y1="45" x2="505" y2="154" stroke="#B86B14" stroke-width="4"/>
            <text x="468" y="55" font-size="12" font-weight="bold" fill="#B91C1C">High</text>
            <text x="518" y="58" font-size="12" font-weight="bold" fill="#1F2937">◀ Japan (最高·手册规则)</text>
            <text x="518" y="86" font-size="12" font-weight="bold" fill="#1F2937">◀ Germany (高规避)</text>
            <text x="518" y="116" font-size="12" fill="#374151">◀ United States (中偏低)</text>
            <text x="518" y="146" font-size="12" font-weight="bold" fill="#15803D">◀ Singapore (最低·Curious)</text>
            <text x="470" y="152" font-size="12" font-weight="bold" fill="#15803D">Low</text>
          </svg>
        </div>`;
    }
    if (visualType === 'u_curve') {
      return `
        <div class="diagram-box" aria-label="跨文化适应U型曲线四阶段与W型返乡曲线图">
          <svg viewBox="0 0 680 185" width="680" height="185" role="img">
            <rect x="10" y="10" width="660" height="165" rx="12" fill="#F4F9F8" stroke="#C5DFDA"/>
            <text x="340" y="32" text-anchor="middle" font-size="14" font-weight="bold" fill="#134E4A">跨文化适应 U-Curve 四阶段 (PPT P33) + 回国 W-Curve 延伸</text>
            <path d="M 75 62 C 115 62, 145 148, 205 148 C 265 148, 295 104, 345 86 C 375 74, 395 62, 425 62" fill="none" stroke="#187865" stroke-width="4.5"/>
            <path d="M 425 62 C 460 62, 485 138, 530 138 C 575 138, 595 68, 630 68" fill="none" stroke="#D97706" stroke-width="3" stroke-dasharray="6,4"/>
            <circle cx="75" cy="62" r="6" fill="#187865"/>
            <text x="75" y="49" text-anchor="middle" font-size="12" font-weight="bold" fill="#187865">1. Honeymoon 蜜月期</text>
            <text x="82" y="80" font-size="12" fill="#374151">(兴奋好奇乐观)</text>

            <circle cx="205" cy="148" r="6" fill="#DC2626"/>
            <text x="205" y="167" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">2. Crisis 危机期 (冲击谷底)</text>

            <circle cx="322" cy="96" r="6" fill="#0F766E"/>
            <text x="315" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F766E">3. Adjustment 调整期</text>
            <text x="315" y="138" text-anchor="middle" font-size="12" fill="#0F766E">(= Recovery 恢复期!)</text>

            <circle cx="425" cy="62" r="6" fill="#187865"/>
            <text x="425" y="49" text-anchor="middle" font-size="12" font-weight="bold" fill="#187865">4. Biculturalism 双文化期</text>

            <circle cx="530" cy="138" r="5" fill="#D97706"/>
            <text x="545" y="162" text-anchor="middle" font-size="12" font-weight="bold" fill="#B45309">W曲线：回国返乡冲击 (Reverse Shock)</text>
          </svg>
        </div>`;
    }
    return '';
  }

  // ==================== 7-STEP QUESTION CARD RENDERER ====================
  function renderQuestionCard(q, opts) {
    opts = opts || {};
    const isMockExamLive = !!opts.mockLive;
    const ans = state.answers[q.id] || {
      submitted: false,
      isCorrect: false,
      userVal: q.type === 'match' ? {} : '',
      hintLevel: 0,
      rubricChecked: {},
      scoreEarned: 0,
      errorReason: '',
      showCaseTemplate: false
    };
    const isFav = !!state.favorites[q.id];
    const unitInfo = UNIT_MAP[q.unit];
    const typeInfo = TYPE_META[q.type] || { label: q.type, short: q.type };
    const s7 = q.steps7;

    const showHint1 = ans.hintLevel >= 1 || (ans.submitted && !isMockExamLive);
    const showHint2 = ans.hintLevel >= 2 || (ans.submitted && !isMockExamLive);
    const showFull7 = ans.hintLevel >= 3 || (ans.submitted && !isMockExamLive);

    let interactionHtml = '';

    if (q.type === 'mcq') {
      interactionHtml = `<div class="mcq-list">` + q.options.map(o => {
        let cls = 'opt-btn';
        if (ans.submitted && !isMockExamLive) {
          if (o.key === q.answer) cls += ' correct';
          else if (ans.userVal === o.key) cls += ' wrong';
        } else if (ans.userVal === o.key) {
          cls += ' selected';
        }
        return `
          <button type="button" class="${cls}" data-action="pick-mcq" data-qid="${esc(q.id)}" data-val="${esc(o.key)}" data-mock="${isMockExamLive ? '1' : '0'}">
            <span class="opt-key">${esc(o.key)}</span>
            <span>${esc(o.text)}</span>
          </button>`;
      }).join('') + `</div>`;
    } else if (q.type === 'tf') {
      const choices = [
        { key: 'T', label: "T（正确 True）" },
        { key: 'F', label: "F（错误 False）" }
      ];
      interactionHtml = `
        <div class="muted-note" style="margin-bottom:8px;">⚠️ 考场答题卡铁律：对必须填大写字母 <strong>T</strong>，错必须填大写字母 <strong>F</strong>！</div>
        <div class="tf-row">` + choices.map(c => {
          let cls = 'opt-btn';
          if (ans.submitted && !isMockExamLive) {
            if (c.key === q.answer) cls += ' correct';
            else if (ans.userVal === c.key) cls += ' wrong';
          } else if (ans.userVal === c.key) {
            cls += ' selected';
          }
          return `
            <button type="button" class="${cls}" data-action="pick-tf" data-qid="${esc(q.id)}" data-val="${c.key}" data-mock="${isMockExamLive ? '1' : '0'}">
              <span class="opt-key">${c.key}</span>
              <span style="font-weight:700;">${c.label}</span>
            </button>`;
        }).join('') + `</div>`;
    } else if (q.type === 'fill') {
      const valStr = typeof ans.userVal === 'string' ? ans.userVal : '';
      const firstCharHint = q.answer ? `首字母提示：${q.answer[0]}...（共 ${q.answer.length} 个字符，含空格/连字符）` : '';
      interactionHtml = `
        <div class="fill-box">
          <input type="text" class="fill-input" id="fill-in-${esc(q.id)}" value="${esc(valStr)}"
            placeholder="请在此输入英文填空答案（如 individualism）..."
            data-action="type-fill" data-qid="${esc(q.id)}" autocomplete="off" autocapitalize="off" spellcheck="false" />
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
            <span class="muted-note" style="margin:0;font-size:0.82rem;">💡 ${esc(firstCharHint)}</span>
            ${!isMockExamLive ? `<button type="button" class="btn btn-primary btn-sm" data-action="submit-fill" data-qid="${esc(q.id)}">提交核对答案</button>` : ''}
          </div>
        </div>`;
    } else if (q.type === 'match') {
      const userMap = (ans.userVal && typeof ans.userVal === 'object') ? ans.userVal : {};
      const pickedCount = Object.keys(userMap).length;
      interactionHtml = `
        <div class="muted-note" style="margin-bottom:8px;">👆 手机单手操作：直接点每个编号下方的分类按钮即可归入对应框（已选 <strong>${pickedCount} / ${q.items.length}</strong>）：</div>
        <div>` + q.items.map(item => {
          const picked = userMap[item.num];
          const isEvaluated = ans.submitted && !isMockExamLive;
          return `
            <div class="match-item-row">
              <div class="match-item-label">(${item.num}) ${esc(item.text)}
                ${isEvaluated ? (picked === item.answer ? ' <span class="tag tag-teal">✅ 配对正确 (+1分)</span>' : ` <span class="tag tag-red">❌ 应归入：${esc((q.boxes.find(b => b.id === item.answer) || {}).title || item.answer)}</span>`) : ''}
              </div>
              <div class="match-choices">
                ${q.boxes.map(b => {
                  let bCls = 'match-choice-btn';
                  if (isEvaluated) {
                    if (b.id === item.answer) bCls += ' correct';
                    else if (picked === b.id) bCls += ' wrong';
                  } else if (picked === b.id) {
                    bCls += ' selected';
                  }
                  return `<button type="button" class="${bCls}" data-action="pick-match" data-qid="${esc(q.id)}" data-num="${item.num}" data-box="${esc(b.id)}">${esc(b.title)}</button>`;
                }).join('')}
              </div>
            </div>`;
        }).join('') + `</div>
        ${!isMockExamLive ? `<button type="button" class="btn btn-primary btn-block" data-action="submit-match" data-qid="${esc(q.id)}">提交核对全部 ${q.items.length} 个编号</button>` : ''}`;
    } else if (q.type === 'theory' || q.type === 'case') {
      const valStr = typeof ans.userVal === 'string' ? ans.userVal : '';
      const rubric = q.rubricPoints || [];
      const checkedMap = ans.rubricChecked || {};
      const perPoint = rubric.length ? (q.points / rubric.length) : q.points;
      interactionHtml = `
        <div class="fill-box">
          ${q.fillTemplateEn ? `
            <div>
              <button type="button" class="btn btn-soft-amber btn-sm" data-action="toggle-case-tpl" data-qid="${esc(q.id)}">
                ${ans.showCaseTemplate ? '🔽 收起小白填空式英文句架' : '📋 没思路？先看小白填空式英文句架（不剧透具体答案）'}
              </button>
              ${ans.showCaseTemplate ? `<div class="code-template-box">${esc(q.fillTemplateEn)}</div>` : ''}
            </div>
          ` : ''}
          <textarea class="essay-input" id="essay-in-${esc(q.id)}" data-action="type-essay" data-qid="${esc(q.id)}"
            placeholder="建议先用英文关键词或短句写下你的答题要点（哪怕只写几个核心词，再点下方核对采分点自评，印象深10倍！）...">${esc(valStr)}</textarea>
          ${!isMockExamLive && !ans.submitted ? `
            <button type="button" class="btn btn-primary btn-block" data-action="submit-essay" data-qid="${esc(q.id)}">我写好思路了 → 展开采分点自评与7步满分精讲</button>
          ` : ''}
          ${(ans.submitted || isMockExamLive) ? `
            <div class="callout callout-teal" style="white-space:normal;">
              <div style="font-weight:800;margin-bottom:8px;">✅ 采分点自检打分板（勾选你答对的要点，自动算分；当前自评得分：<strong>${Number(ans.scoreEarned || 0).toFixed(1).replace(/\.0$/, '')} / ${q.points} 分</strong>）：</div>
              ${rubric.map(r => `
                <label class="rubric-item">
                  <input type="checkbox" data-action="toggle-rubric" data-qid="${esc(q.id)}" data-rid="${esc(r.id)}" ${checkedMap[r.id] ? 'checked' : ''} />
                  <div>
                    <div style="font-weight:700;font-size:0.9rem;">${esc(r.label)}</div>
                    <div style="font-size:0.84rem;color:var(--ink-secondary);">核心采分词：<code>${esc(r.keywords)}</code> — ${esc(r.text)}</div>
                  </div>
                </label>
              `).join('')}
            </div>
          ` : ''}
        </div>`;
    }

    // Feedback & Error Classification Banner
    let feedbackHtml = '';
    if (ans.submitted && !isMockExamLive) {
      const wrongEntry = state.wrongBook[q.id];
      const currentReason = ans.errorReason || (wrongEntry && wrongEntry.reason) || guessDefaultErrorReason(q);
      if (ans.isCorrect) {
        feedbackHtml = `
          <div class="feedback-box ok">
            <div style="font-weight:800;">🎉 答对啦！（得分：${Number(ans.scoreEarned || q.points).toFixed(1).replace(/\.0$/, '')} / ${q.points} 分）</div>
            <div style="font-size:0.88rem;margin-top:4px;">太棒了！请继续往下看完整的「7步小白秒杀复盘」，并完成第7步的同类小自测巩固手感！
              ${wrongEntry && !wrongEntry.resolved ? `<button type="button" class="btn btn-sm btn-secondary" style="margin-left:8px;" data-action="resolve-wrong" data-qid="${esc(q.id)}">✅ 移出错题待攻克列表</button>` : ''}
            </div>
          </div>`;
      } else {
        feedbackHtml = `
          <div class="feedback-box bad">
            <div style="font-weight:800;">💡 这题没拿满（得分：${Number(ans.scoreEarned || 0).toFixed(1).replace(/\.0$/, '')} / ${q.points} 分）—— 已自动加入【错题本】！</div>
            <div style="font-size:0.86rem;margin-top:4px;">标准答案：<strong>${esc(s7.step5_whyWrong.finalAnswerDisplay)}</strong></div>
            <div style="font-size:0.84rem;margin-top:8px;font-weight:700;">👇 点一下标记你的错因（方便考前按错因集中排雷）：</div>
            <div class="reason-chips">
              ${ERROR_REASONS.map(r => `
                <button type="button" class="reason-chip ${currentReason === r ? 'active' : ''}"
                  data-action="set-reason" data-qid="${esc(q.id)}" data-reason="${esc(r)}">${esc(r)}</button>
              `).join('')}
            </div>
          </div>`;
      }
    }

    // 3-Level Progressive Hint Bar
    const hintBarHtml = !isMockExamLive ? `
      <div class="hint-bar">
        <button type="button" class="hint-btn ${showHint1 ? 'active' : ''}" data-action="set-hint" data-qid="${esc(q.id)}" data-level="1">
          💡 提示1：大白话&信号词
        </button>
        <button type="button" class="hint-btn ${showHint2 ? 'active' : ''}" data-action="set-hint" data-qid="${esc(q.id)}" data-level="2">
          ⚡ 提示2：秒杀公式套路
        </button>
        <button type="button" class="hint-btn ${showFull7 ? 'active' : ''}" data-action="set-hint" data-qid="${esc(q.id)}" data-level="3">
          📖 ${ans.submitted ? '已解锁完整7步解析' : '提示3：揭示完整7步精讲'}
        </button>
        ${ans.submitted ? `<button type="button" class="hint-btn" data-action="reset-q" data-qid="${esc(q.id)}">🔄 清空重做此题</button>` : ''}
      </div>
    ` : '';

    // Progressive 7-Step Walkthrough Content
    let stepsHtml = '';
    if (showHint1 || showHint2 || showFull7) {
      stepsHtml += `<div class="steps7-wrap">`;
      if (showHint1) {
        stepsHtml += `
          <div class="step7-block">
            <div class="step7-title">1）大白话读题（这题到底在问啥？）</div>
            <div style="font-size:0.94rem;">${esc(s7.step1_plain)}</div>
          </div>
          <div class="step7-block">
            <div class="step7-title">2）圈题干信号词/题眼（一眼认出归属）</div>
            <div class="signal-list">
              ${s7.step2_signals.map(sg => `
                <div class="signal-pill">
                  <strong>${esc(sg.word)}</strong> → ${esc(sg.meaning)} <span class="tag tag-neutral">${esc(sg.category)}</span>
                </div>
              `).join('')}
            </div>
          </div>`;
      }
      if (showHint2) {
        stepsHtml += `
          <div class="step7-block formula-block">
            <div class="step7-title">3）专属秒杀公式 / 秒杀套路：${esc(s7.step3_formula.name)}</div>
            <div style="font-weight:800;font-size:0.96rem;margin-bottom:8px;color:#7C2D12;">🎯 公式：${esc(s7.step3_formula.expression)}</div>
            <div style="font-size:0.9rem;">
              <div style="font-weight:700;margin-bottom:4px;">🔍 公式每个符号与步骤大白话拆解：</div>
              ${s7.step3_formula.symbolExplain.map(line => `<div style="margin-bottom:4px;">• ${esc(line)}</div>`).join('')}
              <div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(124,45,18,0.25);"><strong>📌 适用条件：</strong>${esc(s7.step3_formula.condition)}</div>
            </div>
          </div>`;
      }
      if (showFull7) {
        stepsHtml += `
          <div class="step7-block">
            <div class="step7-title">4）手把手一步一步带着做（每步只做一件事）</div>
            <div>
              ${s7.step4_walkthrough.map((w, idx) => `
                <div class="walk-step">
                  <div><strong>第 ${idx + 1} 步：</strong>${esc(w.action)}</div>
                  <div class="walk-why">👉 为什么这样做：${esc(w.why)}</div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="step7-block">
            <div class="step7-title">5）最终标准答案 + 逐项排错 / 常见错法剖析</div>
            <div style="font-weight:800;font-size:0.98rem;color:var(--success);margin-bottom:8px;">✅ 最终答案：${esc(s7.step5_whyWrong.finalAnswerDisplay)}</div>
            ${q.grammarClue ? `<div class="callout callout-amber" style="margin-bottom:8px;">📝 语法与拼写秘籍：${esc(q.grammarClue)} ｜ ${esc(q.spellingTip || '')}</div>` : ''}
            ${q.sentenceTemplates ? `
              <div style="margin-bottom:10px;">
                <div style="font-weight:800;font-size:0.9rem;margin-bottom:4px;">📋 小白可直接背诵套用的英文满分句架：</div>
                <div class="code-template-box">${esc(q.sentenceTemplates.join('\n'))}</div>
              </div>
            ` : ''}
            ${q.modelAnswerEn ? `
              <div style="margin-bottom:10px;">
                <div style="font-weight:800;font-size:0.9rem;">🏆 可直接照抄的英文满分范文：</div>
                <div class="code-template-box">${esc(q.modelAnswerEn)}</div>
                <div style="font-weight:800;font-size:0.9rem;margin-top:8px;">🇨🇳 中文大白话对照：</div>
                <div class="code-template-box" style="background:var(--bg);">${esc(q.modelAnswerCn)}</div>
              </div>
            ` : ''}
            <div style="font-size:0.9rem;">
              ${s7.step5_whyWrong.breakdowns.map(b => `
                <div style="margin-bottom:6px;">• <strong>${esc(b.label)}：</strong>${esc(b.detail)}</div>
              `).join('')}
            </div>
          </div>
          <div class="step7-block">
            <div class="step7-title">6）一眼识别口诀 + 同类题变式 + 最容易踩的坑</div>
            <div style="font-size:0.92rem;display:flex;flex-direction:column;gap:6px;">
              <div>🎵 <strong>一眼识别口诀：</strong><span style="color:var(--u3-accent);font-weight:700;">${esc(s7.step6_summary.mantra)}</span></div>
              <div>🔄 <strong>同类题变式预警：</strong>${esc(s7.step6_summary.variations)}</div>
              <div>⚠️ <strong>考场最易踩的坑：</strong>${esc(s7.step6_summary.pitfall)}</div>
            </div>
          </div>
          <div class="step7-block">
            <div class="step7-title">7）同类小自测（先自己做 → 三级提示 → 分步解析）</div>
            ${renderMiniQuiz(q.id, s7.step7_miniQuiz)}
          </div>`;
      }
      stepsHtml += `</div>`;
    }

    return `
      <article class="q-card" id="qcard-${esc(q.id)}">
        <div class="q-top-meta">
          <div class="q-badges">
            <span class="tag ${q.unit === 'u3' ? 'tag-u3' : 'tag-teal'}">${esc(unitInfo ? unitInfo.code : q.unit)}</span>
            <span class="tag tag-amber">${esc(typeInfo.label)} · ${q.points}分</span>
            <span class="tag tag-neutral">${esc(q.sourceTag || ROLE_META[q.role] || '')}</span>
          </div>
          <button type="button" class="fav-btn ${isFav ? 'is-fav' : ''}" data-action="toggle-fav" data-kind="question" data-id="${esc(q.id)}">
            ${isFav ? '⭐ 已收藏' : '☆ 收藏'}
          </button>
        </div>
        <div class="q-stem">${esc(q.stem)}</div>
        ${interactionHtml}
        ${feedbackHtml}
        ${hintBarHtml}
        ${stepsHtml}
      </article>`;
  }

  function renderMiniQuiz(parentId, mq) {
    if (!mq) return '';
    const ma = state.miniAnswers[parentId] || { submitted: false, isCorrect: false, userVal: '', hintLevel: 0 };
    let inputHtml = '';

    if (mq.type === 'mcq') {
      inputHtml = `<div class="mcq-list" style="margin-top:8px;">` + mq.options.map(o => {
        let cls = 'opt-btn';
        if (ma.submitted) {
          if (o.key === mq.answer) cls += ' correct';
          else if (ma.userVal === o.key) cls += ' wrong';
        } else if (ma.userVal === o.key) {
          cls += ' selected';
        }
        return `
          <button type="button" class="${cls}" style="min-height:44px;padding:9px 12px;"
            data-action="mini-pick" data-qid="${esc(parentId)}" data-val="${esc(o.key)}">
            <span class="opt-key">${esc(o.key)}</span>
            <span>${esc(o.text)}</span>
          </button>`;
      }).join('') + `</div>`;
    } else if (mq.type === 'tf') {
      inputHtml = `<div class="tf-row" style="margin-top:8px;">` + ['T', 'F'].map(k => {
        let cls = 'opt-btn';
        if (ma.submitted) {
          if (k === mq.answer) cls += ' correct';
          else if (ma.userVal === k) cls += ' wrong';
        } else if (ma.userVal === k) {
          cls += ' selected';
        }
        return `
          <button type="button" class="${cls}" style="min-height:44px;padding:9px 12px;"
            data-action="mini-pick" data-qid="${esc(parentId)}" data-val="${k}">
            <span class="opt-key">${k}</span>
            <span style="font-weight:700;">${k === 'T' ? 'T (正确)' : 'F (错误)'}</span>
          </button>`;
      }).join('') + `</div>`;
    } else if (mq.type === 'fill') {
      inputHtml = `
        <div class="fill-box" style="margin-top:8px;">
          <input type="text" class="fill-input" id="mini-fill-${esc(parentId)}" value="${esc(ma.userVal || '')}"
            placeholder="先自己输入英文答案..." data-action="mini-type" data-qid="${esc(parentId)}" autocomplete="off" />
          <button type="button" class="btn btn-primary btn-sm" data-action="mini-submit-fill" data-qid="${esc(parentId)}">核对小自测答案</button>
        </div>`;
    }

    const showH1 = ma.hintLevel >= 1 || ma.submitted;
    const showH2 = ma.hintLevel >= 2 || ma.submitted;
    const showH3 = ma.hintLevel >= 3 || ma.submitted;

    return `
      <div class="mini-quiz-box">
        <div style="font-weight:700;font-size:0.95rem;">${esc(mq.stem)}</div>
        ${inputHtml}
        ${ma.submitted ? `
          <div class="feedback-box ${ma.isCorrect ? 'ok' : 'bad'}" style="padding:10px 12px;">
            <strong>${ma.isCorrect ? '✅ 小自测秒杀成功！你已经彻底掌握这类题啦！' : `💡 小自测标准答案：${esc(mq.answer)}`}</strong>
          </div>
        ` : ''}
        <div class="hint-bar" style="margin-bottom:0;">
          <button type="button" class="hint-btn ${showH1 ? 'active' : ''}" data-action="mini-hint" data-qid="${esc(parentId)}" data-level="1">💡 提示1：找信号词</button>
          <button type="button" class="hint-btn ${showH2 ? 'active' : ''}" data-action="mini-hint" data-qid="${esc(parentId)}" data-level="2">⚡ 提示2：套公式</button>
          <button type="button" class="hint-btn ${showH3 ? 'active' : ''}" data-action="mini-hint" data-qid="${esc(parentId)}" data-level="3">📖 分步解析</button>
        </div>
        ${showH1 ? `<div style="margin-top:8px;font-size:0.88rem;"><strong>💡 信号词提示：</strong>${esc(mq.hint1_signal)}</div>` : ''}
        ${showH2 ? `<div style="margin-top:6px;font-size:0.88rem;color:var(--u3-accent);"><strong>⚡ 秒杀套路：</strong>${esc(mq.hint2_formula)}</div>` : ''}
        ${showH3 ? `
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);font-size:0.88rem;">
            <strong>📖 分步解析（答案：${esc(mq.answer)}）：</strong>
            ${mq.hint3_steps.map(st => `<div style="margin-top:3px;">${esc(st)}</div>`).join('')}
          </div>
        ` : ''}
      </div>`;
  }

  // ==================== VIEWS ====================
  function renderHomeView(stats) {
    const u3Stat = stats.unitStats['u3'] || { pct: 0, doneQ: 0, totalQ: 0 };
    const resume = state.lastStudy;

    return `
      <!-- Pinned Unit 3 Hero Card -->
      <section class="surface-card u3-featured" aria-labelledby="u3-hero-heading">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="tag tag-u3">🔥 第一置顶核心 · 期末最高权重引擎</span>
          <span class="tag tag-amber">Unit 3 完成度 ${u3Stat.pct}%（已刷 ${u3Stat.doneQ}/${u3Stat.totalQ} 题）</span>
        </div>
        <h2 id="u3-hero-heading" style="margin:0 0 8px;font-size:1.25rem;font-weight:900;color:var(--ink);">
          Unit 3：文化模式（高低语境 + Hofstede 四大文化维度）
        </h2>
        <p class="muted-note" style="margin-bottom:12px;">
          纯小白必看：整张期末卷 30 分案例大题的灵魂、Matching 匹配题半壁江山（PPT P51–53）、理论题 2 大必背母题（PPT P54 #3/#4）以及 PPT P51 红星特例（<code>*Low-context cultures rely more on mutual trust</code>）全部集中在本章！零基础第一步先拿稳它！
        </p>
        <div class="progress-track" style="margin-bottom:12px;">
          <div class="progress-fill u3-fill" style="width:${u3Stat.pct}%;"></div>
        </div>
        <div class="grid-2">
          <button type="button" class="btn btn-u3 btn-block" data-action="go-u3" data-sub="lecture">
            🚀 立即进入 Unit 3 小白精讲与秒杀卡
          </button>
          <button type="button" class="btn btn-secondary btn-block" data-action="go-u3" data-sub="quiz">
            🎯 直接刷 Unit 3 必考母题与30分案例特训
          </button>
        </div>
      </section>

      <!-- Overall Progress & Resume Where You Left Off -->
      <section class="surface-card">
        <div class="section-heading">
          <span>📊 我的学习总进度（本机自动保存，断网不丢）</span>
          <span class="tag tag-teal">总完成度 ${stats.overallPct}% · 已刷 ${stats.answeredQ}/${stats.totalQ} 题</span>
        </div>
        <div class="progress-track" style="margin-bottom:12px;">
          <div class="progress-fill" style="width:${stats.overallPct}%;"></div>
        </div>
        ${resume ? `
          <div class="callout callout-teal" style="margin-top:0;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;white-space:normal;">
            <div>
              <strong>⏱️ 断点续学：</strong>上次学到「${esc(resume.title)}」
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="resume-last">一键继续上次进度 →</button>
          </div>
        ` : ''}
        <div class="grid-3">
          <button type="button" class="btn btn-secondary" data-action="go-practice" data-mode="mock">
            💯 100分全真模拟卷
          </button>
          <button type="button" class="btn btn-secondary" data-action="go-practice" data-mode="types" data-type="case">
            🏆 30分案例傻瓜模板特训
          </button>
          <button type="button" class="btn btn-soft-amber" data-action="download-offline">
            📥 下载单文件离线版 (.html)
          </button>
        </div>
      </section>

      <!-- Exam Structure & Foolproof 4-Step Study Roadmap -->
      <section class="surface-card">
        <h2 class="section-heading">🗺️ 纯小白零基础通关路线（按 PPT P2 100分考纲定制）</h2>
        <p class="muted-note">复习范围严格锁定 <strong>Unit 1 – Unit 6 + Unit 8</strong>（PPT 占比 50%，<strong>不含 Unit 7</strong>）。所有题目均按「7步手把手小白秒杀模板」带你做：</p>
        <div class="grid-2">
          <div class="concept-box">
            <div style="font-weight:800;color:var(--u3-accent);">第 1 站：先啃置顶 Unit 3（拿稳40%+底盘）</div>
            <div style="font-size:0.88rem;color:var(--ink-secondary);">把 Hall 高低语境 6 维表（含 P51 红星特例）和 Hofstede 四维度（I-U-P-M）秒杀口诀过一遍，刷完 Unit 3 的 18 道母题与案例。</div>
          </div>
          <div class="concept-box">
            <div style="font-weight:800;color:var(--brand);">第 2 站：扫平 Unit 1/2/4/5/6/8 红字考点</div>
            <div style="font-size:0.88rem;color:var(--ink-secondary);">重点抓冰山洋葱、沟通9要素与4偏见、文化冲击7形式与U曲线、言语风格与5翻译难题、非言语7功能与单多时制、日意营销与标准化/本土化。</div>
          </div>
          <div class="concept-box">
            <div style="font-weight:800;color:var(--brand);">第 3 站：六大题型专项秒杀（主攻案例30+选择30）</div>
            <div style="font-size:0.88rem;color:var(--ink-secondary);">背熟 PPT P47–50 官方10道填空拼写、P52–53 官方匹配题、P54 官方6道理论简答 D-K-E-X 模板，以及案例“4+3填空模板”。</div>
          </div>
          <div class="concept-box">
            <div style="font-weight:800;color:var(--amber);">第 4 站：刷 100 分模拟卷 + 清空错题本</div>
            <div style="font-size:0.88rem;color:var(--ink-secondary);">考前按 30/10/10/10/10/30 权重完整自测 100 分模拟卷，去错题本按“错因标签”把所有红灯题重做变绿！</div>
          </div>
        </div>
      </section>

      <!-- Per-Unit Completion Cards -->
      <section class="surface-card">
        <div class="section-heading">
          <span>📚 各单元学习入口与完成度（Unit 1–6 + Unit 8）</span>
          <span class="tag tag-neutral">严格按PPT排除 Unit 7</span>
        </div>
        <div class="grid-2">
          ${ALL_UNITS.map(u => {
            const st = stats.unitStats[u.id] || { pct: 0, doneQ: 0, totalQ: 0, lectureRead: false };
            return `
              <div class="concept-box" style="${u.pinned ? 'border:1.5px solid hsla(14,76%,46%,0.45);background:#fffaf7;' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="tag ${u.pinned ? 'tag-u3' : 'tag-teal'}">${esc(u.code)} ${u.pinned ? '🔥置顶核心' : ''}</span>
                  <span style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);">完成度 ${st.pct}% (${st.doneQ}/${st.totalQ}题)</span>
                </div>
                <div style="font-weight:800;font-size:1rem;">${esc(u.titleCn)}</div>
                <div style="font-size:0.82rem;color:var(--ink-muted);">${esc(u.pptPages)}</div>
                <div class="progress-track">
                  <div class="progress-fill ${u.pinned ? 'u3-fill' : ''}" style="width:${st.pct}%;"></div>
                </div>
                <button type="button" class="btn ${u.pinned ? 'btn-u3' : 'btn-secondary'} btn-sm btn-block"
                  data-action="open-unit" data-unit="${esc(u.id)}">
                  进入 ${esc(u.code)} 学习与刷题 →
                </button>
              </div>`;
          }).join('')}
        </div>
      </section>

      <!-- Per-Question-Type Weight & Completion Matrix -->
      <section class="surface-card">
        <h2 class="section-heading">🎯 六大考试题型权重（总分 100 分）与专项完成度</h2>
        <div class="grid-2">
          ${TYPE_GUIDES.map(tg => {
            const ts = stats.typeStats[tg.id] || { done: 0, total: 0, pct: 0 };
            const isTop = tg.weight === 30;
            return `
              <div class="concept-box" style="${isTop ? 'border-color:hsla(14,76%,46%,0.35);' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-weight:800;font-size:0.98rem;">${esc(tg.nameCn)}</span>
                  <span class="tag ${isTop ? 'tag-u3' : 'tag-amber'}">${tg.weight} 分 ${isTop ? '🔥最高权重' : ''}</span>
                </div>
                <div style="font-size:0.83rem;color:var(--ink-secondary);">${esc(tg.spec)}</div>
                <div class="progress-track">
                  <div class="progress-fill ${isTop ? 'u3-fill' : ''}" style="width:${ts.pct}%;"></div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px;">
                  <span style="font-size:0.8rem;color:var(--ink-muted);">已练 ${ts.done} / ${ts.total} 题 (${ts.pct}%)</span>
                  <button type="button" class="btn btn-sm btn-secondary" data-action="go-practice" data-mode="types" data-type="${esc(tg.id)}">专项秒杀训练 →</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      </section>`;
  }

  function renderUnitDetail(unitId, subTab, isDedicatedU3Tab) {
    const unit = UNIT_MAP[unitId] || ALL_UNITS[0];
    const uQs = UNIT_QUESTIONS.filter(q => q.unit === unit.id);
    const examplePracticeQs = uQs.filter(q => q.role === 'example' || q.role === 'practice');
    const quizQs = uQs.filter(q => q.role === 'quiz');
    const isRead = !!state.readLectures[unit.id];

    let bodyHtml = '';
    if (subTab === 'lecture') {
      bodyHtml = unit.sections.map(sec => `
        <section class="surface-card">
          <div class="section-heading">
            <span>📖 ${esc(sec.title)}</span>
            <span class="tag tag-neutral">${esc(sec.pptRef)}</span>
          </div>
          <p class="muted-note" style="color:var(--ink);font-size:0.95rem;">${esc(sec.plainIntro)}</p>
          ${sec.visualType ? renderVisualDiagram(sec.visualType) : ''}
          ${sec.table ? `
            <div class="table-wrap">
              <table class="study-table">
                <thead>
                  <tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${sec.table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}
          ${sec.specialAlert ? `<div class="callout ${sec.specialAlert.indexOf('🚨') !== -1 ? 'callout-red' : 'callout-amber'}">${esc(sec.specialAlert)}</div>` : ''}
        </section>
      `).join('') + `
        <div class="surface-card" style="text-align:center;">
          <button type="button" class="btn ${isRead ? 'btn-secondary' : 'btn-primary'} btn-block" data-action="mark-read" data-unit="${esc(unit.id)}">
            ${isRead ? '✅ 已学完本单元讲义（点击可去刷秒杀卡与例题 →）' : '👏 我已看完本单元小白讲义，标记为已学并去看秒杀公式卡 →'}
          </button>
        </div>`;
    } else if (subTab === 'cards') {
      bodyHtml = `
        <section class="surface-card">
          <h3 class="section-heading">⚡ ${esc(unit.code)} 专属秒杀公式 / 秒杀套路卡（一眼就会！）</h3>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${unit.formulaCards.map(fc => {
              const fav = !!state.favorites[fc.id];
              return `
                <div class="concept-box" style="background:#fffdf9;border-color:hsla(24,70%,45%,0.3);">
                  <div class="concept-header">
                    <div style="font-weight:900;font-size:1.03rem;color:var(--u3-accent);">⚡ ${esc(fc.title)}</div>
                    <button type="button" class="fav-btn ${fav ? 'is-fav' : ''}" data-action="toggle-fav" data-kind="formula" data-id="${esc(fc.id)}">
                      ${fav ? '⭐ 已收藏' : '☆ 收藏套路'}
                    </button>
                  </div>
                  <div class="formula-banner">公式：${esc(fc.formula)}</div>
                  <div style="font-size:0.9rem;">
                    <div style="font-weight:700;margin-bottom:4px;">🔍 每个符号与步骤大白话拆解：</div>
                    ${fc.symbolExplain.map(s => `<div style="margin-bottom:4px;">• ${esc(s)}</div>`).join('')}
                  </div>
                  <div style="font-size:0.86rem;color:var(--ink-secondary);"><strong>📌 适用条件：</strong>${esc(fc.condition)}</div>
                  <div class="callout callout-red" style="margin-top:4px;padding:9px 12px;font-size:0.86rem;"><strong>⚠️ 防坑预警：</strong>${esc(fc.pitfall)}</div>
                </div>`;
            }).join('')}
          </div>
        </section>
        <section class="surface-card">
          <h3 class="section-heading">🃏 ${esc(unit.code)} 核心概念速记卡（中英对照 + 人话翻译）</h3>
          <div class="grid-2">
            ${unit.conceptCards.map(cc => {
              const fav = !!state.favorites[cc.id];
              return `
                <div class="concept-box">
                  <div class="concept-header">
                    <div>
                      <div class="concept-term-en">${esc(cc.termEn)}</div>
                      <div class="concept-term-cn">${esc(cc.termCn)} <span class="tag tag-neutral">${esc(cc.pptRef)}</span></div>
                    </div>
                    <button type="button" class="fav-btn ${fav ? 'is-fav' : ''}" data-action="toggle-fav" data-kind="concept" data-id="${esc(cc.id)}">
                      ${fav ? '⭐' : '☆'}
                    </button>
                  </div>
                  <div style="font-size:0.92rem;"><strong>大白话：</strong>${esc(cc.plainExplain)}</div>
                  <div style="font-size:0.84rem;color:var(--ink-secondary);"><strong>题干信号词：</strong><code>${esc(cc.signalWords)}</code></div>
                  <div style="font-size:0.86rem;color:var(--u3-accent);font-weight:700;">🎵 记忆钩子：${esc(cc.memoryHook)}</div>
                </div>`;
            }).join('')}
          </div>
        </section>`;
    } else if (subTab === 'examples') {
      bodyHtml = `
        <div class="callout callout-teal" style="margin-top:0;margin-bottom:14px;white-space:normal;">
          <strong>💡 小白做题指引：</strong>请<strong>先自己点选/输入作答</strong>（卡壳时可点下方「提示1：看信号词」→「提示2：看秒杀套路」），提交后自动解锁<strong>全部7步手把手解析 + 第7步同类小自测</strong>！
        </div>
        ${examplePracticeQs.map(q => renderQuestionCard(q)).join('')}`;
    } else if (subTab === 'quiz') {
      const doneCnt = quizQs.filter(q => state.answers[q.id] && state.answers[q.id].submitted).length;
      bodyHtml = `
        <div class="surface-card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div>
            <strong>🏁 ${esc(unit.code)} 本单元达标小测 ${unit.id === 'u3' ? '& 30分大案例实战营' : ''}</strong>
            <div class="muted-note" style="margin:2px 0 0;">已完成 ${doneCnt} / ${quizQs.length} 题（做错自动进入错题本）</div>
          </div>
          <span class="tag tag-teal">先作答 · 三级提示 · 7步精讲</span>
        </div>
        ${quizQs.map(q => renderQuestionCard(q)).join('')}`;
    }

    const subTabAction = isDedicatedU3Tab ? 'set-u3-sub' : 'set-unit-sub';

    return `
      ${!isDedicatedU3Tab ? `
        <div class="pill-strip" role="tablist" aria-label="选择学习单元">
          ${ALL_UNITS.map(u => `
            <button type="button" class="pill-btn ${u.pinned ? 'u3-pill' : ''} ${u.id === unit.id ? 'active' : ''}"
              data-action="switch-unit" data-unit="${esc(u.id)}">
              ${u.pinned ? '🔥 ' : ''}${esc(u.code)} · ${esc(u.titleCn.split('（')[0])}
            </button>
          `).join('')}
        </div>
      ` : ''}

      <section class="surface-card ${unit.pinned ? 'u3-featured' : ''}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="tag ${unit.pinned ? 'tag-u3' : 'tag-teal'}">${esc(unit.badge)}</span>
          <span class="tag tag-neutral">${esc(unit.pptPages)}</span>
        </div>
        <h2 style="margin:4px 0 6px;font-size:1.2rem;font-weight:900;">${esc(unit.code)}：${esc(unit.titleCn)} <small style="font-weight:600;color:var(--ink-muted);">(${esc(unit.titleEn)})</small></h2>
        <p class="muted-note" style="margin-bottom:10px;">${esc(unit.oneLineSummary)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${unit.examRoles.map(r => `<span class="tag tag-amber">${esc(r)}</span>`).join('')}
        </div>
      </section>

      <div class="sub-tabs cols-4" role="tablist">
        <button type="button" class="sub-tab-btn ${subTab === 'lecture' ? 'active' : ''}" data-action="${subTabAction}" data-sub="lecture">📖 小白讲义</button>
        <button type="button" class="sub-tab-btn ${subTab === 'cards' ? 'active' : ''}" data-action="${subTabAction}" data-sub="cards">⚡ 概念&秒杀卡</button>
        <button type="button" class="sub-tab-btn ${subTab === 'examples' ? 'active' : ''}" data-action="${subTabAction}" data-sub="examples">🎯 例题&练习 (${examplePracticeQs.length})</button>
        <button type="button" class="sub-tab-btn ${subTab === 'quiz' ? 'active' : ''}" data-action="${subTabAction}" data-sub="quiz">🏁 单元小测 (${quizQs.length})</button>
      </div>

      ${bodyHtml}`;
  }

  function renderPracticeAndMockView() {
    const mode = state.practiceMode;
    let contentHtml = '';

    if (mode === 'types') {
      const guide = TYPE_GUIDES.find(g => g.id === state.activeType) || TYPE_GUIDES[0];
      const typeQs = ALL_QUESTIONS.filter(q => q.type === guide.id);
      const doneCnt = typeQs.filter(q => state.answers[q.id] && state.answers[q.id].submitted).length;

      contentHtml = `
        <div class="pill-strip" role="tablist" aria-label="六大题型切换">
          ${TYPE_GUIDES.map(g => `
            <button type="button" class="pill-btn ${g.weight === 30 ? 'u3-pill' : ''} ${g.id === guide.id ? 'active' : ''}"
              data-action="switch-type" data-type="${esc(g.id)}">
              ${g.weight === 30 ? '🔥 ' : ''}${esc(TYPE_META[g.id].short)} (${g.weight}分)
            </button>
          `).join('')}
        </div>

        <section class="surface-card ${guide.weight === 30 ? 'u3-featured' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <h2 style="margin:0;font-size:1.18rem;font-weight:900;">${esc(guide.nameCn)}</h2>
            <span class="tag ${guide.weight === 30 ? 'tag-u3' : 'tag-amber'}">${esc(guide.spec)}</span>
          </div>
          <div class="callout callout-amber" style="margin-top:0;margin-bottom:10px;">📌 <strong>PPT考纲口径：</strong>${esc(guide.pptScopeTip)}</div>
          <p style="font-size:0.94rem;margin:0 0 10px;"><strong>🧠 小白秒杀总纲：</strong>${esc(guide.plainRule)}</p>
          <div class="step7-block formula-block" style="margin-bottom:10px;">
            <div class="step7-title">⚡ 该题型专属三步秒杀操作流</div>
            <div style="font-size:0.9rem;display:flex;flex-direction:column;gap:6px;">
              ${guide.steps.map(st => `<div style="white-space:pre-line;">• ${esc(st)}</div>`).join('')}
            </div>
          </div>
          <div class="step7-block">
            <div class="step7-title">⚠️ 该题型高频丢分雷区清单</div>
            <div style="font-size:0.88rem;display:flex;flex-direction:column;gap:5px;">
              ${guide.trapList.map(tr => `<div>• ${esc(tr)}</div>`).join('')}
            </div>
          </div>
          <div style="margin-top:10px;font-size:0.86rem;font-weight:700;color:var(--brand);">
            专项题库进度：已完成 ${doneCnt} / ${typeQs.length} 题（包含各单元母题与模拟强化题，每题均配齐7步精讲+小自测）
          </div>
        </section>

        ${typeQs.map(q => renderQuestionCard(q)).join('')}`;
    } else {
      // 100-Point Full Mock Exam Mode
      const mockQs = MOCK_EXAM.questions || [];
      let totalEarned = 0;
      let answeredCount = 0;
      const sectionScores = {};

      mockQs.forEach(q => {
        const a = state.answers[q.id];
        if (a && (a.submitted || (a.userVal && (typeof a.userVal === 'string' ? a.userVal.trim() !== '' : Object.keys(a.userVal).length > 0)))) {
          answeredCount++;
        }
        if (a && a.submitted) {
          const sc = Number(a.scoreEarned || 0);
          totalEarned += sc;
          sectionScores[q.sectionId] = (sectionScores[q.sectionId] || 0) + sc;
        }
      });

      contentHtml = `
        <section class="surface-card u3-featured">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:6px;">
            <span class="tag tag-u3">💯 100分全真配比模拟卷（30/10/10/10/10/30）</span>
            <span class="tag tag-teal">已作答 ${answeredCount} / ${mockQs.length} 题</span>
          </div>
          <h2 style="margin:4px 0 6px;font-size:1.2rem;font-weight:900;">${esc(MOCK_EXAM.title)}</h2>
          <p class="muted-note" style="margin-bottom:10px;">${esc(MOCK_EXAM.disclaimer)}</p>

          ${state.mockSubmitted ? `
            <div class="callout callout-teal" style="white-space:normal;margin-bottom:12px;">
              <div style="font-size:1.22rem;font-weight:900;margin-bottom:6px;">
                🏆 本次模拟卷总得分：${totalEarned.toFixed(1).replace(/\.0$/, '')} / 100 分
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
                ${MOCK_EXAM.sections.map(sec => `
                  <span class="tag tag-neutral">${esc(sec.title.split('（')[0])}：<strong>${Number(sectionScores[sec.id] || 0).toFixed(1).replace(/\.0$/, '')} / ${sec.totalPoints}分</strong></span>
                `).join('')}
              </div>
              <div style="font-size:0.88rem;">💡 所有未满分的题目已自动归入【错题本】，下方每道题已全部解锁「7步小白秒杀精讲 + 同类小自测」！对于理论题和案例题，你可以勾选/调整采分点复选框来校准主观题自评分数！</div>
            </div>
          ` : `
            <div class="callout callout-amber" style="margin-top:0;margin-bottom:12px;white-space:normal;">
              📝 <strong>小白模考建议：</strong>既可以像真实考试一样全部选填完再点底部/顶部的「一键交卷算总分」，也可以边做边看提示分步突破！所有草稿自动保存在本机。
            </div>
          `}

          <div class="grid-2">
            <button type="button" class="btn btn-u3 btn-block" data-action="submit-mock-all">
              ${state.mockSubmitted ? '🔄 重新核算 100 分模拟卷总分' : '✅ 一键交卷判分 & 解锁全卷7步精讲'}
            </button>
            <button type="button" class="btn btn-secondary btn-block" data-action="reset-mock-all">
              🧹 清空模拟卷作答重新再刷一遍
            </button>
          </div>

          ${state.mockHistory.length ? `
            <div style="margin-top:10px;font-size:0.83rem;color:var(--ink-secondary);">
              📈 历史模考成绩记录：${state.mockHistory.slice(-5).map(h => `${h.date}（<strong>${h.score}分</strong>）`).join(' ｜ ')}
            </div>
          ` : ''}
        </section>

        ${MOCK_EXAM.sections.map(sec => {
          const secQs = mockQs.filter(q => q.sectionId === sec.id);
          return `
            <div class="surface-card" style="background:var(--bg-subtle);padding:12px 16px;">
              <h3 style="margin:0;font-size:1.05rem;font-weight:900;">${esc(sec.title)}</h3>
            </div>
            ${secQs.map(q => renderQuestionCard(q, { mockLive: !state.mockSubmitted })).join('')}
          `;
        }).join('')}

        ${!state.mockSubmitted ? `
          <div class="surface-card">
            <button type="button" class="btn btn-u3 btn-block" data-action="submit-mock-all">
              ✅ 我做完了！立即交卷算分（满分100分）并查看每题7步秒杀解析
            </button>
          </div>
        ` : ''}`;
    }

    return `
      <div class="sub-tabs" role="tablist">
        <button type="button" class="sub-tab-btn ${mode === 'types' ? 'active' : ''}" data-action="set-practice-mode" data-mode="types">🎯 六大题型专项训练</button>
        <button type="button" class="sub-tab-btn ${mode === 'mock' ? 'active' : ''}" data-action="set-practice-mode" data-mode="mock">💯 100分全真模拟卷</button>
      </div>
      ${contentHtml}`;
  }

  function renderToolsView(stats) {
    const sub = state.toolsSubTab;
    let body = '';

    if (sub === 'wrong') {
      const wrongIds = Object.keys(state.wrongBook).filter(id => QUESTION_MAP[id] && state.wrongBook[id]);
      const filtered = wrongIds.filter(id => {
        const entry = state.wrongBook[id];
        const q = QUESTION_MAP[id];
        if (state.wrongFilterUnit !== 'all' && q.unit !== state.wrongFilterUnit) return false;
        if (state.wrongFilterType !== 'all' && q.type !== state.wrongFilterType) return false;
        if (state.wrongFilterReason !== 'all' && entry.reason !== state.wrongFilterReason) return false;
        return true;
      });

      body = `
        <section class="surface-card">
          <div class="section-heading">
            <span>📓 智能错题本（待攻克 ${stats.activeWrongCount} 题 / 累计记录 ${wrongIds.length} 题）</span>
          </div>
          <p class="muted-note">所有答错或主观自评未达标的题目都会自动收进这里。按「单元 / 题型 / 错因」精准筛选，重做答对后可标记为已攻克！</p>
          <div class="grid-3">
            <select class="fill-input" style="min-height:42px;padding:6px 10px;font-size:0.88rem;" data-action="filter-wrong-unit">
              <option value="all" ${state.wrongFilterUnit === 'all' ? 'selected' : ''}>全部单元 (Unit 1-6, 8)</option>
              ${ALL_UNITS.map(u => `<option value="${u.id}" ${state.wrongFilterUnit === u.id ? 'selected' : ''}>${esc(u.code)} ${u.pinned ? '🔥' : ''}</option>`).join('')}
            </select>
            <select class="fill-input" style="min-height:42px;padding:6px 10px;font-size:0.88rem;" data-action="filter-wrong-type">
              <option value="all" ${state.wrongFilterType === 'all' ? 'selected' : ''}>全部六大题型</option>
              ${Object.keys(TYPE_META).map(t => `<option value="${t}" ${state.wrongFilterType === t ? 'selected' : ''}>${esc(TYPE_META[t].label)}</option>`).join('')}
            </select>
            <select class="fill-input" style="min-height:42px;padding:6px 10px;font-size:0.88rem;" data-action="filter-wrong-reason">
              <option value="all" ${state.wrongFilterReason === 'all' ? 'selected' : ''}>全部错因归类</option>
              ${ERROR_REASONS.map(r => `<option value="${esc(r)}" ${state.wrongFilterReason === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
            </select>
          </div>
        </section>
        ${filtered.length === 0 ? `
          <div class="surface-card" style="text-align:center;padding:32px 16px;">
            <div style="font-size:2rem;margin-bottom:8px;">🌟</div>
            <div style="font-weight:800;font-size:1.05rem;">当前筛选条件下没有错题！</div>
            <p class="muted-note" style="margin-top:6px;">去刷「Unit 3 置顶核心」或「100分全真模拟卷」，做错的题目会自动帮你收集到这里。</p>
          </div>
        ` : filtered.map(id => {
          const entry = state.wrongBook[id];
          const q = QUESTION_MAP[id];
          return `
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin:0 4px 6px;flex-wrap:wrap;gap:6px;">
                <span class="tag ${entry.resolved ? 'tag-teal' : 'tag-red'}">
                  ${entry.resolved ? '✅ 已重做攻克' : `🔥 待攻克 · 错因：${esc(entry.reason || '概念张冠李戴')}`}
                </span>
                <button type="button" class="btn btn-sm btn-secondary" data-action="remove-wrong" data-qid="${esc(id)}">🗑️ 从错题本移除</button>
              </div>
              ${renderQuestionCard(q)}
            </div>`;
        }).join('')}`;
    } else if (sub === 'fav') {
      const favIds = Object.keys(state.favorites).filter(id => state.favorites[id]);
      const favConcepts = [];
      const favFormulas = [];
      ALL_UNITS.forEach(u => {
        u.conceptCards.forEach(c => { if (state.favorites[c.id]) favConcepts.push({ unit: u, card: c }); });
        u.formulaCards.forEach(f => { if (state.favorites[f.id]) favFormulas.push({ unit: u, card: f }); });
      });
      const favQuestions = favIds.filter(id => QUESTION_MAP[id]).map(id => QUESTION_MAP[id]);

      body = `
        <section class="surface-card">
          <h2 class="section-heading">⭐ 我的考前急救收藏夹（共 ${favIds.length} 项）</h2>
          <p class="muted-note">进考场前15分钟，打开这里只看你收藏的秒杀公式卡、易混概念卡和重点母题！</p>
        </section>
        ${favIds.length === 0 ? `
          <div class="surface-card" style="text-align:center;padding:32px 16px;">
            <div style="font-size:2rem;margin-bottom:8px;">⭐</div>
            <div style="font-weight:800;">还没有收藏内容哦</div>
            <p class="muted-note" style="margin-top:6px;">在任意概念卡、秒杀公式卡或题目右上角点「☆ 收藏」，就能收进考前急救包！</p>
          </div>
        ` : ''}
        ${favFormulas.length ? `
          <section class="surface-card">
            <h3 class="section-heading">⚡ 收藏的秒杀公式卡 (${favFormulas.length})</h3>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${favFormulas.map(({ unit, card }) => `
                <div class="concept-box" style="background:#fffdf9;">
                  <div class="concept-header">
                    <div style="font-weight:800;color:var(--u3-accent);">[${esc(unit.code)}] ${esc(card.title)}</div>
                    <button type="button" class="fav-btn is-fav" data-action="toggle-fav" data-kind="formula" data-id="${esc(card.id)}">⭐ 取消</button>
                  </div>
                  <div class="formula-banner">${esc(card.formula)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
        ${favConcepts.length ? `
          <section class="surface-card">
            <h3 class="section-heading">🃏 收藏的核心概念卡 (${favConcepts.length})</h3>
            <div class="grid-2">
              ${favConcepts.map(({ unit, card }) => `
                <div class="concept-box">
                  <div class="concept-header">
                    <div class="concept-term-en">[${esc(unit.code)}] ${esc(card.termEn)} (${esc(card.termCn)})</div>
                    <button type="button" class="fav-btn is-fav" data-action="toggle-fav" data-kind="concept" data-id="${esc(card.id)}">⭐</button>
                  </div>
                  <div style="font-size:0.9rem;">${esc(card.plainExplain)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}
        ${favQuestions.map(q => renderQuestionCard(q)).join('')}`;
    } else {
      body = `
        <section class="surface-card u3-featured">
          <h2 class="section-heading">📥 离线版保存 & 进度管理（断网/飞行模式照常刷题）</h2>
          <p class="muted-note">双保险离线机制：① 在线网址已内置 PWA 离线缓存，打开一次后手机没网刷新也能正常用；② 点击下方按钮可直接把<strong>完整单文件离线版 (.html)</strong> 保存到手机或电脑本地，双击或用任意浏览器打开即享100%完整题库与本机进度保存！</p>
          <div class="grid-2">
            <button type="button" class="btn btn-u3 btn-block" data-action="download-offline">
              📥 一键下载完整单文件离线版 (.html)
            </button>
            <button type="button" class="btn btn-secondary btn-block" data-action="export-progress">
              💾 导出学习进度备份文件 (.json)
            </button>
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              📂 导入恢复学习进度备份
              <input type="file" accept=".json,application/json" style="display:none;" data-action="import-progress" />
            </label>
            <button type="button" class="btn btn-secondary btn-sm" style="color:var(--danger);" data-action="reset-all-progress">
              ⚠️ 清空本机所有学习记录
            </button>
          </div>
        </section>

        <section class="surface-card">
          <h2 class="section-heading">📘 一页小白极简使用说明（一鸣专属速成指南）</h2>
          <div style="display:flex;flex-direction:column;gap:12px;font-size:0.93rem;">
            <div class="step7-block">
              <div class="step7-title">1. 纯小白第一步先学什么？</div>
              <div>直接点底部导航栏第 2 个按钮<strong>「🔥 Unit 3」</strong>！先看 10 分钟「小白讲义」和「概念&秒杀卡」，再做其余 6 个单元（Unit 1 → 2 → 4 → 5 → 6 → 8，<strong>Unit 7 不考已自动排除</strong>）。遇到任何英文术语别慌，本站全部配了大白话人话解释和一眼识别口诀。</div>
            </div>
            <div class="step7-block formula-block">
              <div class="step7-title">2. 重中之重 Unit 3 怎么学最提分？</div>
              <div>① 先背死<strong>「高低语境 6 维对比 + PPT P51 红星特例（*Low-context cultures rely more on mutual trust）」</strong>；<br/>② 再背死<strong>「Hofstede 四维度 I-U-P-M 口诀 + UA反比公式（High UA = Low Tolerance = Dangerous）」</strong>；<br/>③ 亲手点完 Unit 3 里的两道 PPT 官方 Matching 原题（P52 & P53）和两道 15 分大案例填空模板，这一个单元就能直接辐射全卷 40 分以上！</div>
            </div>
            <div class="step7-block">
              <div class="step7-title">3. 每道题的「三级提示 + 7步模板」怎么用？</div>
              <div>做题时<strong>千万别上来就看答案</strong>！卡壳了先点<strong>「💡提示1：看信号词」</strong>，还不会再点<strong>「⚡提示2：看秒杀公式」</strong>自己推答案；提交后认真看第5步排错、第6步防坑口诀，最后顺手把<strong>「第7步：同类小自测」</strong>做对，才算真正吃透一类题！</div>
            </div>
            <div class="step7-block">
              <div class="step7-title">4. 考前一天怎么刷 100 分模拟卷冲刺？</div>
              <div>点底部<strong>「🎯 刷题&模考 → 💯 100分全真模拟卷」</strong>，一口气做完 15道选择(30分)+5道判断(10分)+5空填空(10分)+10号匹配(10分)+2道理论(10分)+2道案例(30分) → 点一键交卷 → 去<strong>「📓 错题本」</strong>把所有红灯错题重做清零，最后看一遍「题型专项 → 理论题6大母题 & 案例题傻瓜句架」即可自信上考场！</div>
            </div>
          </div>
        </section>`;
    }

    return `
      <div class="sub-tabs cols-3" role="tablist">
        <button type="button" class="sub-tab-btn ${sub === 'wrong' ? 'active' : ''}" data-action="set-tools-sub" data-sub="wrong">📓 错题本 (${stats.activeWrongCount})</button>
        <button type="button" class="sub-tab-btn ${sub === 'fav' ? 'active' : ''}" data-action="set-tools-sub" data-sub="fav">⭐ 收藏夹 (${Object.keys(state.favorites).length})</button>
        <button type="button" class="sub-tab-btn ${sub === 'guide' ? 'active' : ''}" data-action="set-tools-sub" data-sub="guide">📥 离线版&指南</button>
      </div>
      ${body}`;
  }

  // ==================== GLOBAL KEYWORD SEARCH MODAL ====================
  function renderSearchModal() {
    if (!searchOpen) return '';
    const q = normalizeText(searchQuery);
    let resultsHtml = '';

    if (!q) {
      resultsHtml = `
        <div class="muted-note" style="margin-top:12px;">
          💡 试试搜任意中英文关键词（如：<code>mutual trust</code>、<code>Hofstede</code>、<code>onion</code>、<code>taboos</code>、<code>M-time</code>、<code>U曲线</code>、<code>Localization</code>、<code>案例</code>）...
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          ${['Low-context', 'Uncertainty avoidance', 'Power distance', 'onion', 'taboos', 'self-effacement', 'Polychronic', 'Localization', 'Ethnocentrism', 'U-curve'].map(kw =>
            `<button type="button" class="reason-chip" style="border-color:var(--border-strong);" data-action="quick-search" data-kw="${esc(kw)}">${esc(kw)}</button>`
          ).join('')}
        </div>`;
    } else {
      const matchedCards = [];
      ALL_UNITS.forEach(u => {
        u.conceptCards.forEach(c => {
          const hay = `${c.termEn} ${c.termCn} ${c.plainExplain} ${c.signalWords} ${c.memoryHook}`.toLowerCase();
          if (hay.indexOf(q) !== -1) matchedCards.push({ kind: '概念卡', unit: u, title: `${c.termEn}（${c.termCn}）`, desc: c.plainExplain });
        });
        u.formulaCards.forEach(f => {
          const hay = `${f.title} ${f.formula} ${f.symbolExplain.join(' ')} ${f.pitfall}`.toLowerCase();
          if (hay.indexOf(q) !== -1) matchedCards.push({ kind: '秒杀公式', unit: u, title: f.title, desc: f.formula });
        });
      });

      const matchedQs = ALL_QUESTIONS.filter(item => {
        const hay = `${item.stem} ${item.answer || ''} ${item.steps7.step1_plain} ${item.steps7.step3_formula.expression} ${item.steps7.step6_summary.mantra} ${item.modelAnswerEn || ''}`.toLowerCase();
        return hay.indexOf(q) !== -1;
      }).slice(0, 20);

      resultsHtml = `
        <div style="margin-top:12px;max-height:65vh;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:0.84rem;font-weight:700;color:var(--ink-muted);">
            找到 ${matchedCards.length} 张概念/秒杀卡，${matchedQs.length} 道相关题目：
          </div>
          ${matchedCards.map(mc => `
            <div class="concept-box" style="padding:11px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="tag ${mc.unit.pinned ? 'tag-u3' : 'tag-teal'}">${esc(mc.unit.code)} · ${esc(mc.kind)}</span>
                <button type="button" class="btn btn-sm btn-secondary" data-action="jump-unit-cards" data-unit="${esc(mc.unit.id)}">查看所在单元 →</button>
              </div>
              <div style="font-weight:800;font-size:0.95rem;">${esc(mc.title)}</div>
              <div style="font-size:0.86rem;color:var(--ink-secondary);">${esc(mc.desc)}</div>
            </div>
          `).join('')}
          ${matchedQs.map(mq => `
            <div class="concept-box" style="padding:11px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span class="tag tag-amber">${esc((UNIT_MAP[mq.unit] || {}).code || mq.unit)} · ${esc(TYPE_META[mq.type].label)} (${mq.points}分)</span>
                <button type="button" class="btn btn-sm btn-primary" data-action="jump-question" data-qid="${esc(mq.id)}">直达此题练习 →</button>
              </div>
              <div style="font-weight:700;font-size:0.9rem;">${esc(mq.stem.slice(0, 130))}${mq.stem.length > 130 ? '...' : ''}</div>
              <div style="font-size:0.83rem;color:var(--ink-secondary);">大白话：${esc(mq.steps7.step1_plain)}</div>
            </div>
          `).join('')}
          ${matchedCards.length === 0 && matchedQs.length === 0 ? `<div class="callout callout-amber">未找到包含「${esc(searchQuery)}」的内容，换个英文原词或中文简称试试！</div>` : ''}
        </div>`;
    }

    return `
      <div class="modal-backdrop" id="search-backdrop" data-action="close-search-backdrop">
        <div class="modal-panel" role="dialog" aria-modal="true" aria-label="全局关键词搜索">
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="search" id="global-search-input" class="search-input" value="${esc(searchQuery)}"
              placeholder="搜中英术语、PPT考点、秒杀口诀或题目关键词..." autocomplete="off" />
            <button type="button" class="btn btn-secondary btn-sm" data-action="close-search">关闭</button>
          </div>
          ${resultsHtml}
        </div>
      </div>`;
  }

  // ==================== OFFLINE SINGLE-FILE SELF-DOWNLOADER ====================
  function downloadOfflineHtml() {
    try {
      // If a prebuilt standalone file exists on same origin, try fetching it; otherwise build clean standalone HTML right from current runtime!
      const buildFromRuntime = () => {
        const cssTags = Array.from(document.querySelectorAll('style')).map(s => s.textContent).join('\n');
        const linkEl = document.querySelector('link[rel="stylesheet"]');
        const gatherCss = linkEl
          ? fetch(linkEl.href).then(r => r.text()).catch(() => cssTags)
          : Promise.resolve(cssTags);

        gatherCss.then(cssText => {
          const inlineDataScript = [
            'window.IBC_OFFLINE_STANDALONE = true;',
            'window.IBC_UNITS = ' + JSON.stringify(window.IBC_UNITS) + ';',
            'window.IBC_TYPE_GUIDES = ' + JSON.stringify(window.IBC_TYPE_GUIDES) + ';',
            'window.IBC_QUESTIONS_U3 = ' + JSON.stringify(window.IBC_QUESTIONS_U3) + ';',
            'window.IBC_QUESTIONS_U1_U2_U4 = ' + JSON.stringify(window.IBC_QUESTIONS_U1_U2_U4) + ';',
            'window.IBC_QUESTIONS_U5_U6_U8 = ' + JSON.stringify(window.IBC_QUESTIONS_U5_U6_U8) + ';',
            'window.IBC_MOCK_EXAM = ' + JSON.stringify(window.IBC_MOCK_EXAM) + ';'
          ].join('\n');

          const appFnSrc = '(' + arguments.callee.caller_root_src + ')();';
          const htmlDoc = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>跨文化商务交流 · 期末小白秒杀复习站（完整单文件离线版）</title>
<style>${cssText}</style>
</head>
<body>
<div id="app"></div>
<script>${inlineDataScript}<\/script>
<script>(${window.__IBC_APP_FACTORY__.toString()})();<\/script>
</body>
</html>`;
          const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = '跨文化商务交流_期末小白秒杀复习站_离线完整版.html';
          document.body.appendChild(a);
          a.click();
          setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }, 500);
        });
      };

      if (window.IBC_OFFLINE_STANDALONE) {
        const blob = new Blob(['<!DOCTYPE html>\n' + document.documentElement.outerHTML], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '跨文化商务交流_期末小白秒杀复习站_离线完整版.html';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
        return;
      }

      fetch('./offline-standalone.html')
        .then(res => {
          if (!res.ok) throw new Error('fallback');
          return res.blob();
        })
        .then(blob => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = '跨文化商务交流_期末小白秒杀复习站_离线完整版.html';
          document.body.appendChild(a);
          a.click();
          setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
        })
        .catch(() => buildFromRuntime());
    } catch (err) {
      alert('离线单文件打包失败，请直接用浏览器菜单“另存为网页”保存即可离线使用。');
    }
  }

  // ==================== EVALUATION HELPERS ====================
  function evaluateQuestion(q, userVal, forceSubmit) {
    const prev = state.answers[q.id] || {};
    let isCorrect = false;
    let scoreEarned = 0;

    if (q.type === 'mcq' || q.type === 'tf') {
      isCorrect = userVal === q.answer;
      scoreEarned = isCorrect ? q.points : 0;
    } else if (q.type === 'fill') {
      isCorrect = checkFillCorrect(q, userVal);
      scoreEarned = isCorrect ? q.points : 0;
    } else if (q.type === 'match') {
      const map = (userVal && typeof userVal === 'object') ? userVal : {};
      let rightCnt = 0;
      q.items.forEach(it => {
        if (map[it.num] === it.answer) rightCnt++;
      });
      scoreEarned = rightCnt;
      isCorrect = rightCnt === q.items.length;
    } else if (q.type === 'theory' || q.type === 'case') {
      const rubric = q.rubricPoints || [];
      const checked = Object.assign({}, prev.rubricChecked || {});
      const txt = normalizeText(typeof userVal === 'string' ? userVal : '');
      // Auto-check rubric items if user typed matching keywords and hasn't manually checked yet
      if (txt && Object.keys(checked).length === 0) {
        rubric.forEach(r => {
          const kws = (r.keywords || '').split('/').map(s => normalizeText(s.replace(/\(.*?\)/g, ''))).filter(Boolean);
          const hit = kws.some(kw => {
            const token = kw.split(/[, ]+/).find(w => w.length >= 4);
            return token && txt.indexOf(token) !== -1;
          });
          if (hit) checked[r.id] = true;
        });
      }
      const checkedCount = rubric.filter(r => checked[r.id]).length;
      scoreEarned = rubric.length ? Math.round((checkedCount / rubric.length) * q.points * 10) / 10 : 0;
      isCorrect = scoreEarned >= q.points * 0.8;
      prev.rubricChecked = checked;
    }

    const submitted = forceSubmit !== false;
    const reason = prev.errorReason || guessDefaultErrorReason(q);

    state.answers[q.id] = Object.assign({}, prev, {
      userVal,
      submitted,
      isCorrect,
      scoreEarned,
      errorReason: reason,
      hintLevel: submitted ? 3 : (prev.hintLevel || 0)
    });

    if (submitted) {
      if (!isCorrect) {
        state.wrongBook[q.id] = {
          addedAt: Date.now(),
          reason,
          resolved: false
        };
      } else if (state.wrongBook[q.id]) {
        state.wrongBook[q.id].resolved = true;
      }
    }
    saveState();
  }

  // ==================== MAIN RENDER ====================
  function renderApp() {
    const root = document.getElementById('app');
    if (!root) return;
    const stats = getProgressStats();

    let mainHtml = '';
    if (state.tab === 'home') {
      mainHtml = renderHomeView(stats);
    } else if (state.tab === 'u3') {
      mainHtml = renderUnitDetail('u3', state.u3SubTab, true);
    } else if (state.tab === 'units') {
      mainHtml = renderUnitDetail(state.activeUnitId, state.unitSubTab, false);
    } else if (state.tab === 'practice') {
      mainHtml = renderPracticeAndMockView();
    } else if (state.tab === 'tools') {
      mainHtml = renderToolsView(stats);
    }

    root.innerHTML = `
      <header class="top-header">
        <div class="top-header-inner">
          <div class="brand-group" data-action="nav-tab" data-tab="home">
            <div class="brand-mark">IBC</div>
            <div class="brand-titles">
              <h1>跨文化商务交流 · 小白秒杀站</h1>
              <span class="brand-subtitle">Unit 1–6 + 8 全覆盖 · Unit 3 置顶 · 7步手把手带做</span>
            </div>
          </div>
          <div class="header-actions">
            <button type="button" class="icon-pill-btn u3-quick" data-action="nav-tab" data-tab="u3" id="top-u3-btn">
              🔥 <span>Unit 3</span>
            </button>
            <button type="button" class="icon-pill-btn" data-action="open-search" id="top-search-btn">
              🔍 <span class="hide-xs">搜考点</span>
            </button>
            <button type="button" class="icon-pill-btn" data-action="download-offline" id="top-offline-btn">
              📥 <span class="hide-xs">离线版</span>
            </button>
          </div>
        </div>
      </header>

      <main class="app-main" id="main-content">
        ${mainHtml}
      </main>

      <nav class="bottom-nav" aria-label="主导航栏">
        <div class="bottom-nav-inner">
          <button type="button" class="nav-tab ${state.tab === 'home' ? 'active' : ''}" data-action="nav-tab" data-tab="home" id="nav-home">
            <span class="nav-icon">🏠</span>
            <span>首页路线</span>
          </button>
          <button type="button" class="nav-tab u3-nav ${state.tab === 'u3' ? 'active' : ''}" data-action="nav-tab" data-tab="u3" id="nav-u3">
            <span class="nav-icon">🔥</span>
            <span>Unit 3核心</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'units' ? 'active' : ''}" data-action="nav-tab" data-tab="units" id="nav-units">
            <span class="nav-icon">📚</span>
            <span>各单元</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'practice' ? 'active' : ''}" data-action="nav-tab" data-tab="practice" id="nav-practice">
            <span class="nav-icon">🎯</span>
            <span>题型&模考</span>
          </button>
          <button type="button" class="nav-tab ${state.tab === 'tools' ? 'active' : ''}" data-action="nav-tab" data-tab="tools" id="nav-tools">
            <span class="nav-icon">📓</span>
            <span>错题&离线</span>
            ${stats.activeWrongCount > 0 ? `<span class="nav-badge">${stats.activeWrongCount}</span>` : ''}
          </button>
        </div>
      </nav>

      ${renderSearchModal()}
    `;

    if (searchOpen) {
      const inp = document.getElementById('global-search-input');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        inp.setSelectionRange(len, len);
      }
    }
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener('click', function (e) {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');

    if (action === 'nav-tab') {
      state.tab = target.getAttribute('data-tab');
      saveState();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'go-u3') {
      state.tab = 'u3';
      state.u3SubTab = target.getAttribute('data-sub') || 'lecture';
      recordResume('Unit 3 置顶核心 (' + state.u3SubTab + ')', { tab: 'u3', u3SubTab: state.u3SubTab });
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'open-unit') {
      const uid = target.getAttribute('data-unit');
      if (uid === 'u3') {
        state.tab = 'u3';
        state.u3SubTab = 'lecture';
        recordResume('Unit 3 置顶核心讲义', { tab: 'u3', u3SubTab: 'lecture' });
      } else {
        state.tab = 'units';
        state.activeUnitId = uid;
        state.unitSubTab = 'lecture';
        recordResume((UNIT_MAP[uid] ? UNIT_MAP[uid].code : uid) + ' 小白讲义', { tab: 'units', activeUnitId: uid, unitSubTab: 'lecture' });
      }
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'switch-unit') {
      const uid = target.getAttribute('data-unit');
      state.activeUnitId = uid;
      recordResume((UNIT_MAP[uid] ? UNIT_MAP[uid].code : uid) + ' 学习', { tab: 'units', activeUnitId: uid, unitSubTab: state.unitSubTab });
      renderApp();
    } else if (action === 'set-u3-sub') {
      state.u3SubTab = target.getAttribute('data-sub');
      recordResume('Unit 3 置顶核心 · ' + state.u3SubTab, { tab: 'u3', u3SubTab: state.u3SubTab });
      renderApp();
    } else if (action === 'set-unit-sub') {
      state.unitSubTab = target.getAttribute('data-sub');
      const u = UNIT_MAP[state.activeUnitId];
      recordResume((u ? u.code : '') + ' · ' + state.unitSubTab, { tab: 'units', activeUnitId: state.activeUnitId, unitSubTab: state.unitSubTab });
      renderApp();
    } else if (action === 'mark-read') {
      const uid = target.getAttribute('data-unit');
      state.readLectures[uid] = true;
      if (uid === 'u3') state.u3SubTab = 'cards';
      else state.unitSubTab = 'cards';
      saveState();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'go-practice') {
      state.tab = 'practice';
      state.practiceMode = target.getAttribute('data-mode') || 'types';
      if (target.getAttribute('data-type')) state.activeType = target.getAttribute('data-type');
      recordResume(state.practiceMode === 'mock' ? '100分全真模拟卷' : '题型专项训练', { tab: 'practice', practiceMode: state.practiceMode, activeType: state.activeType });
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'set-practice-mode') {
      state.practiceMode = target.getAttribute('data-mode');
      recordResume(state.practiceMode === 'mock' ? '100分全真模拟卷' : '六大题型专项训练', { tab: 'practice', practiceMode: state.practiceMode });
      renderApp();
    } else if (action === 'switch-type') {
      state.activeType = target.getAttribute('data-type');
      recordResume(TYPE_META[state.activeType].label + '专项训练', { tab: 'practice', practiceMode: 'types', activeType: state.activeType });
      renderApp();
    } else if (action === 'set-tools-sub') {
      state.toolsSubTab = target.getAttribute('data-sub');
      saveState();
      renderApp();
    } else if (action === 'resume-last') {
      if (state.lastStudy) {
        Object.assign(state, {
          tab: state.lastStudy.tab || 'u3',
          activeUnitId: state.lastStudy.activeUnitId || state.activeUnitId,
          unitSubTab: state.lastStudy.unitSubTab || state.unitSubTab,
          u3SubTab: state.lastStudy.u3SubTab || state.u3SubTab,
          practiceMode: state.lastStudy.practiceMode || state.practiceMode,
          activeType: state.lastStudy.activeType || state.activeType
        });
        saveState();
        renderApp();
        if (state.lastStudy.qid) {
          setTimeout(() => {
            const el = document.getElementById('qcard-' + state.lastStudy.qid);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 80);
        }
      }
    } else if (action === 'pick-mcq' || action === 'pick-tf') {
      const qid = target.getAttribute('data-qid');
      const val = target.getAttribute('data-val');
      const isMock = target.getAttribute('data-mock') === '1';
      const q = QUESTION_MAP[qid];
      if (!q) return;
      if (isMock) {
        state.answers[qid] = Object.assign({}, state.answers[qid] || {}, { userVal: val, submitted: false });
        saveState();
      } else {
        evaluateQuestion(q, val, true);
        recordResume(`${(UNIT_MAP[q.unit] || {}).code || ''} ${TYPE_META[q.type].label}`, { tab: state.tab, activeUnitId: state.activeUnitId, unitSubTab: state.unitSubTab, u3SubTab: state.u3SubTab, practiceMode: state.practiceMode, activeType: state.activeType, qid });
      }
      renderApp();
    } else if (action === 'submit-fill') {
      const qid = target.getAttribute('data-qid');
      const q = QUESTION_MAP[qid];
      const inp = document.getElementById('fill-in-' + qid);
      const val = inp ? inp.value : ((state.answers[qid] || {}).userVal || '');
      if (!String(val).trim()) {
        if (inp) inp.focus();
        return;
      }
      evaluateQuestion(q, val, true);
      recordResume(`${(UNIT_MAP[q.unit] || {}).code || ''} 填空题`, { tab: state.tab, qid });
      renderApp();
    } else if (action === 'pick-match') {
      const qid = target.getAttribute('data-qid');
      const num = target.getAttribute('data-num');
      const box = target.getAttribute('data-box');
      const cur = state.answers[qid] || { userVal: {} };
      const map = Object.assign({}, (cur.userVal && typeof cur.userVal === 'object') ? cur.userVal : {});
      map[num] = box;
      state.answers[qid] = Object.assign({}, cur, { userVal: map, submitted: false });
      saveState();
      renderApp();
    } else if (action === 'submit-match') {
      const qid = target.getAttribute('data-qid');
      const q = QUESTION_MAP[qid];
      const map = (state.answers[qid] && typeof state.answers[qid].userVal === 'object') ? state.answers[qid].userVal : {};
      evaluateQuestion(q, map, true);
      recordResume(`${(UNIT_MAP[q.unit] || {}).code || ''} Matching匹配题`, { tab: state.tab, qid });
      renderApp();
    } else if (action === 'toggle-case-tpl') {
      const qid = target.getAttribute('data-qid');
      const cur = state.answers[qid] || {};
      state.answers[qid] = Object.assign({}, cur, { showCaseTemplate: !cur.showCaseTemplate });
      saveState();
      renderApp();
    } else if (action === 'submit-essay') {
      const qid = target.getAttribute('data-qid');
      const q = QUESTION_MAP[qid];
      const inp = document.getElementById('essay-in-' + qid);
      const val = inp ? inp.value : ((state.answers[qid] || {}).userVal || '');
      evaluateQuestion(q, val, true);
      recordResume(`${(UNIT_MAP[q.unit] || {}).code || ''} ${TYPE_META[q.type].label}`, { tab: state.tab, qid });
      renderApp();
    } else if (action === 'toggle-rubric') {
      const qid = target.getAttribute('data-qid');
      const rid = target.getAttribute('data-rid');
      const q = QUESTION_MAP[qid];
      if (!q) return;
      const cur = state.answers[qid] || { rubricChecked: {} };
      const checked = Object.assign({}, cur.rubricChecked || {});
      checked[rid] = !!target.checked;
      const rubric = q.rubricPoints || [];
      const cnt = rubric.filter(r => checked[r.id]).length;
      const sc = rubric.length ? Math.round((cnt / rubric.length) * q.points * 10) / 10 : 0;
      const ok = sc >= q.points * 0.8;
      state.answers[qid] = Object.assign({}, cur, {
        rubricChecked: checked,
        scoreEarned: sc,
        isCorrect: ok
      });
      if (cur.submitted) {
        if (!ok) {
          state.wrongBook[qid] = { addedAt: Date.now(), reason: cur.errorReason || guessDefaultErrorReason(q), resolved: false };
        } else if (state.wrongBook[qid]) {
          state.wrongBook[qid].resolved = true;
        }
      }
      saveState();
      renderApp();
    } else if (action === 'set-hint') {
      const qid = target.getAttribute('data-qid');
      const lv = Number(target.getAttribute('data-level') || 1);
      const cur = state.answers[qid] || {};
      const nextLv = cur.hintLevel === lv && !cur.submitted ? lv - 1 : Math.max(cur.hintLevel || 0, lv);
      state.answers[qid] = Object.assign({}, cur, { hintLevel: nextLv });
      saveState();
      renderApp();
    } else if (action === 'reset-q') {
      const qid = target.getAttribute('data-qid');
      delete state.answers[qid];
      delete state.miniAnswers[qid];
      saveState();
      renderApp();
    } else if (action === 'set-reason') {
      const qid = target.getAttribute('data-qid');
      const reason = target.getAttribute('data-reason');
      if (state.answers[qid]) state.answers[qid].errorReason = reason;
      if (state.wrongBook[qid]) state.wrongBook[qid].reason = reason;
      saveState();
      renderApp();
    } else if (action === 'resolve-wrong') {
      const qid = target.getAttribute('data-qid');
      if (state.wrongBook[qid]) state.wrongBook[qid].resolved = true;
      saveState();
      renderApp();
    } else if (action === 'remove-wrong') {
      const qid = target.getAttribute('data-qid');
      delete state.wrongBook[qid];
      saveState();
      renderApp();
    } else if (action === 'toggle-fav') {
      const id = target.getAttribute('data-id');
      const kind = target.getAttribute('data-kind');
      if (state.favorites[id]) delete state.favorites[id];
      else state.favorites[id] = { kind, addedAt: Date.now() };
      saveState();
      renderApp();
    } else if (action === 'mini-pick') {
      const qid = target.getAttribute('data-qid');
      const val = target.getAttribute('data-val');
      const q = QUESTION_MAP[qid];
      if (!q || !q.steps7.step7_miniQuiz) return;
      const mq = q.steps7.step7_miniQuiz;
      state.miniAnswers[qid] = {
        userVal: val,
        submitted: true,
        isCorrect: val === mq.answer,
        hintLevel: 3
      };
      saveState();
      renderApp();
    } else if (action === 'mini-submit-fill') {
      const qid = target.getAttribute('data-qid');
      const q = QUESTION_MAP[qid];
      if (!q || !q.steps7.step7_miniQuiz) return;
      const mq = q.steps7.step7_miniQuiz;
      const inp = document.getElementById('mini-fill-' + qid);
      const val = inp ? inp.value : ((state.miniAnswers[qid] || {}).userVal || '');
      if (!String(val).trim()) return;
      state.miniAnswers[qid] = {
        userVal: val,
        submitted: true,
        isCorrect: checkFillCorrect(mq, val),
        hintLevel: 3
      };
      saveState();
      renderApp();
    } else if (action === 'mini-hint') {
      const qid = target.getAttribute('data-qid');
      const lv = Number(target.getAttribute('data-level') || 1);
      const cur = state.miniAnswers[qid] || { userVal: '', submitted: false, hintLevel: 0 };
      cur.hintLevel = Math.max(cur.hintLevel || 0, lv);
      state.miniAnswers[qid] = cur;
      saveState();
      renderApp();
    } else if (action === 'submit-mock-all') {
      const mockQs = MOCK_EXAM.questions || [];
      let total = 0;
      mockQs.forEach(q => {
        const cur = state.answers[q.id] || {};
        evaluateQuestion(q, cur.userVal !== undefined ? cur.userVal : (q.type === 'match' ? {} : ''), true);
        total += Number((state.answers[q.id] || {}).scoreEarned || 0);
      });
      state.mockSubmitted = true;
      const now = new Date();
      const dateStr = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      state.mockHistory.push({ date: dateStr, score: Math.round(total * 10) / 10 });
      saveState();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'reset-mock-all') {
      (MOCK_EXAM.questions || []).forEach(q => {
        delete state.answers[q.id];
        delete state.miniAnswers[q.id];
      });
      state.mockSubmitted = false;
      saveState();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'open-search') {
      searchOpen = true;
      renderApp();
    } else if (action === 'close-search') {
      searchOpen = false;
      renderApp();
    } else if (action === 'close-search-backdrop') {
      if (e.target.id === 'search-backdrop') {
        searchOpen = false;
        renderApp();
      }
    } else if (action === 'quick-search') {
      searchQuery = target.getAttribute('data-kw') || '';
      renderApp();
    } else if (action === 'jump-unit-cards') {
      const uid = target.getAttribute('data-unit');
      searchOpen = false;
      if (uid === 'u3') {
        state.tab = 'u3';
        state.u3SubTab = 'cards';
      } else {
        state.tab = 'units';
        state.activeUnitId = uid;
        state.unitSubTab = 'cards';
      }
      saveState();
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'jump-question') {
      const qid = target.getAttribute('data-qid');
      const q = QUESTION_MAP[qid];
      searchOpen = false;
      if (q) {
        if (q.role === 'mock') {
          state.tab = 'practice';
          state.practiceMode = 'mock';
        } else if (q.unit === 'u3') {
          state.tab = 'u3';
          state.u3SubTab = q.role === 'quiz' ? 'quiz' : 'examples';
        } else {
          state.tab = 'units';
          state.activeUnitId = q.unit;
          state.unitSubTab = q.role === 'quiz' ? 'quiz' : 'examples';
        }
        saveState();
        renderApp();
        setTimeout(() => {
          const el = document.getElementById('qcard-' + qid);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    } else if (action === 'download-offline') {
      downloadOfflineHtml();
    } else if (action === 'export-progress') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'IBC_跨文化复习进度备份.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
    } else if (action === 'reset-all-progress') {
      if (window.confirm('确定要清空本机保存的所有刷题进度、错题本和收藏记录吗？')) {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        renderApp();
      }
    }
  });

  document.addEventListener('input', function (e) {
    const t = e.target;
    if (t.id === 'global-search-input') {
      searchQuery = t.value;
      renderApp();
      return;
    }
    const action = t.getAttribute('data-action');
    if (action === 'type-fill' || action === 'type-essay') {
      const qid = t.getAttribute('data-qid');
      state.answers[qid] = Object.assign({}, state.answers[qid] || {}, { userVal: t.value });
      saveState();
    } else if (action === 'mini-type') {
      const qid = t.getAttribute('data-qid');
      state.miniAnswers[qid] = Object.assign({}, state.miniAnswers[qid] || {}, { userVal: t.value });
      saveState();
    }
  });

  document.addEventListener('change', function (e) {
    const t = e.target;
    const action = t.getAttribute('data-action');
    if (action === 'filter-wrong-unit') {
      state.wrongFilterUnit = t.value;
      saveState();
      renderApp();
    } else if (action === 'filter-wrong-type') {
      state.wrongFilterType = t.value;
      saveState();
      renderApp();
    } else if (action === 'filter-wrong-reason') {
      state.wrongFilterReason = t.value;
      saveState();
      renderApp();
    } else if (action === 'import-progress') {
      const file = t.files && t.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const imported = JSON.parse(reader.result);
          state = Object.assign(defaultState(), imported);
          saveState();
          renderApp();
          alert('✅ 学习进度、错题本与收藏记录已成功恢复！');
        } catch (err) {
          alert('备份文件格式不正确，请选择导出的 .json 进度备份文件。');
        }
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchOpen) {
      searchOpen = false;
      renderApp();
    }
    if (e.key === 'Enter' && e.target && e.target.getAttribute('data-action') === 'type-fill') {
      const qid = e.target.getAttribute('data-qid');
      const q = QUESTION_MAP[qid];
      if (q && !(state.tab === 'practice' && state.practiceMode === 'mock' && !state.mockSubmitted)) {
        evaluateQuestion(q, e.target.value, true);
        renderApp();
      }
    }
  });

  // Expose factory for self-contained offline HTML serialization
  window.__IBC_APP_FACTORY__ = arguments.callee;

  // Register PWA Service Worker on HTTP/HTTPS origins
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  renderApp();
})();
