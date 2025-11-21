const API_BASE_URL = "http://localhost:8000/api";

export const api = {
  // Get all tasks
  getTasks: async () => {
    const response = await fetch(`${API_BASE_URL}/tasks/`);
    return response.json();
  },

  // Add a new task
  addTask: async (taskData) => {
    const response = await fetch(`${API_BASE_URL}/tasks/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData),
    });
    return response.json();
  },

  // Get AI Optimized Schedule
  getSchedule: async () => {
    const response = await fetch(`${API_BASE_URL}/schedule/generate`);
    return response.json();
  },

  // Chat with AI
  chatWithAI: async (message) => {
    const response = await fetch(`${API_BASE_URL}/chat/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    return response.json();
  }
};