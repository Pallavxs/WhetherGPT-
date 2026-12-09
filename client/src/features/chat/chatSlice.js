import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  deleteConversationRequest,
  fetchConversationRequest,
  fetchConversationsRequest,
  renameConversationRequest,
  sendChatMessageRequest,
} from '../../services/chat.service.js';

export const fetchConversations = createAsyncThunk(
  'chat/fetchConversations',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchConversationsRequest();
      return response.data.conversations;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchConversation = createAsyncThunk(
  'chat/fetchConversation',
  async (conversationId, { rejectWithValue }) => {
    try {
      const response = await fetchConversationRequest(conversationId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ conversationId, message, locationContext }, { rejectWithValue }) => {
    try {
      const response = await sendChatMessageRequest({
        conversationId,
        message,
        locationContext,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const renameConversation = createAsyncThunk(
  'chat/renameConversation',
  async ({ conversationId, title }, { rejectWithValue }) => {
    try {
      const response = await renameConversationRequest(conversationId, title);
      return response.data.conversation;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteConversation = createAsyncThunk(
  'chat/deleteConversation',
  async (conversationId, { rejectWithValue }) => {
    try {
      await deleteConversationRequest(conversationId);
      return conversationId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  conversations: [],
  activeConversation: null,
  messages: [],
  loading: false,
  sending: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    startNewConversation(state) {
      state.activeConversation = null;
      state.messages = [];
      state.error = null;
    },
    clearChatError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchConversations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload;
      })
      .addCase(fetchConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load conversations';
      })
      .addCase(fetchConversation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.activeConversation = action.payload.conversation;
        state.messages = action.payload.messages;
      })
      .addCase(fetchConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load conversation';
      })
      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false;
        const { conversation, userMessage, assistantMessage } = action.payload;
        state.activeConversation = conversation;
        state.messages.push(userMessage, assistantMessage);

        const existingIndex = state.conversations.findIndex((c) => c._id === conversation._id);
        if (existingIndex !== -1) {
          state.conversations.splice(existingIndex, 1);
        }
        state.conversations.unshift(conversation);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload || 'Failed to send message';
      })
      .addCase(renameConversation.fulfilled, (state, action) => {
        const updated = action.payload;
        const idx = state.conversations.findIndex((c) => c._id === updated._id);
        if (idx !== -1) {
          state.conversations[idx] = updated;
        }
        if (state.activeConversation?._id === updated._id) {
          state.activeConversation = updated;
        }
      })
      .addCase(deleteConversation.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.conversations = state.conversations.filter((c) => c._id !== deletedId);
        if (state.activeConversation?._id === deletedId) {
          state.activeConversation = null;
          state.messages = [];
        }
      })
      .addCase(deleteConversation.rejected, (state, action) => {
        state.error = action.payload || 'Failed to delete conversation';
      });
  },
});

export const { startNewConversation, clearChatError } = chatSlice.actions;

export const selectConversations = (state) => state.chat.conversations;
export const selectActiveConversation = (state) => state.chat.activeConversation;
export const selectMessages = (state) => state.chat.messages;
export const selectChatLoading = (state) => state.chat.loading;
export const selectChatSending = (state) => state.chat.sending;
export const selectChatError = (state) => state.chat.error;

export default chatSlice.reducer;
