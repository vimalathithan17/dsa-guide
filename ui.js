// ui.js - rendering logic and DOM utilities
import { state, getProblemId, savePreferences } from "./state.js";
import { processRawData } from "./data.js";

// DOM refs (populated by initialize)
export const DOM = {};

export function initDOMRefs(refs) {
  Object.assign(DOM, refs);
}

export function showToast(message) {
  DOM.toast.textContent = message;
  DOM.toast.classList.add("show");
  setTimeout(() => DOM.toast.classList.remove("show"), 3000);
}

export function setDarkMode(isDark) {
  state.isDarkMode = isDark;
  if (isDark) document.body.classList.add("dark");
  else document.body.classList.remove("dark");
}

export function syncToggles() {
  // Apply dark mode immediately so visual state matches persisted preference
  setDarkMode(Boolean(state.isDarkMode));

  if (DOM.showCompletedToggle) DOM.showCompletedToggle.checked = Boolean(state.showCompleted);
  if (DOM.showCompletedToggleMobile) DOM.showCompletedToggleMobile.checked = Boolean(state.showCompleted);
  if (DOM.darkModeToggle) DOM.darkModeToggle.checked = Boolean(state.isDarkMode);
  if (DOM.darkModeToggleMobile) DOM.darkModeToggleMobile.checked = Boolean(state.isDarkMode);

  // Sanitize sort option text to remove stray zero-width spaces and trim whitespace
  if (DOM.sortSelect) {
    Array.from(DOM.sortSelect.options).forEach((opt) => {
      if (opt && typeof opt.text === 'string') opt.text = opt.text.replace(/\u200B/g, '').trim();
    });

    const valid = Array.from(DOM.sortSelect.options).some((o) => o.value === state.currentSort);
    DOM.sortSelect.value = valid ? state.currentSort : 'default';
  }
}

export function updateProgressBars() {
  let totalProblemsOverall = 0;
  let completedProblemsOverall = 0;

  // dsaData will be read from global window if needed to avoid import cycles
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;

  dsaData.forEach((section) => {
    let allSectionProblems = section.problems ? [...section.problems] : [];
    if (section.subcategories) section.subcategories.forEach((sub) => allSectionProblems.push(...sub.problems));

    const totalInSection = allSectionProblems.length;
    const completedInSection = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;

    totalProblemsOverall += totalInSection;
    completedProblemsOverall += completedInSection;

    const navLink = document.querySelector(`.nav-link[data-category="${section.category}"]`);
    if (navLink) {
      const progressBar = navLink.querySelector(".progress-bar");
      const progressText = navLink.querySelector(".progress-text");
      const percentage = totalInSection > 0 ? (completedInSection / totalInSection) * 100 : 0;
      if (progressBar) progressBar.style.width = `${percentage}%`;
      if (progressText) progressText.textContent = `${completedInSection} / ${totalInSection}`;
    }
  });

  const overallPercentage = totalProblemsOverall > 0 ? (completedProblemsOverall / totalProblemsOverall) * 100 : 0;
  if (DOM.overallProgressBar) DOM.overallProgressBar.style.width = `${overallPercentage}%`;
  if (DOM.overallProgressText) DOM.overallProgressText.textContent = `${completedProblemsOverall} / ${totalProblemsOverall}`;
  if (DOM.reviewLaterCount) DOM.reviewLaterCount.textContent = state.reviewLaterProblems.size;
}

export function createFilterButton(text, group, isActive) {
  const button = document.createElement("button");
  button.textContent = text;
  button.className = `px-3 py-1 text-sm font-medium rounded-full border transition whitespace-nowrap tag-badge`;
  button.dataset.group = group;
  button.dataset.filter = text;
  if (isActive) button.classList.add("active-filter-tag");
  return button;
}

export function createActiveFilterTag(group, text) {
  const tag = document.createElement("span");
  tag.className = "inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full";
  tag.dataset.group = group;
  tag.dataset.filter = text;
  tag.innerHTML = `
                ${text}
                <button class="remove-filter-btn ml-1 text-teal-600 hover:text-teal-900 transition cursor-pointer">
                    <i class="fas fa-times text-[0.6rem]"></i>
                </button>
            `;
  return tag;
}

