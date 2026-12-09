import { ApiError } from '../../utils/ApiError.js';
import { generateWeatherReply } from '../../integrations/gemini/gemini.service.js';
import { Conversation, Message } from './conversation.model.js';

const HISTORY_LIMIT = 12;

function buildConversationTitle(message) {
  const cleaned = message.replace(/\s+/g, ' ').trim();
  return cleaned.length > 52 ? `${cleaned.slice(0, 49)}...` : cleaned;
}

export async function listUserConversations(userId) {
  return Conversation.find({ user: userId })
    .sort({ lastMessageAt: -1 })
    .limit(50)
    .lean();
}

export async function getConversationWithMessages(conversationId, userId) {
  const conversation = await Conversation.findOne({
    _id: conversationId,
    user: userId,
  }).lean();

  if (!conversation) {
    throw new ApiError(404, 'Conversation not found');
  }

  const messages = await Message.find({ conversation: conversation._id })
    .sort({ createdAt: 1 })
    .lean();

  return { conversation, messages };
}

export async function updateConversationTitle(conversationId, userId, title) {
  const conversation = await Conversation.findOneAndUpdate(
    { _id: conversationId, user: userId },
    { title: title.trim() },
    { new: true, runValidators: true }
  ).lean();

  if (!conversation) {
    throw new ApiError(404, 'Conversation not found');
  }

  return conversation;
}

export async function deleteConversation(conversationId, userId) {
  const conversation = await Conversation.findOneAndDelete({
    _id: conversationId,
    user: userId,
  });

  if (!conversation) {
    throw new ApiError(404, 'Conversation not found');
  }

  await Message.deleteMany({ conversation: conversation._id });
}

export async function sendChatMessage({
  userId,
  conversationId,
  message,
  locationContext = null,
}) {
  let conversation = null;
  let history = [];

  if (conversationId) {
    conversation = await Conversation.findOne({ _id: conversationId, user: userId });
    if (!conversation) {
      throw new ApiError(404, 'Conversation not found');
    }

    const recent = await Message.find({ conversation: conversation._id })
      .sort({ createdAt: -1 })
      .limit(HISTORY_LIMIT)
      .lean();
    history = recent.reverse();
  }

  const aiReply = await generateWeatherReply({
    history,
    message,
    locationContext,
  });

  if (!conversation) {
    conversation = await Conversation.create({
      user: userId,
      title: buildConversationTitle(message),
      lastMessageAt: new Date(),
    });
  } else {
    conversation.lastMessageAt = new Date();
    await conversation.save();
  }

  const userMessage = await Message.create({
    conversation: conversation._id,
    role: 'user',
    content: message,
  });

  const assistantMessage = await Message.create({
    conversation: conversation._id,
    role: 'assistant',
    content: aiReply.text,
    ...(aiReply.toolCalls.length > 0 && { toolCalls: aiReply.toolCalls }),
    ...(aiReply.weatherCards.length > 0 && { weatherCards: aiReply.weatherCards }),
    ...(aiReply.tokenUsage && { tokenUsage: aiReply.tokenUsage }),
  });

  return {
    conversation: conversation.toObject(),
    userMessage: userMessage.toObject(),
    assistantMessage: assistantMessage.toObject(),
  };
}
