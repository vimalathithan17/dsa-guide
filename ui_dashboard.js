// ui_dashboard.js - dashboard rendering
import { state, getProblemId } from "./state.js";
import { DOM } from "./ui_dom.js";

export function renderDashboard() {
  if (!DOM.dashboardCategories) return;
  // This uses window.__DSA_DATA__ as source
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;
  DOM.dashboardCategories.innerHTML = "";
  dsaData.forEach((section) => {
    const card = document.createElement("div");
    card.className = "bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition";
    card.dataset.category = section.category;

    let allSectionProblems = section.problems ? [...section.problems] : [];
    if (section.subcategories) section.subcategories.forEach((sub) => allSectionProblems.push(...sub.problems));
    const total = allSectionProblems.length;
    const completed = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    let subcatHTML = '<div class="dashboard-accordion-content pt-4 mt-4 border-t border-slate-200 space-y-3">';

    if (section.subcategories && section.subcategories.length > 0) {
      section.subcategories.forEach((sub) => {
        const subTotal = sub.problems.length;
        const subCompleted = sub.problems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
        const subPercentage = subTotal > 0 ? (subCompleted / subTotal) * 100 : 0;
        subcatHTML += `\n                            <div>\n                                <div class="flex justify-between items-center text-sm mb-1">\n                                    <span class="text-slate-600">${sub.name}</span>\n                                    <span class="text-slate-500">${subCompleted} / ${subTotal}</span>\n                                </div>\n                                <div class="w-full bg-slate-200 rounded-full h-1.5">\n                                    <div class="bg-teal-500 h-1.5 rounded-full" style="width: ${subPercentage}%;"></div>\n                                </div>\n                            </div>\n                        `;
      });
    }
    subcatHTML += `<button class="view-problems-btn w-full text-center mt-2 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-md transition">View Problems</button></div>`;

    card.innerHTML = `\n                    <div class="cursor-pointer dashboard-card-header">\n                        <h3 class="font-bold text-lg text-slate-800 mb-2">${section.category}</h3>\n                        <div class="w-full bg-slate-200 rounded-full h-2 mb-2">\n                            <div class="bg-teal-500 h-2 rounded-full" style="width: ${percentage}%;"></div>\n                        </div>\n                        <p class="text-sm text-slate-500">${completed} / ${total} Completed</p>\n                    </div>\n                    ${subcatHTML}\n                `;

    const header = card.querySelector(".dashboard-card-header");
    const content = card.querySelector(".dashboard-accordion-content");
    const viewProblemsBtn = card.querySelector(".view-problems-btn");

    header.addEventListener("click", () => {
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        content.style.paddingTop = null;
        content.style.paddingBottom = null;
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
        content.style.paddingTop = "1rem";
        content.style.paddingBottom = "1rem";
      }
    });

    viewProblemsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.activeCategories.clear();
      state.activeCategories.add(section.category);
      // Trigger the same navigation that sidebar links use. If a nav-link exists for the category, click it so existing handlers run.
      const sidebarLink = document.querySelector(`.nav-link[data-category="${section.category}"]`);
      if (sidebarLink) {
        sidebarLink.click();
        return;
      }
      // Fallback: emit a custom event listeners (events.js or other modules can listen for 'dsa:navigate')
      window.dispatchEvent(new CustomEvent('dsa:navigate', { detail: { view: 'problems', context: { category: section.category } } }));
    });
    DOM.dashboardCategories.appendChild(card);
  });
}