export function renderActiveFilters() {
  if (!DOM.activeFiltersDisplay) return;
  DOM.activeFiltersDisplay.innerHTML = "";

  state.activeDifficulty.forEach((d) => DOM.activeFiltersDisplay.appendChild(createActiveFilterTag("difficulty", d)));
  state.activePriority.forEach((p) => DOM.activeFiltersDisplay.appendChild(createActiveFilterTag("priority", p)));
  if (state.activeTopicHint !== "All") DOM.activeFiltersDisplay.appendChild(createActiveFilterTag("topic", state.activeTopicHint));
  state.activeTags.forEach((t) => DOM.activeFiltersDisplay.appendChild(createActiveFilterTag("tags", t)));
}

export function sortProblems(problems) {
  const difficultyOrder = { Easy: 1, Medium: 2, Hard: 3 };
  const priorityOrder = { "Core Concept": 1, "Common Pattern": 2, "Advanced Topic": 3 };
  problems.sort((a, b) => {
    switch (state.currentSort) {
      case "difficulty-asc":
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      case "difficulty-desc":
        return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty];
      case "priority-asc":
        return priorityOrder[a.prepPriority] - priorityOrder[b.prepPriority];
      case "priority-desc":
        return priorityOrder[b.prepPriority] - priorityOrder[a.prepPriority];
      default:
        return parseInt(a.title.split(".")[0]) - parseInt(b.title.split(".")[0]);
    }
  });
  return problems;
}

export function generateSidebarHTML() {
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return "";
  let html = "";
  const topLinks = [
    { id: "dashboard-btn", icon: "fa-home", text: "Dashboard", view: "dashboard" },
    { id: "all-problems-sidebar-btn", icon: "fa-list-alt", text: "All Problems", view: "all-problems" },
    { id: "review-list-btn-sidebar", icon: "fa-bookmark", text: "Review List", view: "review" },
  ];
  topLinks.forEach((linkInfo) => {
    html += `<a href="#" id="${linkInfo.id}" data-view="${linkInfo.view}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700 font-semibold"><i class="fas ${linkInfo.icon} mr-2"></i>${linkInfo.text}</a>`;
  });
  html += '<hr class="my-2 border-slate-200">';

  const groupedCategories = dsaData.reduce((acc, cat) => {
    if (!acc[cat.supercategory]) acc[cat.supercategory] = [];
    acc[cat.supercategory].push(cat);
    return acc;
  }, {});

  for (const supercat in groupedCategories) {
    html += `<div>`;
    html += `\n                    <button class="w-full text-left font-semibold text-slate-600 p-2 rounded-md hover:bg-slate-100 flex justify-between items-center supercategory-btn" data-supercategory="${supercat}">\n                        <span>${supercat}</span>\n                        <i class="fas fa-chevron-down transition-transform"></i>\n                    </button>\n                `;
    html += '<div class="accordion-content pl-2 pt-1">';

    groupedCategories[supercat].forEach((section) => {
      let allSectionProblems = section.problems ? [...section.problems] : [];
      if (section.subcategories) section.subcategories.forEach((sub) => allSectionProblems.push(...sub.problems));
      const total = allSectionProblems.length;
      const completed = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
      const percentage = total > 0 ? (completed / total) * 100 : 0;

      html += `\n                        <a href="#" data-category="${section.category}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700">\n                            <div class="flex justify-between items-center mb-1">\n                                <span class="font-medium text-sm">${section.category}</span>\n                                <span class="progress-text text-xs font-medium text-slate-500">${completed} / ${total}</span>\n                            </div>\n                            <div class="w-full bg-slate-200 rounded-full h-1.5">\n                                <div class="progress-bar bg-teal-500 h-1.5 rounded-full" style="width: ${percentage}%;"></div>\n                            </div>\n                        </a>\n                    `;
    });
    html += "</div></div>";
  }
  return html;
}

export function renderSidebar() {
  if (!DOM.navigation || !DOM.mobileNavigation) return;
  const sidebarHTML = generateSidebarHTML();
  DOM.navigation.innerHTML = sidebarHTML;
  DOM.mobileNavigation.innerHTML = sidebarHTML;
}

