import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { apiService } from "../services/apiService";
import AnimatedCard from "./ui/AnimatedCard";

const RealCoursesPreview = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const coursesData = await apiService.getPublicCourses();
      // Show only first 3 courses
      setCourses(coursesData.slice(0, 3));
    } catch (error) {
      console.error("Failed to load courses for preview:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 h-48 rounded-t-xl"></div>
            <div className="p-6 space-y-3">
              <div className="bg-gray-200 h-4 rounded"></div>
              <div className="bg-gray-200 h-4 rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {courses.map((course, index) => (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
        >
          <AnimatedCard className="overflow-hidden">
            <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative">
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold text-lg">{course.title}</h3>
                <p className="text-sm opacity-90">
                  {course.category?.name} • {course.difficulty}
                </p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm line-clamp-2">
                {course.description}
              </p>
              <div className="flex justify-between items-center mt-4">
                <span className="font-bold text-gray-900">${course.price}</span>
                <span className="text-sm text-gray-500">
                  {course.durationHours}h
                </span>
              </div>
            </div>
          </AnimatedCard>
        </motion.div>
      ))}
    </div>
  );
};

export default RealCoursesPreview;
