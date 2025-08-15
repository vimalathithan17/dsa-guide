// ui.js - compatibility façade re-exports for UI modules
// This file exposes the public UI API so existing imports like `import * as UI from "./ui.js"` continue to work.
// The heavy lifting is now split across smaller modules (ui_dom, ui_helpers, ui_cards, ui_sidebar, ui_dashboard, ui_render, ui_filters).

// Re-export implementations directly from modules (no local imports required)
export { DOM, initDOMRefs, showToast } from "./ui_dom.js";
export { setDarkMode, syncToggles, updateProgressBars, createFilterButton, createActiveFilterTag, renderActiveFilters, sortProblems } from "./ui_helpers.js";
export { createProblemCard } from "./ui_cards.js";
export { generateSidebarHTML, renderSidebar } from "./ui_sidebar.js";
export { renderDashboard } from "./ui_dashboard.js";
export { render } from "./ui_render.js";
export { populateFilterButtons } from "./ui_filters.js";
