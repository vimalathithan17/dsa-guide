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
  activeMcqTypes: new Set(), // MCQ / MSQ filters when in mcq section
  activeTopicHint: "All",
  currentSort: "default",
  showCompleted: true,
  isDarkMode: false,
  completedProblems: new Set(),
  reviewLaterProblems: new Set(),
  // transient selection set used only in Review view for bulk operations
  reviewSelection: new Set(),
  // MCQ specific: confidence map (problemId -> 'Low' | 'Medium' | 'High')
  mcqConfidence: {},
  // persisted UI-state
  openSections: new Set(), // names of sections that are expanded
  // map of sectionName -> Set of open supercategories within that section
  openSupercategories: {},
  // per-section simple preferences (topicHint, sort, showCompleted)
  perSectionFilters: {},
  // quick test runtime state
  test: {
    status: 'idle', // idle | config | running | submitted
    config: null,   // { section, difficulties:Set, types:Set, perSubcatCounts: { key: number }, timerEnabled, timerSeconds }
    questions: [],  // array of problem objects selected
    answers: {},    // problemId -> { selected: [...], timeSpentSec }
    startedAt: null,
    elapsedSec: 0,
    countdownRemaining: null,
    results: null   // { correct, total, perSubcat:{}, perDifficulty:{}, incorrectIds:[] }
  }
};

export function getProblemId(problem) {
  return `${problem.title}`.toLowerCase().replace(/[^a-z0-9]/g, "-");
}

export function savePrefsToLocalStorage() {
  try {
    localStorage.setItem("dsaGuideProgress", JSON.stringify(Array.from(state.completedProblems)));
    localStorage.setItem("dsaGuideReviewLater", JSON.stringify(Array.from(state.reviewLaterProblems)));
  localStorage.setItem("dsaGuideMcqConfidence", JSON.stringify(state.mcqConfidence || {}));
    localStorage.setItem("dsaGuideShowCompleted", state.showCompleted);
    localStorage.setItem("dsaGuideDarkMode", state.isDarkMode);
    localStorage.setItem("dsaGuideSort", state.currentSort);

    // persist per-section filters for the current section as a convenience
    try {
      state.perSectionFilters = state.perSectionFilters || {};
      state.perSectionFilters[state.currentSection] = {
        topicHint: state.activeTopicHint,
        currentSort: state.currentSort,
        showCompleted: state.showCompleted,
      };
    } catch (e) {
      // ignore
    }

    const navState = {
      currentView: state.currentView,
      currentSection: state.currentSection,
      activeCategories: Array.from(state.activeCategories),
      activeSupercategories: Array.from(state.activeSupercategories),
      activeSubcategories: Array.from(state.activeSubcategories),
      activeTopicHint: state.activeTopicHint,
  activeMcqTypes: Array.from(state.activeMcqTypes),
      // include persisted open/collapse info
      openSections: Array.from(state.openSections || []),
      openSupercategories: Object.keys(state.openSupercategories || {}).reduce((acc, k) => {
        acc[k] = Array.from(state.openSupercategories[k] || []);
        return acc;
      }, {}),
      perSectionFilters: state.perSectionFilters || {},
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
    const savedMcqConf = localStorage.getItem("dsaGuideMcqConfidence");
    if (savedMcqConf) {
      try { state.mcqConfidence = JSON.parse(savedMcqConf) || {}; } catch { state.mcqConfidence = {}; }
    }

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
  if (Array.isArray(nav.activeMcqTypes)) state.activeMcqTypes = new Set(nav.activeMcqTypes);
      // restore openSections/openSupercategories
      if (Array.isArray(nav.openSections)) state.openSections = new Set(nav.openSections);
      if (nav.openSupercategories && typeof nav.openSupercategories === 'object') {
        state.openSupercategories = {};
        Object.keys(nav.openSupercategories).forEach((k) => {
          state.openSupercategories[k] = new Set(nav.openSupercategories[k]);
        });
      }
      if (nav.perSectionFilters && typeof nav.perSectionFilters === 'object') state.perSectionFilters = nav.perSectionFilters;

      // if per-section filters exist for the current section, apply them
      if (state.perSectionFilters && state.perSectionFilters[state.currentSection]) {
        const sf = state.perSectionFilters[state.currentSection];
        if (sf.topicHint) state.activeTopicHint = sf.topicHint;
        if (sf.currentSort) state.currentSort = sf.currentSort;
        if (typeof sf.showCompleted !== 'undefined') state.showCompleted = sf.showCompleted;
      }
    }
  } catch (e) {
    console.warn("Failed to load preferences:", e);
  }
}

export { savePrefsToLocalStorage as savePreferences, loadPrefsFromLocalStorage as loadPreferences };
