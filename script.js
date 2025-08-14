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
];

// --- DATA TRANSFORMATION & HINT GENERATION ---
function processRawData(data) {
  const processedData = [];
  let problemIndexCounter = 1;

  data.forEach((categoryData) => {
    const newCategory = {
      supercategory: categoryData.supercategory,
      category: categoryData.category,
      description: categoryData.description,
      tips: categoryData.tips,
      problems: [],
      subcategories: [],
    };

    // Process top-level problems
    if (categoryData.problems) {
      newCategory.problems = categoryData.problems.map((prob) => {
        return createProcessedProblem(prob, problemIndexCounter++);
      });
    }

    // Process sub-categories
    if (categoryData.subcategories) {
      newCategory.subcategories = categoryData.subcategories.map((subcat) => {
        const newSubcat = {
          name: subcat.name,
          problems: subcat.problems.map((prob) => {
            return createProcessedProblem(prob, problemIndexCounter++);
          }),
        };
        return newSubcat;
      });
    }
    processedData.push(newCategory);
  });
  return processedData;
}

function createProcessedProblem(prob, index) {
  return {
    title: `${index}. ${prob.name}`,
    difficulty: prob.difficultyLevel,
    prepPriority: prob.prepPriority,
    description: prob.description,
    example: `Input: ${prob.exampleTestCase.input} → Output: ${prob.exampleTestCase.output}`,
    followUp: prob.followUp,
    topicHints: Array.isArray(prob.topicHints)
      ? prob.topicHints.join(" / ")
      : prob.topicHints,
    tags: prob.tags,
    questionLink: prob.questionLink,
    similarQuestions: prob.similarQuestions,
    hints: prob.hints || [],
    solutions: prob.solutions || [],
  };
}

const dsaData = processRawData(rawData);

// --- GLOBAL STATE & DOM ELEMENTS ---
let currentView = "dashboard"; // 'dashboard', 'problems', 'review', 'supercategory', 'category'
let activeSupercategories = new Set();
let activeCategories = new Set();
let activeSubcategories = new Set();
let activeDifficulty = new Set();
let activePriority = new Set();
let activeTags = new Set();
let activeTopicHint = "All";
let currentSort = "default";
let showCompleted = true;
let isDarkMode = false;
let completedProblems = new Set();
let reviewLaterProblems = new Set();

const difficultyLevels = ["Easy", "Medium", "Hard"];
const priorityLevels = [
  "Core Concept",
  "Common Pattern",
  "Advanced Topic",
];

// DOM element variables will be declared inside DOMContentLoaded
let navigation,
  mobileNavigation,
  problemSections,
  searchInput,
  sortSelect,
  showCompletedToggle,
  showCompletedToggleMobile,
  darkModeToggle,
  darkModeToggleMobile,
  randomProblemBtn,
  homeBtn,
  headerActions,
  filterBtn,
  filterPanel,
  closeFilterPanelBtn,
  clearFiltersBtn,
  menuBtn,
  mobileMenuPanel,
  closeMenuPanelBtn,
  overlay,
  activeFiltersDisplay,
  overallProgressBar,
  overallProgressText,
  reviewLaterCount,
  viewReviewListBtn,
  allProblemsBtn,
  categoryFiltersContainer,
  categoryFilters,
  subcategoryFiltersContainer,
  subcategoryFilters,
  difficultyFiltersContainer,
  priorityFiltersContainer,
  tagsFiltersContainer,
  topicHintFilter,
  dashboardView,
  problemsView,
  emptyState,
  dashboardCategories,
  mainHeaderTitle,
  mainHeaderSubtitle,
  toast,
  categoryInfoHeader,
  categoryInfoTitle,
  categoryInfoDesc,
  categoryInfoTips;

