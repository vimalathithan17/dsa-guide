// state.js - central shared state and helpers
export const state = {
  currentView: "dashboard",
  currentSection: "dsa",
  activeSupercategories: new Set(),
  activeCategories: new Set(),
  activeSubcategories: new Set(),
  activeDifficulty: new Set(),
  activePriority: new Set(),
  activeTags: new Set(),
  activeTopicHint: "All",
  currentSort: "default",
  showCompleted: true,
  isDarkMode: false,
  completedProblems: new Set(),
  reviewLaterProblems: new Set(),
};

export function getProblemId(problem) {
  return `${problem.title}`.toLowerCase().replace(/[^a-z0-9]/g, "-");
}

export function savePrefsToLocalStorage() {
  try {
    localStorage.setItem("dsaGuideProgress", JSON.stringify(Array.from(state.completedProblems)));
    localStorage.setItem("dsaGuideReviewLater", JSON.stringify(Array.from(state.reviewLaterProblems)));
    localStorage.setItem("dsaGuideShowCompleted", state.showCompleted);
    localStorage.setItem("dsaGuideDarkMode", state.isDarkMode);
    localStorage.setItem("dsaGuideSort", state.currentSort);
    const navState = {
      currentView: state.currentView,
      currentSection: state.currentSection,
      activeCategories: Array.from(state.activeCategories),
      activeSupercategories: Array.from(state.activeSupercategories),
      activeSubcategories: Array.from(state.activeSubcategories),
      activeTopicHint: state.activeTopicHint,
    };
    localStorage.setItem("dsaGuideNav", JSON.stringify(navState));
  } catch (e) {
    console.warn("Failed to save preferences:", e);
  }
}

export function loadPrefsFromLocalStorage() {
  try {
    const savedProgress = localStorage.getItem("dsaGuideProgress");
    if (savedProgress) state.completedProblems = new Set(JSON.parse(savedProgress));
    const savedReviewLater = localStorage.getItem("dsaGuideReviewLater");
    if (savedReviewLater) state.reviewLaterProblems = new Set(JSON.parse(savedReviewLater));

    const savedShowCompleted = localStorage.getItem("dsaGuideShowCompleted");
    state.showCompleted = savedShowCompleted !== "false";

    const savedDarkMode = localStorage.getItem("dsaGuideDarkMode");
    if (savedDarkMode !== null) state.isDarkMode = savedDarkMode === "true";
    else state.isDarkMode = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

    const savedSort = localStorage.getItem("dsaGuideSort");
    if (savedSort) state.currentSort = savedSort;

    const savedNav = localStorage.getItem("dsaGuideNav");
    if (savedNav) {
      const nav = JSON.parse(savedNav);
      if (nav.currentView) state.currentView = nav.currentView;
      if (nav.currentSection) state.currentSection = nav.currentSection;
      if (Array.isArray(nav.activeCategories)) state.activeCategories = new Set(nav.activeCategories);
      if (Array.isArray(nav.activeSupercategories)) state.activeSupercategories = new Set(nav.activeSupercategories);
      if (Array.isArray(nav.activeSubcategories)) state.activeSubcategories = new Set(nav.activeSubcategories);
      if (nav.activeTopicHint) state.activeTopicHint = nav.activeTopicHint;
    }
  } catch (e) {
    console.warn("Failed to load preferences:", e);
  }
}

export { savePrefsToLocalStorage as savePreferences, loadPrefsFromLocalStorage as loadPreferences };
