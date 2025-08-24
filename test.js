// test.js - Quick Test feature logic
import { state, getProblemId } from './state.js';
import { navigate } from './router.js';
import { createProblemCard } from './ui_cards.js';

// Utility to get all problems of section with flattened subcategories
function gatherSectionProblems(sectionName) {
  const data = window.__DSA_DATA__ || [];
  const cats = data.filter(c => c.section === sectionName);
  const subcats = [];
  cats.forEach(c => {
    if (c.subcategories) c.subcategories.forEach(sc => subcats.push({ category: c.category, subcat: sc }));
  });
  return { cats, subcats };
}

function stripCardForTest(cardEl) {
  // Remove hints / solutions / links blocks
  cardEl.querySelectorAll('.tabs-container, [data-tab-content="hints"], [data-tab-content="solutions"], .links').forEach(el => el.remove());
  return cardEl;
}

function buildTestQuestionCard(problem) {
  const card = createProblemCard(problem);
  // remove completion checkbox & review icons to avoid side effects
  const checkbox = card.querySelector('.progress-checkbox');
  if (checkbox) checkbox.remove();
  const bookmark = card.querySelector('.review-later-btn');
  if (bookmark) bookmark.remove();
  // ensure prior completion state doesn't visually carry over into test context
  card.classList.remove('completed');
  const titleEl = card.querySelector('.problem-title');
  if (titleEl) {
    titleEl.style.textDecoration = 'none';
    titleEl.classList.remove('line-through');
  }
  // mark card for test context & ensure header toggler/chevron
  card.classList.add('test-question-card');
  const header = card.firstElementChild;
  if (header) {
    header.classList.add('card-toggler');
    // ensure chevron exists
    if (!header.querySelector('svg.transition-transform')) {
      const rightBox = document.createElement('div');
      rightBox.className = 'flex items-center gap-4';
      rightBox.innerHTML = '<svg class="w-5 h-5 text-slate-500 transition-transform flex-shrink-0 cursor-pointer card-toggler" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>';
      header.appendChild(rightBox);
    }
    header.style.cursor = 'pointer';
    header.setAttribute('role','button');
    header.setAttribute('aria-expanded','false');
    // direct header toggle handler (isolated from global listeners) to ensure reliability
    header.addEventListener('click', (e) => {
      if (e.target.closest('input, label, button')) return;
      const isOpen = card.classList.contains('open');
      card.classList.toggle('open', !isOpen);
      header.setAttribute('aria-expanded', String(!isOpen));
      const icon = card.querySelector('svg.transition-transform');
      if (icon) icon.classList.toggle('rotate-180', !isOpen);
    });
    header.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); header.click(); }
    });
  }
  stripCardForTest(card);
  return card;
}

