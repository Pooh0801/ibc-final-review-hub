(function initIBCSlimApp() {
  'use strict';

  const STORAGE_KEY = 'IBC_YIMING_SLIM_V2';

  const META = window.IBC_V2_META || { totalCoreQuestions: 34, examInfo: { unitWeights: [] } };
  const SAMPLE_QS = window.IBC_SAMPLE_QUESTIONS || [];
  const UNITS = window.IBC_V2_UNITS || [];
  const AB_QS = window.IBC_AB_TWIN_QUESTIONS || [];
  const SUBJ = window.IBC_SUBJECTIVE_CHEATS || { shortAnswers: [], caseUniversalBlocks: [] };

  const ALL_QS = [...SAMPLE_QS, ...AB_QS];
  const Q_MAP = {};
  ALL_QS.forEach(q => { Q_MAP[q.id] = q; });

  const UNIT_MAP = {};
  UNITS.forEach(u => { UNIT_MAP[u.id] = u; });

  const TYPE_LABEL = {
    mcq: '单选题',
    tf: '判断题',
    fill: '填空题',
    match: '匹配题',
    theory: '简答题',
    case: '案例题'
  };

  function defaultState() {
    return {
      tab: 'sample', // 'sample' | 'units' | 'subjective' | 'tools'
      introCollapsed: false,
      sampleMode: 'learn', // 'learn' | 'exam'
      sampleFilter: 'all', // 'all' | 'mcq' | 'tf' | 'fill' | 'match' | 'theory' | 'case'
      sampleExamSubmitted: false,
      activeUnit: 'u3', // U3 pinned first!
      maskEnglish: false,
      unmaskedLines: {},
      toolsSub: 'wrong', // 'wrong' | 'fav' | 'offline'
      answers: {},
      quickAnswers: {},
      wrongIds: {},
      favs: {},
      lastPos: null
    };
  }

  let state = loadState();
  let searchOpen = false;
  let searchKw = '';
  let copyToastId = '';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function norm(s) {
    return String(s || '')
      .trim()
      .toLowerCase()
      .replace(/[\u2010-\u2015]/g, '-')
      .replace(/\s+/g, ' ');
  }

  function normLoose(s) {
    return norm(s).replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function checkFill(q, val) {
    const c = norm(val);
    const l = normLoose(val);
    if (!c) return false;
    return [q.answer, ...(q.acceptedAnswers || [])].some(a => norm(a) === c || normLoose(a) === l);
  }

  function getStats() {
    const total = ALL_QS.length;
    let done = 0;
    let sampleDone = 0;
    ALL_QS.forEach(q => {
      const a = state.answers[q.id];
      if (a && a.submitted) {
        done++;
        if (q.group === 'sample') sampleDone++;
      }
    });
    const wrongCount = Object.keys(state.wrongIds).filter(id => state.wrongIds[id] && Q_MAP[id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, sampleDone, sampleTotal: SAMPLE_QS.length, wrongCount, pct };
  }

  function evaluateQ(q, userVal) {
    const prev = state.answers[q.id] || {};
    let ok = false;
    let score = 0;

    if (q.type === 'mcq' || q.type === 'tf') {
      ok = userVal === q.answer;
      score = ok ? q.points : 0;
    } else if (q.type === 'fill') {
      ok = checkFill(q, userVal);
      score = ok ? q.points : 0;
    } else if (q.type === 'match') {
      const m = (userVal && typeof userVal === 'object') ? userVal : {};
      let cnt = 0;
      q.items.forEach(it => { if (m[it.num] === it.answer) cnt++; });
      score = cnt;
      ok = cnt === q.items.length;
    } else if (q.type === 'theory' || q.type === 'case') {
      const rub = q.rubricPoints || [];
      const chk = Object.assign({}, prev.rubricChecked || {});
      const txt = norm(typeof userVal === 'string' ? userVal : '');
      if (txt && Object.keys(chk).length === 0) {
        rub.forEach(r => {
          const tokens = (r.keywords || '').toLowerCase().split(/[\/,() ]+/).filter(w => w.length >= 4);
          if (tokens.some(tk => txt.indexOf(tk) !== -1)) chk[r.id] = true;
        });
      }
      const hitCnt = rub.filter(r => chk[r.id]).length;
      score = rub.length ? Math.round((hitCnt / rub.length) * q.points * 10) / 10 : q.points;
      // If user clicked "我已经看懂并记住了" directly without checking boxes yet, check all only when explicit master button used
      ok = score >= q.points * 0.75;
      prev.rubricChecked = chk;
    }

    state.answers[q.id] = Object.assign({}, prev, {
      userVal,
      submitted: true,
      isCorrect: ok,
      score
    });

    if (!ok) state.wrongIds[q.id] = true;
    else delete state.wrongIds[q.id];

    state.lastPos = { tab: state.tab, activeUnit: state.activeUnit, sampleFilter: state.sampleFilter, qid: q.id, label: `${(UNIT_MAP[q.unit] || {}).code || ''} ${TYPE_LABEL[q.type]}` };
    saveState();
  }

  // ==================== COMPACT VISUAL DIAGRAMS ====================
  function renderVisual(kind) {
    if (kind === 'u3_core') {
      return `
        <div class="svg-wrap">
          <svg viewBox="0 0 660 150" width="660" height="150" role="img" aria-label="Unit 3 30分核心速览图">
            <rect x="6" y="6" width="314" height="138" rx="10" fill="#FFF6F1" stroke="#E5B6A1"/>
            <text x="163" y="29" text-anchor="middle" font-size="13" font-weight="bold" fill="#B53812">Hall 高低语境 (简答5分 + 匹配10分 + 案例)</text>
            <text x="20" y="53" font-size="12" fill="#3B1D11">• 高语境(中日韩巴)：话留半句·听者悟·重关系与沉默</text>
            <text x="20" y="75" font-size="12" fill="#3B1D11">• 低语境(德美加瑞)：字面明说·说者讲清·重明文规则</text>
            <text x="20" y="99" font-size="12" font-weight="bold" fill="#B53812">• 高语境6词：日(1)手(4)同(5)沉(6)关(8)环(10)</text>
            <text x="20" y="123" font-size="12" font-weight="bold" fill="#146C5B">• 低语境4词：德(2)字(3)详(7)规(9) [+红星mutual trust]</text>

            <rect x="340" y="6" width="314" height="138" rx="10" fill="#EFF8F6" stroke="#A7D4CB"/>
            <text x="497" y="29" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F594B">Hofstede 五维度 (样卷匹配10分 + 填空 + 案例)</text>
            <text x="354" y="52" font-size="12" fill="#133830">1. 个体(跳槽求成长) ↔ 集体(重忠诚与合作氛围)</text>
            <text x="354" y="73" font-size="12" fill="#133830">2. 高UA(甘特图/手册/Dangerous) ↔ 低UA(Curious)</text>
            <text x="354" y="94" font-size="12" fill="#133830">3. 大权距(服从层级) ↔ 小权距(合法才用/敢问Why)</text>
            <text x="354" y="115" font-size="12" font-weight="bold" fill="#B53812">4. 刚(Live to work/成角钱竞绩) ↔ 柔(Work to live)</text>
            <text x="354" y="135" font-size="11.5" fill="#133830">5. 长期取向 Long-Term：着眼未来·毅力与节俭</text>
          </svg>
        </div>`;
    }
    if (kind === 'iceberg_onion') {
      return `
        <div class="svg-wrap">
          <svg viewBox="0 0 640 145" width="640" height="145" role="img" aria-label="冰山与洋葱模型极简图">
            <rect x="6" y="6" width="305" height="133" rx="10" fill="#F3F8FA" stroke="#C5DCE6"/>
            <text x="158" y="28" text-anchor="middle" font-size="13" font-weight="bold" fill="#16425B">冰山模型 Iceberg (防判断说反！)</text>
            <text x="158" y="56" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F6B8A">▲ 水上看得见：衣着 · 饮食 · 建筑</text>
            <line x1="30" y1="70" x2="286" y2="70" stroke="#0F6B8A" stroke-width="2" stroke-dasharray="5,4"/>
            <text x="158" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#103647">▼ 水下看不见：价值观 · 信仰 · 规范</text>
            <text x="158" y="120" text-anchor="middle" font-size="11.5" fill="#485260">(水下占绝大部分，更难观察但决定行为)</text>

            <rect x="329" y="6" width="305" height="133" rx="10" fill="#FFF7F2" stroke="#E8CFC0"/>
            <text x="481" y="28" text-anchor="middle" font-size="13" font-weight="bold" fill="#7C2D12">洋葱模型 Onion 四层 (由表及里)</text>
            <text x="481" y="54" text-anchor="middle" font-size="12" fill="#5C240E">1. Symbols 象征符号 (奥运五环/国旗)</text>
            <text x="481" y="76" text-anchor="middle" font-size="12" fill="#5C240E">2. Heroes 英雄人物 (孔子/岳飞/林肯)</text>
            <text x="481" y="98" text-anchor="middle" font-size="12" font-weight="bold" fill="#B53812">3. Rituals 仪式 (春节/端午集体活动!)</text>
            <text x="481" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#7C2D12">4. Values 价值观 (最核心·最难改)</text>
          </svg>
        </div>`;
    }
    if (kind === 'comm_9') {
      return `
        <div class="svg-wrap">
          <svg viewBox="0 0 640 110" width="640" height="110" role="img" aria-label="沟通9要素极简流向图">
            <rect x="6" y="6" width="628" height="98" rx="10" fill="#F2F9F7" stroke="#BCE0D7"/>
            <text x="320" y="27" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#146C5B">Context 语境(时间/地点/背景) ｜ 共 9 要素 ｜ 最大跨文化干扰：Semantic Noise 语义噪音</text>
            <text x="320" y="58" text-anchor="middle" font-size="13" font-weight="bold" fill="#1A212B">Sender(发) → Encoding(编码) → Message &amp; Channel → Decoding(解码) → Receiver(收)</text>
            <text x="320" y="86" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#C9451C">↩ Feedback 反馈 ＝ 接收者的回应反应（样卷单选第1题直接考它！）</text>
          </svg>
        </div>`;
    }
    if (kind === 'u_curve') {
      return `
        <div class="svg-wrap">
          <svg viewBox="0 0 640 120" width="640" height="120" role="img" aria-label="U曲线四阶段与W曲线图">
            <rect x="6" y="6" width="628" height="108" rx="10" fill="#F5FAF9" stroke="#C5E0DA"/>
            <text x="320" y="28" text-anchor="middle" font-size="13" font-weight="bold" fill="#146C5B">跨文化适应 U-Curve 四阶段（填空高频：第3阶段是 Adjustment！）</text>
            <text x="320" y="60" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1A212B">1. Honeymoon(蜜月新鲜) ↘ 2. Crisis(危机谷底) ↗ 3. Adjustment(恢复正常!) ↗ 4. Biculturalism(双文化)</text>
            <text x="320" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#A66308">〰️ W-Curve：回国后再经历一次“逆向文化冲击 (Reverse culture shock)”</text>
          </svg>
        </div>`;
    }
    return '';
  }

  // ==================== STREAMLINED QUESTION CARD ====================
  function renderQCard(q, isClosedExamMode) {
    const ans = state.answers[q.id] || {
      submitted: false,
      isCorrect: false,
      userVal: q.type === 'match' ? {} : '',
      showPreHint: false,
      showQuick: false,
      showTpl: false,
      rubricChecked: {},
      score: 0
    };
    const isFav = !!state.favs[q.id];
    const showResult = ans.submitted && (!isClosedExamMode || state.sampleExamSubmitted);

    let bodyHtml = '';

    if (q.type === 'mcq') {
      const opts = (isClosedExamMode && q.optionRaw) ? q.optionRaw : q.options;
      bodyHtml = `<div class="opt-stack">` + opts.map(o => {
        let cls = 'opt-row';
        if (showResult) {
          if (o.key === q.answer) cls += ' right';
          else if (ans.userVal === o.key) cls += ' wrong';
        } else if (ans.userVal === o.key) {
          cls += ' picked';
        }
        return `
          <button type="button" class="${cls}" data-act="pick-opt" data-qid="${esc(q.id)}" data-val="${esc(o.key)}" data-exam="${isClosedExamMode ? '1' : '0'}">
            <span class="opt-k">${esc(o.key)}</span>
            <span>${esc(o.text)}</span>
          </button>`;
      }).join('') + `</div>`;
    } else if (q.type === 'tf') {
      bodyHtml = `
        <div class="tf-grid">
          ${['T', 'F'].map(k => {
            let cls = 'opt-row';
            if (showResult) {
              if (k === q.answer) cls += ' right';
              else if (ans.userVal === k) cls += ' wrong';
            } else if (ans.userVal === k) {
              cls += ' picked';
            }
            return `
              <button type="button" class="${cls}" data-act="pick-opt" data-qid="${esc(q.id)}" data-val="${k}" data-exam="${isClosedExamMode ? '1' : '0'}">
                <span class="opt-k">${k}</span>
                <span style="font-weight:800;">${k === 'T' ? "填 'T' (对)" : "填 'F' (错)"}</span>
              </button>`;
          }).join('')}
        </div>`;
    } else if (q.type === 'fill') {
      const v = typeof ans.userVal === 'string' ? ans.userVal : '';
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" class="text-in" id="in-${esc(q.id)}" value="${esc(v)}"
            placeholder="输入英文单词（如 ${q.answer[0]}...）" data-act="type-in" data-qid="${esc(q.id)}" autocomplete="off" autocapitalize="off" spellcheck="false" />
          ${!isClosedExamMode ? `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:0.8rem;color:var(--ink-3);">首字母：<strong>${esc(q.answer[0])}...</strong>（共 ${q.answer.length} 字符）</span>
              <button type="button" class="btn btn-primary btn-sm" data-act="sub-fill" data-qid="${esc(q.id)}">核对答案</button>
            </div>
          ` : ''}
        </div>`;
    } else if (q.type === 'match') {
      const map = (ans.userVal && typeof ans.userVal === 'object') ? ans.userVal : {};
      const cnt = Object.keys(map).length;
      bodyHtml = `
        <div style="font-size:0.84rem;color:var(--ink-2);margin-bottom:8px;">👆 单手点选归类（已选 <strong>${cnt}/${q.items.length}</strong>）：</div>
        ${q.items.map(it => {
          const pk = map[it.num];
          const itemLabel = isClosedExamMode ? it.text.split('（')[0] : it.text;
          return `
            <div class="m-row">
              <div style="font-weight:700;font-size:0.93rem;">(${it.num}) ${esc(itemLabel)}
                ${showResult ? (pk === it.answer ? ' <span class="chip chip-teal">✅ +1分</span>' : ' <span class="chip chip-red">❌ 选反啦</span>') : ''}
              </div>
              <div class="m-btns">
                ${q.boxes.map(b => {
                  let bCls = 'm-btn';
                  if (showResult) {
                    if (b.id === it.answer) bCls += ' right';
                    else if (pk === b.id) bCls += ' wrong';
                  } else if (pk === b.id) {
                    bCls += ' picked';
                  }
                  return `<button type="button" class="${bCls}" data-act="pick-match" data-qid="${esc(q.id)}" data-num="${it.num}" data-box="${esc(b.id)}">${esc(b.title)}</button>`;
                }).join('')}
              </div>
            </div>`;
        }).join('')}
        ${!isClosedExamMode ? `<button type="button" class="btn btn-primary btn-full" data-act="sub-match" data-qid="${esc(q.id)}">一键核对 10 分匹配答案</button>` : ''}`;
    } else if (q.type === 'theory' || q.type === 'case') {
      const v = typeof ans.userVal === 'string' ? ans.userVal : '';
      const rub = q.rubricPoints || [];
      const chk = ans.rubricChecked || {};
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:9px;">
          ${(!isClosedExamMode && q.fillTemplateEn) ? `
            <div>
              <button type="button" class="btn btn-amber btn-sm" data-act="toggle-tpl" data-qid="${esc(q.id)}">
                ${ans.showTpl ? '🔽 收起英文填空模板' : '📋 零基础先看：可照抄英文填空句架'}
              </button>
              ${ans.showTpl ? `<div class="explain-box" style="white-space:pre-line;background:#fff;">${esc(q.fillTemplateEn)}</div>` : ''}
            </div>
          ` : ''}
          <textarea class="area-in" id="area-${esc(q.id)}" data-act="type-in" data-qid="${esc(q.id)}"
            placeholder="可在此简单默写几个英文关键词（或心里想好要点后直接点下方核对采分点）...">${esc(v)}</textarea>
          ${(!isClosedExamMode && !ans.submitted) ? `
            <div class="grid2">
              <button type="button" class="btn btn-primary btn-full" data-act="sub-essay" data-qid="${esc(q.id)}">对照采分点自评 & 看满分短句</button>
              <button type="button" class="btn btn-outline btn-full" data-act="master-essay" data-qid="${esc(q.id)}">✅ 我已背熟此题，直接标为吃透</button>
            </div>
          ` : ''}
          ${(showResult || (isClosedExamMode && state.sampleExamSubmitted)) ? `
            <div style="background:var(--teal-bg);padding:11px;border-radius:var(--r-md);border:1px solid rgba(20,108,91,0.25);">
              <div style="font-weight:800;font-size:0.9rem;margin-bottom:7px;">✅ 勾选你踩中的得分点（当前得分：<strong>${Number(ans.score || 0).toFixed(1).replace(/\.0$/, '')} / ${q.points} 分</strong>）：</div>
              ${rub.map(r => `
                <label class="rubric-row">
                  <input type="checkbox" data-act="chk-rub" data-qid="${esc(q.id)}" data-rid="${esc(r.id)}" ${chk[r.id] ? 'checked' : ''} />
                  <div style="font-size:0.86rem;">
                    <strong>${esc(r.label)}</strong><br/>
                    <span style="color:var(--ink-2);">关键词：<code>${esc(r.keywords)}</code> — ${esc(r.text)}</span>
                  </div>
                </label>
              `).join('')}
            </div>
          ` : ''}
        </div>`;
    }

    // Calm 1-Tap Pre-Answer Beginner Hint (Only in Learn Mode before submitting)
    let preHintHtml = '';
    if (!isClosedExamMode && !showResult) {
      preHintHtml = `
        <div style="margin-top:10px;">
          <button type="button" class="btn btn-amber btn-sm" data-act="toggle-hint" data-qid="${esc(q.id)}">
            ${ans.showPreHint ? '🔽 收起提示' : '👀 看不懂英文？点我看人话翻译 & 秒杀信号词'}
          </button>
          ${ans.showPreHint ? `
            <div class="explain-box">
              <div><strong>🗣️ 人话读题：</strong>${esc(q.plainAsk)}</div>
              ${q.signals && q.signals.length ? `
                <div><strong>🎯 圈题眼词：</strong>${q.signals.map(s => `<span class="chip chip-amber" style="margin:2px;">${esc(s.en)} ＝ ${esc(s.cn)}</span>`).join(' ')}</div>
              ` : ''}
              <div class="formula-line">⚡ 套路提示：${esc(q.formula)}</div>
              ${q.wordBankHint ? `<div style="font-size:0.85rem;color:var(--primary);font-weight:700;">✍️ 拼写锦囊：${esc(q.wordBankHint)}</div>` : ''}
            </div>
          ` : ''}
        </div>`;
    }

    // Concise 4-Line Beginner Breakdown after answering
    let explainHtml = '';
    if (showResult) {
      const qk = q.quickCheck;
      const qa = state.quickAnswers[q.id] || {};
      explainHtml = `
        <div style="margin-top:11px;">
          ${ans.isCorrect
            ? `<div class="ok-banner">🎉 秒杀拿捏！（+${Number(ans.score || q.points).toFixed(1).replace(/\.0$/, '')}分）</div>`
            : `<div class="warn-banner">💡 这题没拿满（已收进【错题本】重点盯防）｜标准答案：${esc(q.type === 'match' ? '见上方绿标归类' : (q.answer || '见下方标准短句'))}</div>`
          }
          ${q.handwrittenWarning ? `<div class="warn-banner" style="margin-top:8px;">${esc(q.handwrittenWarning)}</div>` : ''}

          <div class="explain-box">
            <div><strong>1️⃣ 人话翻译：</strong>${esc(q.plainAsk)}</div>
            <div class="formula-line">2️⃣ 秒杀公式：${esc(q.formula)}</div>
            <div>
              <strong>3️⃣ 手把手推导：</strong>
              ${(q.steps || []).map(st => `<div style="margin-top:3px;">• ${esc(st)}</div>`).join('')}
            </div>
            ${q.wordBankHint ? `<div style="color:var(--primary);font-weight:700;">✍️ 拼写记忆：${esc(q.wordBankHint)}</div>` : ''}
            ${q.modelAnswerEn ? `
              <div style="background:#fff;padding:10px;border-radius:var(--r-sm);border:1px solid var(--border);">
                <div style="font-weight:800;color:var(--primary);margin-bottom:4px;">🏆 极简英文满分答案（考场写这几句就满分）：</div>
                <div style="white-space:pre-line;font-weight:700;font-size:0.9rem;">${esc(q.modelAnswerEn)}</div>
                <div style="white-space:pre-line;font-size:0.84rem;color:var(--ink-2);margin-top:6px;padding-top:6px;border-top:1px dashed var(--border);">${esc(q.modelAnswerCn)}</div>
              </div>
            ` : ''}
            ${q.abSwap ? `<div style="background:var(--amber-bg);padding:9px 11px;border-radius:var(--r-sm);font-size:0.87rem;">${esc(q.abSwap)}</div>` : ''}

            <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
              ${qk ? `
                <button type="button" class="btn btn-outline btn-sm" data-act="toggle-quick" data-qid="${esc(q.id)}">
                  ${ans.showQuick ? '🔽 收起10秒变式快测' : '➕ 顺手测1道10秒AB卷变式小题'}
                </button>
              ` : ''}
              <button type="button" class="btn btn-outline btn-sm" data-act="reset-q" data-qid="${esc(q.id)}">🔄 重做此题</button>
            </div>

            ${(qk && ans.showQuick) ? renderQuickCheck(q.id, qk, qa) : ''}
          </div>
        </div>`;
    }

    return `
      <article class="card" id="q-${esc(q.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <span class="chip ${q.unit === 'u3' ? 'chip-fire' : 'chip-teal'}">${esc((UNIT_MAP[q.unit] || {}).code || q.unit)}</span>
            <span class="chip chip-gray">${esc(q.tag)}</span>
          </div>
          <button type="button" class="pill-top" style="min-height:32px;font-size:0.78rem;${isFav ? 'background:var(--amber-bg);color:var(--amber);' : ''}"
            data-act="fav" data-id="${esc(q.id)}">${isFav ? '⭐ 已收藏' : '☆ 收藏'}</button>
        </div>
        <div class="q-stem">${esc(q.stem)}</div>
        ${bodyHtml}
        ${preHintHtml}
        ${explainHtml}
      </article>`;
  }

  function renderQuickCheck(qid, qk, qa) {
    const sub = !!qa.submitted;
    let ctrl = '';
    if (qk.options) {
      ctrl = `<div class="opt-stack" style="margin-top:7px;">` + qk.options.map(o => {
        let cls = 'opt-row';
        if (sub) {
          if (o.key === qk.answer) cls += ' right';
          else if (qa.val === o.key) cls += ' wrong';
        }
        return `<button type="button" class="${cls}" style="min-height:42px;padding:8px 11px;" data-act="qk-opt" data-qid="${esc(qid)}" data-val="${esc(o.key)}">
          <span class="opt-k">${esc(o.key)}</span><span>${esc(o.text)}</span>
        </button>`;
      }).join('') + `</div>`;
    } else if (qk.answer === 'T' || qk.answer === 'F') {
      ctrl = `<div class="tf-grid" style="margin-top:7px;">` + ['T', 'F'].map(k => {
        let cls = 'opt-row';
        if (sub) {
          if (k === qk.answer) cls += ' right';
          else if (qa.val === k) cls += ' wrong';
        }
        return `<button type="button" class="${cls}" style="min-height:42px;padding:8px 11px;" data-act="qk-opt" data-qid="${esc(qid)}" data-val="${k}">
          <span class="opt-k">${k}</span><span>${k === 'T' ? 'T (对)' : 'F (错)'}</span>
        </button>`;
      }).join('') + `</div>`;
    } else {
      ctrl = `
        <div style="display:flex;gap:7px;margin-top:7px;">
          <input type="text" class="text-in" id="qkin-${esc(qid)}" value="${esc(qa.val || '')}" placeholder="输入英文词..." style="min-height:42px;" />
          <button type="button" class="btn btn-primary btn-sm" data-act="qk-fill" data-qid="${esc(qid)}">核对</button>
        </div>`;
    }
    return `
      <div style="background:#fff;border:1.5px solid rgba(20,108,91,0.3);border-radius:var(--r-md);padding:11px;margin-top:4px;">
        <div style="font-weight:800;font-size:0.9rem;">${esc(qk.stem)}</div>
        ${ctrl}
        ${sub ? `<div style="margin-top:7px;font-size:0.86rem;font-weight:700;color:${qa.ok ? 'var(--ok)' : 'var(--bad)'};">${qa.ok ? '✅ 变式也秒对！' : '💡 答案：' + esc(qk.answer)} — ${esc(qk.explain)}</div>` : ''}
      </div>`;
  }

  // ==================== TAB 1: 吃透样卷 ====================
  function renderSampleTab(stats) {
    const isExam = state.sampleMode === 'exam';
    const fil = state.sampleFilter;
    const list = fil === 'all' ? SAMPLE_QS : SAMPLE_QS.filter(q => q.type === fil);

    // Group by sectionTitle
    let lastSec = '';
    const cardsHtml = list.map(q => {
      let header = '';
      if (q.sectionTitle !== lastSec) {
        lastSec = q.sectionTitle;
        header = `<div style="font-weight:900;font-size:0.96rem;color:var(--ink);margin:14px 4px 8px;">📌 ${esc(q.sectionTitle)}</div>`;
      }
      return header + renderQCard(q, isExam);
    }).join('');

    // Calculate sample exam score if in exam mode and submitted
    let examSummaryHtml = '';
    if (isExam) {
      const totalPts = SAMPLE_QS.reduce((s, q) => s + q.points, 0);
      const earnedPts = SAMPLE_QS.reduce((s, q) => s + Number((state.answers[q.id] || {}).score || 0), 0);
      examSummaryHtml = `
        <div class="card" style="background:var(--teal-bg);border-color:rgba(20,108,91,0.3);">
          ${state.sampleExamSubmitted ? `
            <div style="font-weight:900;font-size:1.1rem;color:var(--primary);margin-bottom:6px;">
              🏆 样卷闭卷自测得分：${earnedPts.toFixed(1).replace(/\.0$/, '')} / ${totalPts} 分（样卷印出题总分）
            </div>
            <div style="font-size:0.86rem;color:var(--ink-2);margin-bottom:8px;">没拿满的题已自动进入【错题本】，向下滑动即可逐题核对标准答案与主观题采分点！</div>
          ` : `
            <div style="font-size:0.88rem;font-weight:700;color:var(--primary);margin-bottom:8px;">
              📝 当前为全英文闭卷自测模式（已隐藏中文翻译提示）：全部选填完后点下方一键交卷！
            </div>
          `}
          <div class="grid2">
            <button type="button" class="btn btn-fire btn-full" data-act="submit-sample-exam">
              ${state.sampleExamSubmitted ? '🔄 重新核算样卷总分' : '✅ 交卷批改样卷 & 看全部解析'}
            </button>
            <button type="button" class="btn btn-outline btn-full" data-act="reset-sample-exam">🧹 清空样卷重测一遍</button>
          </div>
        </div>`;
    }

    return `
      <!-- Top Calm Verdict & Slim Progress Card -->
      <section class="card hero-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="chip chip-fire">✅ 别班资料鉴定：同命题组平行AB卷，价值极高！</span>
          <button type="button" class="btn btn-outline btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.78rem;" data-act="toggle-intro">
            ${state.introCollapsed ? '展开必看鉴定 ▼' : '收起卡片 ▲'}
          </button>
        </div>

        ${!state.introCollapsed ? `
          <div style="font-size:0.89rem;margin-top:9px;display:flex;flex-direction:column;gap:6px;">
            <div>🎯 <strong>为什么这张样卷必须吃透：</strong>它的六大题型说明与你们班PPT<strong>逐字100%相同</strong>，填空前4空、匹配10分题与你们班PPT练习<strong>原题重合</strong>！联考采用命题组平行AB卷（120分钟全英文闭卷），分值已彻底摸清：<strong>U3(30分最高) + U2(18分) + U5(16分) ＝ 光前三章就占64分！</strong></div>
            <div class="warn-banner">🚨 救命排雷：样卷照片上别人用铅笔手写的 3 道判断题答案（T、F、T）全部写反了！千万别照背笔迹，正确标答是 F、T、F（下方第II部分已逐题标红讲透）！</div>
            <div style="color:var(--primary);font-weight:800;">🧘 极简减负承诺：已砍掉一切吓人废话！全站总共只需过完 <strong>样卷16题 + AB卷防漏18题 ＝ 34道核心题</strong>，纯小白2小时轻松整完！</div>
          </div>
        ` : ''}

        <div style="margin-top:11px;">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:800;margin-bottom:5px;">
            <span>极简通关总进度：已吃透 ${stats.done} / ${stats.total} 题（其中样卷 ${stats.sampleDone}/${stats.sampleTotal}）</span>
            <span>${stats.pct}%</span>
          </div>
          <div class="pbar"><div class="pbar-fill fire" style="width:${stats.pct}%;"></div></div>
        </div>
      </section>

      <!-- Learn Mode vs Closed-Book Exam Mode -->
      <div class="seg-bar">
        <button type="button" class="seg-btn ${!isExam ? 'active' : ''}" data-act="set-sample-mode" data-mode="learn">📖 小白带学模式（一步步教懂）</button>
        <button type="button" class="seg-btn ${isExam ? 'active' : ''}" data-act="set-sample-mode" data-mode="exam">📝 闭卷自测模式（遮提示考自己）</button>
      </div>

      <!-- Quick Section Filter -->
      <div class="hstrip">
        <button type="button" class="hpill ${fil === 'all' ? 'active' : ''}" data-act="filter-sample" data-fil="all">全部样卷 (16)</button>
        <button type="button" class="hpill ${fil === 'mcq' ? 'active' : ''}" data-act="filter-sample" data-fil="mcq">I. 单选 (5)</button>
        <button type="button" class="hpill fire-pill ${fil === 'tf' ? 'active' : ''}" data-act="filter-sample" data-fil="tf">II. 判断🚨手写纠错 (3)</button>
        <button type="button" class="hpill ${fil === 'fill' ? 'active' : ''}" data-act="filter-sample" data-fil="fill">III. 填空 (4)</button>
        <button type="button" class="hpill ${fil === 'match' ? 'active' : ''}" data-act="filter-sample" data-fil="match">IV. 匹配 (10分)</button>
        <button type="button" class="hpill ${fil === 'theory' ? 'active' : ''}" data-act="filter-sample" data-fil="theory">V. 简答 (10分)</button>
        <button type="button" class="hpill fire-pill ${fil === 'case' ? 'active' : ''}" data-act="filter-sample" data-fil="case">VI. 案例大题 (30分)</button>
      </div>

      ${examSummaryHtml}
      ${cardsHtml}
    `;
  }

  // ==================== TAB 2: 七章按分值救命卡 + AB卷防漏18题 ====================
  function renderUnitsTab() {
    const u = UNIT_MAP[state.activeUnit] || UNITS[0];
    const uQs = AB_QS.filter(q => q.unit === u.id);
    const uDone = uQs.filter(q => state.answers[q.id] && state.answers[q.id].submitted).length;

    return `
      <div class="card" style="padding:11px 14px;background:var(--teal-bg);border-color:rgba(20,108,91,0.25);font-size:0.86rem;">
        💡 <strong>按考纲真金白银分值排序：</strong>时间紧先抓前三章 <strong>U3(30分) + U2(18分) + U5(16分) ＝ 64分</strong>！<span style="color:var(--ink-2);">（U7/U9/U10 不在期末卷面计划内，不用看！）</span>
      </div>

      <div class="hstrip">
        ${UNITS.map(item => `
          <button type="button" class="hpill ${item.pinned ? 'fire-pill' : ''} ${item.id === u.id ? 'active' : ''}"
            data-act="pick-unit" data-uid="${esc(item.id)}">
            ${item.pinned ? '🔥 ' : ''}${esc(item.code)} (${item.pts}分)
          </button>
        `).join('')}
      </div>

      <section class="card ${u.pinned ? 'hero-card' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <h2 style="margin:0;font-size:1.12rem;font-weight:900;">${esc(u.code)} · ${esc(u.title)}</h2>
          <span class="chip ${u.pinned ? 'chip-fire' : 'chip-teal'}">卷面占 ${u.pts} 分</span>
        </div>
        <div style="font-size:0.88rem;color:var(--ink-2);margin-bottom:10px;">${esc(u.priorityTip)}</div>
        ${u.visual ? renderVisual(u.visual) : ''}
        ${u.redLines.map(rl => `
          <div class="redline-item">
            <div style="font-weight:900;font-size:0.95rem;">📌 ${esc(rl.title)}</div>
            <div class="redline-en">${esc(rl.en)}</div>
            <div class="redline-cn">${esc(rl.cn)}</div>
          </div>
        `).join('')}
      </section>

      <div style="font-weight:900;font-size:0.98rem;margin:14px 4px 8px;">
        🎯 ${esc(u.code)} · AB卷防漏必刷题（已完成 ${uDone} / ${uQs.length} 题，补齐样卷未印考点）
      </div>
      ${uQs.map(q => renderQCard(q, false)).join('')}
    `;
  }

  // ==================== TAB 3: 40分主观大题极简背诵卡 ====================
  function renderSubjectiveTab() {
    return `
      <section class="card hero-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <h2 style="margin:0;font-size:1.1rem;font-weight:900;">✍️ 40分主观大题极简救急包（简答10分 + 案例30分）</h2>
            <div style="font-size:0.84rem;color:var(--ink-2);margin-top:3px;">纯小白别背长篇大论！每道简答题已浓缩成 <strong>3～4句超短初中英语</strong>，案例题直接套<strong>3块万能填空积木</strong>！</div>
          </div>
          <button type="button" class="btn ${state.maskEnglish ? 'btn-fire' : 'btn-outline'} btn-sm" data-act="toggle-mask">
            ${state.maskEnglish ? '👀 显示全部英文' : '🙈 遮住英文看中文默背'}
          </button>
        </div>
      </section>

      <div style="font-weight:900;font-size:0.98rem;margin:12px 4px 8px;">一、简答题 6 大押题母题（2题×5分＝10分｜前2题即样卷原题！）</div>
      ${SUBJ.shortAnswers.map(sa => `
        <section class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="chip ${sa.id === 'sa-1' || sa.id === 'sa-2' ? 'chip-fire' : 'chip-teal'}">${esc(sa.badge)}</span>
            <button type="button" class="btn btn-outline btn-sm" style="min-height:30px;padding:3px 10px;font-size:0.78rem;"
              data-act="copy-text" data-cid="${esc(sa.id)}">${copyToastId === sa.id ? '✅ 已复制' : '📋 复制英文'}</button>
          </div>
          <div style="font-weight:900;font-size:1rem;margin-bottom:4px;">${esc(sa.title)}</div>
          <div style="font-size:0.82rem;color:var(--ink-3);margin-bottom:9px;">考卷英文问法：${esc(sa.promptEn)}</div>
          ${sa.lines.map((ln, idx) => {
            const key = sa.id + '-' + idx;
            const masked = state.maskEnglish && !state.unmaskedLines[key];
            return `
              <div class="memo-line" data-act="tap-unmask" data-lkey="${esc(key)}">
                <div class="memo-en ${masked ? 'masked' : ''}" title="点击临时查看这句英文">${esc(ln.en)}</div>
                <div class="memo-cn">${esc(ln.cn)} ${masked ? '<span style="color:var(--fire);font-weight:700;">(点一下核对英文)</span>' : ''}</div>
              </div>`;
          }).join('')}
        </section>
      `).join('')}

      <div style="font-weight:900;font-size:0.98rem;margin:16px 4px 8px;">二、30分案例大题「三块万能填空积木」（先写理论 + 再扣案例细节 ＝ 稳拿高分！）</div>
      <div class="card" style="background:var(--amber-bg);font-size:0.87rem;">
        <strong>🔑 四大热门跨国组合“换名即用”速查表：</strong><br/>
        • <strong>德国(Hans/Thomas) / 美国 / 加拿大(Lisa) / 瑞典(Anna)</strong> ＝ <code>Low-context</code> + <code>Monochronic (M-time)</code> + <code>Individualistic</code> + <code>High UA(德)/Small PD(瑞加美)</code><br/>
        • <strong>巴西(Carlos) / 韩国(Park) / 中国(Mr. Li) / 日本 / 马来西亚</strong> ＝ <code>High-context</code> + <code>Polychronic (P-time)</code> + <code>Collectivistic (重关系面子私下沟通)</code> + <code>Large PD</code>
      </div>

      ${SUBJ.caseUniversalBlocks.map((blk, i) => {
        const cid = 'case-blk-' + i;
        return `
          <section class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <strong style="font-size:0.98rem;color:var(--fire);">${esc(blk.title)}</strong>
              <button type="button" class="btn btn-outline btn-sm" style="min-height:30px;padding:3px 10px;font-size:0.78rem;"
                data-act="copy-case-blk" data-idx="${i}">${copyToastId === cid ? '✅ 已复制' : '📋 复制模板'}</button>
            </div>
            <div class="memo-line" style="white-space:pre-line;font-weight:700;font-size:0.91rem;">${esc(blk.en)}</div>
            <div style="font-size:0.85rem;color:var(--ink-2);">💡 <strong>小白用法：</strong>${esc(blk.cn)}</div>
          </section>`;
      }).join('')}
    `;
  }

  // ==================== TAB 4: 错题本 + 收藏 + 考场锦囊 + 离线下载 ====================
  function renderToolsTab(stats) {
    const sub = state.toolsSub;
    let content = '';

    if (sub === 'wrong') {
      const wList = Object.keys(state.wrongIds).filter(id => state.wrongIds[id] && Q_MAP[id]).map(id => Q_MAP[id]);
      content = wList.length === 0 ? `
        <div class="card" style="text-align:center;padding:30px 16px;">
          <div style="font-size:2rem;margin-bottom:6px;">🎉</div>
          <div style="font-weight:900;">太棒了！目前错题已清零！</div>
          <div style="font-size:0.86rem;color:var(--ink-2);margin-top:5px;">做错的题目会自动进到这里，重做答对一次就会自动消掉，毫无心理负担！</div>
        </div>
      ` : `
        <div class="card" style="padding:11px 14px;background:var(--red-bg);font-size:0.87rem;font-weight:700;color:var(--bad);">
          🔥 还有 ${wList.length} 道错题待消灭——直接在下面重选正确选项，答对立刻自动移出错题本！
        </div>
        ${wList.map(q => renderQCard(q, false)).join('')}
      `;
    } else if (sub === 'fav') {
      const fList = Object.keys(state.favs).filter(id => state.favs[id] && Q_MAP[id]).map(id => Q_MAP[id]);
      content = fList.length === 0 ? `
        <div class="card" style="text-align:center;padding:30px 16px;">
          <div style="font-size:2rem;margin-bottom:6px;">⭐</div>
          <div style="font-weight:900;">收藏夹还是空的</div>
          <div style="font-size:0.86rem;color:var(--ink-2);margin-top:5px;">做题时点右上角「☆ 收藏」，进考场前5分钟只打开这里扫一眼！</div>
        </div>
      ` : fList.map(q => renderQCard(q, false)).join('');
    } else {
      content = `
        <section class="card hero-card">
          <h3 style="margin:0 0 8px;font-size:1.05rem;font-weight:900;">📥 断网离线版一键保存（没网也能随时背题）</h3>
          <div style="font-size:0.88rem;color:var(--ink-2);margin-bottom:11px;">
            ① 当前网页已自带 PWA 离线缓存，打开过一次后手机开飞行模式刷新照样能用；<br/>
            ② 点下方按钮把<strong>单文件离线版 (.html)</strong> 存到手机或电脑，不联网双击直接用，做题进度自动保存在本机！
          </div>
          <div class="grid2">
            <button type="button" class="btn btn-fire btn-full" data-act="dl-offline">📥 下载单文件离线版 (.html)</button>
            <a class="btn btn-primary btn-full" href="./ibc-offline-package.zip" download="跨文化期末样卷直通极简离线包.zip">📦 下载完整离线压缩包 (.zip)</a>
          </div>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-outline btn-sm" style="color:var(--bad);" data-act="wipe-all">⚠️ 清空本机做题记录重头来过</button>
          </div>
        </section>

        <section class="card">
          <h3 style="margin:0 0 8px;font-size:1.02rem;font-weight:900;">⏱️ 120分钟全英文闭卷考场 4 条保命叮嘱</h3>
          <div style="font-size:0.9rem;display:flex;flex-direction:column;gap:7px;">
            <div>1️⃣ <strong>黄金时间表：</strong>前60分客观题控制在 <strong>40分钟</strong> 内 → 10分简答题 <strong>25分钟</strong> → 30分案例大题留足 <strong>45分钟</strong> → 最后 <strong>10分钟</strong> 检查答题纸填涂！</div>
            <div>2️⃣ <strong>答题纸格式死命令：</strong>所有答案必须写在<strong>答题纸</strong>上！判断题对写大写 <code>T</code>、错写大写 <code>F</code>（别画√×！）；匹配题把 <code>(1)~(10)</code> 十个序号数够不漏号！</div>
            <div>3️⃣ <strong>试卷自带“合法小抄”别浪费：</strong>万一简答或填空忘了拼写（比如 <code>language shock / culture fatigue / Monochronic / Polychronic</code>），先去前面单选判断题干和最后一题案例括号里找现成印好的原词抄！</div>
            <div>4️⃣ <strong>案例30分保底铁律：</strong>每一问必须<strong>“先写理论名字和1句定义，再抄案例里的人名和细节佐证”</strong>，分 <code>(1)(2)</code> 或 <code>1. 2. 3.</code> 标号写，老师按点给分极爽快！</div>
          </div>
        </section>`;
    }

    return `
      <div class="seg-bar" style="grid-template-columns:repeat(3,1fr);">
        <button type="button" class="seg-btn ${sub === 'wrong' ? 'active' : ''}" data-act="set-tools-sub" data-sub="wrong">📓 错题 (${stats.wrongCount})</button>
        <button type="button" class="seg-btn ${sub === 'fav' ? 'active' : ''}" data-act="set-tools-sub" data-sub="fav">⭐ 收藏 (${Object.keys(state.favs).length})</button>
        <button type="button" class="seg-btn ${sub === 'offline' ? 'active' : ''}" data-act="set-tools-sub" data-sub="offline">📥 离线&考场</button>
      </div>
      ${content}`;
  }

  // ==================== SEARCH MODAL ====================
  function renderSearchInner() {
    const q = norm(searchKw);
    if (!q) {
      return `
        <div style="font-size:0.85rem;color:var(--ink-2);margin-top:10px;">点下方高频词一键搜，或输入任意中英文：</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          ${['Feedback', 'self-effacement', 'individualism', 'Chronemics', 'Polychronic', 'culture shock', 'Masculinity', 'Localization', 'taboos', 'Adjustment'].map(w =>
            `<button type="button" class="pill-top" style="min-height:32px;font-size:0.8rem;" data-act="quick-kw" data-kw="${esc(w)}">${esc(w)}</button>`
          ).join('')}
        </div>`;
    }
    const hits = ALL_QS.filter(item => {
      const hay = `${item.stem} ${item.answer || ''} ${item.plainAsk} ${item.formula} ${item.abSwap || ''} ${item.modelAnswerEn || ''}`.toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    return `
      <div style="margin-top:10px;max-height:62vh;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:0.82rem;color:var(--ink-3);font-weight:700;">在 34 道核心题中找到 ${hits.length} 道匹配：</div>
        ${hits.map(h => `
          <div class="redline-item" style="margin:0;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <span class="chip ${h.group === 'sample' ? 'chip-fire' : 'chip-teal'}">${h.group === 'sample' ? '样卷原题' : 'AB卷防漏'} · ${esc((UNIT_MAP[h.unit] || {}).code || '')}</span>
              <button type="button" class="btn btn-primary btn-sm" style="min-height:32px;" data-act="jump-q" data-qid="${esc(h.id)}">跳到此题 →</button>
            </div>
            <div style="font-weight:800;font-size:0.89rem;margin-top:5px;">${esc(h.stem.slice(0, 110))}${h.stem.length > 110 ? '...' : ''}</div>
            <div style="font-size:0.82rem;color:var(--ink-2);margin-top:2px;">⚡ ${esc(h.formula)}</div>
          </div>
        `).join('')}
        ${hits.length === 0 ? `<div class="warn-banner">没搜到「${esc(searchKw)}」，换个英文单词或中文词试试！</div>` : ''}
      </div>`;
  }

  function renderSearchModal() {
    if (!searchOpen) return '';
    return `
      <div class="backdrop" id="s-backdrop" data-act="close-backdrop">
        <div class="modal" role="dialog" aria-modal="true" aria-label="搜考点">
          <div style="display:flex;gap:8px;">
            <input type="search" id="s-input" class="text-in" value="${esc(searchKw)}" placeholder="搜样卷英文词、中文概念或秒杀口诀..." autocomplete="off" />
            <button type="button" class="btn btn-outline btn-sm" data-act="close-search">关闭</button>
          </div>
          <div id="s-results">${renderSearchInner()}</div>
        </div>
      </div>`;
  }

  // ==================== OFFLINE SINGLE-FILE SELF-DOWNLOADER ====================
  function downloadOffline() {
    const buildInline = () => {
      const cssTags = Array.from(document.querySelectorAll('style')).map(s => s.textContent).join('\n');
      const linkEl = document.querySelector('link[rel="stylesheet"]');
      const pCss = linkEl ? fetch(linkEl.href).then(r => r.text()).catch(() => cssTags) : Promise.resolve(cssTags);
      pCss.then(cssText => {
        const dataCode = [
          'window.IBC_OFFLINE_STANDALONE = true;',
          'window.IBC_V2_META = ' + JSON.stringify(window.IBC_V2_META) + ';',
          'window.IBC_SAMPLE_QUESTIONS = ' + JSON.stringify(window.IBC_SAMPLE_QUESTIONS) + ';',
          'window.IBC_V2_UNITS = ' + JSON.stringify(window.IBC_V2_UNITS) + ';',
          'window.IBC_AB_TWIN_QUESTIONS = ' + JSON.stringify(window.IBC_AB_TWIN_QUESTIONS) + ';',
          'window.IBC_SUBJECTIVE_CHEATS = ' + JSON.stringify(window.IBC_SUBJECTIVE_CHEATS) + ';'
        ].join('\n').replace(/<\/script>/gi, '<\\/script>');
        const fnCode = initIBCSlimApp.toString().replace(/<\/script>/gi, '<\\/script>');
        const doc = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>跨文化商务沟通 · 样卷直通极简离线版</title>
<style>${cssText}</style>
</head>
<body>
<div id="app"></div>
<script>${dataCode}<\/script>
<script>(${fnCode})();<\/script>
</body>
</html>`;
        const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '跨文化商务交流_期末小白秒杀复习站_离线完整版.html';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
      });
    };

    if (window.IBC_OFFLINE_STANDALONE) {
      buildInline();
      return;
    }
    fetch('./offline-standalone.html')
      .then(r => { if (!r.ok) throw new Error('fallback'); return r.blob(); })
      .then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '跨文化商务交流_期末小白秒杀复习站_离线完整版.html';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 400);
      })
      .catch(() => buildInline());
  }

  // ==================== RENDER ROOT ====================
  function render() {
    const root = document.getElementById('app');
    if (!root) return;
    const stats = getStats();

    let viewHtml = '';
    if (state.tab === 'sample') viewHtml = renderSampleTab(stats);
    else if (state.tab === 'units') viewHtml = renderUnitsTab();
    else if (state.tab === 'subjective') viewHtml = renderSubjectiveTab();
    else viewHtml = renderToolsTab(stats);

    root.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="logo-wrap" data-act="tab" data-tab="sample">
            <div class="logo-badge">IBC</div>
            <div class="logo-text">
              <h1>跨文化期末 · 样卷直通极简版</h1>
              <span class="logo-sub">仅34道必吃透核心题 · U3(30分)置顶 · 专为小白减负</span>
            </div>
          </div>
          <div class="top-btns">
            <button type="button" class="pill-top" data-act="open-search" id="btn-search">🔍 <span class="hide-narrow">搜词</span></button>
            <button type="button" class="pill-top" data-act="dl-offline" id="btn-offline">📥 <span class="hide-narrow">离线版</span></button>
          </div>
        </div>
      </header>

      <main class="container" id="main-area">
        ${viewHtml}
      </main>

      <nav class="bnav" aria-label="底部四步主导航">
        <div class="bnav-inner">
          <button type="button" class="bnav-btn fire-tab ${state.tab === 'sample' ? 'active' : ''}" data-act="tab" data-tab="sample" id="nav-sample">
            <span class="ico">🎯</span>
            <span>1.吃透样卷</span>
          </button>
          <button type="button" class="bnav-btn ${state.tab === 'units' ? 'active' : ''}" data-act="tab" data-tab="units" id="nav-units">
            <span class="ico">⚡</span>
            <span>2.七章救命卡</span>
          </button>
          <button type="button" class="bnav-btn ${state.tab === 'subjective' ? 'active' : ''}" data-act="tab" data-tab="subjective" id="nav-subj">
            <span class="ico">✍️</span>
            <span>3.40分大题句</span>
          </button>
          <button type="button" class="bnav-btn ${state.tab === 'tools' ? 'active' : ''}" data-act="tab" data-tab="tools" id="nav-tools">
            <span class="ico">📓</span>
            <span>4.错题&离线</span>
            ${stats.wrongCount > 0 ? `<span class="badge-dot">${stats.wrongCount}</span>` : ''}
          </button>
        </div>
      </nav>

      ${renderSearchModal()}
    `;

    if (searchOpen) {
      const inp = document.getElementById('s-input');
      if (inp) {
        inp.focus();
        const l = inp.value.length;
        inp.setSelectionRange(l, l);
      }
    }
  }

  // ==================== EVENTS ====================
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');

    if (act === 'tab') {
      state.tab = el.getAttribute('data-tab');
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'toggle-intro') {
      state.introCollapsed = !state.introCollapsed;
      saveState();
      render();
    } else if (act === 'set-sample-mode') {
      state.sampleMode = el.getAttribute('data-mode');
      saveState();
      render();
    } else if (act === 'filter-sample') {
      state.sampleFilter = el.getAttribute('data-fil');
      saveState();
      render();
    } else if (act === 'pick-unit') {
      state.activeUnit = el.getAttribute('data-uid');
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'set-tools-sub') {
      state.toolsSub = el.getAttribute('data-sub');
      saveState();
      render();
    } else if (act === 'pick-opt') {
      const qid = el.getAttribute('data-qid');
      const val = el.getAttribute('data-val');
      const isEx = el.getAttribute('data-exam') === '1';
      const q = Q_MAP[qid];
      if (!q) return;
      if (isEx && !state.sampleExamSubmitted) {
        state.answers[qid] = Object.assign({}, state.answers[qid] || {}, { userVal: val, submitted: false });
        saveState();
      } else {
        evaluateQ(q, val);
      }
      render();
    } else if (act === 'sub-fill') {
      const qid = el.getAttribute('data-qid');
      const q = Q_MAP[qid];
      const inp = document.getElementById('in-' + qid);
      const val = inp ? inp.value : ((state.answers[qid] || {}).userVal || '');
      if (!String(val).trim()) { if (inp) inp.focus(); return; }
      evaluateQ(q, val);
      render();
    } else if (act === 'pick-match') {
      const qid = el.getAttribute('data-qid');
      const num = el.getAttribute('data-num');
      const box = el.getAttribute('data-box');
      const cur = state.answers[qid] || { userVal: {} };
      const m = Object.assign({}, (cur.userVal && typeof cur.userVal === 'object') ? cur.userVal : {});
      m[num] = box;
      state.answers[qid] = Object.assign({}, cur, { userVal: m, submitted: false });
      saveState();
      render();
    } else if (act === 'sub-match') {
      const qid = el.getAttribute('data-qid');
      const q = Q_MAP[qid];
      const m = (state.answers[qid] && typeof state.answers[qid].userVal === 'object') ? state.answers[qid].userVal : {};
      evaluateQ(q, m);
      render();
    } else if (act === 'toggle-tpl') {
      const qid = el.getAttribute('data-qid');
      const cur = state.answers[qid] || {};
      state.answers[qid] = Object.assign({}, cur, { showTpl: !cur.showTpl });
      saveState();
      render();
    } else if (act === 'sub-essay') {
      const qid = el.getAttribute('data-qid');
      const q = Q_MAP[qid];
      const area = document.getElementById('area-' + qid);
      const val = area ? area.value : ((state.answers[qid] || {}).userVal || '');
      evaluateQ(q, val);
      render();
    } else if (act === 'master-essay') {
      const qid = el.getAttribute('data-qid');
      const q = Q_MAP[qid];
      const rc = {};
      (q.rubricPoints || []).forEach(r => { rc[r.id] = true; });
      state.answers[qid] = {
        userVal: (state.answers[qid] || {}).userVal || '',
        rubricChecked: rc,
        submitted: true,
        isCorrect: true,
        score: q.points
      };
      delete state.wrongIds[qid];
      saveState();
      render();
    } else if (act === 'chk-rub') {
      const qid = el.getAttribute('data-qid');
      const rid = el.getAttribute('data-rid');
      const q = Q_MAP[qid];
      if (!q) return;
      const cur = state.answers[qid] || { rubricChecked: {} };
      const chk = Object.assign({}, cur.rubricChecked || {});
      chk[rid] = !!el.checked;
      const rub = q.rubricPoints || [];
      const hitCnt = rub.filter(r => chk[r.id]).length;
      const sc = rub.length ? Math.round((hitCnt / rub.length) * q.points * 10) / 10 : q.points;
      const ok = sc >= q.points * 0.75;
      state.answers[qid] = Object.assign({}, cur, { rubricChecked: chk, score: sc, isCorrect: ok, submitted: true });
      if (!ok) state.wrongIds[qid] = true;
      else delete state.wrongIds[qid];
      saveState();
      render();
    } else if (act === 'toggle-hint') {
      const qid = el.getAttribute('data-qid');
      const cur = state.answers[qid] || {};
      state.answers[qid] = Object.assign({}, cur, { showPreHint: !cur.showPreHint });
      saveState();
      render();
    } else if (act === 'toggle-quick') {
      const qid = el.getAttribute('data-qid');
      const cur = state.answers[qid] || {};
      state.answers[qid] = Object.assign({}, cur, { showQuick: !cur.showQuick });
      saveState();
      render();
    } else if (act === 'qk-opt') {
      const qid = el.getAttribute('data-qid');
      const val = el.getAttribute('data-val');
      const q = Q_MAP[qid];
      if (!q || !q.quickCheck) return;
      state.quickAnswers[qid] = { val, submitted: true, ok: val === q.quickCheck.answer };
      saveState();
      render();
    } else if (act === 'qk-fill') {
      const qid = el.getAttribute('data-qid');
      const q = Q_MAP[qid];
      const inp = document.getElementById('qkin-' + qid);
      if (!q || !q.quickCheck || !inp || !inp.value.trim()) return;
      const ok = checkFill(q.quickCheck, inp.value);
      state.quickAnswers[qid] = { val: inp.value, submitted: true, ok };
      saveState();
      render();
    } else if (act === 'reset-q') {
      const qid = el.getAttribute('data-qid');
      delete state.answers[qid];
      delete state.quickAnswers[qid];
      saveState();
      render();
    } else if (act === 'fav') {
      const id = el.getAttribute('data-id');
      if (state.favs[id]) delete state.favs[id];
      else state.favs[id] = true;
      saveState();
      render();
    } else if (act === 'submit-sample-exam') {
      SAMPLE_QS.forEach(q => {
        const cur = state.answers[q.id] || {};
        evaluateQ(q, cur.userVal !== undefined ? cur.userVal : (q.type === 'match' ? {} : ''));
      });
      state.sampleExamSubmitted = true;
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (act === 'reset-sample-exam') {
      SAMPLE_QS.forEach(q => { delete state.answers[q.id]; });
      state.sampleExamSubmitted = false;
      saveState();
      render();
    } else if (act === 'toggle-mask') {
      state.maskEnglish = !state.maskEnglish;
      state.unmaskedLines = {};
      saveState();
      render();
    } else if (act === 'tap-unmask') {
      if (!state.maskEnglish) return;
      const k = el.getAttribute('data-lkey');
      state.unmaskedLines[k] = !state.unmaskedLines[k];
      render();
    } else if (act === 'copy-text') {
      const cid = el.getAttribute('data-cid');
      const sa = SUBJ.shortAnswers.find(x => x.id === cid);
      if (sa && navigator.clipboard) {
        navigator.clipboard.writeText(sa.lines.map(l => l.en).join('\n')).catch(() => {});
        copyToastId = cid;
        render();
        setTimeout(() => { copyToastId = ''; render(); }, 1500);
      }
    } else if (act === 'copy-case-blk') {
      const idx = Number(el.getAttribute('data-idx'));
      const blk = SUBJ.caseUniversalBlocks[idx];
      if (blk && navigator.clipboard) {
        navigator.clipboard.writeText(blk.en).catch(() => {});
        copyToastId = 'case-blk-' + idx;
        render();
        setTimeout(() => { copyToastId = ''; render(); }, 1500);
      }
    } else if (act === 'open-search') {
      searchOpen = true;
      render();
    } else if (act === 'close-search') {
      searchOpen = false;
      render();
    } else if (act === 'close-backdrop') {
      if (e.target.id === 's-backdrop') {
        searchOpen = false;
        render();
      }
    } else if (act === 'quick-kw') {
      searchKw = el.getAttribute('data-kw') || '';
      const box = document.getElementById('s-results');
      const inp = document.getElementById('s-input');
      if (inp) inp.value = searchKw;
      if (box) box.innerHTML = renderSearchInner();
    } else if (act === 'jump-q') {
      const qid = el.getAttribute('data-qid');
      const q = Q_MAP[qid];
      searchOpen = false;
      if (q) {
        if (q.group === 'sample') {
          state.tab = 'sample';
          state.sampleFilter = 'all';
        } else {
          state.tab = 'units';
          state.activeUnit = q.unit;
        }
        saveState();
        render();
        setTimeout(() => {
          const dom = document.getElementById('q-' + qid);
          if (dom) dom.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    } else if (act === 'dl-offline') {
      downloadOffline();
    } else if (act === 'wipe-all') {
      if (window.confirm('确定清空本机做题与错题记录重新开始吗？')) {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        render();
      }
    }
  });

  document.addEventListener('input', function (e) {
    const t = e.target;
    if (t.id === 's-input') {
      searchKw = t.value;
      const box = document.getElementById('s-results');
      if (box) box.innerHTML = renderSearchInner();
      return;
    }
    if (t.getAttribute('data-act') === 'type-in') {
      const qid = t.getAttribute('data-qid');
      state.answers[qid] = Object.assign({}, state.answers[qid] || {}, { userVal: t.value });
      saveState();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchOpen) {
      searchOpen = false;
      render();
    }
    if (e.key === 'Enter' && e.target && e.target.getAttribute('data-act') === 'type-in' && e.target.tagName === 'INPUT') {
      const qid = e.target.getAttribute('data-qid');
      const q = Q_MAP[qid];
      if (q && !(state.tab === 'sample' && state.sampleMode === 'exam' && !state.sampleExamSubmitted)) {
        evaluateQ(q, e.target.value);
        render();
      }
    }
  });

  window.__IBC_SLIM_FACTORY__ = initIBCSlimApp;

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  render();
})();
