// script.js - entry point that wires modules together
import { arrayData } from "./data/arrayData.js";
import { bitData } from "./data/bitData.js";
import { branchData } from "./data/branchData.js";
import { computationalData } from "./data/computationalData.js";
import { digitData } from "./data/digitData.js";
import { divideData } from "./data/divideData.js";
import { dpData } from "./data/dpData.js";
import { graphData } from "./data/graphData.js";
import { greedyData } from "./data/greedyData.js";
import { heapData } from "./data/heapData.js";
import { hashData } from "./data/hashData.js";
import { intervalData } from "./data/intervalData.js";
import { linkedData } from "./data/linkedData.js";
import { matrixData } from "./data/matrixData.js";
import { numericalData } from "./data/numericalData.js";
import { patternData } from "./data/patternData.js";
import { recursionData } from "./data/recursionData.js";
import { sortingData } from "./data/sortingData.js";
import { stackQueueData } from "./data/stackQueueData.js";
import { stringData } from "./data/stringData.js";
import { treeData } from "./data/treeData.js";
import { ddlData } from "./data/ddlData.js";
import { dmlData } from "./data/dmlData.js";
import { plTriggerData } from "./data/plTriggerData.js";
import { plProcedureData } from "./data/plProcedureData.js";
import { plCursorData } from "./data/plCursorData.js";
import { nosqlDocData } from "./data/nosqlDocData.js";
import { nosqlKeyValData } from "./data/nosqlKeyValData.js";
import { nosqlGraphData } from "./data/nosqlGraphData.js";
import { rawMcqData } from "./data/mcqData.js";
import { mapMcqQuestion } from "./mapMcqQuestion.js";

import { processRawData } from "./data.js";
import { state, loadPreferences, savePreferences } from "./state.js";
import * as UI from "./ui.js";
import * as Events from "./events.js";
import { initRouter, replaceSnapshot, navigate } from "./router.js";
import { handleTestNavigation } from './test.js';

// Build processed dataset and attach globally for UI module to consume (avoids circular imports)
const rawData = [
  digitData,
  bitData,
  patternData,
  numericalData,
  computationalData,
  arrayData,
  matrixData,
  linkedData,
  stringData,
  stackQueueData,
  heapData,
  hashData,
  treeData,
  graphData,
  intervalData,
  greedyData,
  recursionData,
  divideData,
  sortingData,
  dpData,
  branchData,
  ddlData,
  dmlData,
  plTriggerData,
  plProcedureData,
  plCursorData,
  nosqlDocData,
  nosqlKeyValData,
  nosqlGraphData,
  // MCQ section appended (treated as independent section 'mcq') after transformation
  ...rawMcqData.map(section => ({
    ...section,
    subcategories: (section.subcategories || []).map(sc => ({
      ...sc,
      problems: sc.problems.map(mapMcqQuestion)
    })),
    problems: (section.problems || []).map(mapMcqQuestion)
  })),
];

const dsaData = processRawData(rawData);
window.__DSA_DATA__ = dsaData;

