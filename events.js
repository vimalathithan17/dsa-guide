// events.js - event binding and interaction handlers
import { state, savePreferences } from "./state.js";
import * as UI from "./ui.js";
import { navigate } from "./router.js";

/* global Prism */

export function attachSidebarEventListeners(container) {
   if (!container) return;
   // protect against double-attachment
   if (container.__sidebarAttached) return;
   container.__sidebarAttached = true;

   // Use event delegation so innerHTML replacements keep handlers working
   container.addEventListener('click', (e) => {
     const link = e.target.closest('.nav-link');
     if (link && container.contains(link)) {
       e.preventDefault();
       const view = link.dataset.view;
       const category = link.dataset.category;
       state.activeCategories.clear();
       if (category) {
         state.activeCategories.add(category);
         navigate('problems', { category });
       } else {
         navigate(view);
       }
       return;
     }

     const header = e.target.closest('.supercategory-btn');
     if (header && container.contains(header)) {
       if (e.target.closest('.accordion-content')) return;

       const content = header.nextElementSibling;
       const icon = header.querySelector('i');
       const isOpening = !content.style.maxHeight;

       container.querySelectorAll('.accordion-content').forEach((c) => {
         if (c !== content) {
           c.style.maxHeight = null;
           c.previousElementSibling.querySelector('i').classList.remove('rotate-180');
         }
       });

       if (isOpening) {
         content.style.maxHeight = content.scrollHeight + 'px';
         icon.classList.add('rotate-180');
       } else {
         content.style.maxHeight = null;
         icon.classList.remove('rotate-180');
       }
     }
   });
}

