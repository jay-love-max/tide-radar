(function () {
  "use strict";

  var DATA = window.RADAR_DATA || { meta: {}, items: [] };
  var meta = DATA.meta || {};
  var rawItems = DATA.items || [];

  var CHANNEL_LABEL = {
    industry: "产业链联动",
    dual: "A+H 两地上市",
    narrative: "题材情绪带动",
    macro: "大环境情绪",
    fund: "资金联动"
  };
  var EVIDENCE_LABEL = {
    L1: "同一家公司",
    L2: "上下游关联",
    L3: "题材情绪"
  };
  var EVIDENCE_SHORT = {
    L1: "同公司",
    L2: "上下游",
    L3: "偏情绪"
  };
  var STRENGTH_LABEL = { strong: "强关联", medium: "中关联", weak: "弱关联" };
  var STRENGTH_MULT = { strong: 1.15, medium: 1.0, weak: 0.8 };

  var SYMBOL_CN = {
    NVDA: "英伟达",
    AMD: "超威半导体",
    APP: "AppLovin",
    TTD: "Trade Desk",
    TSM: "台积电",
    ASML: "阿斯麦",
    AMAT: "应用材料",
    LRCX: "泛林集团",
    PLTR: "Palantir",
    NOW: "ServiceNow",
    CRM: "Salesforce",
    PATH: "UiPath",
    ADBE: "Adobe",
    DUOL: "多邻国",
    MRVL: "迈威尔",
    ARM: "Arm",
    ALAB: "Astera",
    COHR: "相干公司",
    LITE: "Lumentum",
    FNSR: "Finisar",
    TSLA: "特斯拉",
    SMCI: "超微电脑",
    DELL: "戴尔",
    HPQ: "惠普",
    VRT: "维谛技术",
    SNOW: "Snowflake",
    MDB: "MongoDB",
    DDOG: "Datadog",
    ORCL: "甲骨文",
    TEM: "Tempus AI",
    RXRX: "Recursion",
    AAPL: "苹果",
    MSFT: "微软",
    GOOGL: "谷歌",
    GOOG: "谷歌",
    META: "Meta",
    "00981": "中芯国际",
    "981": "中芯国际",
    "01347": "华虹半导体",
    "1347": "华虹半导体",
    "02228": "晶泰控股",
    "2228": "晶泰控股",
    "09988": "阿里巴巴",
    "9988": "阿里巴巴",
    "09618": "京东集团",
    "9618": "京东集团",
    "00700": "腾讯控股",
    "700": "腾讯控股",
    "03988": "中国银行",
    "3988": "中国银行",
    "00939": "建设银行",
    "939": "建设银行"
  };

  function cnOf(sym) {
    var s = String(sym || "");
    return SYMBOL_CN[s] || SYMBOL_CN[s.toUpperCase()] || s;
  }

  function displayNames(syms, max) {
    var seen = {};
    var names = [];
    (syms || []).forEach(function (s) {
      var n = cnOf(s);
      if (!seen[n]) {
        seen[n] = true;
        names.push(n);
      }
    });
    if (max && names.length > max) return names.slice(0, max).join(" / ") + " +";
    return names.join(" / ");
  }

  /* Clean duplicate HK display codes like ['00981','981','01347','1347'] -> ['00981','01347'] */
  function uniqueDisplaySymbols(syms) {
    var out = [];
    var seen = {};
    (syms || []).forEach(function (s) {
      var key = String(s).toUpperCase().replace(/^0+(\d)/, "$1");
      if (!seen[key]) {
        seen[key] = true;
        out.push(String(s));
      }
    });
    return out;
  }

  /* Scenarios (clearly labelled as sandbox simulations; 'degraded' represents honest no-live-feed state) */
  var SCENARIOS = {
    ai_compute: {
      id: "ai_compute",
      label: "剧本：AI 算力狂飙",
      sub: "模拟美股半导体/算力链放量上行",
      degraded: false,
      kpis: [
        { name: "费城半导体指数", val: "5,412", chg: 4.82 },
        { name: "纳斯达克 100", val: "21,840", chg: 2.35 },
        { name: "恒生科技指数", val: "4,892", chg: 1.94 },
        { name: "AH 溢价指数", val: "136.4", chg: -0.62 }
      ],
      moves: {
        "us-0": { chg: 6.4, vol: 2.6 },
        "us-13": { chg: 5.8, vol: 2.3 },
        "us-12": { chg: 7.2, vol: 2.8 },
        "us-10": { chg: 8.5, vol: 3.1 },
        "us-11": { chg: 10.6, vol: 3.6 },
        "us-1": { chg: 4.1, vol: 1.9 },
        "hk-2": { chg: 4.5, vol: 2.2 },
        "us-9": { chg: 1.8, vol: 1.3 },
        "us-3": { chg: 2.9, vol: 1.6 },
        "us-2": { chg: 2.1, vol: 1.4 },
        "us-5": { chg: 3.2, vol: 1.7 },
        "us-4": { chg: 1.4, vol: 1.1 },
        "us-7": { chg: -0.8, vol: 1.0 },
        "us-8": { chg: 0.5, vol: 0.9 },
        "hk-4": { chg: 1.6, vol: 1.2 },
        "us-6": { chg: 1.1, vol: 1.1 },
        "hk-1": { chg: 1.2, vol: 1.3 },
        "hk-0": { chg: 0.9, vol: 1.1 },
        "hk-3": { chg: -0.3, vol: 0.8 }
      }
    },
    ai_apps: {
      id: "ai_apps",
      label: "剧本：AI 应用与出海",
      sub: "模拟海外 AI 营销 / Agent / AI 制药高波幅催化",
      degraded: false,
      kpis: [
        { name: "费城半导体指数", val: "5,180", chg: 0.85 },
        { name: "纳斯达克 100", val: "21,710", chg: 1.72 },
        { name: "恒生科技指数", val: "4,965", chg: 3.18 },
        { name: "AH 溢价指数", val: "134.8", chg: -1.15 }
      ],
      moves: {
        "us-2": { chg: 11.4, vol: 3.4 },
        "us-3": { chg: 7.8, vol: 2.7 },
        "us-4": { chg: 6.2, vol: 2.4 },
        "hk-4": { chg: 9.1, vol: 3.0 },
        "us-5": { chg: 5.4, vol: 2.1 },
        "us-6": { chg: 4.9, vol: 2.0 },
        "hk-1": { chg: 4.6, vol: 2.3 },
        "hk-0": { chg: 3.8, vol: 1.9 },
        "us-9": { chg: 2.7, vol: 1.6 },
        "us-0": { chg: 1.4, vol: 1.2 },
        "us-13": { chg: 0.9, vol: 1.0 },
        "us-1": { chg: 0.6, vol: 1.0 },
        "us-12": { chg: 0.8, vol: 1.1 },
        "us-10": { chg: 0.4, vol: 0.9 },
        "us-11": { chg: 1.1, vol: 1.2 },
        "us-7": { chg: -1.4, vol: 1.3 },
        "us-8": { chg: 1.2, vol: 1.1 },
        "hk-2": { chg: 1.0, vol: 1.1 },
        "hk-3": { chg: 0.5, vol: 0.9 }
      }
    },
    hk_riskoff: {
      id: "hk_riskoff",
      label: "剧本：港科承压回调",
      sub: "模拟风险偏好回落，外围高 Beta 与港科同步下杀",
      degraded: false,
      kpis: [
        { name: "费城半导体指数", val: "4,910", chg: -3.45 },
        { name: "纳斯达克 100", val: "20,980", chg: -1.92 },
        { name: "恒生科技指数", val: "4,518", chg: -4.16 },
        { name: "AH 溢价指数", val: "141.2", chg: 2.08 }
      ],
      moves: {
        "hk-0": { chg: -4.8, vol: 2.4 },
        "hk-1": { chg: -6.2, vol: 2.9 },
        "hk-2": { chg: -5.5, vol: 2.5 },
        "us-7": { chg: -7.6, vol: 2.7 },
        "us-0": { chg: -4.2, vol: 2.2 },
        "us-1": { chg: -4.9, vol: 2.1 },
        "us-13": { chg: -3.6, vol: 1.8 },
        "us-11": { chg: -6.8, vol: 2.6 },
        "us-8": { chg: -2.4, vol: 1.5 },
        "us-2": { chg: -3.9, vol: 1.9 },
        "us-3": { chg: -2.8, vol: 1.6 },
        "us-9": { chg: -2.1, vol: 1.4 },
        "us-10": { chg: -4.4, vol: 2.0 },
        "us-12": { chg: -3.8, vol: 1.8 },
        "us-4": { chg: -2.2, vol: 1.3 },
        "us-5": { chg: -3.1, vol: 1.5 },
        "us-6": { chg: -1.9, vol: 1.2 },
        "hk-4": { chg: -2.7, vol: 1.4 },
        "hk-3": { chg: 1.3, vol: 1.5 }
      }
    },
      degraded: {
      id: "degraded",
      label: "无实时行情（仅看关系）",
      sub: "没接行情数据时，如实显示为空，不编假数字",
      degraded: true,
      kpis: [
        { name: "费城半导体指数", val: "--", chg: null },
        { name: "纳斯达克 100", val: "--", chg: null },
        { name: "恒生科技指数", val: "--", chg: null },
        { name: "AH 溢价指数", val: "--", chg: null }
      ],
      moves: {}
    }
  };

  /* ADR 0001 Dynamic Transmission Scoring Engine */
  function scoreItem(item, move) {
    var mult = STRENGTH_MULT[item.strength] || 1.0;
    var corr = Math.min(0.95, +(item.confidence * mult).toFixed(3));
    if (!move || move.chg === null || move.chg === undefined) {
      return {
        chg: null,
        vol: null,
        corr: corr,
        volMult: null,
        base: null,
        extreme: false,
        impact: null
      };
    }
    var absChg = Math.abs(move.chg);
    var vol = move.vol;
    var base = absChg * 5.0;
    var volMult = Math.min(2.0, Math.max(0.5, vol / 2.0));
    var raw = Math.min(95.0, base * volMult * item.confidence);
    var extreme = absChg >= 10.0;
    var impact = extreme ? Math.min(100.0, raw * 1.2) : raw;
    return {
      chg: +move.chg.toFixed(1),
      vol: +vol.toFixed(1),
      corr: corr,
      volMult: +volMult.toFixed(2),
      base: +base.toFixed(1),
      extreme: extreme,
      impact: +impact.toFixed(1)
    };
  }

  /* State */
  var state = {
    view: "graph",
    scenario: "ai_compute",
    market: "all",
    channel: "all",
    evidence: "all",
    strength: "all",
    query: "",
    sector: null,
    sort: "impact",
    selectedId: null,
    hoverKey: null,
    overrides: {}
  };

  function getMove(itemId) {
    if (state.overrides[itemId]) return state.overrides[itemId];
    var sc = SCENARIOS[state.scenario];
    if (!sc || sc.degraded) return null;
    return sc.moves[itemId] || { chg: 0.8, vol: 1.0 };
  }

  function enrichedItems() {
    return rawItems.map(function (it) {
      var m = getMove(it.id);
      return {
        item: it,
        displaySyms: uniqueDisplaySymbols(it.symbols),
        score: scoreItem(it, m)
      };
    });
  }

  function filteredEnriched() {
    return enrichedItems().filter(function (row) {
      var it = row.item;
      if (state.market !== "all" && it.market !== state.market) return false;
      if (state.channel !== "all" && it.channel !== state.channel) return false;
      if (state.evidence !== "all" && it.evidence !== state.evidence) return false;
      if (state.strength !== "all" && it.strength !== state.strength) return false;
      if (state.sector) {
        var hit = it.concepts.some(function (c) { return c.name === state.sector; });
        if (!hit) return false;
      }
      if (state.query) {
        var hay = [
          it.symbols.join(" "),
          it.symbols.map(cnOf).join(" "),
          it.keywords.join(" "),
          it.concepts.map(function (c) { return c.name + " " + c.stocks.join(" "); }).join(" "),
          it.caveat
        ].join(" ").toLowerCase();
        if (hay.indexOf(state.query) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      if (state.sort === "corr") return b.score.corr - a.score.corr;
      if (state.sort === "move") return Math.abs(b.score.chg || 0) - Math.abs(a.score.chg || 0);
      var ai = a.score.impact === null ? -1 : a.score.impact;
      var bi = b.score.impact === null ? -1 : b.score.impact;
      if (bi !== ai) return bi - ai;
      return b.score.corr - a.score.corr;
    });
  }

  function impactColor(score) {
    if (score.impact === null) return "var(--flat)";
    if (score.chg >= 0) {
      if (score.impact >= 45) return "var(--up)";
      return "color-mix(in srgb, var(--up) 70%, var(--warn))";
    }
    if (score.impact >= 45) return "var(--down)";
    return "color-mix(in srgb, var(--down) 70%, var(--flat))";
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Theme toggle */
  var themeBtn = document.getElementById("themeToggle");
  function syncThemeLabel() {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (themeBtn) themeBtn.querySelector(".theme-label").textContent = dark ? "昼" : "夜";
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = dark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("tideradar-theme", next); } catch (e) {}
      syncThemeLabel();
    });
  }

  /* View tabs */
  var navTabs = document.querySelectorAll(".nav-tab");
  function switchView(v) {
    state.view = v;
    navTabs.forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-view") === v); });
    ["graph", "blotter", "brief", "card"].forEach(function (id) {
      document.getElementById("view-" + id).classList.toggle("is-active", id === v);
    });
  }
  navTabs.forEach(function (btn) {
    btn.addEventListener("click", function () { switchView(btn.getAttribute("data-view")); });
  });

  var REL_DATE = meta.sourceVersion || "未知";
  var SIM_LABEL = "模拟推演 · 非实时行情";
  function renderSimBanner() {
    var m = document.getElementById("simBannerMeta");
    if (m) m.textContent = "关系库更新于 " + REL_DATE + " · 指数与涨跌为剧本模拟值";
  }
  function renderHeadline(list) {
    var el = document.getElementById("headline");
    if (!el) return;
    var sc = SCENARIOS[state.scenario];
    if (sc.degraded) { el.textContent = "当前剧本：无实时行情，仅看海外→A股静态传导关系"; return; }
    var agg = {};
    enrichedItems().forEach(function (r) {
      r.item.concepts.forEach(function (c) {
        if (!agg[c.name]) agg[c.name] = 0;
        agg[c.name] += (r.score.impact || 0);
      });
    });
    var topSec = Object.keys(agg).sort(function (a, b) { return agg[b] - agg[a]; }).slice(0, 2);
    var topItem = enrichedItems().slice().sort(function (a, b) { return (b.score.impact || 0) - (a.score.impact || 0); })[0];
    el.textContent = "当前剧本（模拟）：" + (topSec[0] || "") + "链传导最强" +
      (topItem ? "，最强链路 " + displayNames(topItem.displaySyms, 2) : "") +
      (topSec.length > 1 ? "，关注 " + topSec.join(" / ") : "");
  }

  /* Render KPI strip + degraded banner */
  function renderTopPulse() {
    var sc = SCENARIOS[state.scenario];
    var pill = document.getElementById("modePill");
    if (pill) {
      pill.textContent = sc.degraded ? "仅看静态关系" : "模拟推演版";
      pill.classList.toggle("is-degraded", !!sc.degraded);
    }
    var kpiEl = document.getElementById("anchorKpis");
    kpiEl.innerHTML = sc.kpis.map(function (k) {
      var cls = "is-degraded";
      var txt = "暂无行情";
      if (k.chg !== null) {
        cls = k.chg > 0 ? "is-up" : (k.chg < 0 ? "is-down" : "is-flat");
        txt = (k.chg > 0 ? "+" : "") + k.chg.toFixed(2) + "%";
      }
      return '<div class="kpi-card">' +
        '<div class="kpi-left"><small>' + esc(k.name) + '</small><b>' + esc(k.val) + '</b></div>' +
        '<span class="kpi-badge ' + cls + '">' + esc(txt) + '</span>' +
      '</div>';
    }).join("");

    var banner = document.getElementById("degradedBanner");
    if (sc.degraded) {
      banner.hidden = false;
      banner.innerHTML = "<strong>当前未接实时行情：</strong>顶部指数和涨跌幅已如实留空，不造假数字。下面只展示已经整理好的海外与 A 股对应关系；你依然可以在右侧拖动滑块模拟涨跌看看影响。";
    } else {
      banner.hidden = true;
    }
  }

  /* Scenario pills */
  function renderScenarios() {
    var el = document.getElementById("scenarioPills");
    el.innerHTML = Object.keys(SCENARIOS).map(function (key) {
      var sc = SCENARIOS[key];
      var cls = "pill-btn" + (state.scenario === key ? " is-active" : "") + (sc.degraded ? " is-degraded" : "");
      return '<button type="button" class="' + cls + '" data-sc="' + key + '" title="' + esc(sc.sub) + '">' + esc(sc.label) + '</button>';
    }).join("");
    el.querySelectorAll(".pill-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.scenario = btn.getAttribute("data-sc");
        state.overrides = {};
        state.selectedId = null;
        renderAll();
      });
    });
  }

  /* Market pills */
  function renderMarketTabs() {
    var mc = meta.marketCounts || {};
    var defs = [
      { id: "all", label: "全部 (" + rawItems.length + ")" },
      { id: "us", label: "美股 US (" + (mc.us || 0) + ")" },
      { id: "hk", label: "港股 HK (" + (mc.hk || 0) + ")" },
      { id: "jp", label: "日股 JP · 待接入", soon: true },
      { id: "kr", label: "韩股 KR · 待接入", soon: true }
    ];
    var el = document.getElementById("marketTabs");
    el.innerHTML = defs.map(function (m) {
      var cls = "pill-btn" + (state.market === m.id ? " is-active" : "") + (m.soon ? " is-soon" : "");
      return '<button type="button" class="' + cls + '" data-market="' + m.id + '">' + esc(m.label) + '</button>';
    }).join("");
    el.querySelectorAll(".pill-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.market = btn.getAttribute("data-market");
        renderAll();
      });
    });
  }

  /* Wire filters */
  document.getElementById("channelSelect").addEventListener("change", function (e) { state.channel = e.target.value; renderAll(); });
  document.getElementById("evidenceSelect").addEventListener("change", function (e) { state.evidence = e.target.value; renderAll(); });
  document.getElementById("strengthSelect").addEventListener("change", function (e) { state.strength = e.target.value; renderAll(); });
  document.getElementById("searchInput").addEventListener("input", function (e) { state.query = e.target.value.trim().toLowerCase(); renderAll(); });
  document.getElementById("clearSectorFilter").addEventListener("click", function () { state.sector = null; renderAll(); });

  document.querySelectorAll("#sortPills .chip-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.sort = btn.getAttribute("data-sort");
      document.querySelectorAll("#sortPills .chip-btn").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      renderBlotter();
    });
  });

  /* Render Interactive SVG Transmission Flow Graph */
  function renderGraph(list) {
    var svg = document.getElementById("flowSvg");
    var summary = document.getElementById("graphSummary");
    var wrap = document.getElementById("svgWrap");

    if (state.market === "jp" || state.market === "kr") {
      var lbl = state.market === "jp" ? "日股（JP）" : "韩股（KR）";
      svg.style.display = "none";
      var old = wrap.querySelector(".svg-empty");
      if (old) old.remove();
      var div = document.createElement("div");
      div.className = "svg-empty";
      div.innerHTML = "<strong>" + lbl + " 扩展位已预留</strong><br>数据结构已支持 <code>jp / kr</code>，补齐上游半导体、存储、设备标的映射后即可自动接入图谱。";
      wrap.appendChild(div);
      summary.textContent = lbl + " 尚未接入数据源";
      return;
    }

    var oldEmpty = wrap.querySelector(".svg-empty");
    if (oldEmpty) oldEmpty.remove();
    svg.style.display = "block";

    if (!list.length) {
      svg.setAttribute("viewBox", "0 0 820 220");
      svg.innerHTML = '<text x="410" y="112" text-anchor="middle" fill="var(--muted)" font-size="14">当前筛选条件下无匹配传导链路</text>';
      summary.textContent = "0 条匹配";
      return;
    }

    var leftRows = list.slice(0, 10);
    summary.textContent = "当前展示 Top " + leftRows.length + " 条活跃传导链路（共筛选出 " + list.length + " 条）· 悬停或点击高亮路径";

    /* Collect channels & top A-share concepts */
    var chMap = {};
    var conceptAgg = {};
    leftRows.forEach(function (r) {
      var ch = r.item.channel;
      chMap[ch] = (chMap[ch] || 0) + 1;
      r.item.concepts.forEach(function (c) {
        if (!conceptAgg[c.name]) conceptAgg[c.name] = { name: c.name, count: 0, sum: 0 };
        conceptAgg[c.name].count += 1;
        conceptAgg[c.name].sum += (r.score.impact !== null ? r.score.impact : r.score.corr * 35);
      });
    });

    var channels = Object.keys(chMap);
    var rightNodes = Object.keys(conceptAgg).map(function (k) { return conceptAgg[k]; })
      .sort(function (a, b) { return b.sum - a.sum; })
      .slice(0, 10);
    var rightSet = {};
    rightNodes.forEach(function (n) { rightSet[n.name] = true; });

    var W = 820;
    var topPad = 48;
    var botPad = 24;
    var leftGap = 48;
    var rightGap = 48;
    var H = Math.max(460, topPad + botPad + Math.max(leftRows.length * leftGap, rightNodes.length * rightGap));
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);

    var leftX = 16, leftW = 212;
    var midX = 342, midW = 136;
    var rightX = 592, rightW = 212;

    var leftPos = {};
    leftRows.forEach(function (r, idx) {
      var step = (H - topPad - botPad) / leftRows.length;
      leftPos[r.item.id] = { x: leftX, y: topPad + idx * step + (step - 38) / 2, w: leftW, h: 38 };
    });

    var midPos = {};
    channels.forEach(function (ch, idx) {
      var step = (H - topPad - botPad) / Math.max(1, channels.length);
      var bh = 46;
      midPos[ch] = { x: midX, y: topPad + idx * step + (step - bh) / 2, w: midW, h: bh };
    });

    var rightPos = {};
    rightNodes.forEach(function (n, idx) {
      var step = (H - topPad - botPad) / Math.max(1, rightNodes.length);
      rightPos[n.name] = { x: rightX, y: topPad + idx * step + (step - 36) / 2, w: rightW, h: 36 };
    });

    var html = [];
    html.push('<text class="svg-col-label" x="' + (leftX + 4) + '" y="26">外围标的（US / HK）</text>');
    html.push('<text class="svg-col-label" x="' + (midX + midW / 2) + '" y="26" text-anchor="middle">传导通道</text>');
    html.push('<text class="svg-col-label" x="' + (rightX + 4) + '" y="26">A 股共振板块</text>');

    var paths = [];
    leftRows.forEach(function (r) {
      var lp = leftPos[r.item.id];
      var mp = midPos[r.item.channel];
      var col = impactColor(r.score);
      var sw = r.score.impact === null ? 2.2 : Math.max(1.8, Math.min(7.5, r.score.impact / 11));
      var x1 = lp.x + lp.w, y1 = lp.y + lp.h / 2;
      var x2 = mp.x, y2 = mp.y + mp.h / 2;
      var cx1 = x1 + 52, cx2 = x2 - 52;
      paths.push('<path class="svg-link" data-id="' + r.item.id + '" data-ch="' + r.item.channel + '" d="M' + x1 + ' ' + y1 + ' C' + cx1 + ' ' + y1 + ', ' + cx2 + ' ' + y2 + ', ' + x2 + ' ' + y2 + '" stroke="' + col + '" stroke-width="' + sw.toFixed(1) + '" stroke-opacity="0.48" />');

      r.item.concepts.forEach(function (c) {
        if (!rightSet[c.name]) return;
        var rp = rightPos[c.name];
        var rx1 = mp.x + mp.w, ry1 = mp.y + mp.h / 2;
        var rx2 = rp.x, ry2 = rp.y + rp.h / 2;
        var rcx1 = rx1 + 52, rcx2 = rx2 - 52;
        paths.push('<path class="svg-link" data-id="' + r.item.id + '" data-ch="' + r.item.channel + '" data-sec="' + esc(c.name) + '" d="M' + rx1 + ' ' + ry1 + ' C' + rcx1 + ' ' + ry1 + ', ' + rcx2 + ' ' + ry2 + ', ' + rx2 + ' ' + ry2 + '" stroke="' + col + '" stroke-width="' + Math.max(1.5, sw * 0.72).toFixed(1) + '" stroke-opacity="0.38" />');
      });
    });
    html.push(paths.join(""));

    /* Left Nodes */
    leftRows.forEach(function (r) {
      var p = leftPos[r.item.id];
      var isSel = r.item.id === state.selectedId;
      var symStr = displayNames(r.displaySyms, 2);
      var chgTxt = r.score.chg === null ? "静态" : ((r.score.chg > 0 ? "+" : "") + r.score.chg.toFixed(1) + "%");
      var badgeCol = impactColor(r.score);
      var stroke = isSel ? "var(--accent)" : "var(--line-strong)";
      html.push(
        '<g class="svg-node" data-kind="item" data-id="' + r.item.id + '">' +
          '<rect class="svg-node-box" x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="9" fill="var(--surface)" stroke="' + stroke + '" stroke-width="' + (isSel ? 2 : 1) + '"/>' +
          '<circle cx="' + (p.x + 12) + '" cy="' + (p.y + p.h / 2) + '" r="4" fill="' + badgeCol + '"/>' +
          '<text x="' + (p.x + 22) + '" y="' + (p.y + 16) + '" font-size="11.5" font-weight="700" fill="var(--ink)">' + esc(symStr) + '</text>' +
          '<text x="' + (p.x + 22) + '" y="' + (p.y + 30) + '" font-size="10" fill="var(--muted)">' + (r.item.market === "us" ? "美股" : "港股") + ' · ' + esc(EVIDENCE_SHORT[r.item.evidence] || r.item.evidence) + ' · 热度 ' + (r.score.impact !== null ? r.score.impact : "--") + '</text>' +
          '<text x="' + (p.x + p.w - 10) + '" y="' + (p.y + 23) + '" text-anchor="end" font-size="11" font-weight="800" font-family="var(--font-mono)" fill="' + badgeCol + '">' + esc(chgTxt) + '</text>' +
        '</g>'
      );
    });

    /* Middle Channel Nodes */
    channels.forEach(function (ch) {
      var p = midPos[ch];
      html.push(
        '<g class="svg-node" data-kind="channel" data-ch="' + ch + '">' +
          '<rect class="svg-node-box" x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="23" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"/>' +
          '<text x="' + (p.x + p.w / 2) + '" y="' + (p.y + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">' + esc(CHANNEL_LABEL[ch] || ch) + '</text>' +
          '<text x="' + (p.x + p.w / 2) + '" y="' + (p.y + 35) + '" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--muted)">' + chMap[ch] + ' 条链路</text>' +
        '</g>'
      );
    });

    /* Right Sector Nodes */
    var maxSum = Math.max.apply(null, rightNodes.map(function (n) { return n.sum; }).concat([1]));
    rightNodes.forEach(function (n) {
      var p = rightPos[n.name];
      var barW = Math.max(8, Math.round((n.sum / maxSum) * (p.w - 20)));
      html.push(
        '<g class="svg-node" data-kind="sector" data-sec="' + esc(n.name) + '">' +
          '<rect class="svg-node-box" x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="9" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1"/>' +
          '<text x="' + (p.x + 11) + '" y="' + (p.y + 17) + '" font-size="12" font-weight="700" fill="var(--ink)">' + esc(n.name) + '</text>' +
          '<text x="' + (p.x + p.w - 10) + '" y="' + (p.y + 17) + '" text-anchor="end" font-size="10.5" font-family="var(--font-mono)" fill="var(--accent)">' + n.count + ' 催化</text>' +
          '<rect x="' + (p.x + 11) + '" y="' + (p.y + 24) + '" width="' + (p.w - 22) + '" height="4" rx="2" fill="var(--surface-2)"/>' +
          '<rect x="' + (p.x + 11) + '" y="' + (p.y + 24) + '" width="' + barW + '" height="4" rx="2" fill="var(--accent)"/>' +
        '</g>'
      );
    });

    svg.innerHTML = html.join("");

    /* Bind SVG hover & click interactions */
    function applyHighlight(kind, val) {
      var links = svg.querySelectorAll(".svg-link");
      var nodes = svg.querySelectorAll(".svg-node");
      if (!kind) {
        links.forEach(function (el) { el.classList.remove("is-dim"); el.setAttribute("stroke-opacity", el.getAttribute("data-sec") ? "0.38" : "0.48"); });
        nodes.forEach(function (el) { el.classList.remove("is-dim"); });
        return;
      }
      var activeIds = {};
      var activeChs = {};
      var activeSecs = {};
      leftRows.forEach(function (r) {
        var match = (kind === "item" && r.item.id === val) ||
          (kind === "channel" && r.item.channel === val) ||
          (kind === "sector" && r.item.concepts.some(function (c) { return c.name === val; }));
        if (match) {
          activeIds[r.item.id] = true;
          activeChs[r.item.channel] = true;
          r.item.concepts.forEach(function (c) { activeSecs[c.name] = true; });
        }
      });
      links.forEach(function (el) {
        var id = el.getAttribute("data-id");
        var sec = el.getAttribute("data-sec");
        var hit = false;
        if (kind === "item") hit = (id === val);
        else if (kind === "channel") hit = (el.getAttribute("data-ch") === val);
        else if (kind === "sector") hit = activeIds[id] && (!sec || sec === val);
        el.classList.toggle("is-dim", !hit);
        if (hit) el.setAttribute("stroke-opacity", "0.95");
      });
      nodes.forEach(function (el) {
        var k = el.getAttribute("data-kind");
        var hit = (k === "item" && activeIds[el.getAttribute("data-id")]) ||
          (k === "channel" && activeChs[el.getAttribute("data-ch")]) ||
          (k === "sector" && activeSecs[el.getAttribute("data-sec")]);
        el.classList.toggle("is-dim", !hit);
      });
    }

    svg.querySelectorAll(".svg-node").forEach(function (el) {
      var kind = el.getAttribute("data-kind");
      var val = kind === "item" ? el.getAttribute("data-id") : (kind === "channel" ? el.getAttribute("data-ch") : el.getAttribute("data-sec"));
      el.addEventListener("mouseenter", function () { applyHighlight(kind, val); });
      el.addEventListener("mouseleave", function () { applyHighlight(null, null); });
      el.addEventListener("click", function () {
        if (kind === "item") {
          state.selectedId = val;
          renderGraph(list);
          renderInspector(list);
        } else if (kind === "sector") {
          state.sector = (state.sector === val) ? null : val;
          renderAll();
        } else if (kind === "channel") {
          state.channel = (state.channel === val) ? "all" : val;
          document.getElementById("channelSelect").value = state.channel;
          renderAll();
        }
      });
    });

    svg.querySelectorAll(".svg-link").forEach(function (el) {
      var id = el.getAttribute("data-id");
      el.addEventListener("mouseenter", function () { applyHighlight("item", id); });
      el.addEventListener("mouseleave", function () { applyHighlight(null, null); });
      el.addEventListener("click", function () {
        state.selectedId = id;
        renderGraph(list);
        renderInspector(list);
      });
    });
  }

  /* Inspector with interactive ADR 0001 Sandbox Sliders */
  function renderInspector(list) {
    var el = document.getElementById("inspector");
    if (!list.length) {
      el.innerHTML = '<div style="padding:28px 6px;color:var(--muted);font-size:13px;">点击左侧任意节点查看完整传导路径、ADR 0001 动态评分与反转边界。</div>';
      return;
    }
    var found = list.find(function (r) { return r.item.id === state.selectedId; }) || list[0];
    if (!state.selectedId) state.selectedId = found.item.id;
    var it = found.item;
    var sc = found.score;
    var chgVal = sc.chg !== null ? sc.chg : 0;
    var volVal = sc.vol !== null ? sc.vol : 1.0;

    var evCls = "ev-badge ev-" + it.evidence;
    var chgCls = sc.chg === null ? "" : (sc.chg >= 0 ? "is-up" : "is-down");

    el.innerHTML =
      '<div class="insp-head">' +
        '<div>' +
          '<div class="insp-market">' + it.market.toUpperCase() + ' · ' + esc(CHANNEL_LABEL[it.channel] || it.channel) + ' · ' + esc(STRENGTH_LABEL[it.strength] || it.strength) + '</div>' +
          '<div class="insp-symbols" style="font-family:var(--font-sans);">' + esc(displayNames(found.displaySyms)) + '</div>' +
          '<div class="insp-kw mono">' + esc(found.displaySyms.join(" / ")) + '</div>' +
        '</div>' +
        '<span class="' + evCls + '">' + esc(EVIDENCE_LABEL[it.evidence] || it.evidence) + '</span>' +
      '</div>' +
      '<div class="score-row">' +
        '<div class="score-box"><small>影响热度</small><b class="' + chgCls + '" id="inspImpact">' + (sc.impact !== null ? sc.impact : "--") + '</b></div>' +
        '<div class="score-box"><small>联动紧密度</small><b>' + Math.round(sc.corr * 100) + '%</b></div>' +
        '<div class="score-box"><small>靠谱程度</small><b>' + Math.round(it.confidence * 100) + '%</b></div>' +
      '</div>' +
      '<div class="sandbox-box">' +
        '<div class="sandbox-title">拖滑块模拟涨跌影响 <span id="extremeBadge">' + (sc.extreme ? "剧烈波动 · 加权" : "正常波动") + '</span></div>' +
        '<div class="slider-row">' +
          '<label for="chgSlider">涨跌幅</label>' +
          '<input id="chgSlider" type="range" min="-15" max="15" step="0.1" value="' + chgVal + '">' +
          '<span class="slider-val" id="chgVal">' + (sc.chg !== null ? ((sc.chg > 0 ? "+" : "") + sc.chg.toFixed(1) + "%") : "未接入") + '</span>' +
        '</div>' +
        '<div class="slider-row">' +
          '<label for="volSlider">成交放大</label>' +
          '<input id="volSlider" type="range" min="0.4" max="5" step="0.1" value="' + volVal + '">' +
          '<span class="slider-val" id="volVal">' + (sc.vol !== null ? sc.vol.toFixed(1) + "倍" : "--") + '</span>' +
        '</div>' +
        '<div class="formula-note" id="formulaNote">' +
          (sc.impact !== null
            ? ('涨跌幅越大、成交越放大，热度越高' + (sc.extreme ? '（涨跌超过 10% 额外加重）' : ''))
            : '拖动滑块，就能模拟这只海外股异动时对 A 股的影响') +
        '</div>' +
      '</div>' +
      '<div class="insp-section">' +
        '<h3>对应的 A 股板块和常见股票</h3>' +
        it.concepts.map(function (c) {
          return '<div class="concept-block">' +
            '<div class="concept-head"><strong>' + esc(c.name) + '</strong>' + (c.static ? '<span class="static-tag">常见参考股</span>' : '') + '</div>' +
            '<div class="stock-codes">' + c.stocks.map(function (code) {
              var nm = (meta.stockNames || {})[code]; return '<span class="stock-code">' + esc(code) + (nm ? ' ' + esc(nm) : '') + '</span>';
            }).join("") + '</div>' +
          '</div>';
        }).join("") +
      '</div>' +
      '<div class="insp-section">' +
        '<h3>要注意什么（可能失灵的情况）</h3>' +
        '<div class="caveat-box">' + esc(it.caveat) + '</div>' +
      '</div>';

    var chgSlider = document.getElementById("chgSlider");
    var volSlider = document.getElementById("volSlider");
    function onSlide() {
      var nc = parseFloat(chgSlider.value);
      var nv = parseFloat(volSlider.value);
      state.overrides[it.id] = { chg: nc, vol: nv };
      var next = scoreItem(it, state.overrides[it.id]);
      document.getElementById("chgVal").textContent = (nc > 0 ? "+" : "") + nc.toFixed(1) + "%";
      document.getElementById("volVal").textContent = nv.toFixed(1) + "倍";
      var impEl = document.getElementById("inspImpact");
      impEl.textContent = next.impact;
      impEl.className = nc >= 0 ? "is-up" : "is-down";
      document.getElementById("extremeBadge").textContent = next.extreme ? "剧烈波动 · 加权" : "正常波动";
      document.getElementById("formulaNote").textContent =
        "涨跌幅越大、成交越放大，热度越高" + (next.extreme ? "（涨跌超过 10% 额外加重）" : "");
      renderGraph(filteredEnriched());
      renderResonance(filteredEnriched());
      renderBlotter();
      renderBrief(filteredEnriched());
      renderShareCard(filteredEnriched());
    }
    chgSlider.addEventListener("input", onSlide);
    volSlider.addEventListener("input", onSlide);
  }

  /* Resonance Matrix */
  function renderResonance(list) {
    var allList = enrichedItems();
    var map = {};
    allList.forEach(function (r) {
      r.item.concepts.forEach(function (c) {
        if (!map[c.name]) map[c.name] = { name: c.name, count: 0, maxImpact: 0, sumImpact: 0, netChg: 0, hasLive: false };
        map[c.name].count += 1;
        if (r.score.impact !== null) {
          map[c.name].hasLive = true;
          map[c.name].sumImpact += r.score.impact;
          map[c.name].netChg += r.score.chg;
          if (r.score.impact > map[c.name].maxImpact) map[c.name].maxImpact = r.score.impact;
        } else {
          map[c.name].sumImpact += r.score.corr * 35;
        }
      });
    });
    var rows = Object.keys(map).map(function (k) { return map[k]; })
      .sort(function (a, b) { return (b.maxImpact - a.maxImpact) || (b.sumImpact - a.sumImpact); });
    var maxPeak = Math.max.apply(null, rows.map(function (r) { return r.maxImpact; }).concat([1]));

    document.getElementById("clearSectorFilter").hidden = !state.sector;
    var grid = document.getElementById("resonanceGrid");
    grid.innerHTML = rows.map(function (r) {
      var pct = r.hasLive ? Math.max(4, Math.round((r.maxImpact / maxPeak) * 100)) : 4;
      var col = !r.hasLive ? "var(--flat)" : (r.netChg >= 0 ? "var(--up)" : "var(--down)");
      var cls = "res-card" + (state.sector === r.name ? " is-selected" : "");
      return '<button type="button" class="' + cls + '" data-sec="' + esc(r.name) + '">' +
        '<div class="res-top"><strong>' + esc(r.name) + '</strong><span class="res-count">' + r.count + ' 标的</span></div>' +
        '<div class="res-bar"><i style="width:' + pct + '%;background:' + col + ';"></i></div>' +
        '<div class="res-meta"><span>' + (r.hasLive ? (r.netChg >= 0 ? "偏多催化" : "偏空外溢") : "静态映射") + '</span><span>' + (r.hasLive ? ("峰值 " + r.maxImpact.toFixed(1)) : "待行情") + '</span></div>' +
      '</button>';
    }).join("");
    grid.querySelectorAll(".res-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var s = btn.getAttribute("data-sec");
        state.sector = (state.sector === s) ? null : s;
        renderAll();
        if (state.sector) {
          var bp = document.getElementById("blotterPanel");
          if (bp) bp.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  /* Terminal Blotter Table */
  function renderBlotter() {
    var list = filteredEnriched();
    var cnt = document.getElementById("blotterCount");
    if (cnt) cnt.textContent = state.sector ? ("· 已筛选「" + state.sector + "」共 " + list.length + " 条") : ("· 共 " + list.length + " 条");
    var body = document.getElementById("blotterBody");
    if (!list.length) {
      body.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--muted);padding:26px;">当前筛选条件下无数据</td></tr>';
      return;
    }
    body.innerHTML = list.map(function (r) {
      var it = r.item;
      var sc = r.score;
      var pctHtml = sc.chg === null ? '<span class="mono" style="color:var(--muted)">--</span>' :
        '<span class="mono ' + (sc.chg >= 0 ? "pct-up" : "pct-down") + '">' + (sc.chg > 0 ? "+" : "") + sc.chg.toFixed(1) + '%</span>';
      var impW = sc.impact === null ? 0 : Math.min(100, Math.round(sc.impact));
      return '<tr data-id="' + it.id + '">' +
        '<td class="mono">' + it.market.toUpperCase() + '</td>' +
        '<td><b>' + esc(displayNames(r.displaySyms, 2)) + '</b><div class="mono" style="font-size:11px;color:var(--muted);">' + esc(r.displaySyms.join(" / ")) + '</div></td>' +
        '<td>' + pctHtml + '</td>' +
        '<td class="mono">' + (sc.vol !== null ? sc.vol.toFixed(1) + "×" : "--") + '</td>' +
        '<td>' + esc(CHANNEL_LABEL[it.channel] || it.channel) + '</td>' +
        '<td><span class="ev-badge ev-' + it.evidence + '">' + esc(EVIDENCE_SHORT[it.evidence] || it.evidence) + '</span></td>' +
        '<td class="mono">' + Math.round(sc.corr * 100) + '%</td>' +
        '<td><div class="impact-cell"><div class="impact-track"><i class="impact-fill" style="width:' + impW + '%;background:' + impactColor(sc) + ';"></i></div><span class="mono">' + (sc.impact !== null ? sc.impact : "--") + '</span></div></td>' +
        '<td>' + it.concepts.map(function (c) { return '<span class="tag-mini">' + esc(c.name) + '</span>'; }).join("") + '</td>' +
      '</tr>';
    }).join("");
    body.querySelectorAll("tr").forEach(function (tr) {
      tr.addEventListener("click", function () {
        state.selectedId = tr.getAttribute("data-id");
        switchView("graph");
        renderAll();
      });
    });
  }

  /* Morning Briefing */
  var latestBriefText = "";
  function renderBrief(list) {
    var sc = SCENARIOS[state.scenario];
    var top = list.slice(0, 3);
    var doc = document.getElementById("briefDoc");
    var headline = sc.degraded
      ? "当前未接实时行情，下面列出关系最稳的三条海外与 A 股对应线索，方便盘前对照。"
      : ("[" + sc.label.replace(/^剧本：/, "") + "] 今天影响热度最高的是 " +
          top.map(function (r) { return cnOf(r.displaySyms[0]); }).join(" / ") + "，主要带动 " +
          top.map(function (r) { return r.item.concepts[0].name; }).join("、") + " 等 A 股板块。");

    doc.innerHTML =
      '<div class="eyebrow">' + SIM_LABEL + ' · 关系库 ' + esc(REL_DATE) + '</div>' +
      '<h2>全球异动 → A 股传导早报</h2>' +
      '<p class="brief-headline">' + esc(headline) + '</p>' +
      top.map(function (r, idx) {
        var it = r.item;
        var mv = r.score.chg === null ? "静态关系" : ((r.score.chg > 0 ? "+" : "") + r.score.chg.toFixed(1) + "% · 成交放大 " + r.score.vol + "倍 · 热度 " + r.score.impact);
        return '<div class="brief-item">' +
          '<div class="brief-item-head"><strong>' + (idx + 1) + '. ' + (it.market === "us" ? "美股" : "港股") + ' · ' + esc(displayNames(r.displaySyms, 3)) + '</strong><span class="mono" style="font-size:12px;color:var(--accent);">' + esc(mv) + '</span></div>' +
          '<p>→ 影响板块：<b>' + esc(it.concepts.map(function (c) { return c.name; }).join(" / ")) + '</b>（' + esc(CHANNEL_LABEL[it.channel] || it.channel) + ' · ' + esc(EVIDENCE_LABEL[it.evidence] || it.evidence) + '）</p>' +
          '<div class="brief-caveat">注意：' + esc(it.caveat) + '</div>' +
        '</div>';
      }).join("");

    latestBriefText = [
      "【潮汐雷达 · " + SIM_LABEL + "】",
      "模拟剧本 · 关系库更新于 " + REL_DATE + "（非当日真实盘前数据）",
      headline,
      ""
    ].concat(top.map(function (r, idx) {
      var mv = r.score.chg === null ? "静态关系" : ((r.score.chg > 0 ? "+" : "") + r.score.chg.toFixed(1) + "% | 影响热度 " + r.score.impact);
      return (idx + 1) + ". " + (r.item.market === "us" ? "美股" : "港股") + " " + displayNames(r.displaySyms, 3) + "（" + mv + "）→ " +
        r.item.concepts.map(function (c) { return c.name; }).join("/") + "\n   边界：" + r.item.caveat;
    })).concat([
      "",
      "注：" + (meta.disclaimer || "仅作公开信息与产业联动研究，不构成投资建议。")
    ]).join("\n");

    var statusEl = document.getElementById("sourceStatus");
    statusEl.innerHTML =
      '<div class="src-row"><span>海外-A股关系库</span><span class="src-ok">已就绪 · ' + rawItems.length + ' 条</span></div>' +
      '<div class="src-row"><span>影响热度计算</span><span class="src-ok">运行中</span></div>' +
      '<div class="src-row"><span>实时行情源</span><span class="' + (sc.degraded ? "src-off" : "src-ok") + '">' + (sc.degraded ? "未接入" : "模拟演练") + '</span></div>' +
      '<div class="src-row"><span>日股 / 韩股板块</span><span class="src-off">待补充</span></div>';
  }

  document.getElementById("copyBriefBtn").addEventListener("click", function () {
    var toast = document.getElementById("copyToast");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(latestBriefText).then(function () {
        toast.textContent = "已复制纯文本简报，可直接粘贴发布。";
        setTimeout(function () { toast.textContent = ""; }, 2600);
      });
    } else {
      toast.textContent = "当前环境不支持剪贴板 API，请手动选中复制。";
    }
  });

  /* 3:4 Share Card Preview */
  function renderShareCard(list) {
    var sc = SCENARIOS[state.scenario];
    var top3 = list.slice(0, 3);
    var el = document.getElementById("shareCard");
    el.innerHTML =
      '<div>' +
        '<div class="sc-top"><span>TIDE RADAR · 模拟推演</span><span>非实时行情</span></div>' +
        '<h3 class="sc-title">外围异动 → A 股<br>Top 3 高传导链路</h3>' +
        '<p class="sc-sub">' + esc(sc.label + " · " + (sc.degraded ? "仅看静态关系" : "模拟热度推演") + " · 关系库 " + REL_DATE) + '</p>' +
        '<div class="sc-list">' +
          top3.map(function (r) {
            var it = r.item;
            var cs = it.concepts.map(function (c) { return c.name; }).join(" / ");
            var badge = r.score.impact !== null ? ("热度 " + r.score.impact) : ("靠谱 " + Math.round(it.confidence * 100) + "%");
            return '<div class="sc-item">' +
              '<div class="sc-item-head"><b style="font-family:var(--font-sans);">' + esc((it.market === "us" ? "美股" : "港股") + " · " + displayNames(r.displaySyms, 2)) + '</b><span class="sc-score">' + esc(badge) + '</span></div>' +
              '<div class="sc-item-arrow">→ ' + esc(cs) + '</div>' +
              '<div class="sc-item-caveat">' + esc(it.caveat) + '</div>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>' +
      '<div class="sc-foot">' +
        '<span>仅作公开信息与产业联动研究<br>不构成任何投资建议或买卖指令</span>' +
        '<span style="text-align:right;color:#fb8a3c;font-weight:700;">潮汐雷达<br>v1 沙盘</span>' +
      '</div>';
  }

  /* High-Res 1080x1440 Canvas PNG Exporter */
  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    var line = "";
    var lines = 0;
    for (var i = 0; i < text.length; i++) {
      var test = line + text[i];
      if (ctx.measureText(test).width > maxW && line.length > 0) {
        ctx.fillText(line, x, y);
        line = text[i];
        y += lineH;
        lines++;
        if (maxLines && lines >= maxLines - 1) {
          var rest = text.slice(i);
          while (ctx.measureText(rest + "…").width > maxW && rest.length > 1) rest = rest.slice(0, -1);
          ctx.fillText(rest + (rest.length < text.slice(i).length ? "…" : ""), x, y);
          return y + lineH;
        }
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
      y += lineH;
    }
    return y;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  document.getElementById("exportPngBtn").addEventListener("click", function () {
    var status = document.getElementById("exportStatus");
    var sc = SCENARIOS[state.scenario];
    var top3 = filteredEnriched().slice(0, 3);
    var W = 1080, H = 1440;
    var canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext("2d");

    var grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#171a22");
    grad.addColorStop(1, "#0d0f14");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // subtle accent glow
    var glow = ctx.createRadialGradient(W * 0.85, H * 0.12, 20, W * 0.85, H * 0.12, 420);
    glow.addColorStop(0, "rgba(251, 138, 60, 0.16)");
    glow.addColorStop(1, "rgba(251, 138, 60, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.fillStyle = "#fb8a3c";
    ctx.font = "700 26px 'JetBrains Mono', monospace";
    ctx.fillText("TIDE RADAR · 模拟推演", 72, 108);
    ctx.textAlign = "right";
    ctx.fillText("非实时行情", W - 72, 108);
    ctx.textAlign = "left";

    // Title
    ctx.fillStyle = "#f3efe8";
    ctx.font = "800 66px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText("外围异动 → A 股", 72, 214);
    ctx.fillText("Top 3 高传导链路", 72, 296);

    ctx.fillStyle = "#a9a298";
    ctx.font = "500 28px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText(sc.label + " · " + (sc.degraded ? "仅看静态关系" : "模拟热度推演") + " · 关系库 " + REL_DATE, 72, 358);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "700 25px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText("⚠ 模拟推演 · 非实时行情，请勿当作当日真实数据", 72, 398);

    // Cards
    var y = 416;
    top3.forEach(function (r) {
      var it = r.item;
      var cardH = 258;
      roundRect(ctx, 72, y, W - 144, cardH, 28);
      ctx.fillStyle = "rgba(255,255,255,0.055)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.lineWidth = 2;
      ctx.stroke();

      var title = (it.market === "us" ? "美股" : "港股") + " · " + displayNames(r.displaySyms, 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 34px 'PingFang SC', 'Microsoft YaHei', sans-serif";
      ctx.fillText(title, 108, y + 66);

      var badge = r.score.impact !== null ? ("热度 " + r.score.impact) : ("靠谱 " + Math.round(it.confidence * 100) + "%");
      ctx.font = "700 26px 'JetBrains Mono', 'Microsoft YaHei', monospace";
      var bw = ctx.measureText(badge).width + 36;
      roundRect(ctx, W - 108 - bw, y + 32, bw, 48, 24);
      ctx.fillStyle = "rgba(251,138,60,0.16)";
      ctx.fill();
      ctx.fillStyle = "#fb8a3c";
      ctx.fillText(badge, W - 108 - bw + 18, y + 66);

      ctx.fillStyle = "#e8e2d9";
      ctx.font = "600 31px 'PingFang SC', 'Microsoft YaHei', sans-serif";
      ctx.fillText("→ " + it.concepts.map(function (c) { return c.name; }).join(" / "), 108, y + 126);

      ctx.fillStyle = "#9c958b";
      ctx.font = "400 24px 'PingFang SC', 'Microsoft YaHei', sans-serif";
      wrapText(ctx, it.caveat, 108, y + 178, W - 216, 34, 2);

      y += cardH + 28;
    });

    // Footer divider & disclaimer
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(72, 1296);
    ctx.lineTo(W - 72, 1296);
    ctx.stroke();

    ctx.fillStyle = "#8f887e";
    ctx.font = "400 23px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText("仅作公开信息与产业联动研究", 72, 1344);
    ctx.fillText("不构成任何投资建议、荐股或买卖指令", 72, 1380);

    ctx.textAlign = "right";
    ctx.fillStyle = "#fb8a3c";
    ctx.font = "700 26px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.fillText("潮汐雷达 · v1", W - 72, 1346);
    ctx.fillStyle = "#8f887e";
    ctx.font = "500 20px 'JetBrains Mono', monospace";
    ctx.fillText("TIDE RADAR", W - 72, 1380);

    var link = document.createElement("a");
    link.download = "tide-radar-simulation-" + state.scenario + ".png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    status.textContent = "已导出 1080×1440 PNG";
    setTimeout(function () { status.textContent = ""; }, 3000);
  });

  /* Static footer text */
  document.getElementById("disclaimerText").textContent = meta.disclaimer || "仅作公开信息整理与跨市场产业联动研究，不构成任何投资建议、荐股或买卖指令。";
  document.getElementById("footerMeta").textContent = (meta.brand || "潮汐雷达") + " v1 · 关系库更新于 " + (meta.sourceVersion || "2026-08-28");

  function renderAll() {
    var list = filteredEnriched();
    if (list.length && !state.selectedId) state.selectedId = list[0].item.id;
    renderSimBanner();
    renderHeadline(list);
    renderTopPulse();
    renderScenarios();
    renderMarketTabs();
    renderGraph(list);
    renderInspector(list);
    renderResonance(list);
    renderBlotter();
    renderBrief(list);
    renderShareCard(list);
  }

  renderAll();
})();