function renderBreadcrumb(viewName, context = {}) {
  const bc = UI.DOM.breadcrumb;
  if (!bc) return;

  // Hide on dashboard and test views
  if (viewName === "dashboard" || viewName === 'test-config' || viewName === 'test-run') {
    bc.classList.add("hidden");
    bc.innerHTML = "";
    return;
  }

  const segments = [];

  // Helper to push section if present
  const pushSectionIf = (ctx) => {
    if (ctx && ctx.section) {
      segments.push({ label: `Section: ${ctx.section}`, view: "all-problems", ctx: { section: ctx.section } });
    }
  };

  if (viewName === "all-problems") {
    bc.classList.remove("hidden");
    if (context && context.section) {
      segments.push({ label: `Section: ${context.section}`, view: "all-problems", ctx: { section: context.section } });
    } else {
      segments.push({ label: "All Sections", view: "all-problems", ctx: {} });
    }
  } else if (viewName === "problems" && context.category) {
    bc.classList.remove("hidden");
    pushSectionIf(context);
    segments.push({ label: context.category, view: "problems", ctx: { category: context.category, section: context.section } });
  } else if (viewName === "supercategory" && context.supercategory) {
    bc.classList.remove("hidden");
    pushSectionIf(context);
    segments.push({ label: context.supercategory, view: "supercategory", ctx: { supercategory: context.supercategory, section: context.section } });
  } else if (viewName === "review") {
    bc.classList.remove("hidden");
    pushSectionIf(context);
    segments.push({ label: "Review List", view: "review", ctx: { section: context.section } });
  } else {
    bc.classList.remove("hidden");
    segments.push({ label: "All Sections", view: "all-problems", ctx: {} });
  }

  // Render clickable segments; last segment is current and not clickable
  bc.innerHTML = segments
    .map((s, i) => {
      const isLast = i === segments.length - 1;
      if (!isLast) {
        return `<a href="#" class="breadcrumb-link" data-view="${s.view}" data-section="${s.ctx.section || ""}" data-category="${s.ctx.category || ""}" data-supercategory="${s.ctx.supercategory || ""}">${s.label}</a><span class="breadcrumb-sep">›</span>`;
      }
      return `<span class="breadcrumb-current">${s.label}</span>`;
    })
    .join("");

  // Delegated click handler for breadcrumb links
  bc.onclick = (ev) => {
    const a = ev.target.closest && ev.target.closest('.breadcrumb-link');
    if (!a) return;
    ev.preventDefault();
    const view = a.dataset.view;
    const ctx = {};
    if (a.dataset.section) ctx.section = a.dataset.section;
    if (a.dataset.category) ctx.category = a.dataset.category;
    if (a.dataset.supercategory) ctx.supercategory = a.dataset.supercategory;
    // Use router.navigate so history is maintained
    try {
      navigate(view, ctx);
    } catch (e) {
      // fallback: directly switch view
      switchView(view, ctx);
    }
  };
}

