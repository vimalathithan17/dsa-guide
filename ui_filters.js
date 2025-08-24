// ui_filters.js - filter button population and related logic
import { state } from "./state.js";
import { createFilterButton } from "./ui_helpers.js";

export function populateFilterButtons() {
  // Implementation uses window.__DSA_DATA__ to avoid circular imports
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;
  const supercategoryFiltersContainer = document.getElementById("supercategory-filters-container");
  const supercategoryFilters = document.getElementById("supercategory-filters");
  if (supercategoryFilters) supercategoryFilters.innerHTML = "";
  const supercategories = Array.from(new Set(dsaData.filter(c => c.section === state.currentSection).map((cat) => cat.supercategory)));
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
  const sectionFiltered = dsaData.filter(c => c.section === state.currentSection);
  if (state.activeSupercategories.size > 0) {
    categoriesToShow = sectionFiltered.filter((c) => state.activeSupercategories.has(c.supercategory)).map((c) => c.category);
  } else {
    categoriesToShow = sectionFiltered.map((c) => c.category);
  }

  categoriesToShow.forEach((cat) => {
    const isActive = state.activeCategories.has(cat);
    const btn = createFilterButton(cat, "category", isActive);
    categoryFilters.appendChild(btn);
  });

  const subcategoryFiltersContainer = document.getElementById("subcategory-filters-container");
  const subcategoryFilters = document.getElementById("subcategory-filters");
  const uniqueSubcategories = new Set();
  sectionFiltered.forEach((section) => {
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
  const priorityWrapper = document.getElementById('priority-filters');
  const tagsFiltersContainer = document.querySelector("#tags-filters div");
  const mcqTypeFiltersContainer = document.querySelector('#mcqtype-filters div');
  const topicHintFilter = document.getElementById("topic-hint-filter");

  // Difficulty
  difficultyFiltersContainer.innerHTML = "";
  ["Easy", "Medium", "Hard"].forEach((text) => {
    const isActive = state.activeDifficulty.has(text);
    const button = createFilterButton(text, "difficulty", isActive);
    difficultyFiltersContainer.appendChild(button);
  });

  // Priority (suppress in mcq section)
  if (state.currentSection === 'mcq') {
    if (priorityWrapper) priorityWrapper.style.display = 'none';
    state.activePriority.clear();
    priorityFiltersContainer.innerHTML = '';
  } else {
    if (priorityWrapper) priorityWrapper.style.display = 'block';
    priorityFiltersContainer.innerHTML = "";
    ["Core Concept", "Common Pattern", "Advanced Topic"].forEach((text) => {
      const isActive = state.activePriority.has(text);
      const button = createFilterButton(text, "priority", isActive);
      priorityFiltersContainer.appendChild(button);
    });
  }

  // MCQ Type (only show if current section is mcq and we have such problems)
  if (mcqTypeFiltersContainer) {
    mcqTypeFiltersContainer.innerHTML = "";
    if (state.currentSection === 'mcq') {
      const typesPresent = new Set();
      sectionFiltered.forEach(sec => {
        const collect = (p) => { if (p.mcqMeta && p.mcqMeta.type) typesPresent.add(p.mcqMeta.type); };
        (sec.problems||[]).forEach(collect);
        (sec.subcategories||[]).forEach(sub => sub.problems.forEach(collect));
      });
      Array.from(typesPresent).sort().forEach(t => {
        const isActive = state.activeMcqTypes && state.activeMcqTypes.has && state.activeMcqTypes.has(t);
        const btn = createFilterButton(t, 'mcqtype', isActive);
        mcqTypeFiltersContainer.appendChild(btn);
      });
    }
  }

  // Determine relevantProblems for tags/topic hints
  let relevantProblems = [];
  sectionFiltered.forEach((section) => {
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
    if (Array.isArray(problem.topicHints)) {
      problem.topicHints.forEach((h) => currentTopicHints.add(h.trim()));
    } else if (typeof problem.topicHints === 'string' && problem.topicHints.trim().length > 0) {
      problem.topicHints.split(" / ").forEach((h) => currentTopicHints.add(h.trim()));
    }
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