// --- HELPER & RENDER FUNCTIONS ---
function getProblemId(problem) {
  return `${problem.title}`.toLowerCase().replace(/[^a-z0-9]/g, "-");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function setDarkMode(isDark) {
  isDarkMode = isDark;
  if (isDark) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}

function syncToggles() {
  showCompletedToggle.checked = showCompleted;
  showCompletedToggleMobile.checked = showCompleted;
  if (darkModeToggle) darkModeToggle.checked = isDarkMode;
  if (darkModeToggleMobile) darkModeToggleMobile.checked = isDarkMode;
}

function loadPreferences() {
  const savedProgress = localStorage.getItem("dsaGuideProgress");
  if (savedProgress) {
    completedProblems = new Set(JSON.parse(savedProgress));
  }
  const savedReviewLater = localStorage.getItem("dsaGuideReviewLater");
  if (savedReviewLater) {
    reviewLaterProblems = new Set(JSON.parse(savedReviewLater));
  }

  const savedShowCompleted = localStorage.getItem("dsaGuideShowCompleted");
  showCompleted = savedShowCompleted !== "false";

  const savedDarkMode = localStorage.getItem("dsaGuideDarkMode");
  if (savedDarkMode !== null) {
    isDarkMode = savedDarkMode === "true";
  } else {
    isDarkMode =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  const savedSort = localStorage.getItem("dsaGuideSort");
  if (savedSort) {
    currentSort = savedSort;
    sortSelect.value = currentSort;
  }

  setDarkMode(isDarkMode);
  syncToggles();
}

function savePreferences() {
  localStorage.setItem(
    "dsaGuideProgress",
    JSON.stringify(Array.from(completedProblems))
  );
  localStorage.setItem(
    "dsaGuideReviewLater",
    JSON.stringify(Array.from(reviewLaterProblems))
  );
  localStorage.setItem("dsaGuideShowCompleted", showCompleted);
  localStorage.setItem("dsaGuideDarkMode", isDarkMode);
  localStorage.setItem("dsaGuideSort", currentSort);
}

function updateProgressBars() {
  let totalProblemsOverall = 0;
  let completedProblemsOverall = 0;

  dsaData.forEach((section) => {
    let allSectionProblems = section.problems ? [...section.problems] : [];
    if (section.subcategories) {
      section.subcategories.forEach((sub) => {
        allSectionProblems.push(...sub.problems);
      });
    }

    const totalInSection = allSectionProblems.length;
    const completedInSection = allSectionProblems.filter((p) =>
      completedProblems.has(getProblemId(p))
    ).length;

    totalProblemsOverall += totalInSection;
    completedProblemsOverall += completedInSection;

    // Update sidebar progress
    const navLink = document.querySelector(
      `.nav-link[data-category="${section.category}"]`
    );
    if (navLink) {
      const progressBar = navLink.querySelector(".progress-bar");
      const progressText = navLink.querySelector(".progress-text");
      const percentage =
        totalInSection > 0 ? (completedInSection / totalInSection) * 100 : 0;
      progressBar.style.width = `${percentage}%`;
      progressText.textContent = `${completedInSection} / ${totalInSection}`;
    }
  });

  // Update overall progress bar on dashboard
  const overallPercentage =
    totalProblemsOverall > 0
      ? (completedProblemsOverall / totalProblemsOverall) * 100
      : 0;
  overallProgressBar.style.width = `${overallPercentage}%`;
  overallProgressText.textContent = `${completedProblemsOverall} / ${totalProblemsOverall}`;
  reviewLaterCount.textContent = reviewLaterProblems.size;
}

function createFilterButton(text, group, isActive) {
  const button = document.createElement("button");
  button.textContent = text;
  button.className = `px-3 py-1 text-sm font-medium rounded-full border transition whitespace-nowrap tag-badge`;
  button.dataset.group = group;
  button.dataset.filter = text;
  if (isActive) {
    button.classList.add("active-filter-tag");
  }
  return button;
}

function renderActiveFilters() {
  activeFiltersDisplay.innerHTML = "";

  activeDifficulty.forEach((d) => {
    const tag = createActiveFilterTag("difficulty", d);
    activeFiltersDisplay.appendChild(tag);
  });
  activePriority.forEach((p) => {
    const tag = createActiveFilterTag("priority", p);
    activeFiltersDisplay.appendChild(tag);
  });
  if (activeTopicHint !== "All") {
    const tag = createActiveFilterTag("topic", activeTopicHint);
    activeFiltersDisplay.appendChild(tag);
  }
  activeTags.forEach((tagText) => {
    const tag = createActiveFilterTag("tags", tagText);
    activeFiltersDisplay.appendChild(tag);
  });
}

function createActiveFilterTag(group, text) {
  const tag = document.createElement("span");
  tag.className =
    "inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-teal-100 text-teal-800 rounded-full";
  tag.dataset.group = group;
  tag.dataset.filter = text;
  tag.innerHTML = `
                ${text}
                <button class="remove-filter-btn ml-1 text-teal-600 hover:text-teal-900 transition cursor-pointer">
                    <i class="fas fa-times text-[0.6rem]"></i>
                </button>
            `;
  return tag;
}

function sortProblems(problems) {
  const difficultyOrder = { Easy: 1, Medium: 2, Hard: 3 };
  const priorityOrder = {
    "Core Concept": 1,
    "Common Pattern": 2,
    "Advanced Topic": 3,
  };

  problems.sort((a, b) => {
    switch (currentSort) {
      case "difficulty-asc":
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      case "difficulty-desc":
        return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty];
      case "priority-asc":
        const priorityA_asc = priorityOrder[a.prepPriority];
        const priorityB_asc = priorityOrder[b.prepPriority];
        return priorityA_asc - priorityB_asc;
      case "priority-desc":
        const priorityA_desc = priorityOrder[a.prepPriority];
        const priorityB_desc = priorityOrder[b.prepPriority];
        return priorityB_desc - priorityA_desc;
      default:
        // Use original index for default sort
        return (
          parseInt(a.title.split(".")[0]) - parseInt(b.title.split(".")[0])
        );
    }
  });
  return problems;
}

function switchView(viewName, context = {}) {
  currentView = viewName;
  activeSupercategories.clear();
  document
    .querySelectorAll(".nav-link, .supercategory-btn")
    .forEach((l) => l.classList.remove("active"));
  categoryInfoHeader.classList.add("hidden");

  // Reset filters on view change (including subcategory)
  activeCategories.clear();
  activeSubcategories.clear();
  activeDifficulty.clear();
  activePriority.clear();
  activeTags.clear();
  activeTopicHint = "All";
  searchInput.value = "";
  subcategoryFiltersContainer.style.display = "none";
  subcategoryFilters.innerHTML = "";
  renderActiveFilters();

  // Hide filter/random picker by default
  headerActions.classList.add("hidden");
  filterPanel.classList.remove("open");

  if (viewName === "dashboard") {
    problemsView.classList.add("hidden");
    dashboardView.classList.remove("hidden");
    mainHeaderTitle.textContent = "Dashboard";
    mainHeaderSubtitle.textContent =
      "Welcome back! Here's your progress at a glance.";
    document.getElementById("dashboard-btn")?.classList.add("active");
    renderDashboard();
  } else if (viewName === "supercategory") {
    dashboardView.classList.add("hidden");
    problemsView.classList.remove("hidden");
    activeSupercategories.add(context.supercategory);
    mainHeaderTitle.textContent = context.supercategory;
    mainHeaderSubtitle.textContent = `All categories in ${context.supercategory}.`;
    document
      .querySelector(
        `.supercategory-btn[data-supercategory="${context.supercategory}"]`
      )
      ?.classList.add("active");
    // Show category filter only
    categoryFiltersContainer.style.display = "block";
    headerActions.classList.remove("hidden");
    populateFilterButtons();
    render();
  } else if (viewName === "review") {
    dashboardView.classList.add("hidden");
    problemsView.classList.remove("hidden");
    mainHeaderTitle.textContent = "Problems to Review";
    mainHeaderSubtitle.textContent = "All the problems you've bookmarked.";
    document.getElementById("review-list-btn-sidebar")?.classList.add("active");
    headerActions.classList.remove("hidden");
    populateFilterButtons();
    render();
  } else if (viewName === "all-problems") {
    dashboardView.classList.add("hidden");
    problemsView.classList.remove("hidden");
    mainHeaderTitle.textContent = "All Problems";
    mainHeaderSubtitle.textContent =
      "Filter and sort through all the problems.";
    document
      .getElementById("all-problems-sidebar-btn")
      ?.classList.add("active");
    headerActions.classList.remove("hidden");
    populateFilterButtons();
    render();
  } else if (viewName === "problems" && context.category) {
    dashboardView.classList.add("hidden");
    problemsView.classList.remove("hidden");
    activeCategories.add(context.category);
    const categoryData = dsaData.find((c) => c.category === context.category);
    mainHeaderTitle.textContent = context.category;
    mainHeaderSubtitle.textContent = categoryData.description;
    categoryInfoHeader.classList.remove("hidden");
    categoryInfoTitle.textContent = categoryData.category;
    categoryInfoDesc.textContent = categoryData.description;
    categoryInfoTips.innerHTML = categoryData.tips
      .map((tip) => `<li>${tip}</li>`)
      .join("");
    document
      .querySelector(`.nav-link[data-category="${context.category}"]`)
      ?.classList.add("active");
    // Show subcategory filter if subcategories exist
    if (categoryData.subcategories && categoryData.subcategories.length > 0) {
      subcategoryFiltersContainer.style.display = "block";
      subcategoryFilters.innerHTML = "";
      categoryData.subcategories.forEach((subcat) => {
        const btn = createFilterButton(subcat.name, "subcategory", false);
        subcategoryFilters.appendChild(btn);
      });
    }
    headerActions.classList.remove("hidden");
    populateFilterButtons();
    render();
  }
}

function renderDashboard() {
  dashboardCategories.innerHTML = "";
  dsaData.forEach((section) => {
    const card = document.createElement("div");
    card.className =
      "bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition";
    card.dataset.category = section.category;

    let allSectionProblems = section.problems ? [...section.problems] : [];
    if (section.subcategories) {
      section.subcategories.forEach((sub) => {
        allSectionProblems.push(...sub.problems);
      });
    }
    const total = allSectionProblems.length;
    const completed = allSectionProblems.filter((p) =>
      completedProblems.has(getProblemId(p))
    ).length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    let subcatHTML =
      '<div class="dashboard-accordion-content pt-4 mt-4 border-t border-slate-200 space-y-3">';
    if (section.subcategories && section.subcategories.length > 0) {
      section.subcategories.forEach((sub) => {
        const subTotal = sub.problems.length;
        const subCompleted = sub.problems.filter((p) =>
          completedProblems.has(getProblemId(p))
        ).length;
        const subPercentage =
          subTotal > 0 ? (subCompleted / subTotal) * 100 : 0;
        subcatHTML += `
                            <div>
                                <div class="flex justify-between items-center text-sm mb-1">
                                    <span class="text-slate-600">${sub.name}</span>
                                    <span class="text-slate-500">${subCompleted} / ${subTotal}</span>
                                </div>
                                <div class="w-full bg-slate-200 rounded-full h-1.5">
                                    <div class="bg-teal-500 h-1.5 rounded-full" style="width: ${subPercentage}%;"></div>
                                </div>
                            </div>
                        `;
      });
    }
    subcatHTML += `<button class="view-problems-btn w-full text-center mt-2 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-md transition">View Problems</button></div>`;

    card.innerHTML = `
                    <div class="cursor-pointer dashboard-card-header">
                        <h3 class="font-bold text-lg text-slate-800 mb-2">${section.category}</h3>
                        <div class="w-full bg-slate-200 rounded-full h-2 mb-2">
                            <div class="bg-teal-500 h-2 rounded-full" style="width: ${percentage}%;"></div>
                        </div>
                        <p class="text-sm text-slate-500">${completed} / ${total} Completed</p>
                    </div>
                    ${subcatHTML}
                `;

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
      activeCategories.clear();
      activeCategories.add(section.category);
      switchView("problems", { category: section.category });
    });
    dashboardCategories.appendChild(card);
  });
}

