import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Heart, Mail, Twitter, Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen size={16} className="text-white" />
              </div>
              <span className="text-xl font-bold">LearnHub</span>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering learners worldwide with interactive and engaging
              educational experiences.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="/"
                  className="transition-colors block"
                >
                  Home
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="/courses"
                  className="transition-colors block"
                >
                  Courses
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="/learning-path"
                  className="transition-colors block"
                >
                  Learning Path
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="/dashboard"
                  className="transition-colors block"
                >
                  Dashboard
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Web Development
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Data Science
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Design
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Business
                </motion.a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Help Center
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Contact Us
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Privacy Policy
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5, color: "#ffffff" }}
                  href="#"
                  className="transition-colors block"
                >
                  Terms of Service
                </motion.a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm flex items-center">
            Made with{" "}
            <Heart
              size={16}
              className="mx-1 text-red-500"
              fill="currentColor"
            />{" "}
            by Abhishek
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            © 2024 LearnHub. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