export function createProblemCard(problem) {
  const dsaData = window.__DSA_DATA__;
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

  // Full detailed content (links, hints, solutions) — expanded from the original concise placeholder
  // Defensive helpers
  function escapeHtml(unsafe) {
    if (!unsafe && unsafe !== 0) return "";
    return String(unsafe)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Build links HTML (support single link or array of links)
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

  // Build hints HTML
  let hintsHTML = "<p class=\"p-3 text-slate-500\">No hints available for this problem.</p>";
  if (problem.hints && Array.isArray(problem.hints) && problem.hints.length > 0) {
    // Make each hint toggleable using details/summary for accessible disclosure
    hintsHTML = problem.hints
      .map((h, idx) => {
        return `
          <details class="hint-detail border-b border-slate-100">
            <summary class="p-3 cursor-pointer font-medium bg-slate-50">Hint ${idx + 1}</summary>
            <div class="p-3 text-slate-700">${escapeHtml(h)}</div>
          </details>
        `;
      })
      .join("");
  } else if (problem.hint && typeof problem.hint === 'string' && problem.hint.trim().length > 0) {
    hintsHTML = `<details class="hint-detail"><summary class="p-3 cursor-pointer font-medium bg-slate-50">Hint</summary><div class="p-3 text-slate-700">${escapeHtml(problem.hint)}</div></details>`;
  }

  // Build solutions — look for a few common fields (solutions object or language-specific keys)
  const solutionsObj = problem.solutions || {};
  // accept some common single-key names too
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
        return `<button class=\"solution-lang-btn ${idx === 0 ? 'active' : ''} font-medium whitespace-nowrap py-2 px-3 text-sm\" data-lang=\"${escapeHtml(lang)}\">${escapeHtml(label)}</button>`;
      })
      .join("");

    solutionsContentHTML = availableLangs
      .map((lang, idx) => {
        const code = escapeHtml(solutionsObj[lang]);
        const langClass = lang === 'js' ? 'language-javascript' : lang === 'py' ? 'language-python' : lang === 'cpp' ? 'language-cpp' : 'language-text';
        return `<div class=\"solution-block ${idx === 0 ? '' : 'hidden'}\" data-lang-content=\"${escapeHtml(lang)}\">` +
          `<div class=\"p-3 bg-slate-50 border border-slate-100 rounded-md\"><pre><code class=\"${langClass}\">${code}</code></pre></div>` +
          `</div>`;
      })
      .join("");
  } else if (problem.solution && String(problem.solution).trim().length > 0) {
    const code = escapeHtml(problem.solution);
    solutionsContentHTML = `<div class=\"solution-block\"><div class=\"p-3 bg-slate-50 border border-slate-100 rounded-md\"><pre><code class=\"language-text\">${code}</code></pre></div></div>`;
  } else {
    solutionsContentHTML = `<p class=\"p-3 text-slate-500\">No solutions available.</p>`;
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

        ${problem.followUp && Array.isArray(problem.followUp) && problem.followUp.length > 0 ? `<div class="mb-2"><span class="font-semibold">Follow-ups:</span><ul class="list-disc list-inside ml-5">${problem.followUp.map(f => `<li class=\"mb-1\">${escapeHtml(f)}</li>`).join("")}</ul></div>` : ''}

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

  // after injecting HTML, wire up some interactivity for tabs and language tabs
  setTimeout(() => {
    // Tabs (Details / Hints / Solutions)
    const tabBtns = contentWrapper.querySelectorAll('.tab-btn');
    const tabContents = contentWrapper.querySelectorAll('[data-tab-content]');
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        tabContents.forEach((c) => c.classList.toggle('hidden', c.dataset.tabContent !== tab));
        // Re-run syntax highlight after switching to solutions
        if (tab === 'solutions') Prism.highlightAll();
      });
    });

    // Solution language tabs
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

