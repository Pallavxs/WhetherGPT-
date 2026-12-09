import { Router } from 'express';
import { env } from '../config/env.js';
import { getDatabaseHealth } from '../config/database.js';
import { sendSuccess } from '../utils/apiResponse.js';
import authRoutes from '../modules/auth/auth.routes.js';
import userRoutes from '../modules/users/user.routes.js';
import weatherRoutes from '../modules/weather/weather.routes.js';
import conversationRoutes from '../modules/conversations/conversation.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  return sendSuccess(res, {
    message: 'WeatherGPT API health status',
    data: {
      server: {
        status: 'ok',
        uptimeSeconds: Math.floor(process.uptime()),
        environment: env.NODE_ENV,
        timestamp: new Date().toISOString(),
      },
      database: getDatabaseHealth(),
      integrations: env.integrations,
    },
  });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/weather', weatherRoutes);
router.use('/chat', conversationRoutes);

export default router;
