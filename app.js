(function () {
  "use strict";

  const STORAGE_KEY = "wireless_quiz_state_v1";
  const THEME_KEY = "wireless_quiz_theme_v1";
  const QUESTIONS = window.QUESTION_BANK || [];
  const META = window.BANK_META || { chapters: [], levels: [], totalQuestions: 200 };
  const TOTAL_QUESTIONS = QUESTIONS.length;
  const EXAM_QUESTION_COUNT = 50;
  const EXAM_DURATION_SECONDS = 45 * 60;

  const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));

  const defaultState = () => ({
    rulesSeen: false,
    studiedIds: [],
    completedIds: [],
    wrongIds: [],
    markedIds: [],
    attempts: {}, // { [id]: { correct: number, wrong: number } }
    examHistory: [], // { id, date, score, correctCount, total, durationSec }
    settings: {
      batchSize: 10,
      sourceMode: "uncompleted", // uncompleted | marked | wrong | all
      chapterFilter: "all",
      levelFilter: "all",
      shuffleInTest: true,
      examTimed: true
    }
  });

  let state = loadState();
  let activeTab = "dashboard";
  let practiceViewMode = "setup"; // setup | review

  // Active Practice Session state
  let practiceSession = null;
  // Active Mock Exam state
  let examSession = null;
  let examTimerInterval = null;

  // Learned questions review state
  let reviewState = {
    search: "",
    chapter: "all",
    level: "all",
    status: "all", // all | done | wrong
    displayMode: "list", // list | card
    hideAnswers: false,
    cardIndex: 0,
    revealedIds: new Set()
  };

  // Bank explorer filters
  let bankFilters = {
    search: "",
    chapter: "all",
    level: "all",
    status: "all",
    expandedIds: new Set()
  };

  // ---------- Persistence ----------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const completedIds = Array.isArray(parsed.completedIds)
        ? [...new Set(parsed.completedIds)].filter((id) => QUESTION_MAP.has(id))
        : [];
      const wrongIds = Array.isArray(parsed.wrongIds)
        ? [...new Set(parsed.wrongIds)].filter((id) => QUESTION_MAP.has(id))
        : [];
      const markedIds = Array.isArray(parsed.markedIds)
        ? [...new Set(parsed.markedIds)].filter((id) => QUESTION_MAP.has(id)).sort((a, b) => a - b)
        : [];
      const rawStudied = Array.isArray(parsed.studiedIds) ? parsed.studiedIds : [];
      const studiedIds = [...new Set([...rawStudied, ...completedIds, ...wrongIds])]
        .filter((id) => QUESTION_MAP.has(id))
        .sort((a, b) => a - b);
      return {
        ...base,
        ...parsed,
        studiedIds,
        completedIds,
        wrongIds,
        markedIds,
        attempts: parsed.attempts && typeof parsed.attempts === "object" ? parsed.attempts : {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    updateChromeIndicators();
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem(THEME_KEY, next);
  }

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isExamUnlocked() {
    return state.completedIds.length >= TOTAL_QUESTIONS;
  }

  function getChapterMeta(chapterId) {
    return META.chapters.find((c) => c.id === Number(chapterId)) || { id: chapterId, name: `Chương ${chapterId}`, shortName: `Ch.${chapterId}` };
  }

  function getLevelMeta(levelId) {
    return META.levels.find((l) => l.id === Number(levelId)) || { id: levelId, name: `Mức ${levelId}` };
  }

  function getLevelBadgeClass(levelId) {
    switch (Number(levelId)) {
      case 1: return "badge-info";
      case 2: return "badge-primary";
      case 3: return "badge-warning";
      case 4: return "badge-danger";
      default: return "badge-neutral";
    }
  }

  function formatDuration(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function showToast(message, type = "default") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function openModal(html) {
    const overlay = document.getElementById("modalOverlay");
    const card = document.getElementById("modalCard");
    card.innerHTML = html;
    overlay.classList.remove("hidden");
  }

  function closeModal() {
    const overlay = document.getElementById("modalOverlay");
    overlay.classList.add("hidden");
  }

  function updateChromeIndicators() {
    const done = state.completedIds.length;
    const unlocked = isExamUnlocked();

    const chip = document.getElementById("headerProgressChip");
    const chipText = document.getElementById("headerProgressText");
    if (chip && chipText) {
      chipText.textContent = `${done}/${TOTAL_QUESTIONS}`;
      chip.classList.toggle("unlocked", unlocked);
    }

    const desktopLock = document.getElementById("desktopExamLock");
    const mobileLock = document.getElementById("mobileExamLock");
    if (desktopLock) desktopLock.textContent = unlocked ? "🔓" : "🔒";
    if (mobileLock) mobileLock.classList.toggle("hidden", unlocked);

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeTab);
    });
  }

  function switchTab(tab) {
    activeTab = tab;
    updateChromeIndicators();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Practice Selection & Session ----------
  function getFilteredPool(settings = state.settings) {
    const completedSet = new Set(state.completedIds);
    const wrongSet = new Set(state.wrongIds);
    const markedSet = new Set(state.markedIds);

    return QUESTIONS.filter((q) => {
      if (settings.chapterFilter !== "all" && q.chapter !== Number(settings.chapterFilter)) return false;
      if (settings.levelFilter !== "all" && q.level !== Number(settings.levelFilter)) return false;
      if (settings.sourceMode === "uncompleted" && completedSet.has(q.id)) return false;
      if (settings.sourceMode === "marked" && !markedSet.has(q.id)) return false;
      if (settings.sourceMode === "wrong" && !wrongSet.has(q.id)) return false;
      return true;
    });
  }

  function isMarked(qId) {
    return state.markedIds.includes(qId);
  }

  function toggleMarked(qId) {
    const set = new Set(state.markedIds);
    let added = false;
    if (set.has(qId)) {
      set.delete(qId);
    } else {
      set.add(qId);
      added = true;
    }
    state.markedIds = Array.from(set).sort((a, b) => a - b);
    saveState();
    showToast(
      added ? `Đã đánh dấu Câu #${qId} vào mục cần ôn lại.` : `Đã bỏ đánh dấu Câu #${qId}.`,
      added ? "success" : "default"
    );
  }

  function renderMarkButton(qId, compact = false) {
    const marked = isMarked(qId);
    return `
      <button type="button" class="btn btn-sm mark-toggle-btn ${marked ? "btn-mark-active" : "btn-outline"}" data-qid="${qId}" title="Đánh dấu câu khó nhớ / chưa chắc chắn để ôn lại sau">
        ${marked ? "★ Đã đánh dấu ôn lại" : (compact ? "☆ Đánh dấu" : "☆ Đánh dấu cần ôn")}
      </button>
    `;
  }

  function buildOptionOrder(question, shouldShuffle) {
    const keys = ["A", "B", "C", "D"];
    const orderedOrigKeys = shouldShuffle ? shuffleArray(keys) : keys;
    return orderedOrigKeys.map((origKey, idx) => ({
      displayKey: keys[idx],
      origKey,
      text: question.options[origKey]
    }));
  }

  function markStudied(ids) {
    const idList = Array.isArray(ids) ? ids : [ids];
    const set = new Set(state.studiedIds);
    let changed = false;
    idList.forEach((id) => {
      if (QUESTION_MAP.has(id) && !set.has(id)) {
        set.add(id);
        changed = true;
      }
    });
    if (changed) {
      state.studiedIds = Array.from(set).sort((a, b) => a - b);
      saveState();
    }
  }

  function startPracticeSession(customQuestionIds = null) {
    let selectedIds = [];
    if (Array.isArray(customQuestionIds) && customQuestionIds.length > 0) {
      selectedIds = customQuestionIds.slice();
    } else {
      const pool = getFilteredPool();
      if (pool.length === 0) {
        showToast("Không có câu hỏi phù hợp bộ lọc hiện tại.", "warning");
        return;
      }
      const count = Math.min(state.settings.batchSize, pool.length);
      selectedIds = pool.slice(0, count).map((q) => q.id);
    }

    markStudied(selectedIds[0]);

    practiceSession = {
      phase: "study", // study | test | result
      questionIds: selectedIds,
      studyIndex: 0,
      viewedIds: new Set([selectedIds[0]]),
      revealedMap: {}, // per-question manual reveal when hideMode is on
      studyHideAnswers: false,
      testOrder: [],
      optionOrders: {},
      testIndex: 0,
      testAnswers: {},
      result: null
    };

    activeTab = "practice";
    updateChromeIndicators();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function beginPostStudyTest() {
    if (!practiceSession) return;
    const shouldShuffle = Boolean(state.settings.shuffleInTest);
    const testOrder = shouldShuffle
      ? shuffleArray(practiceSession.questionIds)
      : practiceSession.questionIds.slice();

    const optionOrders = {};
    testOrder.forEach((id) => {
      const q = QUESTION_MAP.get(id);
      optionOrders[id] = buildOptionOrder(q, shouldShuffle);
    });

    practiceSession.phase = "test";
    practiceSession.testOrder = testOrder;
    practiceSession.optionOrders = optionOrders;
    practiceSession.testIndex = 0;
    practiceSession.testAnswers = {};
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitPostStudyTest(force = false) {
    if (!practiceSession || practiceSession.phase !== "test") return;
    const total = practiceSession.testOrder.length;
    const answeredCount = Object.keys(practiceSession.testAnswers).length;

    if (!force && answeredCount < total) {
      const missing = total - answeredCount;
      openModal(`
        <h2 id="modalTitle" style="margin:0 0 8px;font-size:19px;">Chưa trả lời hết câu hỏi</h2>
        <p style="margin:0 0 18px;color:var(--text-secondary);">Bạn còn <strong>${missing}</strong> câu chưa chọn đáp án. Bạn muốn quay lại làm tiếp hay nộp bài luôn?</p>
        <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
          <button class="btn btn-secondary" type="button" id="modalCancelBtn">Quay lại làm tiếp</button>
          <button class="btn btn-primary" type="button" id="modalConfirmSubmitBtn">Nộp bài ngay</button>
        </div>
      `);
      document.getElementById("modalCancelBtn").onclick = closeModal;
      document.getElementById("modalConfirmSubmitBtn").onclick = () => {
        closeModal();
        submitPostStudyTest(true);
      };
      return;
    }

    const wasUnlockedBefore = isExamUnlocked();
    const completedSet = new Set(state.completedIds);
    const wrongSet = new Set(state.wrongIds);
    const studiedSet = new Set(state.studiedIds);
    let correctCount = 0;
    let newlyCompleted = 0;
    const wrongQuestionIds = [];
    const details = [];

    practiceSession.testOrder.forEach((id) => {
      studiedSet.add(id);
      const q = QUESTION_MAP.get(id);
      const chosenOrig = practiceSession.testAnswers[id] || null;
      const isCorrect = chosenOrig === q.answer;
      const prevAttempt = state.attempts[id] || { correct: 0, wrong: 0 };

      if (isCorrect) {
        correctCount++;
        prevAttempt.correct += 1;
        if (!completedSet.has(id)) {
          completedSet.add(id);
          newlyCompleted++;
        }
        wrongSet.delete(id);
      } else {
        prevAttempt.wrong += 1;
        wrongSet.add(id);
        wrongQuestionIds.push(id);
      }
      state.attempts[id] = prevAttempt;

      details.push({
        id,
        question: q,
        chosenOrig,
        isCorrect,
        optionOrder: practiceSession.optionOrders[id]
      });
    });

    state.studiedIds = Array.from(studiedSet).sort((a, b) => a - b);
    state.completedIds = Array.from(completedSet).sort((a, b) => a - b);
    state.wrongIds = Array.from(wrongSet).sort((a, b) => a - b);
    saveState();

    practiceSession.phase = "result";
    practiceSession.result = {
      correctCount,
      total,
      newlyCompleted,
      wrongQuestionIds,
      details
    };

    render();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (!wasUnlockedBefore && isExamUnlocked()) {
      showToast("Chúc mừng! Bạn đã hoàn thành 200/200 câu và MỞ KHÓA Thi thử 50 câu!", "success");
    } else if (newlyCompleted > 0) {
      showToast(`Đã ghi nhận thêm ${newlyCompleted} câu hoàn thành!`, "success");
    }
  }

  // ---------- Mock Exam (50 Random Questions) ----------
  function startMockExam() {
    if (!isExamUnlocked()) {
      showToast(`Cần hoàn thành đủ ${TOTAL_QUESTIONS} câu ôn luyện để mở khóa Thi thử!`, "warning");
      return;
    }

    stopExamTimer();
    const selected = shuffleArray(QUESTIONS).slice(0, EXAM_QUESTION_COUNT);
    const optionOrders = {};
    selected.forEach((q) => {
      optionOrders[q.id] = buildOptionOrder(q, true);
    });

    const timed = Boolean(state.settings.examTimed);
    examSession = {
      phase: "active", // active | result
      questionIds: selected.map((q) => q.id),
      optionOrders,
      answers: {},
      flagged: new Set(),
      currentIndex: 0,
      timed,
      remainingSeconds: timed ? EXAM_DURATION_SECONDS : 0,
      elapsedSeconds: 0,
      result: null,
      reviewFilter: "all"
    };

    examTimerInterval = setInterval(() => {
      if (!examSession || examSession.phase !== "active") {
        stopExamTimer();
        return;
      }
      examSession.elapsedSeconds += 1;
      if (examSession.timed) {
        examSession.remainingSeconds -= 1;
        const timerEl = document.getElementById("examTimerValue");
        if (timerEl) {
          timerEl.textContent = formatDuration(examSession.remainingSeconds);
          const pill = timerEl.closest(".timer-pill");
          if (pill) pill.classList.toggle("danger", examSession.remainingSeconds <= 300);
        }
        if (examSession.remainingSeconds <= 0) {
          stopExamTimer();
          showToast("Hết thời gian làm bài! Hệ thống tự động nộp bài.", "warning");
          submitMockExam(true);
        }
      } else {
        const timerEl = document.getElementById("examTimerValue");
        if (timerEl) timerEl.textContent = formatDuration(examSession.elapsedSeconds);
      }
    }, 1000);

    activeTab = "exam";
    updateChromeIndicators();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function submitMockExam(force = false) {
    if (!examSession || examSession.phase !== "active") return;
    const total = examSession.questionIds.length;
    const answeredCount = Object.keys(examSession.answers).length;

    if (!force && answeredCount < total) {
      const missing = total - answeredCount;
      openModal(`
        <h2 id="modalTitle" style="margin:0 0 8px;font-size:19px;">Xác nhận nộp bài thi thử</h2>
        <p style="margin:0 0 18px;color:var(--text-secondary);">Bạn đã trả lời <strong>${answeredCount}/${total}</strong> câu (còn <strong>${missing}</strong> câu chưa chọn). Bạn có chắc chắn muốn nộp bài?</p>
        <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
          <button class="btn btn-secondary" type="button" id="modalCancelBtn">Tiếp tục làm bài</button>
          <button class="btn btn-primary" type="button" id="modalConfirmExamBtn">Nộp bài thi</button>
        </div>
      `);
      document.getElementById("modalCancelBtn").onclick = closeModal;
      document.getElementById("modalConfirmExamBtn").onclick = () => {
        closeModal();
        submitMockExam(true);
      };
      return;
    }

    stopExamTimer();
    let correctCount = 0;
    const chapterStats = {};
    const levelStats = {};
    META.chapters.forEach((c) => { chapterStats[c.id] = { correct: 0, total: 0 }; });
    META.levels.forEach((l) => { levelStats[l.id] = { correct: 0, total: 0 }; });

    const details = examSession.questionIds.map((id) => {
      const q = QUESTION_MAP.get(id);
      const chosenOrig = examSession.answers[id] || null;
      const isCorrect = chosenOrig === q.answer;
      if (isCorrect) correctCount++;
      chapterStats[q.chapter].total++;
      if (isCorrect) chapterStats[q.chapter].correct++;
      levelStats[q.level].total++;
      if (isCorrect) levelStats[q.level].correct++;
      return {
        id,
        question: q,
        chosenOrig,
        isCorrect,
        flagged: examSession.flagged.has(id),
        optionOrder: examSession.optionOrders[id]
      };
    });

    const score10 = Number(((correctCount / total) * 10).toFixed(2));
    state.examHistory.unshift({
      id: Date.now(),
      date: new Date().toISOString(),
      score: score10,
      correctCount,
      total,
      durationSec: examSession.elapsedSeconds
    });
    if (state.examHistory.length > 20) state.examHistory = state.examHistory.slice(0, 20);
    saveState();

    examSession.phase = "result";
    examSession.result = {
      correctCount,
      total,
      score10,
      durationSec: examSession.elapsedSeconds,
      chapterStats,
      levelStats,
      details
    };
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Onboarding / Rules Modal ----------
  function showRulesModal() {
    openModal(`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
        <div>
          <span class="badge badge-primary" style="margin-bottom:6px;">Dành cho người mới bắt đầu</span>
          <h2 id="modalTitle" style="margin:0;font-size:20px;">Quy tắc ôn luyện & thi thử</h2>
        </div>
        <button class="icon-btn" type="button" id="closeRulesXBtn" aria-label="Đóng">✕</button>
      </div>
      <div class="stack" style="gap:10px;margin-bottom:18px;">
        <div class="rule-card" style="padding:14px;">
          <div class="rule-num">1</div>
          <div>
            <h3>Quy trình 2 bước: Học xong → Kiểm tra ngay</h3>
            <p>Mỗi lượt ôn luyện gồm <strong>Giai đoạn Học</strong> (xem câu hỏi, đáp án và ghi chú giải thích) và <strong>Giai đoạn Kiểm tra</strong> chính những câu bạn vừa học.</p>
          </div>
        </div>
        <div class="rule-card" style="padding:14px;">
          <div class="rule-num">2</div>
          <div>
            <h3>Tùy chỉnh số câu mỗi lượt: 5, 10 hoặc 20 câu</h3>
            <p>Chọn <strong>5, 10 hoặc 20 câu</strong> cho mỗi lần học tùy quỹ thời gian. Bạn cũng có thể lọc theo Chương (1–7) hoặc Bậc Bloom.</p>
          </div>
        </div>
        <div class="rule-card" style="padding:14px;">
          <div class="rule-num">3</div>
          <div>
            <h3>Điều kiện ghi nhận hoàn thành</h3>
            <p>Câu hỏi được tính là <strong>Đã hoàn thành</strong> khi bạn trả lời <strong>đúng</strong> câu đó trong bài kiểm tra cuối lượt học. Câu sai có thể bấm ôn & kiểm tra lại ngay.</p>
          </div>
        </div>
        <div class="rule-card" style="padding:14px;">
          <div class="rule-num">4</div>
          <div>
            <h3>Mở khóa Thi thử 50 câu ngẫu nhiên</h3>
            <p>Chức năng <strong>Thi thử (50 câu random)</strong> được <strong>khóa</strong> cho đến khi bạn hoàn thành <strong>200/200 câu</strong> để đảm bảo nắm vững toàn bộ ngân hàng.</p>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
        <button class="btn btn-secondary" type="button" id="modalGoRulesTabBtn">Xem chi tiết Quy tắc</button>
        <button class="btn btn-primary" type="button" id="modalStartLearningBtn">Đã hiểu, bắt đầu ôn luyện</button>
      </div>
    `);

    const markSeen = () => {
      if (!state.rulesSeen) {
        state.rulesSeen = true;
        saveState();
      }
    };

    document.getElementById("closeRulesXBtn").onclick = () => {
      markSeen();
      closeModal();
    };
    document.getElementById("modalGoRulesTabBtn").onclick = () => {
      markSeen();
      closeModal();
      switchTab("rules");
    };
    document.getElementById("modalStartLearningBtn").onclick = () => {
      markSeen();
      closeModal();
      switchTab("practice");
    };
  }

  // ---------- Render Views ----------
  function render() {
    const main = document.getElementById("mainContent");
    if (!main) return;

    if (activeTab === "dashboard") main.innerHTML = renderDashboard();
    else if (activeTab === "practice") main.innerHTML = renderPractice();
    else if (activeTab === "exam") main.innerHTML = renderExam();
    else if (activeTab === "bank") main.innerHTML = renderBank();
    else if (activeTab === "rules") main.innerHTML = renderRulesPage();

    bindCurrentViewEvents();
  }

  function renderDashboard() {
    const doneCount = state.completedIds.length;
    const wrongCount = state.wrongIds.length;
    const remaining = Math.max(0, TOTAL_QUESTIONS - doneCount);
    const pct = Math.round((doneCount / TOTAL_QUESTIONS) * 100);
    const unlocked = isExamUnlocked();

    const chapterRows = META.chapters.map((ch) => {
      const chTotal = ch.total;
      const chDone = QUESTIONS.filter((q) => q.chapter === ch.id && state.completedIds.includes(q.id)).length;
      const chPct = Math.round((chDone / chTotal) * 100);
      return `
        <div class="breakdown-item">
          <div class="breakdown-top">
            <span>${escapeHtml(ch.name)}</span>
            <span class="breakdown-meta">
              <strong>${chDone}/${chTotal}</strong>
              <span>(${chPct}%)</span>
            </span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${chDone === chTotal ? "success" : ""}" style="width:${chPct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    const levelRows = META.levels.map((lv) => {
      const lvTotal = lv.total;
      const lvDone = QUESTIONS.filter((q) => q.level === lv.id && state.completedIds.includes(q.id)).length;
      const lvPct = Math.round((lvDone / lvTotal) * 100);
      return `
        <div class="breakdown-item">
          <div class="breakdown-top">
            <span style="display:flex;align-items:center;gap:8px;">
              <span class="badge ${getLevelBadgeClass(lv.id)}">${escapeHtml(lv.name)}</span>
              <span style="font-weight:500;color:var(--text-secondary);font-size:12.5px;">${lv.percent}% ngân hàng</span>
            </span>
            <span class="breakdown-meta"><strong>${lvDone}/${lvTotal}</strong></span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${lvDone === lvTotal ? "success" : ""}" style="width:${lvPct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    const bestExam = state.examHistory.length
      ? Math.max(...state.examHistory.map((e) => e.score))
      : null;

    return `
      <div class="stack">
        <section class="card hero-card">
          <div class="hero-layout">
            <div>
              <span class="hero-eyebrow">📡 Học phần: Mạng Không Dây • Chương 1–7</span>
              <h1 class="hero-title">Ôn luyện thông minh, mở khóa thi thử 50 câu</h1>
              <p class="hero-desc">
                Học theo từng lượt <strong>5, 10 hoặc 20 câu</strong> kèm giải thích chi tiết, sau đó kiểm tra lại ngay những câu vừa học. Hoàn thành đủ <strong>200/200 câu</strong> để mở khóa chế độ Thi thử 50 câu ngẫu nhiên.
              </p>
              <div class="hero-actions">
                <button class="btn btn-hero-light" type="button" id="dashStartPracticeBtn">
                  ${doneCount < TOTAL_QUESTIONS ? `Ôn luyện tiếp (${state.settings.batchSize} câu)` : "Ôn luyện lại ngân hàng"}
                </button>
                <button class="btn btn-hero-glass" type="button" id="dashReviewLearnedBtn">
                  📖 Xem lại câu đã học (${state.studiedIds.length})
                </button>
                <button class="btn btn-hero-glass" type="button" id="dashGoExamBtn">
                  ${unlocked ? "🔓 Vào Thi thử 50 câu" : `🔒 Thi thử (Còn ${remaining} câu)`}
                </button>
                <button class="btn btn-hero-glass" type="button" id="dashOpenRulesBtn">
                  📘 Quy tắc người mới
                </button>
              </div>
            </div>

            <div class="hero-progress-panel">
              <div class="hero-progress-top">
                <span style="font-size:13px;font-weight:600;opacity:0.9;">Tiến độ hoàn thành</span>
                <span class="hero-progress-num">${doneCount}<span style="font-size:16px;opacity:0.75;">/${TOTAL_QUESTIONS}</span></span>
              </div>
              <div class="progress-track lg">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
              <div class="hero-lock-status">
                ${unlocked
                  ? "<span>🎉</span><span><strong>Đã mở khóa Thi thử 50 câu!</strong> Sẵn sàng kiểm tra tổng hợp.</span>"
                  : `<span>🔒</span><span>Cần hoàn thành thêm <strong>${remaining} câu</strong> nữa để mở khóa Thi thử.</span>`
                }
              </div>
            </div>
          </div>
        </section>

        <!-- Quick Stats -->
        <section class="grid-4">
          <div class="stat-card">
            <div class="stat-label">Đã hoàn thành</div>
            <div class="stat-value" style="color:var(--success);">${doneCount} <span style="font-size:14px;color:var(--text-muted);font-weight:600;">/ 200</span></div>
            <div class="stat-sub">${pct}% toàn ngân hàng</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Đã đánh dấu ôn lại</div>
            <div class="stat-value" style="color:var(--warning);">${state.markedIds.length}</div>
            <div class="stat-sub">
              ${state.markedIds.length > 0
                ? `<button type="button" class="link-inline-btn" id="dashPracticeMarkedBtn">Ôn ngay ${state.markedIds.length} câu này →</button>`
                : `Đánh dấu ★ câu khó nhớ để ôn lại`
              }
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Câu từng làm sai</div>
            <div class="stat-value" style="color:${wrongCount > 0 ? "var(--danger)" : "var(--text)"};">${wrongCount}</div>
            <div class="stat-sub">${wrongCount > 0 ? "Từng trả lời sai khi kiểm tra" : "Chưa có câu sai tồn đọng"}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Điểm thi thử cao nhất</div>
            <div class="stat-value" style="color:var(--primary);">${bestExam !== null ? `${bestExam}/10` : "—"}</div>
            <div class="stat-sub">${state.examHistory.length} lượt đã thi</div>
          </div>
        </section>

        <!-- Quick Batch Size Launcher -->
        <section class="card">
          <div class="section-header">
            <div>
              <h2 class="section-title">Chọn nhanh số câu mỗi lần học</h2>
              <p class="section-subtitle">Điều chỉnh số lượng câu cho mỗi phiên Học → Kiểm tra ngay</p>
            </div>
            <button class="btn btn-primary btn-sm" type="button" id="dashQuickLaunchBtn">Bắt đầu ngay →</button>
          </div>
          <div class="segmented" style="max-width:520px;">
            ${[5, 10, 20].map((size) => `
              <button type="button" class="seg-btn dash-size-btn ${state.settings.batchSize === size ? "active" : ""}" data-size="${size}">
                <span>${size} câu / lượt</span>
                <small>${size === 5 ? "Nhanh gọn" : size === 10 ? "Khuyên dùng" : "Chuyên sâu"}</small>
              </button>
            `).join("")}
          </div>
        </section>

        <!-- Breakdowns -->
        <section class="grid-2">
          <div class="card">
            <div class="section-header">
              <div>
                <h2 class="section-title">Tiến độ theo 7 Chương</h2>
                <p class="section-subtitle">Phân bố 200 câu từ Chương 1 đến Chương 7</p>
              </div>
            </div>
            <div class="breakdown-list">${chapterRows}</div>
          </div>

          <div class="stack">
            <div class="card">
              <div class="section-header">
                <div>
                  <h2 class="section-title">Tiến độ theo Bậc Bloom</h2>
                  <p class="section-subtitle">Nhận biết 40% • Thông hiểu 30% • Vận dụng 20% • Vận dụng cao 10%</p>
                </div>
              </div>
              <div class="breakdown-list">${levelRows}</div>
            </div>

            <div class="card">
              <div class="section-header">
                <div>
                  <h2 class="section-title">Quản lý dữ liệu học tập</h2>
                  <p class="section-subtitle">Dữ liệu lưu tự động trên trình duyệt của bạn</p>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button class="btn btn-secondary btn-sm" type="button" id="exportDataBtn">⬇ Xuất file tiến độ (.json)</button>
                <label class="btn btn-secondary btn-sm" style="margin:0;">
                  ⬆ Nhập file tiến độ
                  <input type="file" id="importDataInput" accept="application/json" class="hidden" />
                </label>
                <button class="btn btn-danger-outline btn-sm" type="button" id="resetProgressBtn">↺ Đặt lại tiến độ</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderPractice() {
    if (!practiceSession) {
      return `
        <div class="stack">
          <div class="subnav-pills" role="tablist" aria-label="Chế độ ôn luyện">
            <button type="button" class="subnav-pill ${practiceViewMode === "setup" ? "active" : ""}" id="practiceTabSetupBtn">
              ⚡ Học & Kiểm tra lượt mới
            </button>
            <button type="button" class="subnav-pill ${practiceViewMode === "review" ? "active" : ""}" id="practiceTabReviewBtn">
              📖 Xem lại câu đã học (${state.studiedIds.length})
            </button>
          </div>
          ${practiceViewMode === "review" ? renderLearnedReview() : renderPracticeSetup()}
        </div>
      `;
    }
    if (practiceSession.phase === "study") {
      return renderPracticeStudy();
    }
    if (practiceSession.phase === "test") {
      return renderPracticeTest();
    }
    return renderPracticeResult();
  }

  function getLearnedReviewQuestions() {
    const studiedSet = new Set(state.studiedIds);
    const completedSet = new Set(state.completedIds);
    const wrongSet = new Set(state.wrongIds);
    const markedSet = new Set(state.markedIds);
    const term = reviewState.search.trim().toLowerCase();

    return QUESTIONS.filter((q) => {
      if (!studiedSet.has(q.id) && !markedSet.has(q.id)) return false;
      if (reviewState.chapter !== "all" && q.chapter !== Number(reviewState.chapter)) return false;
      if (reviewState.level !== "all" && q.level !== Number(reviewState.level)) return false;
      if (reviewState.status === "done" && !completedSet.has(q.id)) return false;
      if (reviewState.status === "marked" && !markedSet.has(q.id)) return false;
      if (reviewState.status === "wrong" && !wrongSet.has(q.id)) return false;
      if (term) {
        const hay = `${q.id} ${q.question} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.note}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }

  function renderLearnedReview() {
    const totalLearnedOrMarked = new Set([...state.studiedIds, ...state.markedIds]).size;
    if (totalLearnedOrMarked === 0) {
      return `
        <section class="card lock-hero">
          <div class="lock-icon-circle" style="background:var(--primary-soft);color:var(--primary);border-color:rgba(79,70,229,0.25);" aria-hidden="true">📖</div>
          <h2 style="margin:0 0 8px;font-size:21px;">Bạn chưa có câu hỏi nào đã học</h2>
          <p style="margin:0 auto 20px;max-width:52ch;color:var(--text-secondary);">
            Mỗi khi bạn mở xem hoặc hoàn thành một lượt học (5, 10 hoặc 20 câu), tất cả câu hỏi đó sẽ được lưu vào đây để bạn xem lại đáp án, đánh dấu câu khó nhớ (★) hoặc kiểm tra lại bất cứ lúc nào.
          </p>
          <button class="btn btn-primary" type="button" id="reviewStartFirstBtn">Bắt đầu học lượt đầu tiên →</button>
        </section>
      `;
    }

    const completedSet = new Set(state.completedIds);
    const wrongSet = new Set(state.wrongIds);
    const filtered = getLearnedReviewQuestions();
    const safeIdx = filtered.length > 0 ? Math.min(reviewState.cardIndex, filtered.length - 1) : 0;
    reviewState.cardIndex = safeIdx;

    return `
      <div class="stack">
        <section class="card">
          <div class="section-header">
            <div>
              <h2 class="section-title">Xem lại câu đã học & câu đánh dấu (${totalLearnedOrMarked} câu)</h2>
              <p class="section-subtitle">
                Đã hoàn thành: <strong>${state.completedIds.length}</strong> • Đã đánh dấu ôn: <strong style="color:var(--warning);">${state.markedIds.length}</strong> • Từng làm sai: <strong>${state.wrongIds.length}</strong>
              </p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button class="btn btn-sm ${reviewState.displayMode === "list" ? "btn-primary" : "btn-secondary"}" type="button" id="reviewModeListBtn">📋 Danh sách</button>
              <button class="btn btn-sm ${reviewState.displayMode === "card" ? "btn-primary" : "btn-secondary"}" type="button" id="reviewModeCardBtn">🗂 Từng thẻ (Flashcard)</button>
            </div>
          </div>

          <div class="grid-4" style="margin-bottom:14px;">
            <input type="search" id="reviewSearchInput" class="text-input" placeholder="Tìm trong câu đã học..." value="${escapeHtml(reviewState.search)}" />
            <select id="reviewChapterSelect" class="select-input">
              <option value="all">Tất cả 7 chương</option>
              ${META.chapters.map((c) => `<option value="${c.id}" ${String(reviewState.chapter) === String(c.id) ? "selected" : ""}>${escapeHtml(c.shortName)}</option>`).join("")}
            </select>
            <select id="reviewLevelSelect" class="select-input">
              <option value="all">Tất cả bậc Bloom</option>
              ${META.levels.map((l) => `<option value="${l.id}" ${String(reviewState.level) === String(l.id) ? "selected" : ""}>${escapeHtml(l.name)}</option>`).join("")}
            </select>
            <select id="reviewStatusSelect" class="select-input">
              <option value="all" ${reviewState.status === "all" ? "selected" : ""}>Tất cả đã học (${totalLearnedOrMarked})</option>
              <option value="marked" ${reviewState.status === "marked" ? "selected" : ""}>★ Đã đánh dấu ôn (${state.markedIds.length})</option>
              <option value="done" ${reviewState.status === "done" ? "selected" : ""}>✓ Đã hoàn thành (${state.completedIds.length})</option>
              <option value="wrong" ${reviewState.status === "wrong" ? "selected" : ""}>! Từng làm sai (${state.wrongIds.length})</option>
            </select>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:12px;background:var(--bg-soft);border:1px solid var(--border);">
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <button class="btn btn-secondary btn-sm" type="button" id="reviewToggleHideBtn">
                ${reviewState.hideAnswers ? "👁 Hiện tất cả đáp án & Ghi chú" : "🙈 Ẩn đáp án để tự nhẩm lại"}
              </button>
              <button class="btn btn-sm ${reviewState.status === "marked" ? "btn-mark-active" : "btn-outline"}" type="button" id="reviewFilterMarkedOnlyBtn">
                ★ Chỉ xem câu đã đánh dấu (${state.markedIds.length})
              </button>
            </div>
            ${filtered.length > 0 ? `
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                <span style="font-size:12.5px;color:var(--text-muted);font-weight:600;">Ôn & Kiểm tra nhanh:</span>
                ${[5, 10, 20].map((sz) => `
                  <button type="button" class="btn btn-outline btn-sm review-retest-btn" data-size="${sz}">
                    ${Math.min(sz, filtered.length)} câu
                  </button>
                `).join("")}
                ${state.markedIds.length > 0 ? `
                  <button type="button" class="btn btn-primary btn-sm" id="reviewPracticeAllMarkedBtn">
                    ★ Ôn tất cả câu đánh dấu (${state.markedIds.length})
                  </button>
                ` : ""}
              </div>
            ` : ""}
          </div>
        </section>

        ${filtered.length === 0 ? `
          <section class="card" style="text-align:center;padding:30px 18px;">
            <p style="margin:0;color:var(--text-muted);">Không tìm thấy câu nào khớp bộ lọc hiện tại. Bạn có thể bấm nút <strong>☆ Đánh dấu cần ôn</strong> trên bất kỳ câu nào để thêm vào danh sách ôn lại.</p>
          </section>
        ` : reviewState.displayMode === "card" ? renderLearnedReviewCard(filtered, safeIdx, completedSet, wrongSet) : renderLearnedReviewList(filtered, completedSet, wrongSet)}
      </div>
    `;
  }

  function renderLearnedReviewCard(filtered, idx, completedSet, wrongSet) {
    const q = filtered[idx];
    const ch = getChapterMeta(q.chapter);
    const lv = getLevelMeta(q.level);
    const isDone = completedSet.has(q.id);
    const isWrong = wrongSet.has(q.id);
    const showAns = !reviewState.hideAnswers || reviewState.revealedIds.has(q.id);
    const stat = state.attempts[q.id];

    return `
      <div class="stack">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <span style="font-size:13px;font-weight:700;color:var(--text-secondary);">Thẻ ${idx + 1} / ${filtered.length} câu</span>
            <span style="font-size:12px;color:var(--text-muted);">Bấm số câu để nhảy nhanh</span>
          </div>
          <div class="palette-strip">
            ${filtered.map((item, i) => `
              <button type="button" class="q-dot review-jump-btn ${i === idx ? "current" : ""} ${isMarked(item.id) ? "flagged" : ""}" data-index="${i}">#${item.id}</button>
            `).join("")}
          </div>
        </div>

        <article class="card question-card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="badge badge-neutral">Câu #${q.id}</span>
              <span class="badge ${getLevelBadgeClass(q.level)}">${escapeHtml(lv.name)}</span>
              <span class="badge badge-neutral">${escapeHtml(ch.shortName)}</span>
              ${isDone ? `<span class="badge badge-success">✓ Đã hoàn thành</span>` : isWrong ? `<span class="badge badge-danger">! Cần ôn thêm</span>` : `<span class="badge badge-info">Đã xem</span>`}
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${stat ? `<span style="font-size:12.5px;color:var(--text-muted);">Đúng ${stat.correct} • Sai ${stat.wrong}</span>` : ""}
              ${renderMarkButton(q.id)}
            </div>
          </div>

          <h2 class="question-text">${escapeHtml(q.question)}</h2>

          <div class="options-list">
            ${["A", "B", "C", "D"].map((k) => `
              <div class="option-display ${showAns && k === q.answer ? "option-correct" : ""}">
                <span class="option-key">${k}</span>
                <span>${escapeHtml(q.options[k])}</span>
              </div>
            `).join("")}
          </div>

          ${showAns ? `
            <div class="note-box">
              <div><strong>Đáp án đúng: ${q.answer}</strong></div>
              <div style="margin-top:4px;"><strong>Ghi chú & Tham chiếu:</strong> ${escapeHtml(q.note)}</div>
            </div>
          ` : `
            <div>
              <button class="btn btn-secondary btn-sm" type="button" id="reviewRevealCardBtn">Hiện đáp án & Ghi chú câu này</button>
            </div>
          `}

          <div class="card-footer-nav">
            <div class="nav-pair">
              <button class="btn btn-secondary" type="button" id="reviewCardPrevBtn" ${idx === 0 ? "disabled" : ""}>← Câu trước</button>
              <button class="btn btn-secondary" type="button" id="reviewCardNextBtn" ${idx === filtered.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
            </div>
            <button class="btn btn-outline btn-sm review-retest-single-btn" type="button" data-qid="${q.id}">Ôn & Kiểm tra câu này</button>
          </div>
        </article>
      </div>
    `;
  }

  function renderLearnedReviewList(filtered, completedSet, wrongSet) {
    return `
      <div class="stack" style="gap:12px;">
        ${filtered.map((q, i) => {
          const ch = getChapterMeta(q.chapter);
          const lv = getLevelMeta(q.level);
          const isDone = completedSet.has(q.id);
          const isWrong = wrongSet.has(q.id);
          const showAns = !reviewState.hideAnswers || reviewState.revealedIds.has(q.id);
          const stat = state.attempts[q.id];
          return `
            <article class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                <div class="question-tags">
                  <span class="badge badge-neutral">${i + 1}. Câu #${q.id}</span>
                  <span class="badge ${getLevelBadgeClass(q.level)}">${escapeHtml(lv.name)}</span>
                  <span class="badge badge-neutral">${escapeHtml(ch.shortName)}</span>
                  ${isDone ? `<span class="badge badge-success">✓ Đã hoàn thành</span>` : isWrong ? `<span class="badge badge-danger">! Cần ôn thêm</span>` : `<span class="badge badge-info">Đã xem</span>`}
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${stat ? `<span style="font-size:12px;color:var(--text-muted);">${stat.correct} đúng / ${stat.wrong} sai</span>` : ""}
                  ${renderMarkButton(q.id, true)}
                </div>
              </div>
              <div style="font-weight:700;font-size:15.5px;margin-bottom:12px;">${escapeHtml(q.question)}</div>
              <div class="options-list">
                ${["A", "B", "C", "D"].map((k) => `
                  <div class="option-display ${showAns && k === q.answer ? "option-correct" : ""}" style="padding:10px 12px;font-size:14px;">
                    <span class="option-key">${k}</span>
                    <span>${escapeHtml(q.options[k])}</span>
                  </div>
                `).join("")}
              </div>
              ${showAns ? `
                <div class="note-box" style="margin-top:12px;padding:10px 12px;font-size:13.2px;">
                  <strong>Đáp án đúng: ${q.answer}. Ghi chú:</strong> ${escapeHtml(q.note)}
                </div>
              ` : `
                <div style="margin-top:12px;">
                  <button class="btn btn-secondary btn-sm review-reveal-list-btn" type="button" data-qid="${q.id}">Hiện đáp án & Ghi chú</button>
                </div>
              `}
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderPracticeSetup() {
    const pool = getFilteredPool();
    const plannedCount = Math.min(state.settings.batchSize, pool.length);
    const doneCount = state.completedIds.length;
    const wrongCount = state.wrongIds.length;

    return `
      <div class="stack">
        <section class="card">
          <div class="section-header">
            <div>
              <h2 class="section-title">Thiết lập lượt Ôn luyện</h2>
              <p class="section-subtitle">Quy trình: <strong>Học ${state.settings.batchSize} câu</strong> (xem đáp án & ghi chú) → <strong>Kiểm tra ngay</strong> chính những câu đó</p>
            </div>
            <span class="badge badge-primary">Tiến độ: ${doneCount}/${TOTAL_QUESTIONS} câu</span>
          </div>

          <div class="stack" style="gap:18px;">
            <div class="form-group">
              <label class="form-label">1. Điều chỉnh số câu cho mỗi lần học</label>
              <div class="segmented">
                ${[5, 10, 20].map((size) => `
                  <button type="button" class="seg-btn setup-size-btn ${state.settings.batchSize === size ? "active" : ""}" data-size="${size}">
                    <span>${size} câu</span>
                    <small>${size === 5 ? "5 phút • Nhẹ nhàng" : size === 10 ? "10 phút • Cân bằng" : "20 phút • Tập trung"}</small>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="grid-3">
              <div class="form-group">
                <label class="form-label" for="sourceModeSelect">2. Nguồn câu hỏi</label>
                <select id="sourceModeSelect" class="select-input">
                  <option value="uncompleted" ${state.settings.sourceMode === "uncompleted" ? "selected" : ""}>Ưu tiên câu chưa hoàn thành (${TOTAL_QUESTIONS - doneCount})</option>
                  <option value="marked" ${state.settings.sourceMode === "marked" ? "selected" : ""}>★ Chỉ câu đã đánh dấu ôn lại (${state.markedIds.length})</option>
                  <option value="wrong" ${state.settings.sourceMode === "wrong" ? "selected" : ""}>Chỉ câu từng làm sai (${wrongCount})</option>
                  <option value="all" ${state.settings.sourceMode === "all" ? "selected" : ""}>Tất cả câu (kể cả đã học)</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="chapterFilterSelect">3. Lọc theo Chương</label>
                <select id="chapterFilterSelect" class="select-input">
                  <option value="all" ${state.settings.chapterFilter === "all" ? "selected" : ""}>Tất cả 7 chương</option>
                  ${META.chapters.map((c) => `
                    <option value="${c.id}" ${String(state.settings.chapterFilter) === String(c.id) ? "selected" : ""}>${escapeHtml(c.name)}</option>
                  `).join("")}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="levelFilterSelect">4. Lọc theo Mức độ Bloom</label>
                <select id="levelFilterSelect" class="select-input">
                  <option value="all" ${state.settings.levelFilter === "all" ? "selected" : ""}>Tất cả 4 mức độ</option>
                  ${META.levels.map((l) => `
                    <option value="${l.id}" ${String(state.settings.levelFilter) === String(l.id) ? "selected" : ""}>Mức ${l.id}: ${escapeHtml(l.name)}</option>
                  `).join("")}
                </select>
              </div>
            </div>

            <div class="toggle-row">
              <div>
                <div style="font-weight:700;font-size:14px;">Xáo trộn câu hỏi & đáp án khi kiểm tra cuối lượt</div>
                <div style="font-size:12.5px;color:var(--text-muted);">Giúp bạn nhớ bản chất kiến thức thay vì nhớ vị trí chữ cái A/B/C/D</div>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" id="shuffleInTestToggle" ${state.settings.shuffleInTest ? "checked" : ""} />
                <span class="toggle-slider"></span>
              </label>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:14px;background:var(--primary-soft);">
              <div style="font-size:14px;color:var(--primary-text);">
                ${pool.length > 0
                  ? `Tìm thấy <strong>${pool.length}</strong> câu phù hợp. Lượt này sẽ học & kiểm tra <strong>${plannedCount} câu</strong> (Câu ${pool.slice(0, plannedCount).map((q) => "#" + q.id).join(", ")}).`
                  : `Không còn câu nào phù hợp bộ lọc này. Hãy đổi "Nguồn câu hỏi" sang <strong>Tất cả câu</strong> hoặc mở rộng bộ lọc.`
                }
              </div>
              <button class="btn btn-primary" type="button" id="startPracticeBtn" ${pool.length === 0 ? "disabled" : ""}>
                Bắt đầu học (${plannedCount} câu) →
              </button>
            </div>
          </div>
        </section>

        ${state.markedIds.length > 0 ? `
          <section class="card" style="border-color:rgba(245,158,11,0.4);">
            <div class="section-header" style="margin-bottom:0;">
              <div>
                <h3 class="section-title" style="font-size:16px;">★ Bạn đã đánh dấu ${state.markedIds.length} câu cần ôn lại</h3>
                <p class="section-subtitle">Những câu khó nhớ hoặc chưa chắc chắn bạn đánh dấu sẽ tập trung ở đây để ôn nhanh</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm" type="button" id="setupViewMarkedBtn">Xem danh sách</button>
                <button class="btn btn-primary btn-sm" type="button" id="practiceMarkedQuickBtn">Ôn ngay ${Math.min(state.settings.batchSize, state.markedIds.length)} câu đánh dấu</button>
              </div>
            </div>
          </section>
        ` : ""}

        ${wrongCount > 0 ? `
          <section class="card" style="border-color:rgba(239,68,68,0.3);">
            <div class="section-header" style="margin-bottom:0;">
              <div>
                <h3 class="section-title" style="font-size:16px;">Bạn đang có ${wrongCount} câu từng làm sai</h3>
                <p class="section-subtitle">Ôn tập nhanh lại các câu sai để sớm hoàn thành đủ 200/200 câu</p>
              </div>
              <button class="btn btn-outline btn-sm" type="button" id="practiceWrongQuickBtn">Ôn ngay ${Math.min(state.settings.batchSize, wrongCount)} câu sai</button>
            </div>
          </section>
        ` : ""}
      </div>
    `;
  }

  function renderPracticeStudy() {
    const ids = practiceSession.questionIds;
    const idx = practiceSession.studyIndex;
    const qId = ids[idx];
    const q = QUESTION_MAP.get(qId);
    const ch = getChapterMeta(q.chapter);
    const lv = getLevelMeta(q.level);
    const showAns = !practiceSession.studyHideAnswers || Boolean(practiceSession.revealedMap[qId]);
    const isLast = idx === ids.length - 1;

    return `
      <div class="stack">
        <div class="session-banner">
          <div class="phase-stepper">
            <span class="step-pill current">1. Học (${ids.length} câu)</span>
            <span style="color:var(--text-muted);">→</span>
            <span class="step-pill">2. Kiểm tra lại</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" type="button" id="toggleStudyHideBtn">
              ${practiceSession.studyHideAnswers ? "👁 Hiện tất cả đáp án" : "🙈 Ẩn đáp án để tự nhẩm"}
            </button>
            <button class="btn btn-outline btn-sm" type="button" id="exitPracticeBtn">Thoát lượt</button>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap;">
            <span style="font-size:13px;font-weight:700;color:var(--text-secondary);">Danh sách câu trong lượt học (${practiceSession.viewedIds.size}/${ids.length} đã xem)</span>
            <span style="font-size:12.5px;color:var(--text-muted);">Bấm số câu để chuyển nhanh</span>
          </div>
          <div class="palette-strip">
            ${ids.map((id, i) => `
              <button type="button" class="q-dot study-jump-btn ${i === idx ? "current" : practiceSession.viewedIds.has(id) ? "viewed" : ""}" data-index="${i}">
                #${id}
              </button>
            `).join("")}
          </div>
        </div>

        <article class="card question-card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="badge badge-neutral">Câu ${q.id} / ${TOTAL_QUESTIONS}</span>
              <span class="badge ${getLevelBadgeClass(q.level)}">${escapeHtml(lv.name)}</span>
              <span class="badge badge-neutral">${escapeHtml(ch.shortName)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:13px;font-weight:700;color:var(--primary);">Thẻ ${idx + 1} / ${ids.length}</span>
              ${renderMarkButton(q.id, true)}
            </div>
          </div>

          <h2 class="question-text">${escapeHtml(q.question)}</h2>

          <div class="options-list">
            ${["A", "B", "C", "D"].map((key) => {
              const isCorrect = key === q.answer;
              return `
                <div class="option-display ${showAns && isCorrect ? "option-correct" : ""}">
                  <span class="option-key">${key}</span>
                  <span>${escapeHtml(q.options[key])}</span>
                </div>
              `;
            }).join("")}
          </div>

          ${showAns ? `
            <div class="note-box">
              <div><strong>Đáp án đúng: ${q.answer}</strong></div>
              <div style="margin-top:4px;"><strong>Ghi chú & Tham chiếu:</strong> ${escapeHtml(q.note)}</div>
            </div>
          ` : `
            <div>
              <button class="btn btn-secondary btn-sm" type="button" id="revealSingleStudyBtn">Hiện đáp án & Ghi chú câu này</button>
            </div>
          `}

          <div class="card-footer-nav">
            <div class="nav-pair">
              <button class="btn btn-secondary" type="button" id="studyPrevBtn" ${idx === 0 ? "disabled" : ""}>← Câu trước</button>
              <button class="btn btn-secondary" type="button" id="studyNextBtn" ${isLast ? "disabled" : ""}>Câu tiếp →</button>
            </div>
            <button class="btn btn-success" type="button" id="startPostStudyTestBtn">
              Hoàn thành học → Kiểm tra ${ids.length} câu này ✓
            </button>
          </div>
        </article>
      </div>
    `;
  }

  function renderPracticeTest() {
    const order = practiceSession.testOrder;
    const idx = practiceSession.testIndex;
    const qId = order[idx];
    const q = QUESTION_MAP.get(qId);
    const ch = getChapterMeta(q.chapter);
    const lv = getLevelMeta(q.level);
    const options = practiceSession.optionOrders[qId] || [];
    const chosenOrig = practiceSession.testAnswers[qId] || null;
    const answeredCount = Object.keys(practiceSession.testAnswers).length;
    const isLast = idx === order.length - 1;

    return `
      <div class="stack">
        <div class="session-banner">
          <div class="phase-stepper">
            <span class="step-pill done">✓ 1. Đã học</span>
            <span style="color:var(--text-muted);">→</span>
            <span class="step-pill current">2. Kiểm tra (${answeredCount}/${order.length})</span>
          </div>
          <button class="btn btn-outline btn-sm" type="button" id="backToStudyBtn">← Quay lại xem bài học</button>
        </div>

        <div class="card">
          <div class="palette-strip">
            ${order.map((id, i) => `
              <button type="button" class="q-dot test-jump-btn ${i === idx ? "current" : practiceSession.testAnswers[id] ? "answered" : ""}" data-index="${i}">
                ${i + 1}
              </button>
            `).join("")}
          </div>
        </div>

        <article class="card question-card">
          <div class="question-meta">
            <div class="question-tags">
              <span class="badge badge-neutral">Câu kiểm tra ${idx + 1}/${order.length}</span>
              <span class="badge badge-neutral">Mã ngân hàng #${q.id}</span>
              <span class="badge ${getLevelBadgeClass(q.level)}">${escapeHtml(lv.name)}</span>
              <span class="badge badge-neutral">${escapeHtml(ch.shortName)}</span>
            </div>
          </div>

          <h2 class="question-text">${escapeHtml(q.question)}</h2>

          <div class="options-list">
            ${options.map((opt) => `
              <button type="button" class="option-btn test-option-btn ${chosenOrig === opt.origKey ? "selected" : ""}" data-orig="${opt.origKey}">
                <span class="option-key">${opt.displayKey}</span>
                <span>${escapeHtml(opt.text)}</span>
              </button>
            `).join("")}
          </div>

          <div class="card-footer-nav">
            <div class="nav-pair">
              <button class="btn btn-secondary" type="button" id="testPrevBtn" ${idx === 0 ? "disabled" : ""}>← Trước</button>
              <button class="btn btn-secondary" type="button" id="testNextBtn" ${isLast ? "disabled" : ""}>Tiếp →</button>
            </div>
            <button class="btn btn-primary" type="button" id="submitPracticeTestBtn">
              Nộp bài kiểm tra (${answeredCount}/${order.length})
            </button>
          </div>
        </article>
      </div>
    `;
  }

  function renderPracticeResult() {
    const res = practiceSession.result;
    const pct = Math.round((res.correctCount / res.total) * 100);
    const remaining = Math.max(0, TOTAL_QUESTIONS - state.completedIds.length);
    const unlocked = isExamUnlocked();

    return `
      <div class="stack">
        <section class="card">
          <div class="score-hero">
            <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
              <div class="score-circle ${pct >= 80 ? "good" : ""}">
                <strong>${res.correctCount}/${res.total}</strong>
                <small>${pct}% đúng</small>
              </div>
              <div>
                <span class="badge ${pct === 100 ? "badge-success" : "badge-primary"}" style="margin-bottom:6px;">
                  ${pct === 100 ? "Hoàn hảo! Thuộc 100% lượt này" : "Đã hoàn thành kiểm tra sau học"}
                </span>
                <h2 style="margin:0 0 6px;font-size:21px;">Kết quả kiểm tra ${res.total} câu vừa học</h2>
                <p style="margin:0;color:var(--text-secondary);font-size:14px;">
                  Ghi nhận mới: <strong>+${res.newlyCompleted} câu hoàn thành</strong> • Tổng tiến độ: <strong>${state.completedIds.length}/${TOTAL_QUESTIONS} câu</strong>
                  ${unlocked ? " • 🎉 Đã mở khóa Thi thử 50 câu!" : ` • Còn ${remaining} câu để mở khóa Thi thử`}
                </p>
              </div>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              ${res.wrongQuestionIds.length > 0 ? `
                <button class="btn btn-primary" type="button" id="retryWrongSessionBtn">
                  Học & Kiểm tra lại ${res.wrongQuestionIds.length} câu sai
                </button>
              ` : ""}
              <button class="btn btn-success" type="button" id="nextBatchBtn">
                Học lượt tiếp theo (${state.settings.batchSize} câu) →
              </button>
              <button class="btn btn-secondary" type="button" id="backToPracticeSetupBtn">Về thiết lập</button>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="section-header">
            <h3 class="section-title">Chi tiết đáp án & giải thích</h3>
          </div>
          <div class="stack" style="gap:12px;">
            ${res.details.map((item, i) => {
              const q = item.question;
              const chosenText = item.chosenOrig ? q.options[item.chosenOrig] : "Chưa chọn";
              return `
                <div class="review-item ${item.isCorrect ? "is-correct" : "is-wrong"}">
                  <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                    <span class="badge badge-neutral">Câu ${i + 1} (Mã #${q.id})</span>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${renderMarkButton(q.id, true)}
                      <span class="badge ${item.isCorrect ? "badge-success" : "badge-danger"}">
                        ${item.isCorrect ? "✓ Chính xác" : "✕ Chưa đúng"}
                      </span>
                    </div>
                  </div>
                  <div style="font-weight:700;margin-bottom:8px;">${escapeHtml(q.question)}</div>
                  ${!item.isCorrect ? `
                    <div style="font-size:13.5px;color:var(--danger-text);margin-bottom:4px;">
                      <strong>Bạn chọn:</strong> ${escapeHtml(chosenText)}
                    </div>
                  ` : ""}
                  <div style="font-size:13.5px;color:var(--success-text);margin-bottom:8px;">
                    <strong>Đáp án đúng (${q.answer}):</strong> ${escapeHtml(q.options[q.answer])}
                  </div>
                  <div class="note-box" style="padding:10px 12px;font-size:13px;">
                    <strong>Ghi chú:</strong> ${escapeHtml(q.note)}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderExam() {
    if (!isExamUnlocked()) {
      return renderExamLocked();
    }
    if (!examSession) {
      return renderExamLobby();
    }
    if (examSession.phase === "active") {
      return renderExamActive();
    }
    return renderExamResult();
  }

  function renderExamLocked() {
    const done = state.completedIds.length;
    const remaining = TOTAL_QUESTIONS - done;
    const pct = Math.round((done / TOTAL_QUESTIONS) * 100);

    const incompleteChapters = META.chapters
      .map((ch) => {
        const chDone = QUESTIONS.filter((q) => q.chapter === ch.id && state.completedIds.includes(q.id)).length;
        return { ...ch, done: chDone, left: ch.total - chDone };
      })
      .filter((ch) => ch.left > 0);

    return `
      <div class="stack">
        <section class="card lock-hero">
          <div class="lock-icon-circle" aria-hidden="true">🔒</div>
          <span class="badge badge-warning" style="margin-bottom:10px;">Yêu cầu hoàn thành 200/200 câu ôn luyện</span>
          <h1 style="margin:0 0 10px;font-size:24px;">Chức năng Thi thử 50 câu đang bị khóa</h1>
          <p style="margin:0 auto 20px;max-width:54ch;color:var(--text-secondary);">
            Để đảm bảo bạn đã học và kiểm tra qua toàn bộ ngân hàng câu hỏi trước khi thi tổng hợp, bạn cần hoàn thành đủ <strong>200/200 câu</strong> ở mục Ôn luyện.
          </p>

          <div style="max-width:460px;margin:0 auto 22px;text-align:left;">
            <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;margin-bottom:6px;">
              <span>Tiến độ hiện tại</span>
              <span>${done} / ${TOTAL_QUESTIONS} câu (${pct}%)</span>
            </div>
            <div class="progress-track lg">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div style="margin-top:8px;font-size:13px;color:var(--text-muted);text-align:center;">
              Bạn còn <strong>${remaining} câu</strong> chưa hoàn thành.
            </div>
          </div>

          <button class="btn btn-primary" type="button" id="lockedGoPracticeBtn">
            Đi tới Ôn luyện ngay (${state.settings.batchSize} câu/lượt) →
          </button>
        </section>

        <section class="card">
          <div class="section-header">
            <div>
              <h2 class="section-title">Các chương còn câu chưa hoàn thành</h2>
              <p class="section-subtitle">Chọn một chương để ôn luyện dứt điểm nhanh hơn</p>
            </div>
          </div>
          <div class="grid-2">
            ${incompleteChapters.map((ch) => `
              <div class="breakdown-item" style="flex-direction:row;align-items:center;justify-content:space-between;">
                <div>
                  <div style="font-weight:700;font-size:14px;">${escapeHtml(ch.name)}</div>
                  <div style="font-size:12.5px;color:var(--text-muted);">Đã xong ${ch.done}/${ch.total} • Còn ${ch.left} câu</div>
                </div>
                <button class="btn btn-secondary btn-sm lock-chapter-btn" type="button" data-chapter="${ch.id}">Ôn chương ${ch.id}</button>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderExamLobby() {
    return `
      <div class="stack">
        <section class="card">
          <div class="section-header">
            <div>
              <span class="badge badge-success" style="margin-bottom:8px;">🔓 Đã mở khóa • 200/200 câu hoàn thành</span>
              <h1 class="section-title" style="font-size:22px;">Thi thử tổng hợp 50 câu ngẫu nhiên</h1>
              <p class="section-subtitle">Hệ thống rút ngẫu nhiên 50 câu hỏi từ toàn bộ Chương 1–7 và xáo trộn thứ tự phương án.</p>
            </div>
          </div>

          <div class="grid-3" style="margin-bottom:18px;">
            <div class="stat-card">
              <div class="stat-label">Số lượng câu hỏi</div>
              <div class="stat-value">50 câu</div>
              <div class="stat-sub">Ngẫu nhiên từ 200 câu</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Thang điểm</div>
              <div class="stat-value">10.0</div>
              <div class="stat-sub">0,2 điểm / câu đúng</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">Thời gian đề xuất</div>
              <div class="stat-value">45 phút</div>
              <div class="stat-sub">Có thể bật/tắt giới hạn</div>
            </div>
          </div>

          <div class="toggle-row" style="margin-bottom:18px;">
            <div>
              <div style="font-weight:700;font-size:14px;">Giới hạn thời gian 45 phút</div>
              <div style="font-size:12.5px;color:var(--text-muted);">Bật để mô phỏng áp lực phòng thi thật; tắt để làm bài tự do đếm giờ tăng dần</div>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" id="examTimedToggle" ${state.settings.examTimed ? "checked" : ""} />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <button class="btn btn-primary" type="button" id="startMockExamBtn">Bắt đầu đề thi thử 50 câu →</button>
        </section>

        <section class="card">
          <div class="section-header">
            <h2 class="section-title">Lịch sử thi thử gần đây</h2>
          </div>
          ${state.examHistory.length === 0
            ? `<p style="margin:0;color:var(--text-muted);font-size:14px;">Bạn chưa thực hiện bài thi thử nào. Hãy bắt đầu đề đầu tiên!</p>`
            : `
              <div class="breakdown-list">
                ${state.examHistory.map((h, idx) => `
                  <div class="breakdown-item" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;">
                    <div>
                      <strong>Lần thi #${state.examHistory.length - idx}</strong>
                      <div style="font-size:12.5px;color:var(--text-muted);">${new Date(h.date).toLocaleString("vi-VN")} • Thời gian: ${formatDuration(h.durationSec)}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="badge ${h.score >= 5 ? "badge-success" : "badge-danger"}">${h.correctCount}/${h.total} câu</span>
                      <strong style="font-size:17px;">${h.score}/10</strong>
                    </div>
                  </div>
                `).join("")}
              </div>
            `
          }
        </section>
      </div>
    `;
  }

  function renderExamActive() {
    const ids = examSession.questionIds;
    const idx = examSession.currentIndex;
    const qId = ids[idx];
    const q = QUESTION_MAP.get(qId);
    const ch = getChapterMeta(q.chapter);
    const lv = getLevelMeta(q.level);
    const options = examSession.optionOrders[qId] || [];
    const chosenOrig = examSession.answers[qId] || null;
    const isFlagged = examSession.flagged.has(qId);
    const answeredCount = Object.keys(examSession.answers).length;
    const timeVal = examSession.timed ? examSession.remainingSeconds : examSession.elapsedSeconds;

    return `
      <div class="stack">
        <div class="session-banner">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="badge badge-primary">Thi thử 50 câu</span>
            <span style="font-size:13.5px;font-weight:700;">Đã làm: ${answeredCount}/${ids.length}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="timer-pill ${examSession.timed && timeVal <= 300 ? "danger" : ""}">
              <span>⏱</span>
              <span id="examTimerValue">${formatDuration(timeVal)}</span>
            </div>
            <button class="btn btn-primary btn-sm" type="button" id="submitExamBtn">Nộp bài</button>
          </div>
        </div>

        <div class="exam-layout">
          <article class="card question-card">
            <div class="question-meta">
              <div class="question-tags">
                <span class="badge badge-neutral">Câu ${idx + 1} / ${ids.length}</span>
                <span class="badge ${getLevelBadgeClass(q.level)}">${escapeHtml(lv.name)}</span>
                <span class="badge badge-neutral">${escapeHtml(ch.shortName)}</span>
              </div>
              <button class="btn btn-sm ${isFlagged ? "btn-primary" : "btn-outline"}" type="button" id="toggleExamFlagBtn">
                ${isFlagged ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu xem lại"}
              </button>
            </div>

            <h2 class="question-text">${escapeHtml(q.question)}</h2>

            <div class="options-list">
              ${options.map((opt) => `
                <button type="button" class="option-btn exam-option-btn ${chosenOrig === opt.origKey ? "selected" : ""}" data-orig="${opt.origKey}">
                  <span class="option-key">${opt.displayKey}</span>
                  <span>${escapeHtml(opt.text)}</span>
                </button>
              `).join("")}
            </div>

            <div class="card-footer-nav">
              <div class="nav-pair">
                <button class="btn btn-secondary" type="button" id="examPrevBtn" ${idx === 0 ? "disabled" : ""}>← Câu trước</button>
                <button class="btn btn-secondary" type="button" id="examNextBtn" ${idx === ids.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
              </div>
              <button class="btn btn-outline btn-sm" type="button" id="cancelExamBtn">Hủy bài thi</button>
            </div>
          </article>

          <aside class="card exam-sidebar">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <strong style="font-size:14px;">Bảng câu hỏi (1–50)</strong>
              <span style="font-size:12px;color:var(--text-muted);">${answeredCount}/50</span>
            </div>
            <div class="exam-palette-grid">
              ${ids.map((id, i) => {
                const cls = [
                  "q-dot",
                  "exam-jump-btn",
                  i === idx ? "current" : "",
                  examSession.answers[id] ? "answered" : "",
                  examSession.flagged.has(id) ? "flagged" : ""
                ].filter(Boolean).join(" ");
                return `<button type="button" class="${cls}" data-index="${i}">${i + 1}</button>`;
              }).join("")}
            </div>
            <div style="margin-top:12px;font-size:11.5px;color:var(--text-muted);display:flex;flex-wrap:wrap;gap:10px;">
              <span>🟦 Đã chọn</span>
              <span>🟨 Viền vàng: Xem lại</span>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function renderExamResult() {
    const res = examSession.result;
    const filter = examSession.reviewFilter || "all";
    const filteredDetails = res.details.filter((d) => {
      if (filter === "wrong") return !d.isCorrect;
      if (filter === "correct") return d.isCorrect;
      if (filter === "flagged") return d.flagged;
      return true;
    });

    return `
      <div class="stack">
        <section class="card">
          <div class="score-hero">
            <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
              <div class="score-circle ${res.score10 >= 5 ? "good" : ""}">
                <strong>${res.score10}</strong>
                <small>Thang 10</small>
              </div>
              <div>
                <span class="badge ${res.score10 >= 5 ? "badge-success" : "badge-danger"}" style="margin-bottom:6px;">
                  ${res.score10 >= 8 ? "Xuất sắc" : res.score10 >= 5 ? "Đạt yêu cầu" : "Cần ôn thêm"}
                </span>
                <h2 style="margin:0 0 6px;font-size:21px;">Kết quả bài thi thử 50 câu</h2>
                <p style="margin:0;color:var(--text-secondary);font-size:14px;">
                  Đúng <strong>${res.correctCount}/${res.total} câu</strong> (${Math.round((res.correctCount / res.total) * 100)}%) • Thời gian làm bài: <strong>${formatDuration(res.durationSec)}</strong>
                </p>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <button class="btn btn-primary" type="button" id="newMockExamBtn">Tạo đề thi thử 50 câu mới</button>
              <button class="btn btn-secondary" type="button" id="backExamLobbyBtn">Về sảnh Thi thử</button>
            </div>
          </div>
        </section>

        <section class="grid-2">
          <div class="card">
            <h3 class="section-title" style="margin-bottom:12px;">Phân tích theo Chương</h3>
            <div class="breakdown-list">
              ${META.chapters.map((ch) => {
                const st = res.chapterStats[ch.id];
                if (!st || st.total === 0) return "";
                const p = Math.round((st.correct / st.total) * 100);
                return `
                  <div class="breakdown-item">
                    <div class="breakdown-top">
                      <span>${escapeHtml(ch.shortName)}</span>
                      <span class="breakdown-meta"><strong>${st.correct}/${st.total}</strong> (${p}%)</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill ${p >= 70 ? "success" : ""}" style="width:${p}%"></div></div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="card">
            <h3 class="section-title" style="margin-bottom:12px;">Phân tích theo Bậc Bloom</h3>
            <div class="breakdown-list">
              ${META.levels.map((lv) => {
                const st = res.levelStats[lv.id];
                if (!st || st.total === 0) return "";
                const p = Math.round((st.correct / st.total) * 100);
                return `
                  <div class="breakdown-item">
                    <div class="breakdown-top">
                      <span class="badge ${getLevelBadgeClass(lv.id)}">${escapeHtml(lv.name)}</span>
                      <span class="breakdown-meta"><strong>${st.correct}/${st.total}</strong> (${p}%)</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill ${p >= 70 ? "success" : ""}" style="width:${p}%"></div></div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </section>

        <section class="card">
          <div class="section-header">
            <h3 class="section-title">Xem lại chi tiết 50 câu</h3>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button class="btn btn-sm ${filter === "all" ? "btn-primary" : "btn-secondary"} exam-rev-filter" data-filter="all" type="button">Tất cả (${res.details.length})</button>
              <button class="btn btn-sm ${filter === "wrong" ? "btn-primary" : "btn-secondary"} exam-rev-filter" data-filter="wrong" type="button">Câu sai (${res.total - res.correctCount})</button>
              <button class="btn btn-sm ${filter === "correct" ? "btn-primary" : "btn-secondary"} exam-rev-filter" data-filter="correct" type="button">Câu đúng (${res.correctCount})</button>
              <button class="btn btn-sm ${filter === "flagged" ? "btn-primary" : "btn-secondary"} exam-rev-filter" data-filter="flagged" type="button">Đánh dấu (${res.details.filter((d) => d.flagged).length})</button>
            </div>
          </div>
          <div class="stack" style="gap:12px;">
            ${filteredDetails.length === 0
              ? `<p style="margin:0;color:var(--text-muted);">Không có câu nào trong mục lọc này.</p>`
              : filteredDetails.map((item) => {
                const q = item.question;
                const origIdx = examSession.questionIds.indexOf(q.id) + 1;
                const chosenText = item.chosenOrig ? q.options[item.chosenOrig] : "Chưa chọn";
                return `
                  <div class="review-item ${item.isCorrect ? "is-correct" : "is-wrong"}">
                    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                      <span class="badge badge-neutral">Đề câu ${origIdx} (Ngân hàng #${q.id})</span>
                      <span class="badge ${item.isCorrect ? "badge-success" : "badge-danger"}">${item.isCorrect ? "✓ Đúng" : "✕ Sai"}</span>
                    </div>
                    <div style="font-weight:700;margin-bottom:8px;">${escapeHtml(q.question)}</div>
                    ${!item.isCorrect ? `<div style="font-size:13.5px;color:var(--danger-text);margin-bottom:4px;"><strong>Bạn chọn:</strong> ${escapeHtml(chosenText)}</div>` : ""}
                    <div style="font-size:13.5px;color:var(--success-text);margin-bottom:8px;"><strong>Đáp án đúng (${q.answer}):</strong> ${escapeHtml(q.options[q.answer])}</div>
                    <div class="note-box" style="padding:10px 12px;font-size:13px;"><strong>Ghi chú:</strong> ${escapeHtml(q.note)}</div>
                  </div>
                `;
              }).join("")
            }
          </div>
        </section>
      </div>
    `;
  }

  function getBankFilteredQuestions() {
    const studiedSet = new Set(state.studiedIds);
    const completedSet = new Set(state.completedIds);
    const wrongSet = new Set(state.wrongIds);
    const term = bankFilters.search.trim().toLowerCase();

    return QUESTIONS.filter((q) => {
      if (bankFilters.chapter !== "all" && q.chapter !== Number(bankFilters.chapter)) return false;
      if (bankFilters.level !== "all" && q.level !== Number(bankFilters.level)) return false;
      if (bankFilters.status === "studied" && !studiedSet.has(q.id)) return false;
      if (bankFilters.status === "done" && !completedSet.has(q.id)) return false;
      if (bankFilters.status === "pending" && completedSet.has(q.id)) return false;
      if (bankFilters.status === "wrong" && !wrongSet.has(q.id)) return false;
      if (term) {
        const hay = `${q.id} ${q.question} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D} ${q.note}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }

  function renderBank() {
    const completedSet = new Set(state.completedIds);
    const wrongSet = new Set(state.wrongIds);
    const filtered = getBankFilteredQuestions();

    return `
      <div class="stack">
        <section class="card">
          <div class="section-header">
            <div>
              <h2 class="section-title">Bản đồ 200 câu hỏi</h2>
              <p class="section-subtitle">Xanh lá: Đã hoàn thành (${state.completedIds.length}) • Đỏ: Cần ôn lại (${state.wrongIds.length}) • Xám: Chưa hoàn thành</p>
            </div>
          </div>
          <div class="bank-map">
            ${QUESTIONS.map((q) => {
              const cls = completedSet.has(q.id) ? "done" : wrongSet.has(q.id) ? "wrong" : "";
              return `<button type="button" class="bank-cell ${cls}" data-qid="${q.id}" title="Câu ${q.id}">${q.id}</button>`;
            }).join("")}
          </div>
        </section>

        <section class="card">
          <div class="section-header">
            <div>
              <h2 class="section-title">Tra cứu ngân hàng (${filtered.length} câu phù hợp)</h2>
            </div>
            ${filtered.length > 0 ? `
              <button class="btn btn-primary btn-sm" type="button" id="practiceFilteredBtn">
                Ôn luyện ${Math.min(state.settings.batchSize, filtered.length)} câu đầu từ kết quả
              </button>
            ` : ""}
          </div>

          <div class="grid-4" style="margin-bottom:16px;">
            <input type="search" id="bankSearchInput" class="text-input" placeholder="Tìm từ khóa hoặc số câu..." value="${escapeHtml(bankFilters.search)}" />
            <select id="bankChapterSelect" class="select-input">
              <option value="all">Tất cả 7 chương</option>
              ${META.chapters.map((c) => `<option value="${c.id}" ${String(bankFilters.chapter) === String(c.id) ? "selected" : ""}>${escapeHtml(c.shortName)}</option>`).join("")}
            </select>
            <select id="bankLevelSelect" class="select-input">
              <option value="all">Tất cả bậc Bloom</option>
              ${META.levels.map((l) => `<option value="${l.id}" ${String(bankFilters.level) === String(l.id) ? "selected" : ""}>${escapeHtml(l.name)}</option>`).join("")}
            </select>
            <select id="bankStatusSelect" class="select-input">
              <option value="all" ${bankFilters.status === "all" ? "selected" : ""}>Mọi trạng thái</option>
              <option value="studied" ${bankFilters.status === "studied" ? "selected" : ""}>Đã học (${state.studiedIds.length})</option>
              <option value="pending" ${bankFilters.status === "pending" ? "selected" : ""}>Chưa hoàn thành</option>
              <option value="done" ${bankFilters.status === "done" ? "selected" : ""}>Đã hoàn thành</option>
              <option value="wrong" ${bankFilters.status === "wrong" ? "selected" : ""}>Từng làm sai</option>
            </select>
          </div>

          <div class="stack" style="gap:10px;">
            ${filtered.slice(0, 60).map((q) => {
              const isExpanded = bankFilters.expandedIds.has(q.id);
              const isDone = completedSet.has(q.id);
              const isWrong = wrongSet.has(q.id);
              const ch = getChapterMeta(q.chapter);
              const lv = getLevelMeta(q.level);
              return `
                <div class="bank-list-item" id="bank-q-${q.id}">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
                    <div class="question-tags">
                      <span class="badge badge-neutral">Câu ${q.id}</span>
                      <span class="badge ${getLevelBadgeClass(q.level)}">${escapeHtml(lv.name)}</span>
                      <span class="badge badge-neutral">${escapeHtml(ch.shortName)}</span>
                      ${isDone ? `<span class="badge badge-success">✓ Đã hoàn thành</span>` : isWrong ? `<span class="badge badge-danger">! Cần ôn lại</span>` : `<span class="badge badge-neutral">Chưa xong</span>`}
                    </div>
                    <button class="btn btn-secondary btn-sm bank-toggle-btn" type="button" data-qid="${q.id}">
                      ${isExpanded ? "Thu gọn" : "Xem đáp án"}
                    </button>
                  </div>
                  <div style="font-weight:700;margin-top:10px;">${escapeHtml(q.question)}</div>
                  ${isExpanded ? `
                    <div class="options-list" style="margin-top:12px;">
                      ${["A", "B", "C", "D"].map((k) => `
                        <div class="option-display ${k === q.answer ? "option-correct" : ""}" style="padding:10px 12px;font-size:13.8px;">
                          <span class="option-key">${k}</span>
                          <span>${escapeHtml(q.options[k])}</span>
                        </div>
                      `).join("")}
                    </div>
                    <div class="note-box" style="margin-top:10px;padding:10px 12px;font-size:13px;">
                      <strong>Đáp án: ${q.answer}. Ghi chú:</strong> ${escapeHtml(q.note)}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
            ${filtered.length > 60 ? `<p style="text-align:center;color:var(--text-muted);font-size:13.5px;">Đang hiển thị 60/${filtered.length} câu. Hãy dùng bộ lọc hoặc ô tìm kiếm để thu hẹp.</p>` : ""}
          </div>
        </section>
      </div>
    `;
  }

  function renderRulesPage() {
    return `
      <div class="stack">
        <section class="card">
          <div class="section-header">
            <div>
              <span class="badge badge-primary" style="margin-bottom:6px;">Hướng dẫn & Quy tắc sử dụng</span>
              <h1 class="section-title" style="font-size:22px;">Quy tắc dành cho người mới dùng web</h1>
              <p class="section-subtitle">Áp dụng cho Ngân hàng 200 câu hỏi trắc nghiệm học phần Mạng Không Dây (Chương 1–7)</p>
            </div>
            <button class="btn btn-primary btn-sm" type="button" id="rulesStartPracticeBtn">Vào Ôn luyện ngay →</button>
          </div>

          <div class="rules-grid">
            <div class="rule-card">
              <div class="rule-num">1</div>
              <div>
                <h3>Quy trình học 2 bước khép kín</h3>
                <p>Mỗi lượt ôn luyện bắt buộc đi qua 2 bước: <strong>Bước 1 (Học)</strong> xem câu hỏi, đáp án đúng và mục tham chiếu bài giảng → <strong>Bước 2 (Kiểm tra)</strong> làm lại chính xác các câu vừa học khi đã ẩn đáp án.</p>
              </div>
            </div>

            <div class="rule-card">
              <div class="rule-num">2</div>
              <div>
                <h3>Điều chỉnh số câu: 5, 10 hoặc 20 câu/lượt</h3>
                <p>Bạn có thể chọn <strong>5 câu</strong> (ôn nhanh), <strong>10 câu</strong> (mặc định cân bằng) hoặc <strong>20 câu</strong> (ôn sâu) trước mỗi lượt. Có thể lọc theo từng Chương (1–7) hoặc Bậc Bloom.</p>
              </div>
            </div>

            <div class="rule-card">
              <div class="rule-num">3</div>
              <div>
                <h3>Điều kiện tính "Đã hoàn thành" câu hỏi</h3>
                <p>Một câu hỏi chỉ được đánh dấu <strong>Hoàn thành (✓)</strong> khi bạn trả lời <strong>đúng</strong> câu đó trong bài kiểm tra ngay sau khi học. Nếu lỡ sai, bấm nút <em>"Học & Kiểm tra lại câu sai"</em> ngay tại trang kết quả.</p>
              </div>
            </div>

            <div class="rule-card">
              <div class="rule-num">4</div>
              <div>
                <h3>Điều kiện mở khóa Thi thử 50 câu</h3>
                <p>Chế độ <strong>Thi thử (50 câu ngẫu nhiên)</strong> mặc định bị <strong>khóa</strong>. Khi bạn hoàn thành đủ <strong>200/200 câu</strong>, hệ thống tự động mở khóa để bạn làm đề thi tổng hợp có tính giờ và chấm thang 10.</p>
              </div>
            </div>

            <div class="rule-card">
              <div class="rule-num">5</div>
              <div>
                <h3>Xem lại những câu đã học bất kỳ lúc nào</h3>
                <p>Mọi câu đã học được lưu vào mục <strong>Xem lại câu đã học</strong> (trong trang Tổng quan hoặc tab Ôn luyện). Bạn có thể xem dạng danh sách, thẻ lật Flashcard hoặc kiểm tra nhanh lại 5/10/20 câu đã học.</p>
              </div>
            </div>

            <div class="rule-card">
              <div class="rule-num">6</div>
              <div>
                <h3>Chống học vẹt theo vị trí đáp án</h3>
                <p>Chức năng xáo trộn thứ tự câu hỏi và vị trí phương án A/B/C/D khi kiểm tra được bật mặc định, giúp bạn ghi nhớ đúng nội dung kỹ thuật và công thức thay vì nhớ máy móc.</p>
              </div>
            </div>

            <div class="rule-card">
              <div class="rule-num">7</div>
              <div>
                <h3>Lưu tiến độ tự động & Sao lưu JSON</h3>
                <p>Mọi tiến độ ôn luyện và lịch sử điểm thi thử đều được lưu tự động trên trình duyệt. Nếu đổi điện thoại hoặc máy tính, hãy dùng nút <strong>Xuất / Nhập file tiến độ (.json)</strong> ở trang Tổng quan.</p>
              </div>
            </div>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title" style="margin-bottom:10px;">Cấu trúc ngân hàng 200 câu theo PDF</h2>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:14px;">
            Tài liệu căn cứ: Tập bài giảng Mạng không dây (2023) – Khoa Công nghệ và Kỹ thuật, Trường Đại học Thái Bình.
          </p>
          <div class="grid-4">
            ${META.levels.map((lv) => `
              <div class="stat-card">
                <span class="badge ${getLevelBadgeClass(lv.id)}" style="margin-bottom:8px;">${escapeHtml(lv.name)} (${lv.percent}%)</span>
                <div class="stat-value">${lv.total} câu</div>
                <div class="stat-sub">${escapeHtml(lv.description)}</div>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  // ---------- Event Binding ----------
  function bindCurrentViewEvents() {
    // Dashboard events
    const dashStart = document.getElementById("dashStartPracticeBtn");
    if (dashStart) dashStart.onclick = () => { practiceViewMode = "setup"; startPracticeSession(); };

    const dashReviewLearned = document.getElementById("dashReviewLearnedBtn");
    if (dashReviewLearned) {
      dashReviewLearned.onclick = () => {
        practiceSession = null;
        practiceViewMode = "review";
        switchTab("practice");
      };
    }

    const dashGoExam = document.getElementById("dashGoExamBtn");
    if (dashGoExam) dashGoExam.onclick = () => switchTab("exam");

    const dashRules = document.getElementById("dashOpenRulesBtn");
    if (dashRules) dashRules.onclick = showRulesModal;

    const dashQuickLaunch = document.getElementById("dashQuickLaunchBtn");
    if (dashQuickLaunch) dashQuickLaunch.onclick = () => { practiceViewMode = "setup"; startPracticeSession(); };

    document.querySelectorAll(".dash-size-btn").forEach((btn) => {
      btn.onclick = () => {
        state.settings.batchSize = Number(btn.dataset.size);
        saveState();
        render();
      };
    });

    const exportBtn = document.getElementById("exportDataBtn");
    if (exportBtn) {
      exportBtn.onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `tien-do-mang-khong-day-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("Đã xuất file sao lưu tiến độ!", "success");
      };
    }

    const importInput = document.getElementById("importDataInput");
    if (importInput) {
      importInput.onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!Array.isArray(parsed.completedIds)) throw new Error("Invalid");
            const completedIds = [...new Set(parsed.completedIds)].filter((id) => QUESTION_MAP.has(id));
            const wrongIds = Array.isArray(parsed.wrongIds) ? [...new Set(parsed.wrongIds)].filter((id) => QUESTION_MAP.has(id)) : [];
            const rawStudied = Array.isArray(parsed.studiedIds) ? parsed.studiedIds : [];
            state = {
              ...defaultState(),
              ...parsed,
              studiedIds: [...new Set([...rawStudied, ...completedIds, ...wrongIds])].filter((id) => QUESTION_MAP.has(id)).sort((a, b) => a - b),
              completedIds,
              wrongIds,
              settings: { ...defaultState().settings, ...(parsed.settings || {}) }
            };
            saveState();
            render();
            showToast("Đã khôi phục tiến độ thành công!", "success");
          } catch {
            showToast("File JSON không hợp lệ!", "warning");
          }
        };
        reader.readAsText(file);
      };
    }

    const resetBtn = document.getElementById("resetProgressBtn");
    if (resetBtn) {
      resetBtn.onclick = () => {
        openModal(`
          <h2 id="modalTitle" style="margin:0 0 8px;font-size:19px;">Đặt lại toàn bộ tiến độ?</h2>
          <p style="margin:0 0 18px;color:var(--text-secondary);">Thao tác này sẽ xóa toàn bộ danh sách câu đã hoàn thành (${state.completedIds.length}/200) và lịch sử thi thử. Bạn chắc chắn chứ?</p>
          <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
            <button class="btn btn-secondary" type="button" id="modalCancelResetBtn">Hủy</button>
            <button class="btn btn-danger-outline" type="button" id="modalConfirmResetBtn">Xác nhận đặt lại</button>
          </div>
        `);
        document.getElementById("modalCancelResetBtn").onclick = closeModal;
        document.getElementById("modalConfirmResetBtn").onclick = () => {
          closeModal();
          stopExamTimer();
          practiceSession = null;
          examSession = null;
          state = { ...defaultState(), rulesSeen: true };
          saveState();
          render();
          showToast("Đã đặt lại toàn bộ tiến độ.", "default");
        };
      };
    }

    // Practice Sub-navigation & Learned Review events
    const pracTabSetup = document.getElementById("practiceTabSetupBtn");
    if (pracTabSetup) pracTabSetup.onclick = () => { practiceViewMode = "setup"; render(); };

    const pracTabReview = document.getElementById("practiceTabReviewBtn");
    if (pracTabReview) pracTabReview.onclick = () => { practiceViewMode = "review"; render(); };

    const revStartFirst = document.getElementById("reviewStartFirstBtn");
    if (revStartFirst) revStartFirst.onclick = () => { practiceViewMode = "setup"; startPracticeSession(); };

    const revModeList = document.getElementById("reviewModeListBtn");
    if (revModeList) revModeList.onclick = () => { reviewState.displayMode = "list"; render(); };

    const revModeCard = document.getElementById("reviewModeCardBtn");
    if (revModeCard) revModeCard.onclick = () => { reviewState.displayMode = "card"; render(); };

    const revSearch = document.getElementById("reviewSearchInput");
    if (revSearch) {
      revSearch.oninput = (e) => {
        const pos = e.target.selectionStart;
        reviewState.search = e.target.value;
        reviewState.cardIndex = 0;
        render();
        const fresh = document.getElementById("reviewSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      };
    }

    const revCh = document.getElementById("reviewChapterSelect");
    if (revCh) revCh.onchange = (e) => { reviewState.chapter = e.target.value; reviewState.cardIndex = 0; render(); };

    const revLv = document.getElementById("reviewLevelSelect");
    if (revLv) revLv.onchange = (e) => { reviewState.level = e.target.value; reviewState.cardIndex = 0; render(); };

    const revSt = document.getElementById("reviewStatusSelect");
    if (revSt) revSt.onchange = (e) => { reviewState.status = e.target.value; reviewState.cardIndex = 0; render(); };

    const revToggleHide = document.getElementById("reviewToggleHideBtn");
    if (revToggleHide) {
      revToggleHide.onclick = () => {
        reviewState.hideAnswers = !reviewState.hideAnswers;
        reviewState.revealedIds = new Set();
        render();
      };
    }

    document.querySelectorAll(".review-retest-btn").forEach((btn) => {
      btn.onclick = () => {
        const size = Number(btn.dataset.size);
        const filteredIds = getLearnedReviewQuestions().map((q) => q.id);
        const picked = shuffleArray(filteredIds).slice(0, size);
        if (picked.length > 0) startPracticeSession(picked);
      };
    });

    document.querySelectorAll(".review-jump-btn").forEach((btn) => {
      btn.onclick = () => {
        reviewState.cardIndex = Number(btn.dataset.index);
        render();
      };
    });

    const revRevealCard = document.getElementById("reviewRevealCardBtn");
    if (revRevealCard) {
      revRevealCard.onclick = () => {
        const filtered = getLearnedReviewQuestions();
        const q = filtered[reviewState.cardIndex];
        if (q) reviewState.revealedIds.add(q.id);
        render();
      };
    }

    document.querySelectorAll(".review-reveal-list-btn").forEach((btn) => {
      btn.onclick = () => {
        reviewState.revealedIds.add(Number(btn.dataset.qid));
        render();
      };
    });

    const revPrev = document.getElementById("reviewCardPrevBtn");
    if (revPrev) {
      revPrev.onclick = () => {
        if (reviewState.cardIndex > 0) {
          reviewState.cardIndex -= 1;
          render();
        }
      };
    }

    const revNext = document.getElementById("reviewCardNextBtn");
    if (revNext) {
      revNext.onclick = () => {
        const filtered = getLearnedReviewQuestions();
        if (reviewState.cardIndex < filtered.length - 1) {
          reviewState.cardIndex += 1;
          render();
        }
      };
    }

    document.querySelectorAll(".review-retest-single-btn").forEach((btn) => {
      btn.onclick = () => {
        startPracticeSession([Number(btn.dataset.qid)]);
      };
    });

    // Practice Setup events
    document.querySelectorAll(".setup-size-btn").forEach((btn) => {
      btn.onclick = () => {
        state.settings.batchSize = Number(btn.dataset.size);
        saveState();
        render();
      };
    });

    const srcSel = document.getElementById("sourceModeSelect");
    if (srcSel) srcSel.onchange = (e) => { state.settings.sourceMode = e.target.value; saveState(); render(); };

    const chSel = document.getElementById("chapterFilterSelect");
    if (chSel) chSel.onchange = (e) => { state.settings.chapterFilter = e.target.value; saveState(); render(); };

    const lvSel = document.getElementById("levelFilterSelect");
    if (lvSel) lvSel.onchange = (e) => { state.settings.levelFilter = e.target.value; saveState(); render(); };

    const shufToggle = document.getElementById("shuffleInTestToggle");
    if (shufToggle) shufToggle.onchange = (e) => { state.settings.shuffleInTest = e.target.checked; saveState(); };

    const startPrac = document.getElementById("startPracticeBtn");
    if (startPrac) startPrac.onclick = () => startPracticeSession();

    const pracWrongQuick = document.getElementById("practiceWrongQuickBtn");
    if (pracWrongQuick) {
      pracWrongQuick.onclick = () => {
        const ids = state.wrongIds.slice(0, state.settings.batchSize);
        startPracticeSession(ids);
      };
    }

    // Practice Study events
    const toggleHide = document.getElementById("toggleStudyHideBtn");
    if (toggleHide) {
      toggleHide.onclick = () => {
        practiceSession.studyHideAnswers = !practiceSession.studyHideAnswers;
        practiceSession.revealedMap = {};
        render();
      };
    }

    const revealSingle = document.getElementById("revealSingleStudyBtn");
    if (revealSingle) {
      revealSingle.onclick = () => {
        const qId = practiceSession.questionIds[practiceSession.studyIndex];
        practiceSession.revealedMap[qId] = true;
        render();
      };
    }

    const exitPrac = document.getElementById("exitPracticeBtn");
    if (exitPrac) exitPrac.onclick = () => { practiceSession = null; render(); };

    document.querySelectorAll(".study-jump-btn").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.index);
        practiceSession.studyIndex = i;
        const qId = practiceSession.questionIds[i];
        practiceSession.viewedIds.add(qId);
        markStudied(qId);
        render();
      };
    });

    const studyPrev = document.getElementById("studyPrevBtn");
    if (studyPrev) {
      studyPrev.onclick = () => {
        if (practiceSession.studyIndex > 0) {
          practiceSession.studyIndex -= 1;
          const qId = practiceSession.questionIds[practiceSession.studyIndex];
          practiceSession.viewedIds.add(qId);
          markStudied(qId);
          render();
        }
      };
    }

    const studyNext = document.getElementById("studyNextBtn");
    if (studyNext) {
      studyNext.onclick = () => {
        if (practiceSession.studyIndex < practiceSession.questionIds.length - 1) {
          practiceSession.studyIndex += 1;
          const qId = practiceSession.questionIds[practiceSession.studyIndex];
          practiceSession.viewedIds.add(qId);
          markStudied(qId);
          render();
        }
      };
    }

    const startCheck = document.getElementById("startPostStudyTestBtn");
    if (startCheck) startCheck.onclick = beginPostStudyTest;

    // Practice Test events
    const backStudy = document.getElementById("backToStudyBtn");
    if (backStudy) {
      backStudy.onclick = () => {
        practiceSession.phase = "study";
        render();
      };
    }

    document.querySelectorAll(".test-jump-btn").forEach((btn) => {
      btn.onclick = () => {
        practiceSession.testIndex = Number(btn.dataset.index);
        render();
      };
    });

    document.querySelectorAll(".test-option-btn").forEach((btn) => {
      btn.onclick = () => {
        const qId = practiceSession.testOrder[practiceSession.testIndex];
        practiceSession.testAnswers[qId] = btn.dataset.orig;
        render();
      };
    });

    const testPrev = document.getElementById("testPrevBtn");
    if (testPrev) {
      testPrev.onclick = () => {
        if (practiceSession.testIndex > 0) {
          practiceSession.testIndex -= 1;
          render();
        }
      };
    }

    const testNext = document.getElementById("testNextBtn");
    if (testNext) {
      testNext.onclick = () => {
        if (practiceSession.testIndex < practiceSession.testOrder.length - 1) {
          practiceSession.testIndex += 1;
          render();
        }
      };
    }

    const submitPracTest = document.getElementById("submitPracticeTestBtn");
    if (submitPracTest) submitPracTest.onclick = () => submitPostStudyTest(false);

    // Practice Result events
    const retryWrongBtn = document.getElementById("retryWrongSessionBtn");
    if (retryWrongBtn) {
      retryWrongBtn.onclick = () => {
        const ids = practiceSession.result.wrongQuestionIds.slice();
        startPracticeSession(ids);
      };
    }

    const nextBatchBtn = document.getElementById("nextBatchBtn");
    if (nextBatchBtn) nextBatchBtn.onclick = () => startPracticeSession();

    const backSetupBtn = document.getElementById("backToPracticeSetupBtn");
    if (backSetupBtn) {
      backSetupBtn.onclick = () => {
        practiceSession = null;
        render();
      };
    }

    // Exam Locked & Lobby events
    const lockedGoPrac = document.getElementById("lockedGoPracticeBtn");
    if (lockedGoPrac) lockedGoPrac.onclick = () => switchTab("practice");

    document.querySelectorAll(".lock-chapter-btn").forEach((btn) => {
      btn.onclick = () => {
        state.settings.chapterFilter = btn.dataset.chapter;
        state.settings.sourceMode = "uncompleted";
        saveState();
        startPracticeSession();
      };
    });

    const examTimedTgl = document.getElementById("examTimedToggle");
    if (examTimedTgl) {
      examTimedTgl.onchange = (e) => {
        state.settings.examTimed = e.target.checked;
        saveState();
      };
    }

    const startExamBtn = document.getElementById("startMockExamBtn");
    if (startExamBtn) startExamBtn.onclick = startMockExam;

    // Exam Active events
    document.querySelectorAll(".exam-jump-btn").forEach((btn) => {
      btn.onclick = () => {
        examSession.currentIndex = Number(btn.dataset.index);
        render();
      };
    });

    document.querySelectorAll(".exam-option-btn").forEach((btn) => {
      btn.onclick = () => {
        const qId = examSession.questionIds[examSession.currentIndex];
        examSession.answers[qId] = btn.dataset.orig;
        render();
      };
    });

    const toggleFlagBtn = document.getElementById("toggleExamFlagBtn");
    if (toggleFlagBtn) {
      toggleFlagBtn.onclick = () => {
        const qId = examSession.questionIds[examSession.currentIndex];
        if (examSession.flagged.has(qId)) examSession.flagged.delete(qId);
        else examSession.flagged.add(qId);
        render();
      };
    }

    const examPrev = document.getElementById("examPrevBtn");
    if (examPrev) {
      examPrev.onclick = () => {
        if (examSession.currentIndex > 0) {
          examSession.currentIndex -= 1;
          render();
        }
      };
    }

    const examNext = document.getElementById("examNextBtn");
    if (examNext) {
      examNext.onclick = () => {
        if (examSession.currentIndex < examSession.questionIds.length - 1) {
          examSession.currentIndex += 1;
          render();
        }
      };
    }

    const submitExamBtn = document.getElementById("submitExamBtn");
    if (submitExamBtn) submitExamBtn.onclick = () => submitMockExam(false);

    const cancelExamBtn = document.getElementById("cancelExamBtn");
    if (cancelExamBtn) {
      cancelExamBtn.onclick = () => {
        openModal(`
          <h2 id="modalTitle" style="margin:0 0 8px;font-size:19px;">Hủy bài thi thử?</h2>
          <p style="margin:0 0 18px;color:var(--text-secondary);">Kết quả bài thi hiện tại sẽ không được lưu.</p>
          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button class="btn btn-secondary" type="button" id="modalKeepExamBtn">Làm tiếp</button>
            <button class="btn btn-danger-outline" type="button" id="modalDropExamBtn">Hủy bài thi</button>
          </div>
        `);
        document.getElementById("modalKeepExamBtn").onclick = closeModal;
        document.getElementById("modalDropExamBtn").onclick = () => {
          closeModal();
          stopExamTimer();
          examSession = null;
          render();
        };
      };
    }

    // Exam Result events
    const newExamBtn = document.getElementById("newMockExamBtn");
    if (newExamBtn) newExamBtn.onclick = startMockExam;

    const backLobbyBtn = document.getElementById("backExamLobbyBtn");
    if (backLobbyBtn) {
      backLobbyBtn.onclick = () => {
        examSession = null;
        render();
      };
    }

    document.querySelectorAll(".exam-rev-filter").forEach((btn) => {
      btn.onclick = () => {
        examSession.reviewFilter = btn.dataset.filter;
        render();
      };
    });

    // Bank Explorer events
    const searchInput = document.getElementById("bankSearchInput");
    if (searchInput) {
      searchInput.oninput = (e) => {
        const pos = e.target.selectionStart;
        bankFilters.search = e.target.value;
        render();
        const fresh = document.getElementById("bankSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
      };
    }

    const bankCh = document.getElementById("bankChapterSelect");
    if (bankCh) bankCh.onchange = (e) => { bankFilters.chapter = e.target.value; render(); };

    const bankLv = document.getElementById("bankLevelSelect");
    if (bankLv) bankLv.onchange = (e) => { bankFilters.level = e.target.value; render(); };

    const bankSt = document.getElementById("bankStatusSelect");
    if (bankSt) bankSt.onchange = (e) => { bankFilters.status = e.target.value; render(); };

    document.querySelectorAll(".bank-toggle-btn").forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.dataset.qid);
        if (bankFilters.expandedIds.has(id)) bankFilters.expandedIds.delete(id);
        else bankFilters.expandedIds.add(id);
        render();
      };
    });

    document.querySelectorAll(".bank-cell").forEach((cell) => {
      cell.onclick = () => {
        const id = Number(cell.dataset.qid);
        bankFilters.search = "";
        bankFilters.chapter = "all";
        bankFilters.level = "all";
        bankFilters.status = "all";
        bankFilters.expandedIds.add(id);
        render();
        const target = document.getElementById(`bank-q-${id}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      };
    });

    const pracFilteredBtn = document.getElementById("practiceFilteredBtn");
    if (pracFilteredBtn) {
      pracFilteredBtn.onclick = () => {
        const filtered = getBankFilteredQuestions();
        const ids = filtered.slice(0, state.settings.batchSize).map((q) => q.id);
        if (ids.length > 0) startPracticeSession(ids);
      };
    }

    // Rules page events
    const rulesStartBtn = document.getElementById("rulesStartPracticeBtn");
    if (rulesStartBtn) rulesStartBtn.onclick = () => switchTab("practice");
  }

  // ---------- Global Wiring ----------
  function init() {
    initTheme();
    updateChromeIndicators();
    render();

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("brandHomeBtn")?.addEventListener("click", () => switchTab("dashboard"));
    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    document.getElementById("openRulesModalBtn")?.addEventListener("click", showRulesModal);

    document.getElementById("modalOverlay")?.addEventListener("click", (e) => {
      if (e.target.id === "modalOverlay") closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (activeTab === "practice" && practiceSession) {
        if (practiceSession.phase === "study") {
          if (e.key === "ArrowRight") document.getElementById("studyNextBtn")?.click();
          if (e.key === "ArrowLeft") document.getElementById("studyPrevBtn")?.click();
        } else if (practiceSession.phase === "test") {
          if (e.key === "ArrowRight") document.getElementById("testNextBtn")?.click();
          if (e.key === "ArrowLeft") document.getElementById("testPrevBtn")?.click();
        }
      } else if (activeTab === "practice" && !practiceSession && practiceViewMode === "review" && reviewState.displayMode === "card") {
        if (e.key === "ArrowRight") document.getElementById("reviewCardNextBtn")?.click();
        if (e.key === "ArrowLeft") document.getElementById("reviewCardPrevBtn")?.click();
      } else if (activeTab === "exam" && examSession && examSession.phase === "active") {
        if (e.key === "ArrowRight") document.getElementById("examNextBtn")?.click();
        if (e.key === "ArrowLeft") document.getElementById("examPrevBtn")?.click();
      }
    });

    // Show onboarding rules modal automatically for first-time users
    if (!state.rulesSeen) {
      showRulesModal();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