function renderSidebar() {
  const sidebarHTML = generateSidebarHTML();
  navigation.innerHTML = sidebarHTML;
  mobileNavigation.innerHTML = sidebarHTML;
  attachSidebarEventListeners(navigation);
  attachSidebarEventListeners(mobileNavigation);
}

function generateSidebarHTML() {
  let html = "";
  // Add top-level links
  const topLinks = [
    {
      id: "dashboard-btn",
      icon: "fa-home",
      text: "Dashboard",
      view: "dashboard",
    },
    {
      id: "all-problems-sidebar-btn",
      icon: "fa-list-alt",
      text: "All Problems",
      view: "all-problems",
    },
    {
      id: "review-list-btn-sidebar",
      icon: "fa-bookmark",
      text: "Review List",
      view: "review",
    },
  ];

  topLinks.forEach((linkInfo) => {
    html += `<a href="#" id="${linkInfo.id}" data-view="${linkInfo.view}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700 font-semibold"><i class="fas ${linkInfo.icon} mr-2"></i>${linkInfo.text}</a>`;
  });

  html += '<hr class="my-2 border-slate-200">';

  const groupedCategories = dsaData.reduce((acc, cat) => {
    if (!acc[cat.supercategory]) {
      acc[cat.supercategory] = [];
    }
    acc[cat.supercategory].push(cat);
    return acc;
  }, {});

  for (const supercat in groupedCategories) {
    html += `<div>`;
    html += `
                    <button class="w-full text-left font-semibold text-slate-600 p-2 rounded-md hover:bg-slate-100 flex justify-between items-center supercategory-btn" data-supercategory="${supercat}">
                        <span>${supercat}</span>
                        <i class="fas fa-chevron-down transition-transform"></i>
                    </button>
                `;
    html += '<div class="accordion-content pl-2 pt-1">';

    groupedCategories[supercat].forEach((section) => {
      let allSectionProblems = section.problems ? [...section.problems] : [];
      if (section.subcategories) {
        section.subcategories.forEach((sub) => {
          allSectionProblems.push(...sub.problems);
        });
      }
      const total = allSectionProblems.length;
      const completed = allSectionProblems.filter((p) =>
        completedProblems.has(getProblemId(p))
      ).length;
      const percentage = total > 0 ? (completed / total) * 100 : 0;

      html += `
                        <a href="#" data-category="${section.category}" class="nav-link block p-3 rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700">
                            <div class="flex justify-between items-center mb-1">
                                <span class="font-medium text-sm">${section.category}</span>
                                <span class="progress-text text-xs font-medium text-slate-500">${completed} / ${total}</span>
                            </div>
                            <div class="w-full bg-slate-200 rounded-full h-1.5">
                                <div class="progress-bar bg-teal-500 h-1.5 rounded-full" style="width: ${percentage}%;"></div>
                            </div>
                        </a>
                    `;
    });
    html += "</div></div>";
  }
  return html;
}

