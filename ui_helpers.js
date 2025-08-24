// ui_helpers.js - small UI helpers and utilities
import { state, getProblemId } from "./state.js";
import { DOM } from "./ui_dom.js";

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
  if (state.activeMcqTypes && state.activeMcqTypes.size > 0) {
    state.activeMcqTypes.forEach((t) => DOM.activeFiltersDisplay.appendChild(createActiveFilterTag('mcqtype', t)));
  }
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
