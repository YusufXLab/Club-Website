import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "",
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = window.localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

export const authAPI = {
    register: (data) => api.post("/api/auth/register", data),
    login: (data) => api.post("/api/auth/login", data),
    me: () => api.get("/api/auth/me"),
};

export const campaignAPI = {
    list: (params) => api.get("/api/campaigns/", { params }),
    get: (id) => api.get(`/api/campaigns/${id}`),
    create: (data) => api.post("/api/campaigns/", data),
    update: (id, data) => api.put(`/api/campaigns/${id}`, data),
    delete: (id) => api.delete(`/api/campaigns/${id}`),
    analytics: (id) => api.get(`/api/campaigns/${id}/analytics`),
};

export const companyAPI = {
    list: (params) => api.get("/api/companies/", { params }),
    get: (id) => api.get(`/api/companies/${id}`),
    create: (data) => api.post("/api/companies/", data),
    update: (id, data) => api.put(`/api/companies/${id}`, data),
    delete: (id) => api.delete(`/api/companies/${id}`),
    discover: (data) => api.post("/api/companies/discover", data),
    research: (id) => api.post(`/api/companies/${id}/research`),
};

export const contactAPI = {
    list: (params) => api.get("/api/contacts/", { params }),
    get: (id) => api.get(`/api/contacts/${id}`),
    create: (data) => api.post("/api/contacts/", data),
    update: (id, data) => api.put(`/api/contacts/${id}`, data),
    delete: (id) => api.delete(`/api/contacts/${id}`),
};

export const prospectAPI = {
    list: (params) => api.get("/api/prospects/", { params }),
    get: (id) => api.get(`/api/prospects/${id}`),
    create: (data) => api.post("/api/prospects/", data),
    update: (id, data) => api.put(`/api/prospects/${id}`, data),
    qualify: (id) => api.post(`/api/prospects/${id}/qualify`),
};

export const outreachAPI = {
    messages: (params) => api.get("/api/outreach/messages", { params }),
    getMessage: (id) => api.get(`/api/outreach/messages/${id}`),
    updateMessage: (id, data) => api.put(`/api/outreach/messages/${id}`, data),
    approve: (id) => api.post(`/api/outreach/approve/${id}`),
    reject: (id) => api.post(`/api/outreach/reject/${id}`),
    send: (id) => api.post(`/api/outreach/send/${id}`),
    conversations: (params) => api.get("/api/outreach/conversations", { params }),
    addConversation: (data) => api.post("/api/outreach/conversations", data),
};

export const dashboardAPI = {
    stats: () => api.get("/api/dashboard/stats"),
};

export const workspaceAPI = {
    chat: (data) => api.post("/api/workspace/assistant/chat", data),
    automations: () => api.get("/api/workspace/automations"),
    createAutomation: (data) => api.post("/api/workspace/automations", data),
    generateAutomation: (data) => api.post("/api/workspace/automations/generate", data),
    updateAutomation: (id, data) => api.patch(`/api/workspace/automations/${id}`, data),
    deleteAutomation: (id) => api.delete(`/api/workspace/automations/${id}`),
};

export const aiAPI = {
    collaborationIdeas: (data) => api.post("/api/ai/collaboration-ideas", data),
    linkedinMessage: (data) => api.post("/api/ai/linkedin-message", data),
    email: (data) => api.post("/api/ai/email", data),
};

export default api;
