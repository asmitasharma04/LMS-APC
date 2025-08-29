////import axios from "axios";
////
////const api = axios.create({
////  baseURL: "http://localhost:8080/api",
////  headers: { "Content-Type": "application/json" },
////});
////
////export const registerUser = (payload) => api.post("/auth/register", payload);
////export const loginUser = (payload) => api.post("/auth/login", payload);
////
////export const getCourses = () => api.get("/courses");
////export const getCourse = (id) => api.get(/courses/${id});
////export const createCourse = (payload) => api.post("/courses", payload);
////export const updateCourse = (id, payload) => api.put(/courses/${id}, payload);
////export const deleteCourse = (id) => api.delete(/courses/${id});
//
//
//
//
//import axios from "axios";
//
//const api = axios.create({
//  baseURL: "http://localhost:8080/api",
//  headers: { "Content-Type": "application/json" },
//});
//
//export const registerUser = (payload) => api.post("/auth/register", payload);
//export const loginUser = (payload) => api.post("/auth/login", payload);
//
//export const getCourses = () => api.get("/courses");
//export const getCourse = (id) => api.get(`/courses/${id}`);
//export const createCourse = (payload) => api.post("/courses", payload);
//export const updateCourse = (id, payload) => api.put(`/courses/${id}`, payload);
//export const deleteCourse = (id) => api.delete(`/courses/${id}`);
//
//
//// assessments & questions
//export const createAssessment = (payload) => api.post("/assessments", payload);
//export const getAssessmentsByCourse = (courseId) => api.get(`/assessments/course/${courseId}`);
//export const getAssessment = (id) => api.get(`/assessments/${id}`);
//
//export const createQuestion = (payload) => api.post("/questions", payload);
//export const getQuestionsForAssessment = (assessmentId) => api.get(`/questions/assessment/${assessmentId}`);
//export const getQuestionsForAssessmentAdmin = (assessmentId) => api.get(`/questions/admin/assessment/${assessmentId}`);
//
//export const submitResult = (payload) => api.post("/results/submit", payload);


import axios from "axios";
import axiosRetry from "axios-retry";

// Create an Axios instance with base configuration
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
  timeout: 5000, // Set a timeout to prevent hanging requests
});

// Implement retry logic for transient errors
axiosRetry(api, {
  retries: 3, // Number of retry attempts
  retryDelay: axiosRetry.exponentialDelay, // Exponential backoff delay
  retryCondition: (error) => {
    // Retry on network errors or 5xx server errors
    return axiosRetry.isNetworkOrIdempotentRequestError(error) || error.response?.status >= 500;
  },
});

// Interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.message || error.message || "An unknown error occurred.";
    console.error("API Error:", errorMessage);
    return Promise.reject(new Error(errorMessage));
  }
);

// User authentication endpoints
export const registerUser = (payload) => api.post("/auth/register", payload);
export const loginUser = (payload) => api.post("/auth/login", payload);

// Course management endpoints
export const getCourses = () => api.get("/courses");
export const getCourse = (id) => api.get(`/courses/${id}`);
export const createCourse = (payload) => api.post("/courses", payload);
export const updateCourse = (id, payload) => api.put(`/courses/${id}`, payload);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);

// Assessment endpoints
export const createAssessment = (payload) => api.post("/assessments", payload);
export const getAssessmentsByCourse = (courseId) => api.get(`/assessments/course/${courseId}`);
export const getAssessment = (id) => api.get(`/assessments/${id}`);

// Question endpoints
export const createQuestion = (payload) => api.post("/questions", payload);
export const getQuestionsForAssessment = (assessmentId) => api.get(`/questions/assessment/${assessmentId}`);
export const getQuestionsForAssessmentAdmin = (assessmentId) => api.get(`/questions/admin/assessment/${assessmentId}`);

// Result submission endpoint
export const submitResult = (payload) => api.post("/results/submit", payload);