export function populateFilterButtons() {
  // Implementation uses window.__DSA_DATA__ to avoid circular imports
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;
  const supercategoryFiltersContainer = document.getElementById("supercategory-filters-container");
  const supercategoryFilters = document.getElementById("supercategory-filters");
  if (supercategoryFilters) supercategoryFilters.innerHTML = "";
  const supercategories = Array.from(new Set(dsaData.map((cat) => cat.supercategory)));
  supercategories.forEach((supercat) => {
    const isActive = state.activeSupercategories.has(supercat);
    const button = createFilterButton(supercat, "supercategory", isActive);
    supercategoryFilters.appendChild(button);
  });
  if (supercategoryFiltersContainer) supercategoryFiltersContainer.style.display = state.currentView === "all-problems" || state.currentView === "review" ? "block" : "none";

  const categoryFiltersContainer = document.getElementById("category-filters-container");
  const categoryFilters = document.getElementById("category-filters");
  if (categoryFiltersContainer) categoryFiltersContainer.style.display = state.currentView === "all-problems" || state.currentView === "review" || state.currentView === "supercategory" ? "block" : "none";
  if (categoryFilters) categoryFilters.innerHTML = "";

  let categoriesToShow = [];
  if (state.activeSupercategories.size > 0) {
    categoriesToShow = dsaData.filter((c) => state.activeSupercategories.has(c.supercategory)).map((c) => c.category);
  } else {
    categoriesToShow = dsaData.map((c) => c.category);
  }

  categoriesToShow.forEach((cat) => {
    const isActive = state.activeCategories.has(cat);
    const btn = createFilterButton(cat, "category", isActive);
    categoryFilters.appendChild(btn);
  });

  const subcategoryFiltersContainer = document.getElementById("subcategory-filters-container");
  const subcategoryFilters = document.getElementById("subcategory-filters");
  const uniqueSubcategories = new Set();
  dsaData.forEach((section) => {
    if (state.activeCategories.size > 0 && !state.activeCategories.has(section.category)) return;
    if (section.subcategories) section.subcategories.forEach((s) => uniqueSubcategories.add(s.name));
  });
  if (uniqueSubcategories.size > 0) {
    subcategoryFiltersContainer.style.display = "block";
    subcategoryFilters.innerHTML = "";
    Array.from(uniqueSubcategories).forEach((subcat) => {
      const isActive = state.activeSubcategories.has(subcat);
      const button = createFilterButton(subcat, "subcategory", isActive);
      subcategoryFilters.appendChild(button);
    });
  } else {
    subcategoryFiltersContainer.style.display = "none";
  }

  const difficultyFiltersContainer = document.querySelector("#difficulty-filters div");
  const priorityFiltersContainer = document.querySelector("#priority-filters div");
  const tagsFiltersContainer = document.querySelector("#tags-filters div");
  const topicHintFilter = document.getElementById("topic-hint-filter");

  // Difficulty
  difficultyFiltersContainer.innerHTML = "";
  ["Easy", "Medium", "Hard"].forEach((text) => {
    const isActive = state.activeDifficulty.has(text);
    const button = createFilterButton(text, "difficulty", isActive);
    difficultyFiltersContainer.appendChild(button);
  });

  // Priority
  priorityFiltersContainer.innerHTML = "";
  ["Core Concept", "Common Pattern", "Advanced Topic"].forEach((text) => {
    const isActive = state.activePriority.has(text);
    const button = createFilterButton(text, "priority", isActive);
    priorityFiltersContainer.appendChild(button);
  });

  // Determine relevantProblems for tags/topic hints
  let relevantProblems = [];
  dsaData.forEach((section) => {
    if (state.activeSupercategories.size > 0 && !state.activeSupercategories.has(section.supercategory)) return;
    if (state.activeCategories.size > 0 && !state.activeCategories.has(section.category)) return;
    if (state.currentView === "dashboard") return;

    if (section.problems) relevantProblems.push(...section.problems);
    if (section.subcategories) section.subcategories.forEach((sub) => {
      if (state.activeSubcategories.size === 0 || state.activeSubcategories.has(sub.name)) relevantProblems.push(...sub.problems);
    });
  });

  const currentTags = new Set();
  const currentTopicHints = new Set(["All"]);
  relevantProblems.forEach((problem) => {
    if (problem.tags) problem.tags.forEach((t) => currentTags.add(t));
    if (problem.topicHints) problem.topicHints.split(" / ").forEach((h) => currentTopicHints.add(h.trim()));
  });

  tagsFiltersContainer.innerHTML = "";
  Array.from(currentTags).sort().forEach((tag) => {
    const isActive = state.activeTags.has(tag);
    const button = createFilterButton(tag, "tags", isActive);
    tagsFiltersContainer.appendChild(button);
  });

  topicHintFilter.innerHTML = "";
  Array.from(currentTopicHints).sort().forEach((hint) => {
    const option = document.createElement("option");
    option.value = hint;
    option.textContent = hint;
    topicHintFilter.appendChild(option);
  });
  topicHintFilter.value = state.activeTopicHint;
}

