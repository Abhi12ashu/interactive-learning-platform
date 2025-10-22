// src/context/LearningContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from "react";
import { learningData } from "../data/mockData";

const LearningContext = createContext();

const initialState = {
  user: null,
  courses: [],
  enrolledCourses: [],
  progress: {},
  achievements: [],
  currentLesson: null,
  isAuthenticated: false,
};

function learningReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case "ENROLL_COURSE":
      return {
        ...state,
        enrolledCourses: [...state.enrolledCourses, action.payload],
        progress: {
          ...state.progress,
          [action.payload.id]: {
            completed: 0,
            total: action.payload.lessons.length,
          },
        },
      };
    case "COMPLETE_LESSON":
      const courseId = action.payload.courseId;
      const courseProgress = state.progress[courseId];
      return {
        ...state,
        progress: {
          ...state.progress,
          [courseId]: {
            ...courseProgress,
            completed: courseProgress.completed + 1,
          },
        },
      };
    case "UNLOCK_ACHIEVEMENT":
      return {
        ...state,
        achievements: [...state.achievements, action.payload],
      };
    case "LOAD_DATA":
      return {
        ...state,
        courses: action.payload.courses,
      };
    default:
      return state;
  }
}

export function LearningProvider({ children }) {
  const [state, dispatch] = useReducer(learningReducer, initialState);

  useEffect(() => {
    dispatch({ type: "LOAD_DATA", payload: learningData });
  }, []);

  const login = (userData) => {
    dispatch({ type: "LOGIN", payload: userData });
  };

  const enrollCourse = (course) => {
    dispatch({ type: "ENROLL_COURSE", payload: course });
  };

  const completeLesson = (courseId, lessonId) => {
    dispatch({ type: "COMPLETE_LESSON", payload: { courseId, lessonId } });
  };

  const unlockAchievement = (achievement) => {
    dispatch({ type: "UNLOCK_ACHIEVEMENT", payload: achievement });
  };

  return (
    <LearningContext.Provider
      value={{
        ...state,
        login,
        enrollCourse,
        completeLesson,
        unlockAchievement,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error("useLearning must be used within a LearningProvider");
  }
  return context;
};
