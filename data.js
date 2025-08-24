// data.js - processing helpers (no direct raw data imports here)
export function createProcessedProblem(prob, index) {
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
  mcqMeta: prob.mcqMeta || null,
  };
}

export function processRawData(data) {
  const processedData = [];
  let problemIndexCounter = 1;

  data.forEach((categoryData) => {
    const newCategory = {
      section: categoryData.section || "dsa",
      supercategory: categoryData.supercategory,
      category: categoryData.category,
      description: categoryData.description,
      tips: categoryData.tips,
      problems: [],
      subcategories: [],
    };

    // Process top-level problems
    if (categoryData.problems) {
      newCategory.problems = categoryData.problems.map((prob) =>
        createProcessedProblem(prob, problemIndexCounter++)
      );
    }

    // Process sub-categories
    if (categoryData.subcategories) {
      newCategory.subcategories = categoryData.subcategories.map((subcat) => {
        const newSubcat = {
          name: subcat.name,
          problems: subcat.problems.map((prob) =>
            createProcessedProblem(prob, problemIndexCounter++)
          ),
        };
        return newSubcat;
      });
    }
    processedData.push(newCategory);
  });
  return processedData;
}
