import api from "./api";

export const askChatbot = async (question, sessionId) => {
  const { data } = await api.post("/chat/ask", { question, sessionId });
  return data;
};
