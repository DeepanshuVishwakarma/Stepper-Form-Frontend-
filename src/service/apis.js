export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const API = {
  createUser: "/api/users",
  updateUserName: (userId) => `/api/users/${userId}/name`,
  templates: "/api/form-templates",
  template: (templateId) => `/api/form-templates/${templateId}`,
  submissions: (userId) => `/api/users/${userId}/submissions`,
  submission: (userId, submissionId) =>
    `/api/users/${userId}/submissions/${submissionId}`,
  saveStep: (userId, submissionId, stepId) =>
    `/api/users/${userId}/submissions/${submissionId}/steps/${stepId}`,
  completeSubmission: (userId, submissionId) =>
    `/api/users/${userId}/submissions/${submissionId}/complete`,
  deleteSubmission: (userId, submissionId) =>
    `/api/users/${userId}/submissions/${submissionId}`,
};
