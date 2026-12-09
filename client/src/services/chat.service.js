import { api } from './api.js';

export async function sendChatMessageRequest({ conversationId, message, locationContext }) {
  const response = await api.post('/chat', {
    ...(conversationId && { conversationId }),
    message,
    ...(locationContext && { locationContext }),
  });
  return response.data;
}

export async function fetchConversationsRequest() {
  const response = await api.get('/chat/conversations');
  return response.data;
}

export async function fetchConversationRequest(conversationId) {
  const response = await api.get(`/chat/conversations/${conversationId}`);
  return response.data;
}

export async function renameConversationRequest(conversationId, title) {
  const response = await api.patch(`/chat/conversations/${conversationId}`, { title });
  return response.data;
}

export async function deleteConversationRequest(conversationId) {
  const response = await api.delete(`/chat/conversations/${conversationId}`);
  return response.data;
}