function switchView(viewName, context = {}) {
  state.currentView = viewName;
  // if navigation provided a section in context, apply it so routes are section-aware
  if (context && context.section) state.currentSection = context.section;
  state.activeSupercategories.clear();
  document
    .querySelectorAll(".nav-link, .supercategory-btn")
    .forEach((l) => l.classList.remove("active"));
  UI.DOM.categoryInfoHeader.classList.add("hidden");

  state.activeCategories.clear();
  state.activeSubcategories.clear();
  state.activeDifficulty.clear();
  state.activePriority.clear();
  state.activeTags.clear();
  state.activeTopicHint = "All";
  UI.DOM.searchInput.value = "";
  UI.DOM.subcategoryFiltersContainer.style.display = "none";
  UI.DOM.subcategoryFilters.innerHTML = "";
  UI.renderActiveFilters();

  UI.DOM.headerActions.classList.add("hidden");
  UI.DOM.filterPanel.classList.remove("open");

  if (viewName === 'test-config') {
    // if a test is already running, redirect to test-run
    if (state.test && state.test.status === 'running') {
      viewName = 'test-run';
    }
    UI.DOM.dashboardView.classList.add('hidden');
    UI.DOM.problemsView.classList.remove('hidden');
    // hide existing problem list & toolbar to prevent mixed content
    document.getElementById('problem-sections')?.classList.add('hidden');
    document.getElementById('problems-toolbar')?.classList.add('hidden');
    document.getElementById('test-config-view')?.classList.remove('hidden');
    document.getElementById('test-run-view')?.classList.add('hidden');
    UI.DOM.mainHeaderTitle.textContent = 'Configure Quick Test';
    UI.DOM.mainHeaderSubtitle.textContent = 'Select scope, counts, filters and optionally a timer.';
    try { handleTestNavigation('test-config'); } catch(e) { console.warn('test-config render failed', e); }
  } else if (viewName === 'test-run') {
    UI.DOM.dashboardView.classList.add('hidden');
    UI.DOM.problemsView.classList.remove('hidden');
    document.getElementById('problem-sections')?.classList.add('hidden');
    document.getElementById('problems-toolbar')?.classList.add('hidden');
    document.getElementById('test-config-view')?.classList.add('hidden');
    document.getElementById('test-run-view')?.classList.remove('hidden');
    UI.DOM.mainHeaderTitle.textContent = 'Quick Test';
    UI.DOM.mainHeaderSubtitle.textContent = 'Answer all questions, then submit to view analysis.';
    try { handleTestNavigation('test-run'); } catch(e) { console.warn('test-run render failed', e); }
    if (state.test.status === 'running') {
      const oldSummary = document.getElementById('test-inline-summary');
      if (oldSummary) oldSummary.remove();
    }
  } else if (viewName === "dashboard") {
    UI.DOM.problemsView.classList.add("hidden");
    UI.DOM.dashboardView.classList.remove("hidden");
    UI.DOM.mainHeaderTitle.textContent = "Dashboard";
    UI.DOM.mainHeaderSubtitle.textContent =
      "Welcome back! Here's your progress at a glance.";
    // breadcrumb hidden on dashboard
    // replaced by renderBreadcrumb
    document.getElementById("dashboard-btn")?.classList.add("active");
    UI.renderDashboard();
    savePreferences();
  } else if (viewName === "all-problems") {
    UI.DOM.dashboardView.classList.add("hidden");
    UI.DOM.problemsView.classList.remove("hidden");
  document.getElementById('problem-sections')?.classList.remove('hidden');
  document.getElementById('problems-toolbar')?.classList.remove('hidden');
    document.getElementById('test-config-view')?.classList.add('hidden');
    document.getElementById('test-run-view')?.classList.add('hidden');
    UI.DOM.mainHeaderTitle.textContent = "All Problems";
    UI.DOM.mainHeaderSubtitle.textContent =
      "Filter and sort through all the problems.";
    document
      .getElementById("all-problems-sidebar-btn")
      ?.classList.add("active");
    UI.DOM.headerActions.classList.remove("hidden");
    UI.populateFilterButtons();
    // Hide priority sort choices for mcq section
    if (UI.DOM.sortSelect) {
      Array.from(UI.DOM.sortSelect.options).forEach(opt => {
        if (/(priority-asc|priority-desc)/.test(opt.value)) {
          opt.style.display = (state.currentSection === 'mcq') ? 'none' : '';
        }
      });
      if (state.currentSection === 'mcq' && /priority-/.test(state.currentSort)) {
        state.currentSort = 'default';
        UI.DOM.sortSelect.value = 'default';
      }
    } else if (viewName === "all-problems" || viewName === "problems" || viewName === "supercategory" || viewName === "review") {
      // restore normal problems UI
      document.getElementById('problem-sections')?.classList.remove('hidden');
      document.getElementById('problems-toolbar')?.classList.remove('hidden');
    }
    UI.render();
    savePreferences();
  } else if (viewName === "all-problems") {
    UI.DOM.dashboardView.classList.add("hidden");
    UI.DOM.problemsView.classList.remove("hidden");
    document.getElementById('problem-sections')?.classList.remove('hidden');
    document.getElementById('problems-toolbar')?.classList.remove('hidden');
    document.getElementById('test-config-view')?.classList.add('hidden');
    document.getElementById('test-run-view')?.classList.add('hidden');
    UI.DOM.mainHeaderTitle.textContent = "All Problems";
    UI.DOM.mainHeaderSubtitle.textContent =
      "Filter and sort through all the problems.";
    document
      .getElementById("all-problems-sidebar-btn")
      ?.classList.add("active");
    UI.DOM.headerActions.classList.remove("hidden");
    UI.populateFilterButtons();
    if (UI.DOM.sortSelect) {
      Array.from(UI.DOM.sortSelect.options).forEach(opt => {
        if (/(priority-asc|priority-desc)/.test(opt.value)) {
          opt.style.display = (state.currentSection === 'mcq') ? 'none' : '';
        }
      });
      if (state.currentSection === 'mcq' && /priority-/.test(state.currentSort)) {
        state.currentSort = 'default';
        UI.DOM.sortSelect.value = 'default';
      }
    }
    UI.render();
    savePreferences();
  } else if (viewName === "problems" && context.category) {
    UI.DOM.dashboardView.classList.add("hidden");
    UI.DOM.problemsView.classList.remove("hidden");
  document.getElementById('problem-sections')?.classList.remove('hidden');
  document.getElementById('problems-toolbar')?.classList.remove('hidden');
    document.getElementById('test-config-view')?.classList.add('hidden');
    document.getElementById('test-run-view')?.classList.add('hidden');
    state.activeCategories.add(context.category);
    const categoryData = dsaData.find((c) => c.category === context.category);
    UI.DOM.mainHeaderTitle.textContent = context.category;
    UI.DOM.mainHeaderSubtitle.textContent = categoryData.description;
    UI.DOM.categoryInfoHeader.classList.remove("hidden");
    UI.DOM.categoryInfoTitle.textContent = categoryData.category;
    UI.DOM.categoryInfoDesc.textContent = categoryData.description;
    UI.DOM.categoryInfoTips.innerHTML = categoryData.tips
      .map((tip) => `<li>${tip}</li>`)
      .join("");
    document
      .querySelector(`.nav-link[data-category="${context.category}"]`)
      ?.classList.add("active");
    if (categoryData.subcategories && categoryData.subcategories.length > 0) {
      UI.DOM.subcategoryFiltersContainer.style.display = "block";
      UI.DOM.subcategoryFilters.innerHTML = "";
      categoryData.subcategories.forEach((subcat) =>
        UI.DOM.subcategoryFilters.appendChild(
          UI.createFilterButton(subcat.name, "subcategory", false)
        )
      );
    }
    UI.DOM.headerActions.classList.remove("hidden");
    UI.populateFilterButtons();
    if (UI.DOM.sortSelect) {
      Array.from(UI.DOM.sortSelect.options).forEach(opt => {
        if (/(priority-asc|priority-desc)/.test(opt.value)) {
          opt.style.display = (state.currentSection === 'mcq') ? 'none' : '';
        }
      });
      if (state.currentSection === 'mcq' && /priority-/.test(state.currentSort)) {
        state.currentSort = 'default';
        UI.DOM.sortSelect.value = 'default';
      }
    }
    UI.render();
    savePreferences();
  } else if (viewName === "supercategory") {
    UI.DOM.dashboardView.classList.add("hidden");
    UI.DOM.problemsView.classList.remove("hidden");
  document.getElementById('problem-sections')?.classList.remove('hidden');
  document.getElementById('problems-toolbar')?.classList.remove('hidden');
    document.getElementById('test-config-view')?.classList.add('hidden');
    document.getElementById('test-run-view')?.classList.add('hidden');
    state.activeSupercategories.add(context.supercategory);
    UI.DOM.mainHeaderTitle.textContent = context.supercategory;
    UI.DOM.mainHeaderSubtitle.textContent = `All categories in ${context.supercategory}.`;
    document
      .querySelector(
        `.supercategory-btn[data-supercategory="${context.supercategory}"]`
      )
      ?.classList.add("active");
    UI.DOM.categoryFiltersContainer.style.display = "block";
    UI.DOM.headerActions.classList.remove("hidden");
    UI.populateFilterButtons();
    if (UI.DOM.sortSelect) {
      Array.from(UI.DOM.sortSelect.options).forEach(opt => {
        if (/(priority-asc|priority-desc)/.test(opt.value)) opt.style.display = (state.currentSection === 'mcq') ? 'none' : '';
      });
      if (state.currentSection === 'mcq' && /priority-/.test(state.currentSort)) {
        state.currentSort = 'default';
        UI.DOM.sortSelect.value = 'default';
      }
    }
    UI.render();
    savePreferences();
  } else if (viewName === "review") {
    UI.DOM.dashboardView.classList.add("hidden");
    UI.DOM.problemsView.classList.remove("hidden");
  document.getElementById('problem-sections')?.classList.remove('hidden');
  document.getElementById('problems-toolbar')?.classList.remove('hidden');
    document.getElementById('test-config-view')?.classList.add('hidden');
    document.getElementById('test-run-view')?.classList.add('hidden');
    UI.DOM.mainHeaderTitle.textContent = "Problems to Review";
    UI.DOM.mainHeaderSubtitle.textContent =
      "All the problems you've bookmarked.";
    document.getElementById("review-list-btn-sidebar")?.classList.add("active");
    UI.DOM.headerActions.classList.remove("hidden");
    UI.populateFilterButtons();
    if (UI.DOM.sortSelect) {
      Array.from(UI.DOM.sortSelect.options).forEach(opt => {
        if (/(priority-asc|priority-desc)/.test(opt.value)) opt.style.display = (state.currentSection === 'mcq') ? 'none' : '';
      });
      if (state.currentSection === 'mcq' && /priority-/.test(state.currentSort)) {
        state.currentSort = 'default';
        UI.DOM.sortSelect.value = 'default';
      }
    }
    UI.render();
    savePreferences();
  }

  // render/update breadcrumb for the current view and context
  try {
    renderBreadcrumb(viewName, context);
  } catch (e) {
    // swallow breadcrumb errors so navigation still works
    console.warn('breadcrumb render failed', e);
  }
}

// INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  const refs = {
    navigation: document.getElementById("navigation"),
    mobileNavigation: document.getElementById("mobile-navigation"),
    problemSections: document.getElementById("problem-sections"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    showCompletedToggle: document.getElementById("show-completed-toggle"),
    showCompletedToggleMobile: document.getElementById(
      "show-completed-toggle-mobile"
    ),
    darkModeToggle: document.getElementById("dark-mode-toggle"),
    darkModeToggleMobile: document.getElementById("dark-mode-toggle-mobile"),
    randomProblemBtn: document.getElementById("random-problem-btn"),
    homeBtn: document.getElementById("home-btn"),
    headerActions: document.getElementById("header-actions"),
    filterBtn: document.getElementById("filter-btn"),
    filterPanel: document.getElementById("filter-panel"),
    closeFilterPanelBtn: document.getElementById("close-filter-panel"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    menuBtn: document.getElementById("menu-btn"),
    mobileMenuPanel: document.getElementById("mobile-menu-panel"),
    closeMenuPanelBtn: document.getElementById("close-menu-panel"),
    overlay: document.getElementById("overlay"),
    activeFiltersDisplay: document.getElementById("active-filters-display"),
    overallProgressBar: document.getElementById("overall-progress-bar"),
    overallProgressText: document.getElementById("overall-progress-text"),
    reviewLaterCount: document.getElementById("review-later-count"),
    viewReviewListBtn: document.getElementById("view-review-list-btn"),
    allProblemsBtn: document.getElementById("all-problems-btn"),
    categoryFiltersContainer: document.getElementById(
      "category-filters-container"
    ),
    categoryFilters: document.getElementById("category-filters"),
    subcategoryFiltersContainer: document.getElementById(
      "subcategory-filters-container"
    ),
    subcategoryFilters: document.getElementById("subcategory-filters"),
    difficultyFiltersContainer: document.querySelector(
      "#difficulty-filters div"
    ),
    priorityFiltersContainer: document.querySelector("#priority-filters div"),
    tagsFiltersContainer: document.querySelector("#tags-filters div"),
    topicHintFilter: document.getElementById("topic-hint-filter"),
    dashboardView: document.getElementById("dashboard-view"),
    problemsView: document.getElementById("problems-view"),
    emptyState: document.getElementById("empty-state"),
    dashboardCategories: document.getElementById("dashboard-categories"),
    breadcrumb: document.getElementById("breadcrumb"),
    mainHeaderTitle: document.getElementById("main-header-title"),
    mainHeaderSubtitle: document.getElementById("main-header-subtitle"),
    toast: document.getElementById("toast"),
    categoryInfoHeader: document.getElementById("category-info-header"),
    categoryInfoTitle: document.getElementById("category-info-title"),
    categoryInfoDesc: document.getElementById("category-info-desc"),
    categoryInfoTips: document.getElementById("category-info-tips"),
  };

  UI.initDOMRefs(refs);

  loadPreferences();
  // Apply persisted toggles (dark mode, show completed, sort) immediately before rendering
  UI.syncToggles();
  UI.populateFilterButtons();
  UI.renderActiveFilters();
  UI.renderSidebar();
  UI.renderDashboard();
  UI.updateProgressBars();
  switchView(state.currentView);
  // initialize router after switchView is defined
  initRouter(switchView);
  // ensure initial history entry contains a snapshot for the current view
  replaceSnapshot({
    view: state.currentView,
    context: {},
    activeCategories: Array.from(state.activeCategories),
    activeDifficulty: Array.from(state.activeDifficulty),
    activeTags: Array.from(state.activeTags),
    currentSort: state.currentSort,
    showCompleted: state.showCompleted,
    // include section so back/forward and deep links restore section context
    currentSection: state.currentSection,
    scrollY: window.scrollY || 0,
  });
  Events.attachSidebarEventListeners(
    document.getElementById("navigation"),
    switchView
  );
  Events.attachSidebarEventListeners(
    document.getElementById("mobile-navigation"),
    switchView
  );
  Events.initializeEventListeners(switchView);

  const testEntryBtn = document.getElementById('open-test-entry');
  if (testEntryBtn) {
    testEntryBtn.addEventListener('click', () => navigate('test-config', {}));
  }
});
