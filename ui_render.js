/* global Prism */
// ui_render.js - extracted render() function from ui.js
import { state, getProblemId } from "./state.js";
import { DOM } from "./ui_dom.js";
import { createProblemCard } from "./ui_cards.js";
import { sortProblems, updateProgressBars } from "./ui_helpers.js";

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
    const hintMatch = state.activeTopicHint === "All" || (problem.topicHints || "").split(" / ").map((h) => h.trim()).includes(state.activeTopicHint);
    const tagMatch = state.activeTags.size === 0 || Array.from(state.activeTags).every((tag) => (problem.tags || []).includes(tag));
    const mcqTypeMatch = !(problem.mcqMeta && state.currentSection === 'mcq' && state.activeMcqTypes && state.activeMcqTypes.size > 0)
      || (problem.mcqMeta && state.activeMcqTypes.has(problem.mcqMeta.type));
    const reviewMatch = state.currentView !== "review" || state.reviewLaterProblems.has(problemId);
    const subcatMatch = state.activeSubcategories.size === 0 || !subcatName || state.activeSubcategories.has(subcatName);

  return titleMatch && difficultyMatch && priorityMatch && hintMatch && tagMatch && mcqTypeMatch && reviewMatch && subcatMatch;
  };

  // helper: ensure a bulk action bar exists (only in review view)
  if (state.currentView === 'review') {
    let bulkBar = document.getElementById('review-bulk-bar');
    if (!bulkBar) {
      bulkBar = document.createElement('div');
      bulkBar.id = 'review-bulk-bar';
      bulkBar.className = 'mb-4 p-3 rounded-md border border-slate-200 bg-slate-50 flex items-center gap-4 text-sm sticky top-0 z-10';
      bulkBar.innerHTML = `
        <span class="font-medium">Bulk Review Actions:</span>
        <button id="review-select-all" class="py-1 px-3 rounded-md bg-teal-500 text-white hover:bg-teal-600 transition">Select All</button>
        <button id="review-deselect-all" class="py-1 px-3 rounded-md bg-slate-300 text-slate-800 hover:bg-slate-400 transition">Clear Selection</button>
        <button id="review-remove-selected" class="py-1 px-3 rounded-md bg-red-500 text-white hover:bg-red-600 transition disabled:opacity-40 disabled:cursor-not-allowed" disabled>Remove Selected</button>
        <span id="review-selection-count" class="ml-auto text-slate-600"></span>`;
      DOM.problemSections.parentElement?.insertBefore(bulkBar, DOM.problemSections);
      // attach one-time events
      bulkBar.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        if (btn.id === 'review-select-all') {
          state.reviewSelection = new Set(Array.from(state.reviewLaterProblems));
          render();
        } else if (btn.id === 'review-deselect-all') {
          state.reviewSelection.clear();
          render();
        } else if (btn.id === 'review-remove-selected') {
          if (state.reviewSelection.size === 0) return;
          state.reviewSelection.forEach(id => state.reviewLaterProblems.delete(id));
          state.reviewSelection.clear();
          // persist via savePrefs in UI helpers path
          try { localStorage.setItem('dsaGuideReviewLater', JSON.stringify(Array.from(state.reviewLaterProblems))); } catch {}
          render();
        }
      });
    }
    // update status each render
    const countEl = document.getElementById('review-selection-count');
    if (countEl) countEl.textContent = `${state.reviewSelection.size} selected`;
    const removeBtn = document.getElementById('review-remove-selected');
    if (removeBtn) removeBtn.disabled = state.reviewSelection.size === 0;
    const deselectBtn = document.getElementById('review-deselect-all');
    if (deselectBtn) deselectBtn.disabled = state.reviewSelection.size === 0;
  } else {
    // if leaving review view, clear selection and remove bar
    state.reviewSelection.clear();
    const existingBar = document.getElementById('review-bulk-bar');
    if (existingBar) existingBar.remove();
  }

  dsaData.forEach((section) => {
    if (section.section && section.section !== state.currentSection) return;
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
        topLevelProblems.forEach((problem) => {
          const card = createProblemCard(problem);
          if (state.currentView === 'review') adaptCardCheckboxForReview(card);
          problemGrid.appendChild(card);
        });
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
          problemsToRender.forEach((problem) => {
            const card = createProblemCard(problem);
            if (state.currentView === 'review') adaptCardCheckboxForReview(card);
            subcatProblemGrid.appendChild(card);
          });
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

// modify existing card checkbox behavior when in review view: act as selection toggle
function adaptCardCheckboxForReview(card) {
  const checkbox = card.querySelector('.progress-checkbox');
  if (!checkbox) return;
  const pid = card.dataset.problemId;
  // repurpose: checked means selected for bulk removal
  checkbox.checked = state.reviewSelection.has(pid);
  checkbox.classList.add('review-select-box');
  checkbox.title = 'Select for bulk removal from review list';
  // remove completion visual styling interaction
  card.classList.remove('completed');
  checkbox.addEventListener('click', (e) => {
    e.stopPropagation();
    // toggle selection
    if (state.reviewSelection.has(pid)) state.reviewSelection.delete(pid); else state.reviewSelection.add(pid);
    // update bar counts without full re-render to avoid losing scroll; but fallback re-render to update buttons
    const countEl = document.getElementById('review-selection-count');
    if (countEl) countEl.textContent = `${state.reviewSelection.size} selected`;
    const removeBtn = document.getElementById('review-remove-selected');
    if (removeBtn) removeBtn.disabled = state.reviewSelection.size === 0;
    const deselectBtn = document.getElementById('review-deselect-all');
    if (deselectBtn) deselectBtn.disabled = state.reviewSelection.size === 0;
  }, { once: true }); // attach once so original completion handler in events.js doesn't run
}