function renderConfig() {
  const inferredSection = state.currentSection || 'dsa';
  const typeWrap = document.getElementById('test-types');
  const subcatsDiv = document.getElementById('test-subcats');
  const startBtn = document.getElementById('start-test-btn');
  const errorEl = document.getElementById('test-config-error');
  // reset timer controls explicitly so they are not sticky from previous session
  const timerEnable = document.getElementById('test-timer-enable');
  const timerConfig = document.getElementById('timer-config');
  if (timerEnable) {
    timerEnable.checked = false; // default disabled
    if (timerConfig) timerConfig.classList.add('hidden');
  }
  const isMcqSection = inferredSection === 'mcq';
  // Show/hide entire MCQ type block instead of low-opacity placeholder
  if (typeWrap) {
  const typeBlock = document.getElementById('test-types-block');
    if (!isMcqSection) {
      if (typeBlock) typeBlock.style.display = 'none';
      typeWrap.innerHTML = '';
    } else {
      if (typeBlock) typeBlock.style.display = '';
    }
  }
  const perRowDifficulties = ['Any','Easy','Medium','Hard'];
  const rowDifficulty = {}; // rowId -> difficulty

  function updateSubcats() {
    const { subcats } = gatherSectionProblems(inferredSection);
    const activeTypes = new Set(Array.from(typeWrap.querySelectorAll('.type-btn.active')).map(b => b.dataset.type));
    subcatsDiv.innerHTML = subcats.map(({ category, subcat }) => {
      const id = `${category}__${subcat.name}`.replace(/[^a-z0-9]+/ig,'_');
      if (!rowDifficulty[id]) rowDifficulty[id] = 'Any';
      return `<div class="border border-slate-200 rounded-md p-3" data-row-id="${id}" data-category="${category}" data-subcat="${subcat.name}">
        <div class="flex justify-between items-center mb-2">
          <div>
            <p class="text-sm font-semibold text-slate-700">${subcat.name}</p>
            <p class="text-xs text-slate-500">${category}</p>
          </div>
          <div class="text-xs text-slate-500">Avail: <span class="avail-count" id="avail-${id}" data-avail="0">0</span></div>
        </div>
        <div class="flex items-center gap-3 flex-wrap text-xs">
          <div class="flex items-center gap-1 diff-group" data-diff-group="${id}">
            ${perRowDifficulties.map(d=>`<button type="button" data-diff="${d}" class="diff-choice px-2 py-1 rounded-md border ${rowDifficulty[id]===d?'bg-teal-600 text-white':'bg-white text-slate-600'}">${d}</button>`).join('')}
          </div>
          <div class="flex items-center gap-2">
            <label class="font-medium">Questions:</label>
            <input type="number" min="0" value="0" data-subcat-id="${id}" class="subcat-count w-20 p-1 border border-slate-300 rounded-md text-xs" />
          </div>
        </div>
      </div>`;
    }).join('');
    // after HTML injection compute availability counts
    subcatsDiv.querySelectorAll('[data-row-id]').forEach(row => updateRowAvailability(row.dataset.rowId));
  }

  // types (only MCQ section relevant)
  if (isMcqSection) {
    typeWrap.innerHTML = ['MCQ','MSQ'].map(t => `<button type="button" data-type="${t}" class="type-btn px-3 py-1 rounded-md border text-sm bg-white text-slate-600">${t}</button>`).join('');
  }

  updateSubcats();

  function getRowProblems(rowId) {
    const row = subcatsDiv.querySelector(`[data-row-id='${rowId}']`);
    if (!row) return [];
    const category = row.dataset.category;
    const subcatName = row.dataset.subcat;
    const { subcats } = gatherSectionProblems(inferredSection);
    const scObj = subcats.find(s => s.category===category && s.subcat.name===subcatName);
    return scObj ? scObj.subcat.problems : [];
  }

  function getActiveTypes() {
    return new Set(Array.from(typeWrap.querySelectorAll('.type-btn.active')).map(b=>b.dataset.type));
  }

  function filteredPoolForRow(rowId) {
    const base = getRowProblems(rowId);
    const diff = rowDifficulty[rowId] || 'Any';
    const types = getActiveTypes();
    return base.filter(p => (diff==='Any' || p.difficulty===diff) && (inferredSection!=='mcq' || types.size===0 || types.has(p.mcqMeta?.type)));
  }

  function updateRowAvailability(rowId) {
    const availEl = document.getElementById(`avail-${rowId}`);
    if (!availEl) return;
    const pool = filteredPoolForRow(rowId);
    availEl.textContent = pool.length;
    availEl.dataset.avail = pool.length;
    // revalidate input
    const input = subcatsDiv.querySelector(`input[data-subcat-id='${rowId}']`);
    if (input) validateInputAgainstAvailability(input);
    updateStartButtonState();
  }

  function updateAllAvailabilities() {
    subcatsDiv.querySelectorAll('[data-row-id]').forEach(r => updateRowAvailability(r.dataset.rowId));
  }

  function validateInputAgainstAvailability(input) {
    const avail = parseInt(subcatsDiv.querySelector(`#avail-${input.dataset.subcatId}`)?.dataset.avail||'0',10);
    const val = parseInt(input.value||'0',10);
    if (val>avail) {
      input.classList.add('border-red-500','text-red-600');
      return false;
    } else {
      input.classList.remove('border-red-500','text-red-600');
      return true;
    }
  }

  function updateStartButtonState() {
    let any = false; let invalid=false;
    subcatsDiv.querySelectorAll('.subcat-count').forEach(inp => {
      const val = parseInt(inp.value||'0',10); if (val>0) any=true; if (!validateInputAgainstAvailability(inp)) invalid=true;
    });
    startBtn.disabled = invalid || !any;
  }

  if (isMcqSection) {
    typeWrap.addEventListener('click', e => {
      const btn = e.target.closest('.type-btn');
      if (!btn) return;
      const isActive = btn.classList.contains('active');
      if (isActive) {
        // deactivate
        btn.classList.remove('active','bg-teal-600','text-white','border-teal-600');
        if (!btn.classList.contains('bg-white')) btn.classList.add('bg-white');
        if (!btn.classList.contains('text-slate-600')) btn.classList.add('text-slate-600');
        btn.classList.remove('shadow');
      } else {
        // activate: remove base contrasting classes first
        btn.classList.remove('bg-white','text-slate-600');
        btn.classList.add('active','bg-teal-600','text-white','border-teal-600','shadow');
      }
      updateAllAvailabilities();
      updateStartButtonState();
    });
  }

  document.getElementById('test-timer-enable').addEventListener('change', (e) => {
    document.getElementById('timer-config').classList.toggle('hidden', !e.target.checked);
  });

  // per-row difficulty selection & input events
  subcatsDiv.addEventListener('click', e => {
    const diffBtn = e.target.closest('.diff-choice');
    if (!diffBtn) return;
    const row = diffBtn.closest('[data-row-id]');
    const rowId = row.dataset.rowId;
    rowDifficulty[rowId] = diffBtn.dataset.diff;
    row.querySelectorAll('.diff-choice').forEach(b => b.classList.remove('bg-teal-600','text-white'));
    diffBtn.classList.add('bg-teal-600','text-white');
    updateRowAvailability(rowId);
  });
  subcatsDiv.addEventListener('input', e => {
    const inp = e.target.closest('.subcat-count');
    if (!inp) return;
    validateInputAgainstAvailability(inp);
    updateStartButtonState();
  });

  document.getElementById('test-config-form').addEventListener('submit', e => {
    e.preventDefault();
    errorEl.classList.add('hidden');
    const section = inferredSection;
  const isMcq = section === 'mcq';
  const activeTypes = isMcq ? new Set(Array.from(typeWrap.querySelectorAll('.type-btn.active')).map(b => b.dataset.type)) : new Set();
    const { subcats } = gatherSectionProblems(section);
    const perSubcatCounts = {};
    let totalRequested = 0;
    let invalid = false;
    subcats.forEach(({ category, subcat }) => {
      const id = `${category}__${subcat.name}`.replace(/[^a-z0-9]+/ig,'_');
      const input = subcatsDiv.querySelector(`input[data-subcat-id='${id}']`);
      if (!input) return;
      const val = parseInt(input.value||'0',10);
      if (val>0) {
        const diff = rowDifficulty[id] || 'Any';
        const filtered = subcat.problems.filter(p => (diff==='Any'||p.difficulty===diff) && (!isMcq || activeTypes.size===0 || activeTypes.has(p.mcqMeta?.type)));
        if (val>filtered.length) { input.classList.add('border-red-500','text-red-600'); invalid=true; }
        else { input.classList.remove('border-red-500','text-red-600'); perSubcatCounts[id]={count:val,category,subcat:subcat.name,filteredProblems:filtered,difficulty:diff}; totalRequested+=val; }
      }
    });
    if (invalid) {
      errorEl.textContent = 'One or more requested counts exceed available filtered questions.';
      errorEl.classList.remove('hidden');
      return;
    }
    if (totalRequested === 0) {
      errorEl.textContent = 'Select at least one question.';
      errorEl.classList.remove('hidden');
      return;
    }
    const timerEnabled = document.getElementById('test-timer-enable').checked;
    const mins = parseInt(document.getElementById('test-timer-mins').value,10) || 0;
    const timerSeconds = timerEnabled && mins>0 ? mins*60 : null;

    // Build question list deterministically then shuffle locally within each subcat slice
    const questions = [];
    Object.values(perSubcatCounts).forEach(cfg => {
      const pool = cfg.filteredProblems.slice();
      // simple Fisher-Yates shuffle
      for (let i=pool.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
      pool.slice(0,cfg.count).forEach(p => {
        // attach lightweight metadata clone so analysis has names without mutating global dataset
        questions.push(Object.assign({}, p, { __subcatName: cfg.subcat, __categoryName: cfg.category }));
      });
    });

    state.test.status = 'running';
  state.test.config = { section, perSubcatCounts, types: activeTypes, timerEnabled, timerSeconds };
    state.test.questions = questions;
    state.test.answers = {};
    state.test.startedAt = Date.now();
    state.test.elapsedSec = 0;
    state.test.countdownRemaining = timerSeconds;
    state.test.results = null;

    navigate('test-run', { section });
  });
}

function renderRun() {
  const nav = document.getElementById('test-question-nav');
  const container = document.getElementById('test-question-container');
  const progress = document.getElementById('test-progress');
  const timerDisplay = document.getElementById('test-timer-display');
  const submitBtn = document.getElementById('submit-test-btn');
  const abortBtn = document.getElementById('abort-test-btn');
  const postActions = document.getElementById('post-test-actions');
  const endBtnEl = document.getElementById('end-test-btn');
  const afterSubmitNote = document.getElementById('test-after-submit-note');

  // Reset UI buttons/state if entering a fresh running test (previous test may have altered visibility)
  if (state.test.status === 'running') {
    submitBtn?.classList.remove('hidden');
    abortBtn?.classList.remove('hidden');
    endBtnEl?.classList.add('hidden');
    postActions?.classList.add('hidden');
    afterSubmitNote?.classList.add('hidden');
  }

  container.innerHTML = '';
  nav.innerHTML = '';

  state.test.questions.forEach((p, idx) => {
    const pid = getProblemId(p);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qnav-btn w-8 h-8 text-xs rounded-md border border-slate-300 text-slate-600 hover:bg-teal-50';
    btn.textContent = String(idx+1);
    btn.dataset.pid = pid;
    nav.appendChild(btn);

    const card = buildTestQuestionCard(p);
    card.classList.add('test-question-card');
    card.dataset.pid = pid;
    container.appendChild(card);

    // attach MCQ option selection tracking if mcqMeta
    if (p.mcqMeta) {
      const optionsContainer = card.querySelector('.options-container');
      if (optionsContainer) {
        optionsContainer.addEventListener('change', () => trackAnswer(pid, p));
      }
      const checkBtn = card.querySelector('.check-answer-btn');
      if (checkBtn) checkBtn.remove(); // no immediate feedback in test
      const clearBtn = card.querySelector('.clear-selection-btn');
      if (clearBtn) clearBtn.addEventListener('click', () => {
        // underlying MCQ card logic clears after its own listener queue; ensure we recalc after that
        setTimeout(()=>trackAnswer(pid,p), 0);
      });
    }
  });
  // auto open first card
  const firstCard = container.querySelector('.test-question-card');
  if (firstCard) {
    firstCard.classList.add('open');
    const icon = firstCard.querySelector('svg.transition-transform');
    if (icon) icon.classList.add('rotate-180');
  }

  function trackAnswer(pid, problem) {
    const card = container.querySelector(`.test-question-card[data-pid='${pid}']`);
    let selected = [];
    if (problem.mcqMeta) {
      selected = Array.from(card.querySelectorAll('input:checked')).map(i => i.value);
    }
    if (!selected.length) {
      // remove answer entry entirely if cleared
      delete state.test.answers[pid];
    } else {
      const existing = state.test.answers[pid] || { selected: [], timeSpentSec: 0, lastTs: Date.now() };
      existing.selected = selected;
      state.test.answers[pid] = existing;
    }
    updateProgress();
  }

  function updateProgress() {
    const total = state.test.questions.length;
    const answeredSet = new Set();
    state.test.questions.forEach(p => {
      const pid = getProblemId(p);
      const ans = state.test.answers[pid];
      if (ans && ans.selected && ans.selected.length>0) answeredSet.add(pid);
    });
    const answered = answeredSet.size;
    progress.textContent = `${answered}/${total}`;
    nav.querySelectorAll('.qnav-btn').forEach(btn => {
      const pid = btn.dataset.pid;
      const isAnswered = answeredSet.has(pid);
      btn.classList.toggle('bg-teal-600', isAnswered);
      btn.classList.toggle('text-white', isAnswered);
      btn.classList.toggle('bg-white', !isAnswered);
      btn.classList.toggle('text-slate-600', !isAnswered);
    });
  }

  nav.addEventListener('click', e => {
    const b = e.target.closest('.qnav-btn');
    if (!b) return;
    const targetCard = container.querySelector(`.test-question-card[data-pid='${b.dataset.pid}']`);
    if (targetCard) {
      openCard(targetCard);
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  function openCard(card) {
    if (!card.classList.contains('open')) {
      card.classList.add('open');
      const icon = card.querySelector('svg.transition-transform');
      if (icon) icon.classList.add('rotate-180');
    }
  }
  function closeCard(card) {
    if (card.classList.contains('open')) {
      card.classList.remove('open');
      const icon = card.querySelector('svg.transition-transform');
      if (icon) icon.classList.remove('rotate-180');
    }
  }

  // card toggle within test run (only header / arrow region triggers)
  // removed redundant container toggle listener for performance

  submitBtn.onclick = () => submitTest();
  abortBtn.onclick = () => {
    document.getElementById('test-abort-modal').classList.remove('hidden');
  };
  document.getElementById('cancel-abort').onclick = () => document.getElementById('test-abort-modal').classList.add('hidden');
  document.getElementById('confirm-abort').onclick = () => {
    document.getElementById('test-abort-modal').classList.add('hidden');
    // clear running test data to avoid stale memory
    state.test.status='idle';
    state.test.questions = [];
    state.test.answers = {};
    state.test.results = null;
    navigate('dashboard', {});
  };

  function tick() {
    if (state.test.status !== 'running') return;
    const now = Date.now();
    state.test.elapsedSec = Math.floor((now - state.test.startedAt)/1000);
    if (state.test.config.timerSeconds) {
      state.test.countdownRemaining = state.test.config.timerSeconds - state.test.elapsedSec;
      if (state.test.countdownRemaining <= 0) {
        timerDisplay.textContent = 'Time up. Submitting...';
        submitTest();
        return;
      } else {
        timerDisplay.textContent = `Time Left: ${formatTime(state.test.countdownRemaining)}`;
      }
    } else if (state.test.config.timerEnabled) {
      timerDisplay.textContent = `Elapsed: ${formatTime(state.test.elapsedSec)}`;
    } else {
      timerDisplay.textContent = 'Timer Off';
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function formatTime(sec) {
    const m = Math.floor(sec/60); const s = sec%60; return `${m}:${s.toString().padStart(2,'0')}`;
  }

  function submitTest() {
    if (state.test.status !== 'running') return;
    // evaluate
  const results = { correct:0, total: state.test.questions.length, perSubcat:{}, perDifficulty:{}, incorrectIds: [], unansweredIds: [], unanswered:0 };
    state.test.questions.forEach(p => {
      const pid = getProblemId(p);
      const ans = state.test.answers[pid];
      const correctSet = p.mcqMeta ? p.mcqMeta.correctAnswer : [];
      const chosen = ans ? ans.selected : [];
      const isCorrect = p.mcqMeta ? (chosen.length===correctSet.length && chosen.every(c => correctSet.includes(c))) : false; // only MCQ/MSQ for now
      const isAnswered = chosen.length>0;
      const subcatName = p.__subcatName || 'Unknown';
  const categoryName = p.__categoryName || 'Unknown';
      const diff = p.difficulty || 'Unknown';
  // nest perSubcat under category for clarity
  const key = `${categoryName} / ${subcatName}`;
  results.perSubcat[key] = results.perSubcat[key] || { correct:0, total:0 };
  results.perSubcat[key].total +=1;
  results.perSubcat[key].correct += isCorrect?1:0;
      results.perDifficulty[diff] = results.perDifficulty[diff] || { correct:0,total:0};
      results.perDifficulty[diff].total +=1;
      results.perDifficulty[diff].correct += isCorrect?1:0;
      if (isAnswered) {
        if (isCorrect) {
          results.correct +=1;
        } else if (p.mcqMeta) {
          results.incorrectIds.push(pid);
          // add to review list only if actually answered wrong
          state.reviewLaterProblems.add(pid);
        }
      } else {
        results.unanswered +=1;
        results.unansweredIds.push(pid);
      }
    });
    state.test.results = results;
    state.test.status = 'submitted';
  // hide any clear buttons now that test is done
  container.querySelectorAll('.clear-selection-btn').forEach(btn=>btn.classList.add('hidden'));
    // show review / analysis buttons
    document.getElementById('post-test-actions').classList.remove('hidden');
  submitBtn.classList.add('hidden');
  abortBtn.classList.add('hidden');
  document.getElementById('end-test-btn')?.classList.remove('hidden');
  document.getElementById('test-after-submit-note')?.classList.remove('hidden');
  // final color update to freeze nav
  updateProgress();
  // removed inline summary banner per user preference
  }

  document.getElementById('review-test-btn').onclick = () => {
    if (!state.test.results) return;
    state.test.questions.forEach(p => {
      if (!p.mcqMeta) return;
      const pid = getProblemId(p);
      const card = container.querySelector(`.test-question-card[data-pid='${pid}']`);
      if (!card) return;
      // ensure card is open so user sees highlighting
      card.classList.add('open');
      const icon = card.querySelector('svg.transition-transform');
      if (icon) icon.classList.add('rotate-180');
      const correct = p.mcqMeta.correctAnswer;
      card.querySelectorAll('input').forEach(inp => {
        const lab = inp.nextElementSibling;
        lab.classList.remove('text-green-500','text-red-500','font-semibold');
        if (correct.includes(inp.value)) lab.classList.add('text-green-500','font-semibold');
        else if (inp.checked) lab.classList.add('text-red-500');
      });
    });
  };

  const endBtn = document.getElementById('end-test-btn');
  if (endBtn) endBtn.onclick = () => {
  state.test.status='idle';
  state.test.questions = [];
  state.test.answers = {};
  state.test.results = null;
    navigate('dashboard', {});
  };

  document.getElementById('analysis-test-btn').onclick = () => {
    const modal = document.getElementById('test-analysis-modal');
    const content = document.getElementById('test-analysis-content');
    const r = state.test.results;
    const perSub = Object.entries(r.perSubcat).map(([k,v])=>`<tr><td class='px-2 py-1'>${k}</td><td class='px-2 py-1 text-center'>${v.correct}/${v.total}</td></tr>`).join('');
    const perDiff = Object.entries(r.perDifficulty).map(([k,v])=>`<tr><td class='px-2 py-1'>${k}</td><td class='px-2 py-1 text-center'>${v.correct}/${v.total}</td></tr>`).join('');
    const answered = r.total - r.unanswered;
    const overallAcc = ((r.correct/r.total)*100).toFixed(1);
    const answeredAcc = answered ? ((r.correct/answered)*100).toFixed(1) : '0.0';
    content.innerHTML = `
      <div class='grid md:grid-cols-5 gap-4 mb-6'>
        <div class='p-4 bg-slate-50 rounded-md border border-slate-200'><p class='text-xs text-slate-500 mb-1'>Score</p><p class='text-2xl font-bold text-teal-600'>${r.correct}/${r.total}</p></div>
        <div class='p-4 bg-slate-50 rounded-md border border-slate-200'><p class='text-xs text-slate-500 mb-1'>Overall Acc</p><p class='text-2xl font-bold text-teal-600'>${overallAcc}%</p></div>
        <div class='p-4 bg-slate-50 rounded-md border border-slate-200'><p class='text-xs text-slate-500 mb-1'>Answered Acc</p><p class='text-2xl font-bold text-teal-600'>${answeredAcc}%</p></div>
        <div class='p-4 bg-slate-50 rounded-md border border-slate-200'><p class='text-xs text-slate-500 mb-1'>Wrong</p><p class='text-2xl font-bold text-rose-600'>${r.incorrectIds.length}</p></div>
        <div class='p-4 bg-slate-50 rounded-md border border-slate-200'><p class='text-xs text-slate-500 mb-1'>Unanswered</p><p class='text-2xl font-bold text-amber-600'>${r.unanswered}</p></div>
      </div>
      <div class='grid md:grid-cols-2 gap-6'>
        <div>
          <h4 class='font-semibold text-slate-700 mb-2 text-sm'>By Subcategory</h4>
          <table class='w-full text-xs border border-slate-200 rounded-md overflow-hidden'><tbody>${perSub}</tbody></table>
        </div>
        <div>
          <h4 class='font-semibold text-slate-700 mb-2 text-sm'>By Difficulty</h4>
          <table class='w-full text-xs border border-slate-200 rounded-md overflow-hidden'><tbody>${perDiff}</tbody></table>
        </div>
      </div>
      <div class='mt-6'>
        <h4 class='font-semibold text-slate-700 mb-2 text-sm'>Areas of Improvement</h4>
        <ul class='list-disc list-inside text-xs text-slate-600 space-y-1'>${deriveImprovement(r).map(i=>`<li>${i}</li>`).join('')}</ul>
      </div>`;
    modal.classList.remove('hidden');
    document.getElementById('close-analysis').onclick = () => modal.classList.add('hidden');
  };
}

function deriveImprovement(r) {
  const issues = [];
  // only consider answered questions for weakness detection
  Object.entries(r.perDifficulty).forEach(([d,v])=>{ if (v.correct < v.total && v.correct / v.total < 0.6) issues.push(`Improve ${d} level questions`); });
  Object.entries(r.perSubcat).forEach(([s,v])=>{ if (v.correct < v.total && v.correct / v.total < 0.6) issues.push(`Focus on subcategory ${s}`); });
  if (!issues.length) issues.push('Great balance across selected areas. Consider increasing difficulty.');
  return issues;
}

export function switchTestView(viewName) {
  document.getElementById('test-config-view').classList.toggle('hidden', viewName !== 'test-config');
  document.getElementById('test-run-view').classList.toggle('hidden', viewName !== 'test-run');
}

export function handleTestNavigation(view, context) {
  if (view === 'test-config') {
    state.test.status = 'config';
    switchTestView('test-config');
    renderConfig();
  } else if (view === 'test-run') {
    switchTestView('test-run');
    renderRun();
  }
}
