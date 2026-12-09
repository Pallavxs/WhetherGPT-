import { sendSuccess } from '../../utils/apiResponse.js';
import {
  deleteConversation,
  getConversationWithMessages,
  listUserConversations,
  sendChatMessage,
  updateConversationTitle,
} from './conversation.service.js';

export async function postMessage(req, res, next) {
  try {
    const result = await sendChatMessage({
      userId: req.user._id,
      conversationId: req.body.conversationId || null,
      message: req.body.message,
      locationContext: req.body.locationContext || null,
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: 'Message processed',
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

export async function getConversations(req, res, next) {
  try {
    const conversations = await listUserConversations(req.user._id);
    return sendSuccess(res, {
      message: 'Conversations retrieved',
      data: { conversations },
    });
  } catch (err) {
    next(err);
  }
}

export async function getConversation(req, res, next) {
  try {
    const data = await getConversationWithMessages(req.params.id, req.user._id);
    return sendSuccess(res, {
      message: 'Conversation retrieved',
      data,
    });
  } catch (err) {
    next(err);
  }
}

export async function patchConversation(req, res, next) {
  try {
    const conversation = await updateConversationTitle(
      req.params.id,
      req.user._id,
      req.body.title
    );
    return sendSuccess(res, {
      message: 'Conversation updated',
      data: { conversation },
    });
  } catch (err) {
    next(err);
  }
}

export async function removeConversation(req, res, next) {
  try {
    await deleteConversation(req.params.id, req.user._id);
    return sendSuccess(res, {
      message: 'Conversation deleted',
      data: null,
    });
  } catch (err) {
    next(err);
  }
}
