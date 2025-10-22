import { useState, useMemo } from "react";
import { useLearning } from "../context/LearningContext";

export const useCourses = () => {
  const { courses, enrolledCourses } = useLearning();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const categories = useMemo(() => {
    return ["all", ...new Set(courses.map((course) => course.category))];
  }, [courses]);

  const difficulties = useMemo(() => {
    return ["all", "beginner", "intermediate", "advanced"];
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || course.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === "all" ||
        course.difficulty === selectedDifficulty;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [courses, searchTerm, selectedCategory, selectedDifficulty]);

  const enrolledCourseIds = useMemo(() => {
    return enrolledCourses.map((course) => course.id);
  }, [enrolledCourses]);

  return {
    courses: filteredCourses,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedDifficulty,
    setSelectedDifficulty,
    categories,
    difficulties,
    enrolledCourseIds,
    totalCourses: courses.length,
    filteredCount: filteredCourses.length,
  };
};
