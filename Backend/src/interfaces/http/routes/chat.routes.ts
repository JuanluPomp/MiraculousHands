import { Router } from 'express';
import { ChatController, createConversationSchema, sendMessageSchema } from '../controllers/ChatController';
import { validate } from '../middleware/validate';
import { chatRateLimiter } from '../middleware/rateLimiter';

const router = Router();
const controller = new ChatController();

router.post('/conversations', validate(createConversationSchema), (req, res, next) =>
  controller.createConversation(req, res, next)
);

router.get('/conversations/:id', (req, res, next) =>
  controller.getConversation(req, res, next)
);

router.post('/conversations/:id/messages', chatRateLimiter, validate(sendMessageSchema), (req, res, next) =>
  controller.sendMessage(req, res, next)
);

export default router;