export function renderDashboard() {
  if (!DOM.dashboardCategories) return;
  // This uses window.__DSA_DATA__ as source
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;
  DOM.dashboardCategories.innerHTML = "";
  dsaData.forEach((section) => {
    const card = document.createElement("div");
    card.className = "bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition";
    card.dataset.category = section.category;

    let allSectionProblems = section.problems ? [...section.problems] : [];
    if (section.subcategories) section.subcategories.forEach((sub) => allSectionProblems.push(...sub.problems));
    const total = allSectionProblems.length;
    const completed = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    let subcatHTML = '<div class="dashboard-accordion-content pt-4 mt-4 border-t border-slate-200 space-y-3">';
    if (section.subcategories && section.subcategories.length > 0) {
      section.subcategories.forEach((sub) => {
        const subTotal = sub.problems.length;
        const subCompleted = sub.problems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
        const subPercentage = subTotal > 0 ? (subCompleted / subTotal) * 100 : 0;
        subcatHTML += `\n                            <div>\n                                <div class="flex justify-between items-center text-sm mb-1">\n                                    <span class="text-slate-600">${sub.name}</span>\n                                    <span class="text-slate-500">${subCompleted} / ${subTotal}</span>\n                                </div>\n                                <div class="w-full bg-slate-200 rounded-full h-1.5">\n                                    <div class="bg-teal-500 h-1.5 rounded-full" style="width: ${subPercentage}%;"></div>\n                                </div>\n                            </div>\n                        `;
      });
    }
    subcatHTML += `<button class="view-problems-btn w-full text-center mt-2 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-md transition">View Problems</button></div>`;

    card.innerHTML = `\n                    <div class="cursor-pointer dashboard-card-header">\n                        <h3 class="font-bold text-lg text-slate-800 mb-2">${section.category}</h3>\n                        <div class="w-full bg-slate-200 rounded-full h-2 mb-2">\n                            <div class="bg-teal-500 h-2 rounded-full" style="width: ${percentage}%;"></div>\n                        </div>\n                        <p class="text-sm text-slate-500">${completed} / ${total} Completed</p>\n                    </div>\n                    ${subcatHTML}\n                `;

    const header = card.querySelector(".dashboard-card-header");
    const content = card.querySelector(".dashboard-accordion-content");
    const viewProblemsBtn = card.querySelector(".view-problems-btn");

    header.addEventListener("click", () => {
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        content.style.paddingTop = null;
        content.style.paddingBottom = null;
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
        content.style.paddingTop = "1rem";
        content.style.paddingBottom = "1rem";
      }
    });

    viewProblemsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.activeCategories.clear();
      state.activeCategories.add(section.category);
      // Trigger the same navigation that sidebar links use. If a nav-link exists for the category, click it so existing handlers run.
      const sidebarLink = document.querySelector(`.nav-link[data-category="${section.category}"]`);
      if (sidebarLink) {
        sidebarLink.click();
        return;
      }
      // Fallback: emit a custom event listeners (events.js or other modules can listen for 'dsa:navigate')
      window.dispatchEvent(new CustomEvent('dsa:navigate', { detail: { view: 'problems', context: { category: section.category } } }));
    });
    DOM.dashboardCategories.appendChild(card);
  });
}