function attachSidebarEventListeners(container) {
  container.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.dataset.view;
      const category = link.dataset.category;
      activeCategories.clear();
      if (category) {
        activeCategories.add(category);
        switchView("problems", { category: category });
      } else {
        switchView(view);
      }
    });
  });

  container.querySelectorAll(".supercategory-btn").forEach((header) => {
    header.addEventListener("click", (e) => {
      if (e.target.closest(".accordion-content")) return;

      const content = header.nextElementSibling;
      const icon = header.querySelector("i");
      const isOpening = !content.style.maxHeight;

      // Collapse all other accordions
      container.querySelectorAll(".accordion-content").forEach((c) => {
        if (c !== content) {
          c.style.maxHeight = null;
          c.previousElementSibling
            .querySelector("i")
            .classList.remove("rotate-180");
        }
      });

      if (isOpening) {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.classList.add("rotate-180");
      } else {
        content.style.maxHeight = null;
        icon.classList.remove("rotate-180");
      }
    });
  });
}

function render() {
  problemSections.innerHTML = "";
  let problemsFound = false;

  const filterProblem = (problem, subcatName = null) => {
    const problemId = getProblemId(problem);
    if (!showCompleted && completedProblems.has(problemId)) return false;

    const titleMatch = problem.title
      .toLowerCase()
      .includes(searchInput.value.toLowerCase());
    const difficultyMatch =
      activeDifficulty.size === 0 || activeDifficulty.has(problem.difficulty);
    const priorityMatch =
      activePriority.size === 0 || activePriority.has(problem.prepPriority);
    // Topic hint filter: match if "All" or any hint matches
    const hintMatch =
      activeTopicHint === "All" ||
      problem.topicHints
        .split(" / ")
        .map((h) => h.trim())
        .includes(activeTopicHint);
    // Tag filter: all selected tags must be present
    const tagMatch =
      activeTags.size === 0 ||
      Array.from(activeTags).every((tag) => problem.tags.includes(tag));
    const reviewMatch =
      currentView !== "review" || reviewLaterProblems.has(problemId);
    const subcatMatch =
      activeSubcategories.size === 0 ||
      !subcatName ||
      activeSubcategories.has(subcatName);

    return (
      titleMatch &&
      difficultyMatch &&
      priorityMatch &&
      hintMatch &&
      tagMatch &&
      reviewMatch &&
      subcatMatch
    );
  };

  dsaData.forEach((section) => {
    // Filter by supercategory
    if (
      activeSupercategories.size > 0 &&
      !activeSupercategories.has(section.supercategory)
    ) {
      return;
    }
    // Filter by category
    if (activeCategories.size > 0 && !activeCategories.has(section.category)) {
      return;
    }
    // For all-problems/review, show all
    if (currentView === "all-problems" || currentView === "review") {
      // no filter
    } else if (currentView === "dashboard") {
      return;
    } else if (
      currentView === "supercategory" &&
      activeSupercategories.size > 0 &&
      !activeSupercategories.has(section.supercategory)
    ) {
      return;
    } else if (
      currentView === "problems" &&
      activeCategories.size > 0 &&
      !activeCategories.has(section.category)
    ) {
      return;
    }

    const sectionContainer = document.createElement("section");
    sectionContainer.id = section.category.replace(/\s+/g, "-");

    const sectionHeader = document.createElement("div");
    sectionHeader.className = "mb-4";
    if (
      currentView === "all-problems" ||
      currentView === "review" ||
      currentView === "supercategory"
    ) {
      sectionHeader.innerHTML = `<h3 class="text-2xl font-bold text-slate-700 mb-2 pb-2 border-b-2 border-teal-500">${section.category}</h3>`;
    }

    let anyProblemsToRenderInSection = false;
    const problemsContainer = document.createElement("div");

    // Render top-level problems
    if (section.problems && section.problems.length > 0) {
      let topLevelProblems = section.problems.filter((p) => filterProblem(p));
      topLevelProblems = sortProblems(topLevelProblems);
      if (topLevelProblems.length > 0) {
        const problemGrid = document.createElement("div");
        problemGrid.className = "space-y-4 mb-8";
        topLevelProblems.forEach((problem) => {
          problemGrid.appendChild(createProblemCard(problem));
        });
        problemsContainer.appendChild(problemGrid);
        anyProblemsToRenderInSection = true;
      }
    }

    // Render sub-categories
    if (section.subcategories) {
      const subcatList = document.createElement("ul");
      subcatList.className = "space-y-8";
      section.subcategories.forEach((subcat) => {
        let problemsToRender = subcat.problems.filter((p) =>
          filterProblem(p, subcat.name)
        );
        problemsToRender = sortProblems(problemsToRender);
        if (problemsToRender.length > 0) {
          anyProblemsToRenderInSection = true;
          const subcatItem = document.createElement("li");
          subcatItem.innerHTML = `<h4 class="text-xl font-bold text-slate-600 mb-2">${subcat.name}</h4>`;
          const subcatProblemGrid = document.createElement("div");
          subcatProblemGrid.className = "space-y-4 ml-4";
          problemsToRender.forEach((problem) => {
            subcatProblemGrid.appendChild(createProblemCard(problem));
          });
          subcatItem.appendChild(subcatProblemGrid);
          subcatList.appendChild(subcatItem);
        }
      });
      if (subcatList.children.length > 0) {
        problemsContainer.appendChild(subcatList);
      }
    }

    if (anyProblemsToRenderInSection) {
      problemsFound = true;
      if (
        currentView === "all-problems" ||
        currentView === "review" ||
        currentView === "supercategory"
      ) {
        sectionContainer.appendChild(sectionHeader);
      }
      sectionContainer.appendChild(problemsContainer);
      problemSections.appendChild(sectionContainer);
    }
  });

  const isProblemsViewActive = !problemsView.classList.contains("hidden");
  emptyState.classList.toggle("hidden", !isProblemsViewActive || problemsFound);

  Prism.highlightAll();
  updateProgressBars();
}

