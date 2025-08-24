// mapMcqQuestion.js - transforms a raw MCQ/MSQ question spec into unified problem shape
export function mapMcqQuestion(q) {
  return {
    name: q.text,
    difficultyLevel: q.difficulty,
    prepPriority: 'Core Concept',
    description: q.text,
    exampleTestCase: { input: '', output: '' },
    followUp: [],
    topicHints: [],
    tags: q.tags || [],
    questionLink: null,
    similarQuestions: [],
    hints: q.hints || [],
    solutions: [],
    mcqMeta: {
      type: q.type,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      keyConcept: q.keyConcept || null,
      solutionSteps: q.solution || []
    }
  };
}
