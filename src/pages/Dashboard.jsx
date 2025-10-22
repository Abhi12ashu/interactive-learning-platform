import React from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  BookOpen,
  Trophy,
  Clock,
  TrendingUp,
  Calendar,
  Award,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      icon: BookOpen,
      label: "Courses Enrolled",
      value: "5",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Trophy,
      label: "Achievements",
      value: "12",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Clock,
      label: "Hours Learned",
      value: "48",
      color: "from-green-500 to-teal-500",
    },
    {
      icon: TrendingUp,
      label: "Current Streak",
      value: "7 days",
      color: "from-orange-500 to-red-500",
    },
  ];

  const recentCourses = [
    { title: "React Fundamentals", progress: 75, lastAccessed: "2 hours ago" },
    { title: "JavaScript Advanced", progress: 40, lastAccessed: "1 day ago" },
    { title: "Node.js Backend", progress: 20, lastAccessed: "3 days ago" },
  ];

  const achievements = [
    {
      name: "Fast Learner",
      icon: Award,
      description: "Complete 5 lessons in one day",
    },
    {
      name: "Consistent Scholar",
      icon: Calendar,
      description: "Learn for 7 consecutive days",
    },
    {
      name: "Quick Starter",
      icon: TrendingUp,
      description: "Finish first course",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 text-lg">
            Continue your learning journey and track your progress.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <Icon className="text-white" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Courses */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Courses
            </h2>
            <div className="space-y-4">
              {recentCourses.map((course, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {course.title}
                    </h3>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {course.progress}% complete
                    </p>
                  </div>
                  <span className="text-sm text-gray-500 ml-4">
                    {course.lastAccessed}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Achievements
            </h2>
            <div className="space-y-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                      <Icon className="text-white" size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {achievement.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors text-blue-700 font-semibold">
              Continue Learning
            </button>
            <button className="p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors text-green-700 font-semibold">
              Browse Courses
            </button>
            <button className="p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors text-purple-700 font-semibold">
              Set Goals
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
