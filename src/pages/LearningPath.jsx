import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Target, Clock, Award, Users, CheckCircle, Play } from "lucide-react";

const LearningPath = () => {
  const paths = [
    {
      title: "Frontend Developer",
      description: "Master modern frontend technologies and frameworks",
      duration: "6 months",
      level: "Beginner to Advanced",
      students: "2.5K+",
      color: "from-blue-500 to-cyan-500",
      courses: 12,
      progress: 0,
      skills: ["HTML/CSS", "JavaScript", "React", "TypeScript", "Next.js"],
    },
    {
      title: "Full Stack Developer",
      description: "Learn both frontend and backend development",
      duration: "9 months",
      level: "Intermediate to Advanced",
      students: "1.8K+",
      color: "from-purple-500 to-pink-500",
      courses: 18,
      progress: 0,
      skills: ["React", "Node.js", "MongoDB", "Express", "AWS"],
    },
    {
      title: "Data Science",
      description: "Become a data scientist with Python and ML",
      duration: "8 months",
      level: "Beginner to Advanced",
      students: "1.2K+",
      color: "from-green-500 to-teal-500",
      courses: 15,
      progress: 0,
      skills: ["Python", "Pandas", "ML", "Statistics", "Data Visualization"],
    },
  ];

  const recommendedPaths = [
    {
      title: "Mobile Developer",
      description: "Build iOS and Android apps",
      duration: "7 months",
      icon: Award,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "DevOps Engineer",
      description: "Master deployment and infrastructure",
      duration: "5 months",
      icon: Users,
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "UI/UX Designer",
      description: "Create beautiful user experiences",
      duration: "4 months",
      icon: Target,
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Learning Paths
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Structured learning journeys designed to take you from beginner to
            job-ready
          </p>
        </motion.div>

        {/* Main Learning Paths */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {paths.map((path, index) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
            >
              <div className={`h-2 bg-gradient-to-r ${path.color}`}></div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    {path.title}
                  </h3>
                  <Target className="text-gray-400" size={20} />
                </div>
                <p className="text-gray-600 mb-4">{path.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock size={16} className="mr-2" />
                    {path.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award size={16} className="mr-2" />
                    {path.level}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users size={16} className="mr-2" />
                    {path.students} students
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Skills you'll learn:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {path.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    {path.courses} courses
                  </span>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200">
                    <Play size={16} />
                    <span>Start Path</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recommended Paths */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Recommended Paths For You
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendedPaths.map((path, index) => {
              const Icon = path.icon;
              return (
                <motion.div
                  key={path.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${path.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  >
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {path.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {path.description}
                  </p>
                  <div className="text-sm text-gray-500">{path.duration}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mt-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Not sure which path to choose?
          </h2>
          <p className="text-gray-600 mb-6">
            Take our skill assessment to get personalized recommendations
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-200">
            Take Assessment
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default LearningPath;
