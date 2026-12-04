import type {GradeLearningContent} from '../../types/learning';

/** Fields outside the authorized prose/question edit, captured before the edit. */
export function editorialProtectedProjection(bank: GradeLearningContent) {
  return {
    grade: bank.grade, sources: bank.sources, mcq: bank.mcq,
    caseStudies: bank.caseStudies, examScopes: bank.examScopes,
    lessons: bank.lessons.map(lesson => ({
      lessonId: lesson.lessonId, textbookAlignment: lesson.textbookAlignment,
      topics: lesson.topics.map(topic => ({
        id: topic.id, title: topic.title, headingLabel: topic.headingLabel, sourceIds: topic.sourceIds,
        subtopics: topic.subtopics?.map(part => ({title: part.title, sourceIds: part.sourceIds})),
      })),
      application: {title: lesson.application.title, sourceIds: lesson.application.sourceIds},
      studyGuide: lesson.studyGuide && {
        sourceIds: lesson.studyGuide.sourceIds,
        selfChecks: lesson.studyGuide.selfChecks.map(check => ({id: check.id, sourceIds: check.sourceIds})),
      },
      inquiryPath: lesson.inquiryPath && {
        sections: lesson.inquiryPath.sections.map(section => ({
          sectionId: section.sectionId, question: {id: section.question.id, sourceIds: section.question.sourceIds},
        })),
        reviewQuestions: lesson.inquiryPath.reviewQuestions.map(question => ({
          id: question.id, sourceIds: question.sourceIds,
        })),
      },
    })),
  };
}