export function render() {
  if (!DOM.problemSections) return;
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;
  DOM.problemSections.innerHTML = "";
  let problemsFound = false;

  const filterProblem = (problem, subcatName = null) => {
    const problemId = getProblemId(problem);
    if (!state.showCompleted && state.completedProblems.has(problemId)) return false;

    const titleMatch = problem.title.toLowerCase().includes(DOM.searchInput.value.toLowerCase());
    const difficultyMatch = state.activeDifficulty.size === 0 || state.activeDifficulty.has(problem.difficulty);
    const priorityMatch = state.activePriority.size === 0 || state.activePriority.has(problem.prepPriority);
    const hintMatch = state.activeTopicHint === "All" || problem.topicHints.split(" / ").map((h) => h.trim()).includes(state.activeTopicHint);
    const tagMatch = state.activeTags.size === 0 || Array.from(state.activeTags).every((tag) => problem.tags.includes(tag));
    const reviewMatch = state.currentView !== "review" || state.reviewLaterProblems.has(problemId);
    const subcatMatch = state.activeSubcategories.size === 0 || !subcatName || state.activeSubcategories.has(subcatName);

    return titleMatch && difficultyMatch && priorityMatch && hintMatch && tagMatch && reviewMatch && subcatMatch;
  };

  dsaData.forEach((section) => {
    if (state.activeSupercategories.size > 0 && !state.activeSupercategories.has(section.supercategory)) return;
    if (state.activeCategories.size > 0 && !state.activeCategories.has(section.category)) return;
    if (state.currentView === "dashboard") return;

    const sectionContainer = document.createElement("section");
    sectionContainer.id = section.category.replace(/\s+/g, "-");

    const sectionHeader = document.createElement("div");
    sectionHeader.className = "mb-4";
    if (state.currentView === "all-problems" || state.currentView === "review" || state.currentView === "supercategory") sectionHeader.innerHTML = `<h3 class="text-2xl font-bold text-slate-700 mb-2 pb-2 border-b-2 border-teal-500">${section.category}</h3>`;

    let anyProblemsToRenderInSection = false;
    const problemsContainer = document.createElement("div");

    if (section.problems && section.problems.length > 0) {
      let topLevelProblems = section.problems.filter((p) => filterProblem(p));
      topLevelProblems = sortProblems(topLevelProblems);
      if (topLevelProblems.length > 0) {
        const problemGrid = document.createElement("div");
        problemGrid.className = "space-y-4 mb-8";
        topLevelProblems.forEach((problem) => problemGrid.appendChild(createProblemCard(problem)));
        problemsContainer.appendChild(problemGrid);
        anyProblemsToRenderInSection = true;
      }
    }

    if (section.subcategories) {
      const subcatList = document.createElement("ul");
      subcatList.className = "space-y-8";
      section.subcategories.forEach((subcat) => {
        let problemsToRender = subcat.problems.filter((p) => filterProblem(p, subcat.name));
        problemsToRender = sortProblems(problemsToRender);
        if (problemsToRender.length > 0) {
          anyProblemsToRenderInSection = true;
          const subcatItem = document.createElement("li");
          subcatItem.innerHTML = `<h4 class="text-xl font-bold text-slate-600 mb-2">${subcat.name}</h4>`;
          const subcatProblemGrid = document.createElement("div");
          subcatProblemGrid.className = "space-y-4 ml-4";
          problemsToRender.forEach((problem) => subcatProblemGrid.appendChild(createProblemCard(problem)));
          subcatItem.appendChild(subcatProblemGrid);
          subcatList.appendChild(subcatItem);
        }
      });
      if (subcatList.children.length > 0) problemsContainer.appendChild(subcatList);
    }

    if (anyProblemsToRenderInSection) {
      problemsFound = true;
      if (state.currentView === "all-problems" || state.currentView === "review" || state.currentView === "supercategory") sectionContainer.appendChild(sectionHeader);
      sectionContainer.appendChild(problemsContainer);
      DOM.problemSections.appendChild(sectionContainer);
    }
  });

  const isProblemsViewActive = !DOM.problemsView.classList.contains("hidden");
  DOM.emptyState.classList.toggle("hidden", !isProblemsViewActive || problemsFound);
  Prism.highlightAll();
  updateProgressBars();
}
