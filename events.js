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
     // helper to ensure parent section accordion resizes to fit child expansions
     function syncAncestorHeights(el) {
       if (!el) return;
       const sectionParent = el.closest('.section-accordion-content');
       if (!sectionParent) return;
       // schedule after paint so scrollHeight reflects expanded/collapsed children
       requestAnimationFrame(() => {
         requestAnimationFrame(() => {
           // if section is open, allow it to size naturally so nested accordions don't get clipped
           if (sectionParent.classList.contains('open')) {
             sectionParent.style.maxHeight = 'none';
             sectionParent.style.overflow = '';
           } else {
             sectionParent.style.maxHeight = null;
             sectionParent.style.overflow = 'hidden';
           }
         });
       });
     }

     // helpers to open/close accordion content with smooth transition
     function openAccordion(content, icon) {
       if (!content) return;
       const trigger = content.previousElementSibling;
       content.classList.add('open');
       // ensure overflow hidden during the transition, start from 0 to ensure transition
       content.style.overflow = 'hidden';
       content.style.maxHeight = '0px';
       requestAnimationFrame(() => {
         content.style.maxHeight = content.scrollHeight + 'px';
         if (icon) icon.classList.add('rotate-180');
         if (trigger) trigger.setAttribute('aria-expanded', 'true');
         syncAncestorHeights(content);
       });
       // clean up after transition
       function onEnd() {
         // after expanding, allow the content to size naturally and allow sidebar to scroll
         if (content.classList.contains('open')) {
           content.style.maxHeight = 'none';
           content.style.overflow = '';
         }
         content.removeEventListener('transitionend', onEnd);
       }
       content.addEventListener('transitionend', onEnd);
     }

     function closeAccordion(content, icon) {
       if (!content) return;
       const trigger = content.previousElementSibling;
       // clear previous timer if any
       if (content._closeTimer) {
         clearTimeout(content._closeTimer);
         content._closeTimer = null;
       }
       // if previously set to 'none', set to measured height first so we can animate to 0
       // ensure overflow hidden during collapse so it animates correctly
       content.style.overflow = 'hidden';
       if (content.style.maxHeight === 'none' || content.style.maxHeight === '') {
         content.style.maxHeight = content.scrollHeight + 'px';
       }
       requestAnimationFrame(() => {
         content.style.maxHeight = '0px';
         if (icon) icon.classList.remove('rotate-180');
         if (trigger) trigger.setAttribute('aria-expanded', 'false');
       });
       // fallback: after transition duration, remove open class and clear maxHeight
       content._closeTimer = setTimeout(() => {
         content.classList.remove('open');
         content.style.maxHeight = null;
         // keep overflow hidden when collapsed
         content.style.overflow = 'hidden';
         content._closeTimer = null;
         // ensure trigger reflects closed state
         if (trigger) trigger.setAttribute('aria-expanded', 'false');
         if (icon) icon.classList.remove('rotate-180');
         syncAncestorHeights(content);
       }, 220); // match CSS transition 200ms + small buffer
     }

     const link = e.target.closest('.nav-link');
     if (link && container.contains(link)) {
       e.preventDefault();
       const view = link.dataset.view;
       const category = link.dataset.category;
       const section = link.dataset.section;
       if (section) state.currentSection = section;
       state.activeCategories.clear();
       if (category) {
         state.activeCategories.add(category);
         navigate('problems', { category, section });
       } else {
         navigate(view, { section });
       }
       return;
     }

     const header = e.target.closest('.supercategory-btn');
     if (header && container.contains(header)) {
       // allow toggling supercategory even when nested inside a section accordion
       // find the accordion content reliably (immediate next element or within parent)
       let content = header.nextElementSibling;
       if (!content || !content.classList.contains('accordion-content')) {
         content = header.parentElement ? header.parentElement.querySelector('.accordion-content') : null;
       }
       if (!content) return;

       const icon = header.querySelector('i');
       const isOpen = content.classList.contains('open');

       // close other supercategory accordions within the same group (avoid closing section accordions)
       const groupRoot = header.parentElement || container;
       groupRoot.querySelectorAll('.accordion-content.open').forEach((c) => {
         if (c !== content) {
           c.classList.remove('open');
           c.style.maxHeight = null;
           const prev = c.previousElementSibling;
           if (prev && prev.querySelector('i')) prev.querySelector('i').classList.remove('rotate-180');
         }
       });

       if (!isOpen) {
         openAccordion(content, icon);
         // persist open supercategory within this section
         try {
           state.openSupercategories = state.openSupercategories || {};
           const sec = header.dataset.section || state.currentSection || 'default';
           if (!state.openSupercategories[sec]) state.openSupercategories[sec] = new Set();
           state.openSupercategories[sec].add(header.dataset.supercategory);
           savePreferences();
         } catch (err) { console.warn('persist supercat open failed', err); }
       } else {
         closeAccordion(content, icon);
         try {
           const sec = header.dataset.section || state.currentSection || 'default';
           if (state.openSupercategories && state.openSupercategories[sec]) {
             state.openSupercategories[sec].delete(header.dataset.supercategory);
             savePreferences();
           }
         } catch (err) { /* ignore */ }
       }
     }

     const sectionBtn = e.target.closest('.section-btn');
     if (sectionBtn && container.contains(sectionBtn)) {
       // find the accordion content reliably
       let content = sectionBtn.nextElementSibling;
       if (!content || !content.classList.contains('section-accordion-content')) {
         content = sectionBtn.parentElement ? sectionBtn.parentElement.querySelector('.section-accordion-content') : null;
       }
       if (!content) return;

       const icon = sectionBtn.querySelector('i');
       const isOpen = content.classList.contains('open');

       // Allow multiple sections to stay open concurrently.
       // If single-open behavior is desired later, reintroduce a close-other loop here or toggle via a config flag.

       // ensure any open nested accordion-content inside this section are closed first
       content.querySelectorAll('.accordion-content.open').forEach((nested) => {
         const nestedIcon = nested.previousElementSibling ? nested.previousElementSibling.querySelector('i') : null;
         // use closeAccordion to animate nested closing reliably
         closeAccordion(nested, nestedIcon);
       });

       if (!isOpen) {
         openAccordion(content, icon);
         try {
           state.openSections = state.openSections || new Set();
           state.openSections.add(sectionBtn.dataset.section);
           savePreferences();
         } catch (err) { console.warn('persist section open failed', err); }
       } else {
         closeAccordion(content, icon);
         try {
           if (state.openSections) {
             state.openSections.delete(sectionBtn.dataset.section);
             savePreferences();
           }
         } catch (err) { /* ignore */ }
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
      case "mcqtype":
        if (!state.activeMcqTypes) state.activeMcqTypes = new Set();
        filterSet = state.activeMcqTypes;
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
  if (group === 'mcqtype' && state.currentSection !== 'mcq') return; // safety

     UI.populateFilterButtons();
     UI.renderActiveFilters();
     UI.render();
     savePreferences();
   });

   const homeBtn = document.getElementById("home-btn");
   if (homeBtn) homeBtn.addEventListener("click", () => navigate("dashboard"));
   const viewReviewBtn = document.getElementById("view-review-list-btn");
   if (viewReviewBtn) {
     // hide global review button when per-section review is used
     viewReviewBtn.style.display = 'none';
   }
   const allProblemsBtn = document.getElementById("all-problems-btn");
   if (allProblemsBtn) {
     // hide global all-problems button when per-section navigation is preferred
     allProblemsBtn.style.display = 'none';
   }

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
  if (group === 'mcqtype') state.activeMcqTypes.delete(filter);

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
  if (state.activeMcqTypes) state.activeMcqTypes.clear();
     state.activeTopicHint = "All";
     UI.DOM.searchInput.value = "";
     UI.populateFilterButtons();
     UI.renderActiveFilters();
     UI.render();
     savePreferences();
   });
}
