// ui_sidebar.js - sidebar generation and rendering
import { state, getProblemId } from "./state.js";
import { DOM } from "./ui_dom.js";

export function generateSidebarHTML() {
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return "";
  let html = "";
  const topLinks = [
    { id: "dashboard-btn", icon: "fa-home", text: "Dashboard", view: "dashboard" },
    { id: "all-problems-sidebar-btn", icon: "fa-list-alt", text: "All Problems", view: "all-problems" },
    { id: "review-list-btn-sidebar", icon: "fa-bookmark", text: "Review List", view: "review" },
  ];
  topLinks.forEach((linkInfo) => {
    html += `<a href="#" id="${linkInfo.id}" data-view="${linkInfo.view}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700 font-semibold"><i class="fas ${linkInfo.icon} mr-2"></i>${linkInfo.text}</a>`;
  });
  html += '<hr class="my-2 border-slate-200">';

  const groupedCategories = dsaData.reduce((acc, cat) => {
    if (!acc[cat.supercategory]) acc[cat.supercategory] = [];
    acc[cat.supercategory].push(cat);
    return acc;
  }, {});

  for (const supercat in groupedCategories) {
    html += `<div>`;
    html += `\n                    <button class="w-full text-left font-semibold text-slate-600 p-2 rounded-md hover:bg-slate-100 flex justify-between items-center supercategory-btn" data-supercategory="${supercat}">\n                        <span>${supercat}</span>\n                        <i class="fas fa-chevron-down transition-transform"></i>\n                    </button>\n                `;
    html += '<div class="accordion-content pl-2 pt-1">';

    groupedCategories[supercat].forEach((section) => {
      let allSectionProblems = section.problems ? [...section.problems] : [];
      if (section.subcategories) section.subcategories.forEach((sub) => allSectionProblems.push(...sub.problems));
      const total = allSectionProblems.length;
      const completed = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
      const percentage = total > 0 ? (completed / total) * 100 : 0;

      html += `\n                        <a href="#" data-category="${section.category}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700">\n                            <div class="flex justify-between items-center mb-1">\n                                <span class="font-medium text-sm">${section.category}</span>\n                                <span class="progress-text text-xs font-medium text-slate-500">${completed} / ${total}</span>\n                            </div>\n                            <div class="w-full bg-slate-200 rounded-full h-1.5">\n                                <div class="progress-bar bg-teal-500 h-1.5 rounded-full" style="width: ${percentage}%;"></div>\n                            </div>\n                        </a>\n                    `;
    });
    html += "</div></div>";
  }
  return html;
}

export function renderSidebar() {
  if (!DOM.navigation || !DOM.mobileNavigation) return;
  const sidebarHTML = generateSidebarHTML();
  DOM.navigation.innerHTML = sidebarHTML;
  DOM.mobileNavigation.innerHTML = sidebarHTML;
}
