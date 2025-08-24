// ui_dashboard.js - dashboard rendering
import { state, getProblemId } from "./state.js";
import { getTagColor } from "./tagColors.js";
import { DOM } from "./ui_dom.js";
import { navigate } from "./router.js";

export function renderDashboard() {
  if (!DOM.dashboardCategories) return;
  const dsaData = window.__DSA_DATA__;
  if (!dsaData) return;

  // Group categories by section
  const sectionsMap = new Map();
  dsaData.forEach((cat) => {
    const sec = cat.section || "dsa";
    if (!sectionsMap.has(sec)) sectionsMap.set(sec, []);
    sectionsMap.get(sec).push(cat);
  });

  DOM.dashboardCategories.innerHTML = "";

  sectionsMap.forEach((categories, sectionName) => {
    // aggregate problems for this section
    let allSectionProblems = [];
    categories.forEach((c) => {
      if (c.problems) allSectionProblems.push(...c.problems);
      if (c.subcategories) c.subcategories.forEach((s) => allSectionProblems.push(...s.problems));
    });

    const total = allSectionProblems.length;
    const completed = allSectionProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
    const reviewCount = allSectionProblems.filter((p) => state.reviewLaterProblems.has(getProblemId(p))).length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    // Difficulty breakdown
    const difficulties = ['Easy','Medium','Hard'];
    const difficultyStats = difficulties.map((d) => {
      const subset = allSectionProblems.filter(p => p.difficulty === d);
      const totalD = subset.length;
      const completedD = subset.filter(p => state.completedProblems.has(getProblemId(p))).length;
      const percD = totalD > 0 ? Math.round((completedD / totalD) * 100) : 0;
      return { d, total: totalD, completed: completedD, perc: percD };
    }).filter(s => s.total > 0);

    // Tag breakdown (top 5 by frequency)
    const tagAgg = {};
    allSectionProblems.forEach(p => {
      (p.tags || []).forEach(t => {
        if (!tagAgg[t]) tagAgg[t] = { total: 0, completed: 0 };
        tagAgg[t].total += 1;
        if (state.completedProblems.has(getProblemId(p))) tagAgg[t].completed += 1;
      });
    });
    const topTags = Object.keys(tagAgg)
      .sort((a,b) => tagAgg[b].total - tagAgg[a].total)
      .slice(0,5)
      .map(tag => {
        const reviewCt = allSectionProblems.filter(p => (p.tags || []).includes(tag) && state.reviewLaterProblems.has(getProblemId(p))).length;
        return {
          tag,
          total: tagAgg[tag].total,
          completed: tagAgg[tag].completed,
          review: reviewCt,
          perc: tagAgg[tag].total ? Math.round((tagAgg[tag].completed / tagAgg[tag].total)*100) : 0
        };
      });

    const card = document.createElement("div");
    card.className = "bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition";
    card.dataset.section = sectionName;

    // build category + subcategory inline list (scrollable) to avoid huge page dropdowns
    let categoryHTML = '<div class="space-y-4 max-h-48 overflow-y-auto pr-2">';
    categories.forEach((c) => {
      let catProblems = [];
      if (c.problems) catProblems.push(...c.problems);
      if (c.subcategories) c.subcategories.forEach((s) => catProblems.push(...s.problems));
      const catTotal = catProblems.length;
      const catCompleted = catProblems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
      const catPerc = catTotal > 0 ? (catCompleted / catTotal) * 100 : 0;

      categoryHTML += `
        <div>
          <div class="flex justify-between items-center text-sm mb-1">
            <span class="text-slate-700 font-medium">${c.category}</span>
            <span class="text-slate-500">${catCompleted} / ${catTotal}</span>
          </div>
          <div class="w-full bg-slate-200 rounded-full h-2 mb-2">
            <div class="bg-teal-500 h-2 rounded-full" style="width: ${catPerc}%;"></div>
          </div>
      `;

      if (c.subcategories && c.subcategories.length > 0) {
        categoryHTML += '<div class="pl-4 space-y-2">';
        c.subcategories.forEach((s) => {
          const sTotal = s.problems.length;
          const sCompleted = s.problems.filter((p) => state.completedProblems.has(getProblemId(p))).length;
          const sPerc = sTotal > 0 ? (sCompleted / sTotal) * 100 : 0;
          categoryHTML += `
            <div class="text-xs text-slate-600">
              <div class="flex justify-between items-center mb-1">
                <span>${s.name}</span>
                <span class="text-slate-500">${sCompleted} / ${sTotal}</span>
              </div>
              <div class="w-full bg-slate-200 rounded-full h-1">
                <div class="bg-teal-500 h-1 rounded-full" style="width: ${sPerc}%;"></div>
              </div>
            </div>
          `;
        });
        categoryHTML += '</div>';
      }

      categoryHTML += '</div>';
    });
    categoryHTML += '</div>';

    // format section title to Title Case and center-align header
    const displaySectionName = String(sectionName || '').replace(/[-_]/g, ' ').split(/\s+/).filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  card.innerHTML = `
      <div class="dashboard-card-header text-center">
        <div class="flex flex-col items-center">
          <h3 class="font-bold text-lg text-slate-800 mb-2">${displaySectionName}</h3>
          <div class="mt-2 flex justify-center gap-2">
            <button class="section-all-btn text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-1 px-3 rounded-md transition">All Problems (${total})</button>
            <button class="section-review-btn text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-1 px-3 rounded-md transition">Review (${reviewCount})</button>
          </div>
        </div>
        <div class="w-full bg-slate-200 rounded-full h-2 my-2">
          <div class="bg-teal-500 h-2 rounded-full" style="width: ${percentage}%;"></div>
        </div>
        <p class="text-sm text-slate-500">${completed} / ${total} Completed</p>
        ${difficultyStats.length > 0 ? `
          <div class="mt-4 text-left">
            <p class="text-xs font-semibold text-slate-500 tracking-wide mb-1">Difficulty Progress</p>
            <div class="grid grid-cols-${Math.min(difficultyStats.length,3)} gap-2">
              ${difficultyStats.map(s => `
                <div class="bg-slate-50 rounded-md p-2 border border-slate-200">
                  <div class="flex justify-between text-[11px] font-medium mb-1"><span>${s.d}</span><span>${s.completed}/${s.total}</span></div>
                  <div class="w-full bg-slate-200 rounded-full h-1.5"><div class="bg-teal-500 h-1.5 rounded-full" style="width:${s.perc}%"></div></div>
                </div>`).join('')}
            </div>
          </div>` : ''}
        ${topTags.length > 0 ? `
          <div class="mt-4 text-left">
            <p class="text-xs font-semibold text-slate-500 tracking-wide mb-1">Top Tags</p>
            <div class="space-y-2 max-h-28 overflow-y-auto pr-1">
              ${(() => {
                return topTags.map(t => {
                  const cls = getTagColor(t.tag).replace(/dark:[^\s]+/g,'');
                  return `
                    <div class="text-[11px]">
                      <div class="flex items-center justify-between gap-2">
                        <span class="px-2 py-0.5 rounded-full font-medium ${cls} truncate max-w-[55%]" title="${t.tag}">${t.tag}</span>
                        <span class="text-slate-500 flex-shrink-0">${t.completed}/${t.total} (${t.perc}%)${t.review>0 ? `<span class='ml-1 inline-flex items-center text-teal-600' title='Bookmarked for review'><i class=\"fas fa-bookmark\"></i><span class=\"ml-0.5\">${t.review}</span></span>`:''}</span>
                      </div>
                      <div class="w-full bg-slate-200 h-1 rounded-full mt-1">
                        <div class="bg-teal-500 h-1 rounded-full" style="width:${t.perc}%"></div>
                      </div>
                    </div>`;
                }).join('');
              })()}
            </div>
          </div>` : ''}
      </div>
      <div class="dashboard-categories-list pt-4 mt-4 border-t border-slate-200">
        <p class="text-xs font-semibold text-slate-500 tracking-wide mb-2 text-left">Category Progress</p>
        ${categoryHTML}
        <div class="mt-3 flex gap-2">
          <button class="view-problems-btn flex-1 text-center text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-md transition">View Problems</button>
        </div>
      </div>
    `;

    const viewProblemsBtn = card.querySelector(".view-problems-btn");
    const allBtn = card.querySelector('.section-all-btn');
    const reviewBtn = card.querySelector('.section-review-btn');

    viewProblemsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      state.activeCategories.clear();
      // navigate to all problems but scoped to this section
      state.currentSection = sectionName;
      navigate('all-problems', { section: sectionName });
    });

    allBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.activeCategories.clear();
      state.currentSection = sectionName;
      navigate('all-problems', { section: sectionName });
    });

    reviewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.activeCategories.clear();
      state.currentSection = sectionName;
      navigate('review', { section: sectionName });
    });

    DOM.dashboardCategories.appendChild(card);
  });
}
