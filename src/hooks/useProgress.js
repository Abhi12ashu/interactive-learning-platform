import { useLearning } from "../context/LearningContext";

export const useProgress = (courseId) => {
  const { progress, enrolledCourses } = useLearning();

  const courseProgress = progress[courseId] || { completed: 0, total: 0 };
  const isEnrolled = enrolledCourses.some((course) => course.id === courseId);
  const progressPercentage =
    courseProgress.total > 0
      ? (courseProgress.completed / courseProgress.total) * 100
      : 0;

  return {
    isEnrolled,
    completed: courseProgress.completed,
    total: courseProgress.total,
    percentage: progressPercentage,
    hasProgress: courseProgress.total > 0,
  };
};
