// config/api.js

// API Endpoints - FIXED to match your Spring Boot controllers
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/signin",
    REGISTER: "/auth/signup",
    CHECK_USERNAME: "/auth/check-username",
    CHECK_EMAIL: "/auth/check-email",
    LOGOUT: "/auth/logout",
    ME: "/auth/me",
  },
  COURSES: {
    PUBLIC: "/courses/public",
    ALL: "/courses",
    BY_ID: "/courses/public",
    ENROLL: "/courses/enroll",
    MY_COURSES: "/courses/my-courses",
  },
  CATEGORIES: "/categories",
  USERS: {
    BASE: "/users",
    PROFILE: "/users/profile",
    CHANGE_PASSWORD: "/users/change-password",
  },
  PROGRESS: {
    COURSE: "/progress/courses",
    OVERALL: "/progress/overall",
    LESSON: "/progress/lessons",
  },
};
