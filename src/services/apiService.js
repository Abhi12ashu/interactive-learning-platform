import { API_ENDPOINTS } from "../config/api";

class ApiService {
  constructor() {
    // Use environment variable for production, fallback to localhost for development
    this.baseURL =
      import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    // Get token from localStorage for authenticated requests
    const token = localStorage.getItem("token");

    const config = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    if (config.body && typeof config.body === "object") {
      config.body = JSON.stringify(config.body);
    }

    try {
      console.log(`🔄 API Call: ${config.method || "GET"} ${url}`);
      if (config.body) {
        console.log(`📦 Request Body:`, config.body);
      }

      const response = await fetch(url, config);

      // Handle unauthorized responses (token expired)
      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("unauthorized"));
        throw new Error("Session expired. Please login again.");
      }

      // First get the response as text
      const responseText = await response.text();

      let data;

      // Try to parse as JSON, but handle plain text errors
      if (responseText) {
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          // If it's not JSON, create an error object from the text
          console.log("⚠️ Response is not JSON, using text as error message");
          data = {
            message: responseText,
            error: responseText,
          };
        }
      } else {
        data = {};
      }

      if (!response.ok) {
        // Use the parsed error message or the raw text
        const errorMessage =
          data.error ||
          data.message ||
          responseText ||
          `HTTP ${response.status}: ${response.statusText}`;
        throw new Error(errorMessage);
      }

      console.log(`✅ API Success: ${url}`, data);
      return data;
    } catch (error) {
      console.error(`❌ API Error: ${url}`, error);

      // Handle network errors
      if (
        error.name === "TypeError" &&
        error.message.includes("Failed to fetch")
      ) {
        throw new Error(
          "Network error: Unable to connect to server. Please check your connection."
        );
      }

      throw error;
    }
  }

  // ============ AUTH METHODS ============
  async login(credentials) {
    const data = await this.request(API_ENDPOINTS.AUTH.LOGIN, {
      method: "POST",
      body: credentials,
    });

    // Store token if present in response
    if (data.token) {
      localStorage.setItem("token", data.token);
    }
    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
  }

  async register(userData) {
    const data = await this.request(API_ENDPOINTS.AUTH.REGISTER, {
      method: "POST",
      body: userData,
    });

    // Store token if present in response
    if (data.token) {
      localStorage.setItem("token", data.token);
    }
    if (data.user) {
      localStorage.setItem("user", JSON.stringify(data.user));
    }

    return data;
  }

  async checkUsername(username) {
    return this.request(
      `${API_ENDPOINTS.AUTH.CHECK_USERNAME}?username=${encodeURIComponent(
        username
      )}`
    );
  }

  async checkEmail(email) {
    return this.request(
      `${API_ENDPOINTS.AUTH.CHECK_EMAIL}?email=${encodeURIComponent(email)}`
    );
  }

  async logout() {
    // Clear local storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Optionally call backend logout endpoint if you have one
    try {
      await this.request("/auth/logout", { method: "POST" });
    } catch (error) {
      // Ignore errors for logout
      console.log("Logout endpoint not available");
    }
  }

  async getCurrentUser() {
    return this.request("/auth/me");
  }

  // ============ COURSE METHODS ============
  async getPublicCourses() {
    return this.request(API_ENDPOINTS.COURSES.PUBLIC);
  }

  async getAllCourses() {
    return this.request(API_ENDPOINTS.COURSES.ALL);
  }

  async getCourseById(id) {
    return this.request(`${API_ENDPOINTS.COURSES.BY_ID}/${id}`);
  }

  async createCourse(courseData) {
    return this.request(API_ENDPOINTS.COURSES.ALL, {
      method: "POST",
      body: courseData,
    });
  }

  async updateCourse(id, courseData) {
    return this.request(`${API_ENDPOINTS.COURSES.ALL}/${id}`, {
      method: "PUT",
      body: courseData,
    });
  }

  async deleteCourse(id) {
    return this.request(`${API_ENDPOINTS.COURSES.ALL}/${id}`, {
      method: "DELETE",
    });
  }

  async enrollInCourse(courseId) {
    return this.request(`${API_ENDPOINTS.COURSES.ALL}/${courseId}/enroll`, {
      method: "POST",
    });
  }

  async getMyCourses() {
    return this.request(`${API_ENDPOINTS.COURSES.ALL}/my-courses`);
  }

  // ============ CATEGORY METHODS ============
  async getCategories() {
    return this.request(API_ENDPOINTS.CATEGORIES);
  }

  async createCategory(categoryData) {
    return this.request(API_ENDPOINTS.CATEGORIES, {
      method: "POST",
      body: categoryData,
    });
  }

  // ============ USER METHODS ============
  async getUsers() {
    return this.request(API_ENDPOINTS.USERS);
  }

  async getUserById(id) {
    return this.request(`${API_ENDPOINTS.USERS}/${id}`);
  }

  async updateUserProfile(userData) {
    return this.request(`${API_ENDPOINTS.USERS}/profile`, {
      method: "PUT",
      body: userData,
    });
  }

  async changePassword(passwordData) {
    return this.request(`${API_ENDPOINTS.USERS}/change-password`, {
      method: "POST",
      body: passwordData,
    });
  }

  // ============ PROGRESS METHODS ============
  async getCourseProgress(courseId) {
    return this.request(`/progress/courses/${courseId}`);
  }

  async updateLessonProgress(courseId, lessonId, completed) {
    return this.request(`/progress/courses/${courseId}/lessons/${lessonId}`, {
      method: "POST",
      body: { completed },
    });
  }

  async getOverallProgress() {
    return this.request("/progress/overall");
  }

  // ============ UTILITY METHODS ============
  setAuthToken(token) {
    localStorage.setItem("token", token);
  }

  getAuthToken() {
    return localStorage.getItem("token");
  }

  clearAuth() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem("token");
  }

  // Get current user from localStorage
  getCurrentUserFromStorage() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  }
}

// Create a singleton instance
export const apiService = new ApiService();

// Optional: Add event listener for unauthorized responses
if (typeof window !== "undefined") {
  window.addEventListener("unauthorized", () => {
    apiService.clearAuth();
    // Redirect to login page if not already there
    if (!window.location.pathname.includes("/login")) {
      window.location.href = "/login";
    }
  });
}