function createProblemCard(problem) {
  const problemId = getProblemId(problem);
  const isCompleted = completedProblems.has(problemId);
  const isForReview = reviewLaterProblems.has(problemId);

  const card = document.createElement("div");
  card.className = `card bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden transition-all ${
    isCompleted ? "completed" : ""
  }`;
  card.dataset.problemId = problemId;

  const difficultyColors = {
    Easy: "text-green-600",
    Medium: "text-yellow-600",
    Hard: "text-red-600",
  };
  const priorityColors = {
    "Core Concept": "bg-blue-100 text-blue-800",
    "Common Pattern": "bg-teal-100 text-teal-800",
    "Advanced Topic": "bg-purple-100 text-purple-800",
  };
  const priorityKey = problem.prepPriority;

  const header = document.createElement("div");
  header.className = "p-4 flex justify-between items-center";
  header.innerHTML = `
    <div class="flex items-center gap-3 flex-grow">
      <input type="checkbox" class="progress-checkbox flex-shrink-0" data-problem-id="${problemId}" ${
    isCompleted ? "checked" : ""
  }>
      <div class="flex-grow cursor-pointer card-toggler">
        <p class="font-semibold text-slate-800 problem-title">${
          problem.title
        }</p>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mt-1">
          <span class="${difficultyColors[problem.difficulty]} font-medium">${
    problem.difficulty
  }</span>
          <span class="px-2 py-0.5 rounded-full text-xs font-medium ${
            priorityColors[priorityKey]
          }">${problem.prepPriority}</span>
          ${problem.tags
            .map(
              (tag) =>
                `<span class="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 tag-badge">${tag}</span>`
            )
            .join("")}
        </div>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <i class="${
        isForReview ? "fas text-teal-500" : "far text-slate-500"
      } fa-bookmark cursor-pointer review-later-btn text-lg"></i>
      <svg class="w-5 h-5 text-slate-500 transition-transform flex-shrink-0 cursor-pointer card-toggler" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
    </div>
  `;

  let linksHTML = "";
  if (problem.questionLink) {
    linksHTML += `<div class="mb-2"><span class="font-semibold">Practice:</span> `;
    if (problem.questionLink.url) {
      linksHTML += `<a href="${problem.questionLink.url}" target="_blank" class="text-teal-600 hover:underline">${problem.questionLink.questionName}</a>`;
    } else {
      linksHTML += `<span class="text-slate-500">${problem.questionLink.questionName}</span>`;
    }
    linksHTML += `</div>`;
  }
  if (problem.similarQuestions && problem.similarQuestions.length > 0) {
    linksHTML += `<div class="mb-2"><span class="font-semibold">Similar Questions:</span><ul class="list-disc list-inside mt-1 space-y-1">`;
    problem.similarQuestions.forEach((link) => {
      linksHTML += `<li><a href="${link.url}" target="_blank" class="text-slate-500 hover:text-slate-700 hover:underline">${link.questionName}</a></li>`;
    });
    linksHTML += `</ul></div>`;
  }

  let hintsHTML = "";
  if (problem.hints && problem.hints.length > 0) {
    hintsHTML = problem.hints
      .map(
        (hint, index) => `
                    <div class="border-b border-slate-200 last:border-b-0">
                        <button class="w-full text-left p-3 font-medium text-slate-700 hover:bg-slate-50 flex justify-between items-center hint-toggler">
                            <span>Hint ${index + 1}</span>
                            <svg class="w-4 h-4 text-slate-500 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                        <div class="hint-content px-3 text-slate-600" style="max-height: 0px;">
                            <p class="pb-3">${hint}</p>
                        </div>
                    </div>
                `
      )
      .join("");
  }

  const followUpHTML = Array.isArray(problem.followUp)
    ? `<div class="mb-2"><span class="font-semibold">Follow-up:</span><ul class="list-disc list-inside mt-1">${problem.followUp
        .map((q) => `<li>${q}</li>`)
        .join("")}</ul></div>`
    : problem.followUp
    ? `<div class="mb-2"><span class="font-semibold">Follow-up:</span> ${problem.followUp}</div>`
    : "";

  let solutionTabsHTML = "";
  let solutionContentHTML = "";
  if (problem.solutions && problem.solutions.length > 0) {
    problem.solutions.forEach((solution, solutionIndex) => {
      const languageTabs = Object.keys(solution.code)
        .map(
          (lang, langIndex) => `
                        <button class="lang-tab-btn font-medium whitespace-nowrap py-2 px-3 text-xs text-slate-500 hover:text-slate-700 ${
                          langIndex === 0 ? "active-lang" : ""
                        }" data-lang="${lang}" data-solution-index="${solutionIndex}">${
            lang.charAt(0).toUpperCase() + lang.slice(1)
          }</button>
                    `
        )
        .join("");

      solutionTabsHTML += `<button class="tab-btn font-medium whitespace-nowrap py-3 px-4 text-slate-500 hover:text-slate-700" data-tab="solution-${solutionIndex}">${solution.solutionName}</button>`;
      solutionContentHTML += `
                        <div class="tab-content hidden text-sm text-slate-700" data-tab-content="solution-${solutionIndex}">
                            <div class="flex flex-wrap gap-4 mb-2">
                                <span><strong>Time:</strong> <code class="bg-slate-100 text-slate-800 px-2 py-1 rounded">${
                                  solution.complexity.time
                                }</code></span>
                                <span><strong>Space:</strong> <code class="bg-slate-100 text-slate-800 px-2 py-1 rounded">${
                                  solution.complexity.space
                                }</code></span>
                            </div>
                            <h5 class="font-semibold mt-4 text-base">Explanation</h5>
                            <p>${solution.explanation}</p>
                            <h5 class="font-semibold mt-4 text-base flex justify-between items-center">
                                <span>Code</span>
                                <div class="lang-tabs flex gap-1 bg-slate-100 rounded-full p-0.5">
                                    ${languageTabs}
                                </div>
                            </h5>
                            <div class="code-blocks-container relative">
                                ${Object.entries(solution.code)
                                  .map(
                                    ([lang, code], langIndex) => `
                                    <pre class="code-block ${
                                      langIndex !== 0 ? "hidden" : ""
                                    }" data-lang="${lang}"><code class="language-${lang}">${code
                                      .trim()
                                      .replace(/\\n/g, "\n")}</code></pre>
                                `
                                  )
                                  .join("")}
                            </div>
                            <h5 class="font-semibold mt-4 text-base">Common Pitfalls</h5>
                            <p>${solution.pitfalls}</p>
                        </div>
                    `;
    });
  }

  const contentWrapper = document.createElement("div");
  contentWrapper.className = "card-content-wrapper";
  // Improved details section layout
  contentWrapper.innerHTML = `
    <div class="card-content px-4 pb-4 border-t border-slate-200 pt-4 ml-10">
      <div class="border-b border-slate-200 mb-4">
        <div class="tabs-container">
          <nav class="-mb-px flex text-sm" aria-label="Tabs">
            <button class="tab-btn active font-medium whitespace-nowrap py-3 px-4" data-tab="details">Details</button>
            <button class="tab-btn font-medium whitespace-nowrap py-3 px-4 text-slate-500 hover:text-slate-700" data-tab="hints">Hints</button>
            ${solutionTabsHTML}
            <button class="tab-btn font-medium whitespace-nowrap py-3 px-4 text-slate-500 hover:text-slate-700" data-tab="user-solutions">User Solutions</button>
          </nav>
        </div>
      </div>
      <div class="tab-content text-sm text-slate-700 space-y-3" data-tab-content="details">
        <div class="mb-2"><span class="font-semibold">Description:</span> <span>${
          problem.description
        }</span></div>
        <div class="mb-2"><span class="font-semibold">Input:</span> <span>${problem.example
          .split("→")[0]
          .replace("Input:", "")
          .trim()}</span></div>
        <div class="mb-2"><span class="font-semibold">Output:</span> <span>${
          problem.example.split("→")[1]
            ? problem.example.split("→")[1].replace("Output:", "").trim()
            : ""
        }</span></div>
        ${followUpHTML}
        ${linksHTML}
      </div>
      <div class="tab-content hidden" data-tab-content="hints">
        <div class="border border-slate-200 rounded-md overflow-hidden">
          ${
            hintsHTML ||
            '<p class="p-3 text-slate-500">No hints available for this problem.</p>'
          }
        </div>
      </div>
      ${solutionContentHTML}
      <div class="tab-content hidden" data-tab-content="user-solutions">
        <div class="space-y-4">
          <div class="border border-slate-200 rounded-lg p-3">
            <p class="font-semibold">@CodeWizard's Python Solution</p>
            <p class="text-sm text-slate-500 mt-1">A clever one-liner using a dictionary comprehension.</p>
            <button class="text-sm text-teal-600 hover:underline mt-2">View Solution</button>
          </div>
          <div class="bg-slate-50 p-4 rounded-lg mt-4">
            <h5 class="font-semibold text-slate-800 mb-2">Submit Your Solution</h5>
            <div class="grid grid-cols-1 gap-4">
              <select class="p-2 border border-slate-300 rounded-md text-sm">
                <option>Python</option><option>JavaScript</option><option>Java</option>
              </select>
              <textarea placeholder="Paste your code here..." rows="6" class="w-full p-2 border border-slate-300 rounded-md font-mono text-sm"></textarea>
              <button class="bg-teal-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-teal-600 transition">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  card.appendChild(header);
  card.appendChild(contentWrapper);
  return card;
}

function populateFilterButtons() {
  // Supercategory filter
  const supercategoryFiltersContainer = document.getElementById(
    "supercategory-filters-container"
  );
  const supercategoryFilters = document.getElementById("supercategory-filters");
  supercategoryFilters.innerHTML = "";
  const supercategories = Array.from(
    new Set(dsaData.map((cat) => cat.supercategory))
  );
  supercategories.forEach((supercat) => {
    const isActive = activeSupercategories.has(supercat);
    const button = createFilterButton(supercat, "supercategory", isActive);
    supercategoryFilters.appendChild(button);
  });
  supercategoryFiltersContainer.style.display =
    currentView === "all-problems" || currentView === "review"
      ? "block"
      : "none";

  // Category filters
  categoryFiltersContainer.style.display =
    currentView === "all-problems" ||
    currentView === "review" ||
    currentView === "supercategory"
      ? "block"
      : "none";
  categoryFilters.innerHTML = "";

  let categoriesToShow = [];
  if (activeSupercategories.size > 0) {
    categoriesToShow = dsaData
      .filter((c) => activeSupercategories.has(c.supercategory))
      .map((c) => c.category);
  } else {
    categoriesToShow = dsaData.map((cat) => cat.category);
  }

  categoriesToShow.forEach((text) => {
    const isActive = activeCategories.has(text);
    const button = createFilterButton(text, "category", isActive);
    categoryFilters.appendChild(button);
  });

  // Subcategory filter
  const subcategoriesToShow = dsaData
    .filter((cat) => {
      if (
        activeSupercategories.size > 0 &&
        !activeSupercategories.has(cat.supercategory)
      )
        return false;
      if (activeCategories.size > 0 && !activeCategories.has(cat.category))
        return false;
      return true;
    })
    .flatMap((cat) => (cat.subcategories || []).map((sub) => sub.name));

  const uniqueSubcategories = Array.from(new Set(subcategoriesToShow));

  subcategoryFilters.innerHTML = "";
  if (uniqueSubcategories.length > 0) {
    subcategoryFiltersContainer.style.display = "block";
    uniqueSubcategories.forEach((subcat) => {
      const isActive = activeSubcategories.has(subcat);
      const button = createFilterButton(subcat, "subcategory", isActive);
      subcategoryFilters.appendChild(button);
    });
  } else {
    subcategoryFiltersContainer.style.display = "none";
  }

  // Difficulty filters
  difficultyFiltersContainer.innerHTML = "";
  difficultyLevels.forEach((text) => {
    const isActive = activeDifficulty.has(text);
    const button = createFilterButton(text, "difficulty", isActive);
    difficultyFiltersContainer.appendChild(button);
  });

  // Priority filters
  priorityFiltersContainer.innerHTML = "";
  priorityLevels.forEach((text) => {
    const isActive = activePriority.has(text);
    const button = createFilterButton(text, "priority", isActive);
    priorityFiltersContainer.appendChild(button);
  });

  // Tags and Topic Hints filters (context-aware, include subcategory problems)
  let relevantProblems = [];
  dsaData.forEach((section) => {
    // Filter by supercategory
    if (
      activeSupercategories.size > 0 &&
      !activeSupercategories.has(section.supercategory)
    )
      return;
    // Filter by category
    if (activeCategories.size > 0 && !activeCategories.has(section.category))
      return;
    // For all-problems/review, show all
    if (currentView === "dashboard") return;

    // Top-level problems
    if (section.problems && section.problems.length > 0) {
      relevantProblems.push(...section.problems);
    }
    // Subcategory problems
    if (section.subcategories && section.subcategories.length > 0) {
      section.subcategories.forEach((subcat) => {
        if (
          activeSubcategories.size === 0 ||
          activeSubcategories.has(subcat.name)
        ) {
          relevantProblems.push(...subcat.problems);
        }
      });
    }
  });

  // Only show tags/topic hints present in relevant problems
  const currentTags = new Set();
  const currentTopicHints = new Set(["All"]);
  relevantProblems.forEach((problem) => {
    if (problem.tags) problem.tags.forEach((tag) => currentTags.add(tag));
    if (problem.topicHints)
      problem.topicHints
        .split(" / ")
        .forEach((hint) => currentTopicHints.add(hint.trim()));
  });

  tagsFiltersContainer.innerHTML = "";
  Array.from(currentTags)
    .sort()
    .forEach((tag) => {
      const isActive = activeTags.has(tag);
      const button = createFilterButton(tag, "tags", isActive);
      tagsFiltersContainer.appendChild(button);
    });

  topicHintFilter.innerHTML = "";
  Array.from(currentTopicHints)
    .sort()
    .forEach((hint) => {
      const option = document.createElement("option");
      option.value = hint;
      option.textContent = hint;
      topicHintFilter.appendChild(option);
    });
  topicHintFilter.value = activeTopicHint;
}

function initializeEventListeners() {
  // Filter logic for buttons inside the panel
  const filterPanel = document.getElementById("filter-panel");
  filterPanel.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const group = btn.dataset.group;
    const filter = btn.dataset.filter;

    let filterSet;
    switch (group) {
      case "supercategory":
        filterSet = activeSupercategories;
        break;
      case "category":
        filterSet = activeCategories;
        break;
      case "subcategory":
        filterSet = activeSubcategories;
        break;
      case "difficulty":
        filterSet = activeDifficulty;
        break;
      case "priority":
        filterSet = activePriority;
        break;
      case "tags":
        filterSet = activeTags;
        break;
      default:
        return;
    }

    if (filterSet.has(filter)) {
      filterSet.delete(filter);
    } else {
      filterSet.add(filter);
    }

    // When a supercategory is selected/deselected, clear lower-level filters
    if (group === "supercategory") {
      activeCategories.clear();
      activeSubcategories.clear();
    }
    // When a category is selected/deselected, clear subcategory filters
    if (group === "category") {
      activeSubcategories.clear();
    }

    populateFilterButtons();
    renderActiveFilters();
    render();
  });

  homeBtn.addEventListener("click", () => switchView("dashboard"));
  allProblemsBtn.addEventListener("click", () => {
    activeCategories.clear();
    activeSupercategories.clear();
    switchView("all-problems");
  });
  viewReviewListBtn.addEventListener("click", () => {
    activeCategories.clear();
    activeSupercategories.clear();
    switchView("review");
  });

  // Filter panel toggles
  filterBtn.addEventListener("click", () => {
    document.getElementById("filter-panel").classList.add("open");
    overlay.classList.add("visible");
  });
  if (closeFilterPanelBtn) {
    closeFilterPanelBtn.addEventListener("click", () => {
      document.getElementById("filter-panel").classList.remove("open");
      overlay.classList.remove("visible");
    });
  }

  // Mobile menu toggles
  menuBtn.addEventListener("click", () => {
    mobileMenuPanel.classList.add("open");
    overlay.classList.add("visible");
  });
  closeMenuPanelBtn.addEventListener("click", () => {
    mobileMenuPanel.classList.remove("open");
    overlay.classList.remove("visible");
  });

  // Close all panels when clicking overlay
  overlay.addEventListener("click", () => {
    document.getElementById("filter-panel").classList.remove("open");
    mobileMenuPanel.classList.remove("open");
    overlay.classList.remove("visible");
  });

  topicHintFilter.addEventListener("change", (e) => {
    activeTopicHint = e.target.value;
    renderActiveFilters();
    render();
  });

  // Remove filter tag from the main display
  activeFiltersDisplay.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".remove-filter-btn");
    if (!removeBtn) return;
    const tag = removeBtn.closest("[data-group]");
    const group = tag.dataset.group;
    const filter = tag.dataset.filter;

    if (group === "supercategory") activeSupercategories.delete(filter);
    if (group === "category") activeCategories.delete(filter);
    if (group === "subcategory") activeSubcategories.delete(filter);
    if (group === "difficulty") activeDifficulty.delete(filter);
    if (group === "priority") activePriority.delete(filter);
    if (group === "topic") activeTopicHint = "All";
    if (group === "tags") activeTags.delete(filter);

    populateFilterButtons();
    renderActiveFilters();
    render();
  });

  searchInput.addEventListener("input", render);
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    savePreferences();
    render();
  });

  // Sync toggles and handle change
  function handleShowCompletedToggle(e) {
    showCompleted = e.target.checked;
    syncToggles();
    savePreferences();
    render();
  }
  showCompletedToggle.addEventListener("change", handleShowCompletedToggle);
  showCompletedToggleMobile.addEventListener(
    "change",
    handleShowCompletedToggle
  );

  function handleDarkModeToggle(e) {
    const isDark = e.target.checked;
    setDarkMode(isDark);
    syncToggles();
    savePreferences();
  }
  darkModeToggle.addEventListener("change", handleDarkModeToggle);
  darkModeToggleMobile.addEventListener("change", handleDarkModeToggle);

  randomProblemBtn.addEventListener("click", () => {
    const allVisibleProblemElements = document.querySelectorAll(".card");
    if (allVisibleProblemElements.length > 0) {
      const randomIndex = Math.floor(
        Math.random() * allVisibleProblemElements.length
      );
      const randomProblemCard = allVisibleProblemElements[randomIndex];

      randomProblemCard.scrollIntoView({ behavior: "smooth", block: "center" });

      randomProblemCard.classList.add("highlight");
      setTimeout(() => {
        randomProblemCard.classList.remove("highlight");
      }, 2000);
    } else {
      showToast("No problems match the current filters.");
    }
  });

  problemSections.addEventListener("click", (e) => {
    const cardToggler = e.target.closest(".card-toggler");
    const tabButton = e.target.closest(".tab-btn");
    const langTabButton = e.target.closest(".lang-tab-btn");
    const checkbox = e.target.closest(".progress-checkbox");
    const hintToggler = e.target.closest(".hint-toggler");
    const reviewBtn = e.target.closest(".review-later-btn");

    if (reviewBtn) {
      const problemId = reviewBtn.closest(".card").dataset.problemId;
      if (reviewLaterProblems.has(problemId)) {
        reviewLaterProblems.delete(problemId);
        reviewBtn.classList.remove("fas", "text-teal-500");
        reviewBtn.classList.add("far", "text-slate-500");
      } else {
        reviewLaterProblems.add(problemId);
        reviewBtn.classList.add("fas", "text-teal-500");
        reviewBtn.classList.remove("far", "text-slate-500");
      }
      savePreferences();
      updateProgressBars();
      if (currentView === "review") {
        render();
      }
    }

    if (checkbox) {
      const problemId = checkbox.dataset.problemId;
      const card = checkbox.closest(".card");
      if (checkbox.checked) {
        completedProblems.add(problemId);
        card.classList.add("completed");
      } else {
        completedProblems.delete(problemId);
        card.classList.remove("completed");
      }
      savePreferences();
      if (!showCompleted) {
        render();
      } else {
        updateProgressBars();
        renderSidebar();
      }
    }

    if (cardToggler) {
      const card = cardToggler.closest(".card");
      card.classList.toggle("open");
      card
        .querySelector("svg.transition-transform")
        .classList.toggle("rotate-180");
    }

    if (tabButton) {
      const cardContent = tabButton.closest(".card-content");
      const targetTabName = tabButton.dataset.tab;
      cardContent.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.classList.remove("active");
        btn.classList.add("text-slate-500", "hover:text-slate-700");
      });
      tabButton.classList.add("active");
      tabButton.classList.remove("text-slate-500", "hover:text-slate-700");

      cardContent.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.toggle(
          "hidden",
          content.dataset.tabContent !== targetTabName
        );
      });

      if (targetTabName.startsWith("solution-")) {
        const firstLangButton = cardContent.querySelector(
          `[data-tab-content="${targetTabName}"] .lang-tab-btn`
        );
        if (firstLangButton) {
          firstLangButton.click();
        }
      }
    }

    if (langTabButton) {
      const solutionContent = langTabButton.closest(".tab-content");
      const language = langTabButton.dataset.lang;
      solutionContent
        .querySelectorAll(".lang-tab-btn")
        .forEach((btn) => btn.classList.remove("active-lang"));
      langTabButton.classList.add("active-lang");
      solutionContent
        .querySelectorAll(".code-blocks-container .code-block")
        .forEach((block) =>
          block.classList.toggle("hidden", block.dataset.lang !== language)
        );
      Prism.highlightAll();
    }

    if (hintToggler) {
      const hintContent = hintToggler.nextElementSibling;
      const svg = hintToggler.querySelector("svg");
      const isOpen = hintContent.style.maxHeight !== "0px";

      hintContent.style.maxHeight = isOpen
        ? "0px"
        : `${hintContent.scrollHeight}px`;
      svg.classList.toggle("rotate-180", !isOpen);
    }
  });

  clearFiltersBtn.addEventListener("click", () => {
    const isCategoryView =
      currentView === "problems" && activeCategories.size > 0;
    const isSuperCategoryView =
      currentView === "supercategory" && activeSupercategories.size > 0;

    if (!isSuperCategoryView) {
      activeSupercategories.clear();
    }
    if (!isCategoryView) {
      activeCategories.clear();
    }

    activeSubcategories.clear();
    activeDifficulty.clear();
    activePriority.clear();
    activeTags.clear();
    activeTopicHint = "All";
    searchInput.value = "";
    populateFilterButtons();
    renderActiveFilters();
    render();
  });
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // Define DOM elements here to ensure they exist
  navigation = document.getElementById("navigation");
  mobileNavigation = document.getElementById("mobile-navigation");
  problemSections = document.getElementById("problem-sections");
  searchInput = document.getElementById("search-input");
  sortSelect = document.getElementById("sort-select");
  showCompletedToggle = document.getElementById("show-completed-toggle");
  showCompletedToggleMobile = document.getElementById(
    "show-completed-toggle-mobile"
  );
  darkModeToggle = document.getElementById("dark-mode-toggle");
  darkModeToggleMobile = document.getElementById("dark-mode-toggle-mobile");
  randomProblemBtn = document.getElementById("random-problem-btn");
  homeBtn = document.getElementById("home-btn");
  headerActions = document.getElementById("header-actions");
  filterBtn = document.getElementById("filter-btn");
  filterPanel = document.getElementById("filter-panel");
  closeFilterPanelBtn = document.getElementById("close-filter-panel");
  clearFiltersBtn = document.getElementById("clear-filters-btn");
  menuBtn = document.getElementById("menu-btn");
  mobileMenuPanel = document.getElementById("mobile-menu-panel");
  closeMenuPanelBtn = document.getElementById("close-menu-panel");
  overlay = document.getElementById("overlay");
  activeFiltersDisplay = document.getElementById("active-filters-display");
  overallProgressBar = document.getElementById("overall-progress-bar");
  overallProgressText = document.getElementById("overall-progress-text");
  reviewLaterCount = document.getElementById("review-later-count");
  viewReviewListBtn = document.getElementById("view-review-list-btn");
  allProblemsBtn = document.getElementById("all-problems-btn");
  categoryFiltersContainer = document.getElementById(
    "category-filters-container"
  );
  categoryFilters = document.getElementById("category-filters");
  subcategoryFiltersContainer = document.getElementById(
    "subcategory-filters-container"
  );
  subcategoryFilters = document.getElementById("subcategory-filters");
  difficultyFiltersContainer = document.querySelector(
    "#difficulty-filters div"
  );
  priorityFiltersContainer = document.querySelector("#priority-filters div");
  tagsFiltersContainer = document.querySelector("#tags-filters div");
  topicHintFilter = document.getElementById("topic-hint-filter");
  dashboardView = document.getElementById("dashboard-view");
  problemsView = document.getElementById("problems-view");
  emptyState = document.getElementById("empty-state");
  dashboardCategories = document.getElementById("dashboard-categories");
  mainHeaderTitle = document.getElementById("main-header-title");
  mainHeaderSubtitle = document.getElementById("main-header-subtitle");
  toast = document.getElementById("toast");
  categoryInfoHeader = document.getElementById("category-info-header");
  categoryInfoTitle = document.getElementById("category-info-title");
  categoryInfoDesc = document.getElementById("category-info-desc");
  categoryInfoTips = document.getElementById("category-info-tips");

  loadPreferences();
  populateFilterButtons();
  renderActiveFilters();
  renderSidebar();
  renderDashboard();
  updateProgressBars();
  switchView("dashboard");
  initializeEventListeners();
});
