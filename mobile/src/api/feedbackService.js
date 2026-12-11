import api from "./axios";
export const sendFeedback = (message) => api.post("/feedback", { message });
