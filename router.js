// router.js - navigation and history management
import { state, savePreferences } from "./state.js";

let _switchView = null;

function buildQuery(view, ctx = {}) {
  const params = new URLSearchParams();
  params.set("view", view);
  if (ctx.category) params.set("category", ctx.category);
  if (ctx.supercategory) params.set("supercategory", ctx.supercategory);
  if (ctx.section) params.set("section", ctx.section);
  if (ctx.problemId) params.set("problem", ctx.problemId);
  // keep it small - do not serialize large sets here
  const qs = params.toString();
  // return pathname + query if there are params, otherwise just pathname (avoids a lone '?')
  return qs ? `${location.pathname}?${qs}` : location.pathname;
}

export function navigate(view, context = {}) {
  try {
    // block navigation while test running unless navigating within test views
    if (state.test && state.test.status === 'running' && !/^test-/.test(view)) {
      const abortModal = document.getElementById('test-abort-modal');
      if (abortModal) abortModal.classList.remove('hidden');
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = 'Finish or abort the test before navigating.';
        toast.classList.remove('hidden','opacity-0');
        setTimeout(()=>toast.classList.add('opacity-0'), 2200);
        setTimeout(()=>toast.classList.add('hidden'), 2600);
      }
      return; // cancel navigation
    }
  } catch (e) { /* ignore */ }
  if (!_switchView) {
    console.warn("navigate called before router initialized");
    return;
  }
  const snapshot = {
    view,
    context,
    activeCategories: Array.from(state.activeCategories),
    activeDifficulty: Array.from(state.activeDifficulty),
    activeTags: Array.from(state.activeTags),
    currentSort: state.currentSort,
    showCompleted: state.showCompleted,
    // persist current section so history restores it
    currentSection: state.currentSection,
    openProblemId: state.openProblemId || null,
    scrollY: window.scrollY || 0,
  };
  const url = buildQuery(view, context);
  try {
    history.pushState(snapshot, "", url);
  } catch (e) {
    // some environments may throw on pushState with file:// - ignore
    console.warn("history.pushState failed", e);
    history.replaceState(snapshot, "", url);
  }
  _switchView(view, context);
  savePreferences();
}

export function replaceSnapshot(partial = {}) {
  const current = history.state || {};
  const merged = Object.assign({}, current, partial);
  try {
    history.replaceState(merged, "", location.href);
  } catch (e) {
    console.warn("history.replaceState failed", e);
  }
}

export function initRouter(switchView) {
  _switchView = switchView;

  window.addEventListener("popstate", (ev) => {
    const s = ev.state;
    if (s && s.view) {
      // restore simple sets and values
      state.activeCategories = new Set(s.activeCategories || []);
      state.activeDifficulty = new Set(s.activeDifficulty || []);
      state.activeTags = new Set(s.activeTags || []);
      state.currentSort = s.currentSort || state.currentSort;
      state.showCompleted = typeof s.showCompleted === "boolean" ? s.showCompleted : state.showCompleted;
      // restore section if present
      if (s.currentSection) state.currentSection = s.currentSection;

      // ensure context carries section for switchView
      const contextWithSection = Object.assign({}, s.context || {});
      if (!contextWithSection.section && s.currentSection) contextWithSection.section = s.currentSection;

      _switchView(s.view, contextWithSection || {});

      setTimeout(() => {
        if (s.openProblemId) {
          // consumer may open a problem card after render; UI should provide helper if desired
          // window.__OPEN_PROBLEM_ID__ = s.openProblemId;
        }
        window.scrollTo(0, s.scrollY || 0);
      }, 0);
    } else {
      // No state in history: try parse URL params and navigate/replaceState
      const params = new URLSearchParams(location.search);
      // Prefer explicit query param. If none, default to dashboard (or problems if a problem id is present).
      const view = params.get("view") || (params.get("problem") ? "problems" : "dashboard");
      const ctx = { category: params.get("category"), supercategory: params.get("supercategory"), problemId: params.get("problem"), section: params.get("section") };
      const initial = {
        view,
        context: ctx,
        activeCategories: Array.from(state.activeCategories),
        activeDifficulty: Array.from(state.activeDifficulty),
        activeTags: Array.from(state.activeTags),
        currentSort: state.currentSort,
        showCompleted: state.showCompleted,
        scrollY: 0,
      };
      try {
        history.replaceState(initial, "", location.href);
      } catch (e) {
        console.warn("history.replaceState failed during init", e);
      }
      _switchView(view, ctx);
    }
  });

  // initialize history state if none
  if (!history.state) {
    const initial = {
      view: state.currentView || "dashboard",
      context: {},
      activeCategories: Array.from(state.activeCategories),
      activeDifficulty: Array.from(state.activeDifficulty),
      activeTags: Array.from(state.activeTags),
      currentSort: state.currentSort,
      showCompleted: state.showCompleted,
      currentSection: state.currentSection,
      scrollY: 0,
    };
    try {
      history.replaceState(initial, "", location.href);
    } catch (e) {
      console.warn("history.replaceState failed during initial replace", e);
    }
  }
}

// Test views are integrated in switchView inside script.js to avoid circular imports.
