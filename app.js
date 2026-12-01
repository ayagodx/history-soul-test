(function (global) {
  "use strict";

  const STORAGE_KEY = "history_soul_test_progress_v1";

  // ===================== 评分与匹配引擎（纯逻辑，支持浏览器与 Node 测试） =====================
  function createEngine(data) {
    const dimKeys = data.dimensions.map((d) => d.key);

    // 动态计算每个维度的理论最大得分，保证题库微调时自动保持均衡
    const maxPossible = {};
    dimKeys.forEach((k) => { maxPossible[k] = 0; });

    data.questions.forEach((q) => {
      dimKeys.forEach((k) => {
        let best = 0;
        q.options.forEach((opt) => {
          const val = (opt.scores && opt.scores[k]) || 0;
          if (val > best) best = val;
        });
        maxPossible[k] += best;
      });
    });

    function computeScores(answers) {
      const raw = {};
      dimKeys.forEach((k) => { raw[k] = 0; });

      data.questions.forEach((q, idx) => {
        const optIdx = answers[idx];
        if (optIdx === null || optIdx === undefined) return;
        const opt = q.options[optIdx];
        if (!opt || !opt.scores) return;
        dimKeys.forEach((k) => {
          raw[k] += opt.scores[k] || 0;
        });
      });

      // 计算各维度占其理论最大值的比例
      const ratios = {};
      let maxR = 0;
      let minR = 1;
      dimKeys.forEach((k) => {
        const r = maxPossible[k] > 0 ? raw[k] / maxPossible[k] : 0;
        ratios[k] = r;
        if (r > maxR) maxR = r;
        if (r < minR) minR = r;
      });

      // 映射到 24 ~ 99 的雷达展示分：兼顾绝对强度与个人内部相对强弱，视觉区分度更强
      const displayScores = {};
      const spread = Math.max(maxR - minR, 0.16);
      dimKeys.forEach((k) => {
        const absPart = Math.min(ratios[k] / 0.62, 1); // 达到理论最大值的 62% 即为极高
        const relPart = (ratios[k] - minR) / spread;
        const blended = absPart * 0.45 + relPart * 0.55;
        displayScores[k] = Math.round(Math.max(24, Math.min(99, 26 + blended * 72)));
      });

      return { raw, ratios, displayScores };
    }

    function centerVector(vec) {
      const mean = vec.reduce((s, v) => s + v, 0) / vec.length;
      return vec.map((v) => v - mean);
    }

    function cosineSimilarity(a, b) {
      let dot = 0, na = 0, nb = 0;
      for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        na += a[i] * a[i];
        nb += b[i] * b[i];
      }
      if (na === 0 || nb === 0) return 0;
      return dot / (Math.sqrt(na) * Math.sqrt(nb));
    }

    function evaluate(answers) {
      const { raw, ratios, displayScores } = computeScores(answers);
      const userVec = dimKeys.map((k) => displayScores[k]);
      const userCentered = centerVector(userVec);

      // 计算与 14 位历史人物的匹配度（中心化余弦相似度 + 欧氏贴合度）
      const ranked = data.personas.map((p) => {
        const pVec = dimKeys.map((k) => p.profile[k]);
        const pCentered = centerVector(pVec);
        const corr = cosineSimilarity(userCentered, pCentered); // -1 ~ 1

        let sqDist = 0;
        for (let i = 0; i < userVec.length; i++) {
          const diff = (userVec[i] - pVec[i]) / 100;
          sqDist += diff * diff;
        }
        const distScore = 1 - Math.sqrt(sqDist / userVec.length); // ~0 ~ 1
        const score = corr * 0.78 + distScore * 0.22;
        return { persona: p, score };
      });

      ranked.sort((a, b) => b.score - a.score);
      const best = ranked[0].persona;
      const runnerUp = ranked[1].persona;

      // 找出用户得分最高的两大维度用于生成个性化动态判词
      const sortedDims = data.dimensions
        .map((d) => ({ ...d, score: displayScores[d.key] }))
        .sort((a, b) => b.score - a.score);

      const top1 = sortedDims[0];
      const top2 = sortedDims[1];
      const low1 = sortedDims[sortedDims.length - 1];

      const matchPercent = Math.round(Math.max(84, Math.min(99, 88 + ranked[0].score * 11)));
      const personalInsight =
        `在你的 40 题专属画卷中，「${top1.name}（${top1.score}分）」与「${top2.name}（${top2.score}分）」最为突出，` +
        `与【${best.name}】的灵魂契合度高达 ${matchPercent}%。` +
        `相比之下你的「${low1.name}」仅占 ${low1.score} 分，说明你从不强迫自己走不适合的路线；` +
        `你灵魂里还藏着一丝【${runnerUp.name}（${runnerUp.archetype}）】的影子。`;

      return {
        persona: best,
        runnerUp,
        matchPercent,
        raw,
        ratios,
        displayScores,
        sortedDims,
        personalInsight
      };
    }

    return { maxPossible, computeScores, evaluate };
  }

  // 支持 Node 环境直接导入校验
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { createEngine };
    return;
  }

  // ===================== 浏览器交互主程序 =====================
  const DATA = global.SOUL_TEST_DATA;
  const ENGINE = createEngine(DATA);
  global.SOUL_ENGINE = ENGINE;

  const state = {
    currentIndex: 0,
    answers: new Array(DATA.questions.length).fill(null),
    isSwitching: false,
    lastResult: null,
    posterDataUrl: ""
  };

  // DOM 缓存
  const els = {
    views: {
      landing: document.getElementById("view-landing"),
      quiz: document.getElementById("view-quiz"),
      loading: document.getElementById("view-loading"),
      result: document.getElementById("view-result")
    },
    resumeBanner: document.getElementById("resume-banner"),
    resumeText: document.getElementById("resume-text"),
    btnResume: document.getElementById("btn-resume"),
    btnStart: document.getElementById("btn-start"),

    chapterBadge: document.getElementById("chapter-badge"),
    qCurrent: document.getElementById("q-current"),
    progressFill: document.getElementById("progress-fill"),
    progressTrack: document.querySelector(".progress-track"),
    questionStage: document.getElementById("question-stage"),
    questionIndexLabel: document.getElementById("question-index-label"),
    questionText: document.getElementById("question-text"),
    optionsList: document.getElementById("options-list"),
    btnPrev: document.getElementById("btn-prev"),
    btnHome: document.getElementById("btn-home"),

    loadingStep: document.getElementById("loading-step"),

    resArchetype: document.getElementById("res-archetype"),
    resRarity: document.getElementById("res-rarity"),
    resName: document.getElementById("res-name"),
    resSeal: document.getElementById("res-seal"),
    resDynasty: document.getElementById("res-dynasty"),
    resTag: document.getElementById("res-tag"),
    resQuote: document.getElementById("res-quote"),
    resTraits: document.getElementById("res-traits"),
    radarWrap: document.getElementById("radar-wrap"),
    dimBars: document.getElementById("dim-bars"),
    resSummary: document.getElementById("res-summary"),
    resReason: document.getElementById("res-reason"),
    resPersonalInsight: document.getElementById("res-personal-insight"),
    resStrength: document.getElementById("res-strength"),
    resEasterEgg: document.getElementById("res-easter-egg"),
    resSoulmateName: document.getElementById("res-soulmate-name"),
    resSoulmateDesc: document.getElementById("res-soulmate-desc"),
    resRivalName: document.getElementById("res-rival-name"),
    resRivalDesc: document.getElementById("res-rival-desc"),

    btnPoster: document.getElementById("btn-poster"),
    btnCopy: document.getElementById("btn-copy"),
    btnRetry: document.getElementById("btn-retry"),

    posterModal: document.getElementById("poster-modal"),
    posterImg: document.getElementById("poster-img"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    btnDownloadPoster: document.getElementById("btn-download-poster"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  function switchView(name) {
    Object.keys(els.views).forEach((k) => {
      els.views[k].classList.toggle("active", k === name);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // 本地进度保存（防误触刷新）
  function saveProgress() {
    try {
      const answeredCount = state.answers.filter((a) => a !== null).length;
      if (answeredCount > 0 && answeredCount < DATA.questions.length) {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ currentIndex: state.currentIndex, answers: state.answers })
        );
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        Array.isArray(parsed.answers) &&
        parsed.answers.length === DATA.questions.length &&
        typeof parsed.currentIndex === "number"
      ) {
        const count = parsed.answers.filter((a) => a !== null).length;
        if (count > 0 && count < DATA.questions.length) {
          return { ...parsed, count };
        }
      }
    } catch (_) {}
    return null;
  }

  function clearProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  function refreshResumeBanner() {
    const saved = loadProgress();
    if (saved) {
      els.resumeText.textContent = `上次已答完 ${saved.count} / ${DATA.questions.length} 题，是否继续？`;
      els.resumeBanner.classList.add("visible");
    } else {
      els.resumeBanner.classList.remove("visible");
    }
  }

  // 渲染题目
  function renderQuestion(withAnim) {
    const q = DATA.questions[state.currentIndex];
    const chapter = DATA.chapters.find((c) => c.id === q.chapter) || DATA.chapters[0];
    const numStr = String(state.currentIndex + 1).padStart(2, "0");

    const applyContent = () => {
      els.chapterBadge.textContent = chapter.name;
      els.qCurrent.textContent = String(state.currentIndex + 1);
      const pct = ((state.currentIndex + 1) / DATA.questions.length) * 100;
      els.progressFill.style.width = `${pct}%`;
      if (els.progressTrack) {
        els.progressTrack.setAttribute("aria-valuenow", String(state.currentIndex + 1));
      }

      els.questionIndexLabel.textContent = `第 ${numStr} 题`;
      els.questionText.textContent = q.text;
      els.btnPrev.disabled = state.currentIndex === 0;

      els.optionsList.innerHTML = "";
      const chosen = state.answers[state.currentIndex];

      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn" + (chosen === idx ? " selected" : "");
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", chosen === idx ? "true" : "false");
        btn.innerHTML = `<span class="option-letter">${opt.label}</span><span>${opt.text}</span>`;
        btn.addEventListener("click", () => handleSelectOption(idx, btn));
        els.optionsList.appendChild(btn);
      });
    };

    if (withAnim) {
      els.questionStage.classList.add("switching");
      setTimeout(() => {
        applyContent();
        els.questionStage.classList.remove("switching");
      }, 150);
    } else {
      applyContent();
    }
  }

  function handleSelectOption(optIdx, btnEl) {
    if (state.isSwitching) return;
    state.isSwitching = true;
    state.answers[state.currentIndex] = optIdx;
    saveProgress();

    // 立即视觉反馈
    const allBtns = els.optionsList.querySelectorAll(".option-btn");
    allBtns.forEach((b, i) => {
      b.classList.toggle("selected", i === optIdx);
      b.setAttribute("aria-checked", i === optIdx ? "true" : "false");
    });

    setTimeout(() => {
      if (state.currentIndex < DATA.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion(true);
        setTimeout(() => {
          state.isSwitching = false;
        }, 170);
      } else {
        state.isSwitching = false;
        clearProgress();
        runLoadingAndReveal();
      }
    }, 210);
  }

  // 仪式感过渡动画
  function runLoadingAndReveal() {
    switchView("loading");
    const steps = [
      "正在汇总 40 道生活情景选择…",
      "正在校准六维灵魂印记（谋略·决断·风骨·侠气·旷达·锋芒）…",
      "正在穿越千年长河，锁定与你同频的历史人物…"
    ];
    let stepIdx = 0;
    els.loadingStep.textContent = steps[0];

    const timer = setInterval(() => {
      stepIdx += 1;
      if (stepIdx < steps.length) {
        els.loadingStep.textContent = steps[stepIdx];
      } else {
        clearInterval(timer);
        const result = ENGINE.evaluate(state.answers);
        state.lastResult = result;
        renderResult(result);
        switchView("result");
      }
    }, 520);
  }

  // 绘制 SVG 六维雷达图
  function buildRadarSVG(displayScores, accentColor) {
    const size = 280;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 92;
    const dims = DATA.dimensions;
    const count = dims.length;

    const getPoint = (idx, ratio) => {
      const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio
      };
    };

    const levels = [0.25, 0.5, 0.75, 1];
    const gridPolys = levels
      .map((lv) => {
        const pts = dims.map((_, i) => {
          const p = getPoint(i, lv);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        });
        return `<polygon points="${pts.join(" ")}" fill="none" stroke="rgba(181,141,77,0.3)" stroke-width="${lv === 1 ? 1.2 : 0.8}" />`;
      })
      .join("");

    const axes = dims
      .map((_, i) => {
        const p = getPoint(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="rgba(181,141,77,0.28)" stroke-width="0.9" />`;
      })
      .join("");

    const dataPts = dims.map((d, i) => getPoint(i, displayScores[d.key] / 100));
    const polyPoints = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    const dots = dataPts
      .map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="#b23528" stroke="#fcf9f2" stroke-width="1.5" />`)
      .join("");

    const labels = dims
      .map((d, i) => {
        const p = getPoint(i, 1.24);
        const anchor = Math.abs(p.x - cx) < 8 ? "middle" : p.x > cx ? "start" : "end";
        const dy = p.y < cy - 50 ? 2 : p.y > cy + 50 ? 10 : 4;
        return `<text x="${p.x.toFixed(1)}" y="${(p.y + dy).toFixed(1)}" text-anchor="${anchor}" fill="#3c434a" font-size="12" font-family="Songti SC, STSong, serif" font-weight="600">${d.short}</text>`;
      })
      .join("");

    return `
      <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="六维性格雷达图">
        ${gridPolys}
        ${axes}
        <polygon points="${polyPoints}" fill="${accentColor || "#2b4a56"}" fill-opacity="0.2" stroke="${accentColor || "#2b4a56"}" stroke-width="2" />
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function renderResult(result) {
    const p = result.persona;
    els.resArchetype.textContent = `${p.archetype}阵营`;
    els.resArchetype.style.background = p.accentColor;
    els.resRarity.textContent = `契合度 ${result.matchPercent}% · 稀有度 ${p.rarity}`;
    els.resName.textContent = p.name;
    els.resSeal.textContent = p.seal;
    els.resDynasty.textContent = p.dynasty;
    els.resTag.textContent = p.tag;
    els.resQuote.textContent = `“${p.quote}”`;

    els.resTraits.innerHTML = p.traits
      .map((t) => `<span class="trait-tag"># ${t}</span>`)
      .join("");

    els.radarWrap.innerHTML = buildRadarSVG(result.displayScores, p.accentColor);

    els.dimBars.innerHTML = DATA.dimensions
      .map((d) => {
        const val = result.displayScores[d.key];
        return `
          <div class="dim-bar-item">
            <div class="dim-bar-head">
              <span>${d.name}</span>
              <span class="dim-bar-score">${val}</span>
            </div>
            <div class="dim-bar-track">
              <div class="dim-bar-fill" style="width:${val}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    els.resSummary.textContent = p.summary;
    els.resReason.textContent = p.matchReason;
    els.resPersonalInsight.textContent = result.personalInsight;
    els.resStrength.textContent = p.hiddenStrength;
    els.resEasterEgg.textContent = p.easterEgg;
    els.resSoulmateName.textContent = p.soulmate.name;
    els.resSoulmateDesc.textContent = p.soulmate.desc;
    els.resRivalName.textContent = p.rival.name;
    els.resRivalDesc.textContent = p.rival.desc;
  }

  // ===================== Canvas 高清 3:4 国风晒图卡生成器 =====================
  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = Array.from(text);
    let line = "";
    let lines = [];
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = chars[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
    }
    lines.forEach((l, idx) => {
      ctx.fillText(l, x, y + idx * lineHeight);
    });
    return y + lines.length * lineHeight;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function generatePoster(result) {
    const p = result.persona;
    const W = 1080;
    const H = 1440;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    const serif = '"Songti SC", "STSong", "Noto Serif SC", "SimSun", Georgia, serif';
    const sans = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

    // 1. 宣纸底色与氛围晕染
    ctx.fillStyle = "#f6f1e6";
    ctx.fillRect(0, 0, W, H);

    const g1 = ctx.createRadialGradient(180, 140, 20, 180, 140, 560);
    g1.addColorStop(0, "rgba(181, 141, 77, 0.18)");
    g1.addColorStop(1, "rgba(181, 141, 77, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(920, 1280, 20, 920, 1280, 620);
    g2.addColorStop(0, "rgba(43, 74, 86, 0.14)");
    g2.addColorStop(1, "rgba(43, 74, 86, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // 2. 主卡片与双层金线框
    drawRoundRect(ctx, 44, 44, W - 88, H - 88, 34);
    ctx.fillStyle = "#fcf9f2";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(181, 141, 77, 0.55)";
    ctx.stroke();

    drawRoundRect(ctx, 64, 64, W - 128, H - 128, 24);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(181, 141, 77, 0.28)";
    ctx.stroke();

    // 3. 顶部栏：阵营标签 + 契合度
    drawRoundRect(ctx, 102, 102, 196, 52, 26);
    ctx.fillStyle = p.accentColor || "#2b4a56";
    ctx.fill();
    ctx.fillStyle = "#fffaf2";
    ctx.font = `600 26px ${serif}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${p.archetype}阵营`, 200, 129);

    ctx.textAlign = "right";
    ctx.fillStyle = "#b23528";
    ctx.font = `600 24px ${sans}`;
    ctx.fillText(`灵魂契合度 ${result.matchPercent}% · 稀有度 ${p.rarity}`, W - 102, 129);

    // 4. 副标题小字
    ctx.textAlign = "center";
    ctx.fillStyle = "#b58d4d";
    ctx.font = `600 24px ${serif}`;
    ctx.fillText("— 你的灵魂对应的中国历史人物 —", W / 2, 212);

    // 5. 人物大字 + 右侧朱砂篆印
    ctx.fillStyle = "#1e2328";
    ctx.font = `700 104px ${serif}`;
    const nameWidth = ctx.measureText(p.name).width;
    ctx.fillText(p.name, W / 2 - 36, 314);

    // 朱砂印章
    const sealX = W / 2 + nameWidth / 2 + 10;
    const sealY = 262;
    drawRoundRect(ctx, sealX, sealY, 68, 96, 12);
    ctx.fillStyle = "rgba(178, 53, 40, 0.05)";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#b23528";
    ctx.stroke();
    ctx.fillStyle = "#b23528";
    ctx.font = `700 30px ${serif}`;
    const sealChars = Array.from(p.seal);
    ctx.fillText(sealChars[0] || "", sealX + 34, sealY + 32);
    ctx.fillText(sealChars[1] || "", sealX + 34, sealY + 68);

    // 朝代 + 人格标签
    ctx.fillStyle = "#8d7244";
    ctx.font = `500 24px ${serif}`;
    ctx.fillText(p.dynasty, W / 2, 396);

    ctx.fillStyle = "#b23528";
    ctx.font = `700 34px ${serif}`;
    ctx.fillText(`「${p.tag}」`, W / 2, 452);

    // 6. 专属金句框
    drawRoundRect(ctx, 102, 494, W - 204, 114, 16);
    ctx.fillStyle = "rgba(30, 35, 40, 0.04)";
    ctx.fill();
    ctx.fillStyle = "#b23528";
    ctx.fillRect(102, 494, 8, 114);

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#22272c";
    ctx.font = `600 28px ${serif}`;
    wrapText(ctx, `“${p.quote}”`, 134, 520, W - 260, 42, 2);

    // 7. 性格标签 Pills
    ctx.font = `500 23px ${sans}`;
    ctx.textBaseline = "middle";
    const pillPadX = 22;
    const pillGap = 16;
    const pillWidths = p.traits.map((t) => ctx.measureText(`# ${t}`).width + pillPadX * 2);
    const totalPillW = pillWidths.reduce((s, w) => s + w, 0) + pillGap * (p.traits.length - 1);
    let px = (W - totalPillW) / 2;
    p.traits.forEach((t, idx) => {
      const pw = pillWidths[idx];
      drawRoundRect(ctx, px, 634, pw, 46, 23);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(181, 141, 77, 0.45)";
      ctx.stroke();
      ctx.fillStyle = "#464e56";
      ctx.textAlign = "center";
      ctx.fillText(`# ${t}`, px + pw / 2, 658);
      px += pw + pillGap;
    });

    // 8. 左侧雷达图 + 右侧核心维度分
    const rcx = 310;
    const rcy = 882;
    const rMax = 148;
    const dims = DATA.dimensions;
    const n = dims.length;

    const getPt = (idx, ratio) => {
      const ang = (Math.PI * 2 * idx) / n - Math.PI / 2;
      return { x: rcx + Math.cos(ang) * rMax * ratio, y: rcy + Math.sin(ang) * rMax * ratio };
    };

    [0.25, 0.5, 0.75, 1].forEach((lv) => {
      ctx.beginPath();
      dims.forEach((_, i) => {
        const pt = getPt(i, lv);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(181, 141, 77, 0.35)";
      ctx.lineWidth = lv === 1 ? 2 : 1.2;
      ctx.stroke();
    });

    dims.forEach((_, i) => {
      const pt = getPt(i, 1);
      ctx.beginPath();
      ctx.moveTo(rcx, rcy);
      ctx.lineTo(pt.x, pt.y);
      ctx.strokeStyle = "rgba(181, 141, 77, 0.3)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });

    // 数据多边形
    ctx.beginPath();
    dims.forEach((d, i) => {
      const pt = getPt(i, result.displayScores[d.key] / 100);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fillStyle = "rgba(43, 74, 86, 0.22)";
    ctx.fill();
    ctx.strokeStyle = p.accentColor || "#2b4a56";
    ctx.lineWidth = 3.5;
    ctx.stroke();

    dims.forEach((d, i) => {
      const pt = getPt(i, result.displayScores[d.key] / 100);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#b23528";
      ctx.fill();
      ctx.strokeStyle = "#fcf9f2";
      ctx.lineWidth = 2;
      ctx.stroke();

      const lbl = getPt(i, 1.24);
      ctx.fillStyle = "#3a4148";
      ctx.font = `600 23px ${serif}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(d.short, lbl.x, lbl.y);
    });

    // 右侧性格特写 + 穿越彩蛋
    const rightX = 532;
    const rightW = W - rightX - 102;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#1e2328";
    ctx.font = `700 25px ${serif}`;
    ctx.fillText("◆ 灵魂特写", rightX, 720);

    ctx.fillStyle = "#4b535b";
    ctx.font = `400 21.5px ${sans}`;
    wrapText(ctx, p.summary, rightX, 758, rightW, 33, 5);

    ctx.fillStyle = "#1e2328";
    ctx.font = `700 24px ${serif}`;
    ctx.fillText("◆ 穿越彩蛋", rightX, 940);
    ctx.fillStyle = "#5c4a2e";
    ctx.font = `400 20.5px ${sans}`;
    wrapText(ctx, p.easterEgg, rightX, 976, rightW, 31, 4);

    // 9. 底部社交对比卡（灵魂搭子 + 宿敌）
    const boxY = 1124;
    const boxH = 160;
    const boxW = (W - 204 - 22) / 2;
    drawRoundRect(ctx, 102, boxY, boxW, boxH, 18);
    ctx.fillStyle = "rgba(43, 74, 86, 0.06)";
    ctx.fill();
    ctx.fillStyle = "#6c747c";
    ctx.font = `500 20px ${sans}`;
    ctx.fillText("灵魂共振搭子", 128, boxY + 18);
    ctx.fillStyle = "#2b4a56";
    ctx.font = `700 32px ${serif}`;
    ctx.fillText(p.soulmate.name, 128, boxY + 48);
    ctx.fillStyle = "#565e66";
    ctx.font = `400 19px ${sans}`;
    wrapText(ctx, p.soulmate.desc, 128, boxY + 94, boxW - 50, 27, 2);

    const box2X = 102 + boxW + 22;
    drawRoundRect(ctx, box2X, boxY, boxW, boxH, 18);
    ctx.fillStyle = "rgba(178, 53, 40, 0.06)";
    ctx.fill();
    ctx.fillStyle = "#6c747c";
    ctx.font = `500 20px ${sans}`;
    ctx.fillText("相爱相杀宿敌", box2X + 26, boxY + 18);
    ctx.fillStyle = "#b23528";
    ctx.font = `700 32px ${serif}`;
    ctx.fillText(p.rival.name, box2X + 26, boxY + 48);
    ctx.fillStyle = "#565e66";
    ctx.font = `400 19px ${sans}`;
    wrapText(ctx, p.rival.desc, box2X + 26, boxY + 94, boxW - 50, 27, 2);

    // 10. 页脚水印
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#91979e";
    ctx.font = `500 22px ${serif}`;
    ctx.fillText("《测测你的灵魂对应哪位中国历史人物》· 40道生活情景趣味溯源", W / 2, 1328);

    return canvas.toDataURL("image/png");
  }

  // ===================== 事件绑定 =====================
  els.btnStart.addEventListener("click", () => {
    state.currentIndex = 0;
    state.answers = new Array(DATA.questions.length).fill(null);
    clearProgress();
    renderQuestion(false);
    switchView("quiz");
  });

  els.btnResume.addEventListener("click", () => {
    const saved = loadProgress();
    if (!saved) return;
    state.answers = saved.answers;
    // 定位到第一个未答题目
    const firstUnanswered = state.answers.findIndex((a) => a === null);
    state.currentIndex = firstUnanswered >= 0 ? firstUnanswered : saved.currentIndex;
    renderQuestion(false);
    switchView("quiz");
  });

  els.btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0 && !state.isSwitching) {
      state.currentIndex -= 1;
      renderQuestion(true);
    }
  });

  els.btnHome.addEventListener("click", () => {
    saveProgress();
    refreshResumeBanner();
    switchView("landing");
  });

  els.btnRetry.addEventListener("click", () => {
    state.currentIndex = 0;
    state.answers = new Array(DATA.questions.length).fill(null);
    state.lastResult = null;
    clearProgress();
    renderQuestion(false);
    switchView("quiz");
  });

  els.btnCopy.addEventListener("click", async () => {
    if (!state.lastResult) return;
    const p = state.lastResult.persona;
    const text =
      `笑死，我刚测出我的灵魂对应历史人物竟然是【${p.name}（${p.archetype}阵营）】！\n` +
      `人格标签：${p.tag}\n` +
      `“${p.quote}”\n` +
      `我的灵魂搭子是【${p.soulmate.name}】，宿敌是【${p.rival.name}】——快测测你是谁！`;

    try {
      await navigator.clipboard.writeText(text);
      showToast("分享文案已复制，快发小红书或朋友圈吧！");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("分享文案已复制！");
    }
  });

  els.btnPoster.addEventListener("click", () => {
    if (!state.lastResult) return;
    state.posterDataUrl = generatePoster(state.lastResult);
    els.posterImg.src = state.posterDataUrl;
    els.posterModal.classList.add("open");
  });

  els.btnCloseModal.addEventListener("click", () => {
    els.posterModal.classList.remove("open");
  });

  els.posterModal.addEventListener("click", (e) => {
    if (e.target === els.posterModal) {
      els.posterModal.classList.remove("open");
    }
  });

  els.btnDownloadPoster.addEventListener("click", () => {
    if (!state.posterDataUrl || !state.lastResult) return;
    const link = document.createElement("a");
    link.download = `我的历史灵魂-${state.lastResult.persona.name}.png`;
    link.href = state.posterDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("图片已触发保存（微信内请直接长按图片保存）");
  });

  // 电脑端键盘快捷键（1-4 选 A-D，Backspace 上一题）
  document.addEventListener("keydown", (e) => {
    if (!els.views.quiz.classList.contains("active")) return;
    const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const key = e.key.toLowerCase();
    if (key in map) {
      const btns = els.optionsList.querySelectorAll(".option-btn");
      if (btns[map[key]]) handleSelectOption(map[key], btns[map[key]]);
    } else if (e.key === "Backspace" && state.currentIndex > 0 && !state.isSwitching) {
      state.currentIndex -= 1;
      renderQuestion(true);
    }
  });

  // 支持通过 URL 参数 ?preview=zhugeliang 快速预览人物卡片（方便运营出晒图素材）
  function checkPreviewParam() {
    const params = new URLSearchParams(window.location.search);
    const previewId = params.get("preview");
    if (!previewId) return false;
    const persona = DATA.personas.find((p) => p.id === previewId);
    if (!persona) return false;

    const displayScores = { ...persona.profile };
    const sortedDims = DATA.dimensions
      .map((d) => ({ ...d, score: displayScores[d.key] }))
      .sort((a, b) => b.score - a.score);
    const runnerUp = DATA.personas.find((p) => p.name === persona.soulmate.name) || DATA.personas[0];

    const fakeResult = {
      persona,
      runnerUp,
      matchPercent: 96,
      raw: displayScores,
      ratios: displayScores,
      displayScores,
      sortedDims,
      personalInsight:
        `在你的 40 题专属画卷中，「${sortedDims[0].name}（${sortedDims[0].score}分）」与「${sortedDims[1].name}（${sortedDims[1].score}分）」最为突出，` +
        `与【${persona.name}】的灵魂契合度高达 96%。你灵魂里还藏着一丝【${runnerUp.name}（${runnerUp.archetype}）】的影子。`
    };
    state.lastResult = fakeResult;
    renderResult(fakeResult);
    switchView("result");
    return true;
  }

  // 初始化
  if (!checkPreviewParam()) {
    refreshResumeBanner();
  }
})(typeof window !== "undefined" ? window : globalThis);
