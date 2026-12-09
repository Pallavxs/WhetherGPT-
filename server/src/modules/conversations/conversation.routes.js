import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { protect } from '../../middlewares/authMiddleware.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import {
  getConversation,
  getConversations,
  patchConversation,
  postMessage,
  removeConversation,
} from './conversation.controller.js';
import {
  conversationIdValidation,
  sendMessageValidation,
  updateTitleValidation,
} from './conversation.validation.js';

const router = Router();

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many AI requests, please wait a few minutes and try again.',
  },
});

router.use(protect);

router.post('/', chatLimiter, sendMessageValidation, validateRequest, postMessage);
router.get('/conversations', getConversations);
router.get('/conversations/:id', conversationIdValidation, validateRequest, getConversation);
router.patch('/conversations/:id', updateTitleValidation, validateRequest, patchConversation);
router.delete('/conversations/:id', conversationIdValidation, validateRequest, removeConversation);

export default router;
