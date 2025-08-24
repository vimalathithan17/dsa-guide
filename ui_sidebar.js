// ui_sidebar.js - sidebar generation and rendering
import { state, getProblemId } from "./state.js";
import { DOM } from "./ui_dom.js";

export function generateSidebarHTML() {
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return "";
  let html = "";
  const topLinks = [
    { id: "dashboard-btn", icon: "fa-home", text: "Dashboard", view: "dashboard" },
    // practice and learn are top-level placeholders
    { id: "practice-btn", icon: "fa-flask", text: "Practice", view: "practice" },
    { id: "learn-btn", icon: "fa-book", text: "Learn", view: "learn" },
  ];
  topLinks.forEach((linkInfo) => {
    html += `<a href="#" id="${linkInfo.id}" data-view="${linkInfo.view}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700 font-semibold"><i class="fas ${linkInfo.icon} mr-2"></i>${linkInfo.text}</a>`;
  });
  html += '<hr class="my-2 border-slate-200">';

  // Group data by section
  const bySection = dsaData.reduce((acc, cat) => {
    const sec = cat.section || "dsa";
    if (!acc[sec]) acc[sec] = [];
    acc[sec].push(cat);
    return acc;
  }, {});

  for (const sectionName of Object.keys(bySection)) {
    // Section header becomes a toggle button
    html += `<div class="section-group">`;
    html += `<button class="w-full text-left font-bold text-slate-700 p-2 rounded-md hover:bg-slate-100 flex justify-between items-center section-btn" data-section="${sectionName}" aria-expanded="false">${sectionName.charAt(0).toUpperCase() + sectionName.slice(1)}<i class="fas fa-chevron-down transition-transform"></i></button>`;
    // accordion content for the section — include the shared 'accordion-content' class so behavior matches supercategories
    html += `<div class="accordion-content section-accordion-content pl-2 pt-1" style="max-height:0;overflow:hidden;transition:max-height 200ms ease">`;
    // section-level links
    html += `<div class="pl-2">`;
  html += `<a href="#" data-view="all-problems" data-section="${sectionName}" class="nav-link block p-2 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700"><i class="fas fa-list mr-2"></i>All Problems</a>`;
  html += `<a href="#" data-view="review" data-section="${sectionName}" class="nav-link block p-2 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700"><i class="fas fa-bookmark mr-2"></i>Review List</a>`;
  html += `<a href="#" data-view="test-config" data-section="${sectionName}" class="nav-link block p-2 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700"><i class="fas fa-bolt mr-2"></i>Quick Test</a>`;
    html += `</div>`;

    const groupedCategories = bySection[sectionName].reduce((acc, cat) => {
      if (!acc[cat.supercategory]) acc[cat.supercategory] = [];
      acc[cat.supercategory].push(cat);
      return acc;
    }, {});

    html += '<div class="mt-2">';

    for (const supercat in groupedCategories) {
      html += `<div>`;
      html += `\n                    <button class="w-full text-left font-semibold text-slate-600 p-2 rounded-md hover:bg-slate-100 flex justify-between items-center supercategory-btn" data-supercategory="${supercat}" data-section="${sectionName}" aria-expanded="false">\n                        <span>${supercat}</span>\n                        <i class="fas fa-chevron-down transition-transform"></i>\n                    </button>\n                `;
      html += '<div class="accordion-content pl-2 pt-1" style="max-height:0;overflow:hidden;transition:max-height 200ms ease">';

      groupedCategories[supercat].forEach((section) => {
        let allSectionProblems = section.problems ? [...section.problems] : [];
        if (section.subcategories) section.subcategories.forEach((sub) => allSectionProblems.push(...sub.problems));
        const total = allSectionProblems.length;
        const completed = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
        const percentage = total > 0 ? (completed / total) * 100 : 0;

        html += `\n                        <a href="#" data-category="${section.category}" data-supercategory="${supercat}" data-section="${sectionName}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700">\n                            <div class="flex justify-between items-center mb-1">\n                                <span class="font-medium text-sm">${section.category}</span>\n                                <span class="progress-text text-xs font-medium text-slate-500">${completed} / ${total}</span>\n                            </div>\n                            <div class="w-full bg-slate-200 rounded-full h-1.5">\n                                <div class="progress-bar bg-teal-500 h-1.5 rounded-full" style="width: ${percentage}%;"></div>\n                            </div>\n                        </a>\n                    `;
      });
      html += "</div></div>";
    }

    html += "</div>"; // end mt-2
    html += `</div>`; // end section-accordion-content
    html += `</div>`; // end section-group
  }
  return html;
}

export function renderSidebar() {
  if (!DOM.navigation || !DOM.mobileNavigation) return;
  const sidebarHTML = generateSidebarHTML();
  DOM.navigation.innerHTML = sidebarHTML;
  DOM.mobileNavigation.innerHTML = sidebarHTML;

  // restore open state from persisted state
  try {
    const openSections = state.openSections || new Set();
    const openSuper = state.openSupercategories || {};

    // helper to open content element
    function reveal(content, trigger) {
      if (!content) return;
      content.classList.add('open');
      // allow it to size naturally
      content.style.maxHeight = 'none';
      content.style.overflow = '';
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      const icon = trigger ? trigger.querySelector('i') : null;
      if (icon) icon.classList.add('rotate-180');
    }

    // open sections
    DOM.navigation.querySelectorAll('.section-group').forEach((sg) => {
      const btn = sg.querySelector('.section-btn');
      if (!btn) return;
      const sec = btn.dataset.section;
      const content = sg.querySelector('.section-accordion-content');
      if (openSections && openSections.has && openSections.has(sec)) {
        reveal(content, btn);
      }

      // open supercategories within this section
      const superOpenSet = openSuper[sec];
      if (superOpenSet) {
        sg.querySelectorAll('.supercategory-btn').forEach((scBtn) => {
          const name = scBtn.dataset.supercategory;
          const scContent = scBtn.nextElementSibling && scBtn.nextElementSibling.classList.contains('accordion-content') ? scBtn.nextElementSibling : scBtn.parentElement ? scBtn.parentElement.querySelector('.accordion-content') : null;
          if (superOpenSet.has && superOpenSet.has(name)) reveal(scContent, scBtn);
        });
      }
    });

    // mirror the same for mobile nav
    DOM.mobileNavigation.querySelectorAll('.section-group').forEach((sg) => {
      const btn = sg.querySelector('.section-btn');
      if (!btn) return;
      const sec = btn.dataset.section;
      const content = sg.querySelector('.section-accordion-content');
      if (openSections && openSections.has && openSections.has(sec)) {
        reveal(content, btn);
      }
      const superOpenSet = openSuper[sec];
      if (superOpenSet) {
        sg.querySelectorAll('.supercategory-btn').forEach((scBtn) => {
          const name = scBtn.dataset.supercategory;
          const scContent = scBtn.nextElementSibling && scBtn.nextElementSibling.classList.contains('accordion-content') ? scBtn.nextElementSibling : scBtn.parentElement ? scBtn.parentElement.querySelector('.accordion-content') : null;
          if (superOpenSet.has && superOpenSet.has(name)) reveal(scContent, scBtn);
        });
      }
    });
  } catch (e) {
    // non-fatal
    console.warn('restore sidebar open state failed', e);
  }
}
