/* global Prism */
// ui_cards.js - createProblemCard and related card helpers
import { state, getProblemId } from "./state.js";

export function createProblemCard(problem) {
  const problemId = getProblemId(problem);
  const isCompleted = state.completedProblems.has(problemId);
  const isForReview = state.reviewLaterProblems.has(problemId);

  const card = document.createElement("div");
  card.className = `card bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden transition-all ${isCompleted ? "completed" : ""}`;
  card.dataset.problemId = problemId;

  const difficultyColors = { Easy: "text-green-600", Medium: "text-yellow-600", Hard: "text-red-600" };
  const priorityColors = { "Core Concept": "bg-blue-100 text-blue-800", "Common Pattern": "bg-teal-100 text-teal-800", "Advanced Topic": "bg-purple-100 text-purple-800" };
  const priorityKey = problem.prepPriority;

  const header = document.createElement("div");
  header.className = "p-4 flex justify-between items-center";
  header.innerHTML = `
    <div class="flex items-center gap-3 flex-grow">
      <input type="checkbox" class="progress-checkbox flex-shrink-0" data-problem-id="${problemId}" ${isCompleted ? "checked" : ""}>
      <div class="flex-grow cursor-pointer card-toggler">
        <p class="font-semibold text-slate-800 problem-title">${problem.title}</p>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mt-1">
          <span class="${difficultyColors[problem.difficulty]} font-medium">${problem.difficulty}</span>
          <span class="px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[priorityKey]}">${problem.prepPriority}</span>
          ${problem.tags.map((tag) => `<span class="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 tag-badge">${tag}</span>`).join("")}
        </div>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <i class="${isForReview ? "fas text-teal-500" : "far text-slate-500"} fa-bookmark cursor-pointer review-later-btn text-lg"></i>
      <svg class="w-5 h-5 text-slate-500 transition-transform flex-shrink-0 cursor-pointer card-toggler" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
    </div>
  `;

  function escapeHtml(unsafe) {
    if (!unsafe && unsafe !== 0) return "";
    return String(unsafe)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // links
  let linksHTML = "";
  if (problem.link) {
    linksHTML = `<a href="${escapeHtml(problem.link)}" target="_blank" rel="noopener" class="text-sm text-teal-600 hover:underline mr-3">Open Problem</a>`;
  } else if (problem.links && Array.isArray(problem.links)) {
    linksHTML = problem.links
      .map((l) => {
        if (typeof l === "string") return `<a href="${escapeHtml(l)}" target="_blank" rel="noopener" class="text-sm text-teal-600 hover:underline mr-3">Link</a>`;
        return `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="text-sm text-teal-600 hover:underline mr-3">${escapeHtml(l.title || 'Link')}</a>`;
      })
      .join("");
  }

  // hints
  let hintsHTML = "<p class=\"p-3 text-slate-500\">No hints available for this problem.</p>";
  if (problem.hints && Array.isArray(problem.hints) && problem.hints.length > 0) {
    hintsHTML = problem.hints
      .map((h, idx) => `
          <details class="hint-detail border-b border-slate-100">
            <summary class="p-3 cursor-pointer font-medium bg-slate-50">Hint ${idx + 1}</summary>
            <div class="p-3 text-slate-700">${escapeHtml(h)}</div>
          </details>
        `)
      .join("");
  } else if (problem.hint && typeof problem.hint === 'string' && problem.hint.trim().length > 0) {
    hintsHTML = `<details class="hint-detail"><summary class="p-3 cursor-pointer font-medium bg-slate-50">Hint</summary><div class="p-3 text-slate-700">${escapeHtml(problem.hint)}</div></details>`;
  }

  // solutions
  const solutionsObj = problem.solutions || {};
  if (problem.solution || problem.solutionText) solutionsObj.default = problem.solution || problem.solutionText;
  if (problem.solutionJS) solutionsObj.js = problem.solutionJS;
  if (problem.solutionPy) solutionsObj.py = problem.solutionPy;
  if (problem.solutionCPP) solutionsObj.cpp = problem.solutionCPP;

  const availableLangs = Object.keys(solutionsObj).filter((k) => solutionsObj[k] && String(solutionsObj[k]).trim().length > 0);

  let solutionsTabsHTML = "";
  let solutionsContentHTML = "";
  if (availableLangs.length > 0) {
    solutionsTabsHTML = availableLangs
      .map((lang, idx) => {
        const label = lang === 'js' ? 'JavaScript' : lang === 'py' ? 'Python' : lang === 'cpp' ? 'C++' : lang === 'default' ? 'Solution' : lang.toUpperCase();
        return `<button class="solution-lang-btn ${idx === 0 ? 'active' : ''} font-medium whitespace-nowrap py-2 px-3 text-sm" data-lang="${escapeHtml(lang)}">${escapeHtml(label)}</button>`;
      })
      .join("");

    solutionsContentHTML = availableLangs
      .map((lang, idx) => {
        const code = escapeHtml(solutionsObj[lang]);
        const langClass = lang === 'js' ? 'language-javascript' : lang === 'py' ? 'language-python' : lang === 'cpp' ? 'language-cpp' : 'language-text';
        return `<div class="solution-block ${idx === 0 ? '' : 'hidden'}" data-lang-content="${escapeHtml(lang)}">` +
          `<div class="p-3 bg-slate-50 border border-slate-100 rounded-md"><pre><code class="${langClass}">${code}</code></pre></div>` +
          `</div>`;
      })
      .join("");
  } else if (problem.solution && String(problem.solution).trim().length > 0) {
    const code = escapeHtml(problem.solution);
    solutionsContentHTML = `<div class="solution-block"><div class="p-3 bg-slate-50 border border-slate-100 rounded-md"><pre><code class="language-text">${code}</code></pre></div></div>`;
  } else {
    solutionsContentHTML = `<p class="p-3 text-slate-500">No solutions available.</p>`;
  }

  const contentWrapper = document.createElement("div");
  contentWrapper.className = "card-content-wrapper";
  contentWrapper.innerHTML = `
    <div class="card-content px-4 pb-4 border-t border-slate-200 pt-4 ml-10">
      <div class="links mb-3">
        ${linksHTML}
      </div>

      <div class="border-b border-slate-200 mb-4">
        <div class="tabs-container">
          <nav class="-mb-px flex text-sm" aria-label="Tabs">
            <button class="tab-btn active font-medium whitespace-nowrap py-3 px-4" data-tab="details">Details</button>
            <button class="tab-btn font-medium whitespace-nowrap py-3 px-4 text-slate-500 hover:text-slate-700" data-tab="hints">Hints</button>
            <button class="tab-btn font-medium whitespace-nowrap py-3 px-4 text-slate-500 hover:text-slate-700" data-tab="solutions">Solutions</button>
          </nav>
        </div>
      </div>

      <div class="tab-content text-sm text-slate-700 space-y-3" data-tab-content="details">
        <div class="mb-2"><span class="font-semibold">Description:</span> <span>${escapeHtml(problem.description)}</span></div>
        <div class="mb-2"><span class="font-semibold">Input:</span> <span>${escapeHtml((problem.example || '').split("→")[0].replace(/Input:/i, "").trim())}</span></div>
        <div class="mb-2"><span class="font-semibold">Output:</span> <span>${escapeHtml((problem.example || '').split("→")[1] ? (problem.example || '').split("→")[1].replace(/Output:/i, "").trim() : "")}</span></div>

        ${problem.followUp && Array.isArray(problem.followUp) && problem.followUp.length > 0 ? `<div class="mb-2"><span class="font-semibold">Follow-ups:</span><ul class="list-disc list-inside ml-5">${problem.followUp.map(f => `<li class="mb-1">${escapeHtml(f)}</li>`).join("")}</ul></div>` : ''}

        ${problem.questionLink && problem.questionLink.url ? `<div class="mb-2"><span class="font-semibold">Practice Link:</span> <a href="${escapeHtml(problem.questionLink.url)}" target="_blank" rel="noopener" class="text-teal-600 hover:underline ml-2">${escapeHtml(problem.questionLink.questionName || 'Practice')}</a></div>` : ''}

        ${problem.similarQuestions && Array.isArray(problem.similarQuestions) && problem.similarQuestions.length > 0 ? `<div class="mb-2"><span class="font-semibold">Similar Questions:</span><ul class="list-disc list-inside ml-5 mt-2">${problem.similarQuestions.map(s => `<li class="mb-1"><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener" class="text-teal-600 hover:underline ml-2">${escapeHtml(s.questionName)}</a></li>`).join("")}</ul></div>` : ''}
      </div>

      <div class="tab-content hidden" data-tab-content="hints">
        <div class="border border-slate-200 rounded-md overflow-hidden">
          ${hintsHTML}
        </div>
      </div>

      <div class="tab-content hidden" data-tab-content="solutions">
        <div class="space-y-3">
          <div class="flex gap-2">${solutionsTabsHTML}</div>
          <div class="mt-2">${solutionsContentHTML}</div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    const tabBtns = contentWrapper.querySelectorAll('.tab-btn');
    const tabContents = contentWrapper.querySelectorAll('[data-tab-content]');
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        tabContents.forEach((c) => c.classList.toggle('hidden', c.dataset.tabContent !== tab));
        if (tab === 'solutions') Prism.highlightAll();
      });
    });

    const langBtns = contentWrapper.querySelectorAll('.solution-lang-btn');
    if (langBtns && langBtns.length > 0) {
      const langBlocks = contentWrapper.querySelectorAll('.solution-block');
      langBtns.forEach((lb) => {
        lb.addEventListener('click', () => {
          langBtns.forEach((b) => b.classList.remove('active'));
          lb.classList.add('active');
          const lang = lb.dataset.lang;
          langBlocks.forEach((block) => block.classList.toggle('hidden', block.dataset.langContent !== lang));
          Prism.highlightAll();
        });
      });
    }
  }, 0);

  card.appendChild(header);
  card.appendChild(contentWrapper);
  return card;
}
