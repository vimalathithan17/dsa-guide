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