export function initializeEventListeners() {
   const filterPanelElem = document.getElementById("filter-panel");
   if (!filterPanelElem) return;

   filterPanelElem.addEventListener("click", (e) => {
     const btn = e.target.closest("button");
     if (!btn) return;
     const group = btn.dataset.group;
     const filter = btn.dataset.filter;

     let filterSet;
     switch (group) {
       case "supercategory":
         filterSet = state.activeSupercategories;
         break;
       case "category":
         filterSet = state.activeCategories;
         break;
       case "subcategory":
         filterSet = state.activeSubcategories;
         break;
       case "difficulty":
         filterSet = state.activeDifficulty;
         break;
       case "priority":
         filterSet = state.activePriority;
         break;
       case "tags":
         filterSet = state.activeTags;
         break;
       default:
         return;
     }

     if (filterSet.has(filter)) filterSet.delete(filter);
     else filterSet.add(filter);

     if (group === "supercategory") {
       state.activeCategories.clear();
       state.activeSubcategories.clear();
     }
     if (group === "category") state.activeSubcategories.clear();

     UI.populateFilterButtons();
     UI.renderActiveFilters();
     UI.render();
     savePreferences();
   });

   const homeBtn = document.getElementById("home-btn");
   if (homeBtn) homeBtn.addEventListener("click", () => navigate("dashboard"));
   const allProblemsBtn = document.getElementById("all-problems-btn");
   if (allProblemsBtn) allProblemsBtn.addEventListener("click", () => { state.activeCategories.clear(); state.activeSupercategories.clear(); navigate("all-problems"); });
   const viewReviewBtn = document.getElementById("view-review-list-btn");
   if (viewReviewBtn) viewReviewBtn.addEventListener("click", () => { state.activeCategories.clear(); state.activeSupercategories.clear(); navigate("review"); });

   const filterBtn = document.getElementById("filter-btn");
   if (filterBtn) filterBtn.addEventListener("click", () => { document.getElementById("filter-panel").classList.add("open"); document.getElementById("overlay").classList.add("visible"); });
   const closeFilter = document.getElementById("close-filter-panel");
   if (closeFilter) closeFilter.addEventListener("click", () => { document.getElementById("filter-panel").classList.remove("open"); document.getElementById("overlay").classList.remove("visible"); });

   const menuBtn = document.getElementById("menu-btn");
   if (menuBtn) menuBtn.addEventListener("click", () => { document.getElementById("mobile-menu-panel").classList.add("open"); document.getElementById("overlay").classList.add("visible"); });
   const closeMenu = document.getElementById("close-menu-panel");
   if (closeMenu) closeMenu.addEventListener("click", () => { document.getElementById("mobile-menu-panel").classList.remove("open"); document.getElementById("overlay").classList.remove("visible"); });
   const overlay = document.getElementById("overlay");
   if (overlay) overlay.addEventListener("click", () => { document.getElementById("filter-panel").classList.remove("open"); document.getElementById("mobile-menu-panel").classList.remove("open"); document.getElementById("overlay").classList.remove("visible"); });

   const topicHintFilter = document.getElementById("topic-hint-filter");
   if (topicHintFilter) topicHintFilter.addEventListener("change", (e) => { state.activeTopicHint = e.target.value; UI.renderActiveFilters(); UI.render(); savePreferences(); });

   if (UI.DOM.activeFiltersDisplay) UI.DOM.activeFiltersDisplay.addEventListener("click", (e) => {
     const removeBtn = e.target.closest(".remove-filter-btn");
     if (!removeBtn) return;
     const tag = removeBtn.closest("[data-group]");
     const group = tag.dataset.group;
     const filter = tag.dataset.filter;

     if (group === "supercategory") state.activeSupercategories.delete(filter);
     if (group === "category") state.activeCategories.delete(filter);
     if (group === "subcategory") state.activeSubcategories.delete(filter);
     if (group === "difficulty") state.activeDifficulty.delete(filter);
     if (group === "priority") state.activePriority.delete(filter);
     if (group === "topic") state.activeTopicHint = "All";
     if (group === "tags") state.activeTags.delete(filter);

     UI.populateFilterButtons();
     UI.renderActiveFilters();
     UI.render();
     savePreferences();
   });

   if (UI.DOM.searchInput) UI.DOM.searchInput.addEventListener("input", UI.render);
   if (UI.DOM.sortSelect) UI.DOM.sortSelect.addEventListener("change", (e) => { state.currentSort = e.target.value; savePreferences(); UI.render(); });

   function handleShowCompletedToggle(e) { state.showCompleted = e.target.checked; UI.syncToggles(); savePreferences(); UI.render(); }
   if (UI.DOM.showCompletedToggle) UI.DOM.showCompletedToggle.addEventListener("change", handleShowCompletedToggle);
   if (UI.DOM.showCompletedToggleMobile) UI.DOM.showCompletedToggleMobile.addEventListener("change", handleShowCompletedToggle);

   function handleDarkModeToggle(e) { UI.setDarkMode(e.target.checked); UI.syncToggles(); savePreferences(); }
   if (UI.DOM.darkModeToggle) UI.DOM.darkModeToggle.addEventListener("change", handleDarkModeToggle);
   if (UI.DOM.darkModeToggleMobile) UI.DOM.darkModeToggleMobile.addEventListener("change", handleDarkModeToggle);

   const randomBtn = document.getElementById("random-problem-btn");
   if (randomBtn) randomBtn.addEventListener("click", () => {
     const allVisibleProblemElements = document.querySelectorAll(".card");
     if (allVisibleProblemElements.length > 0) {
       const randomIndex = Math.floor(Math.random() * allVisibleProblemElements.length);
       const randomProblemCard = allVisibleProblemElements[randomIndex];
       randomProblemCard.scrollIntoView({ behavior: "smooth", block: "center" });
       randomProblemCard.classList.add("highlight");
       setTimeout(() => randomProblemCard.classList.remove("highlight"), 2000);
     } else UI.showToast("No problems match the current filters.");
   });

   if (UI.DOM.problemSections) UI.DOM.problemSections.addEventListener("click", (e) => {
     const cardToggler = e.target.closest(".card-toggler");
     const tabButton = e.target.closest(".tab-btn");
     const langTabButton = e.target.closest(".lang-tab-btn");
     const checkbox = e.target.closest(".progress-checkbox");
     const hintToggler = e.target.closest(".hint-toggler");
     const reviewBtn = e.target.closest(".review-later-btn");

     if (reviewBtn) {
       const problemId = reviewBtn.closest(".card").dataset.problemId;
       if (state.reviewLaterProblems.has(problemId)) {
         state.reviewLaterProblems.delete(problemId);
         reviewBtn.classList.remove("fas", "text-teal-500");
         reviewBtn.classList.add("far", "text-slate-500");
       } else {
         state.reviewLaterProblems.add(problemId);
         reviewBtn.classList.add("fas", "text-teal-500");
         reviewBtn.classList.remove("far", "text-slate-500");
       }
       savePreferences();
       UI.updateProgressBars();
       if (state.currentView === "review") UI.render();
     }

     if (checkbox) {
       const problemId = checkbox.dataset.problemId;
       const card = checkbox.closest(".card");
       if (checkbox.checked) {
         state.completedProblems.add(problemId);
         card.classList.add("completed");
       } else {
         state.completedProblems.delete(problemId);
         card.classList.remove("completed");
       }
       savePreferences();
       if (!state.showCompleted) UI.render(); else { UI.updateProgressBars(); UI.renderSidebar(); }
     }

     if (cardToggler) {
       const card = cardToggler.closest(".card");
       card.classList.toggle("open");
       card.querySelector("svg.transition-transform").classList.toggle("rotate-180");
     }

     if (tabButton) {
       const cardContent = tabButton.closest(".card-content");
       const targetTabName = tabButton.dataset.tab;
       cardContent.querySelectorAll(".tab-btn").forEach((btn) => { btn.classList.remove("active"); btn.classList.add("text-slate-500", "hover:text-slate-700"); });
       tabButton.classList.add("active");
       tabButton.classList.remove("text-slate-500", "hover:text-slate-700");

       cardContent.querySelectorAll(".tab-content").forEach((content) => content.classList.toggle("hidden", content.dataset.tabContent !== targetTabName));

       if (targetTabName.startsWith("solution-")) {
         const firstLangButton = cardContent.querySelector(`[data-tab-content="${targetTabName}"] .lang-tab-btn`);
         if (firstLangButton) firstLangButton.click();
       }
     }

     if (langTabButton) {
       const solutionContent = langTabButton.closest(".tab-content");
       const language = langTabButton.dataset.lang;
       solutionContent.querySelectorAll(".lang-tab-btn").forEach((btn) => btn.classList.remove("active-lang"));
       langTabButton.classList.add("active-lang");
       solutionContent.querySelectorAll(".code-blocks-container .code-block").forEach((block) => block.classList.toggle("hidden", block.dataset.lang !== language));
       Prism.highlightAll();
     }

     if (hintToggler) {
       const hintContent = hintToggler.nextElementSibling;
       const svg = hintToggler.querySelector("svg");
       const isOpen = hintContent.style.maxHeight !== "0px";
       hintContent.style.maxHeight = isOpen ? "0px" : `${hintContent.scrollHeight}px`;
       svg.classList.toggle("rotate-180", !isOpen);
     }
   });

   const clearBtn = document.getElementById("clear-filters-btn");
   if (clearBtn) clearBtn.addEventListener("click", () => {
     const isCategoryView = state.currentView === "problems" && state.activeCategories.size > 0;
     const isSuperCategoryView = state.currentView === "supercategory" && state.activeSupercategories.size > 0;

     if (!isSuperCategoryView) state.activeSupercategories.clear();
     if (!isCategoryView) state.activeCategories.clear();

     state.activeSubcategories.clear();
     state.activeDifficulty.clear();
     state.activePriority.clear();
     state.activeTags.clear();
     state.activeTopicHint = "All";
     UI.DOM.searchInput.value = "";
     UI.populateFilterButtons();
     UI.renderActiveFilters();
     UI.render();
     savePreferences();
   });
}
