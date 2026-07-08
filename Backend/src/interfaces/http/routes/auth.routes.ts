import { Router } from 'express';
import { AuthController, loginSchema } from '../controllers/AuthController';
import { validate } from '../middleware/validate';
import { requireAdmin } from '../middleware/requireAdmin';
import { loginRateLimiter } from '../middleware/rateLimiter';

const router = Router();
const controller = new AuthController();

router.post('/login', loginRateLimiter, validate(loginSchema), (req, res, next) =>
  controller.login(req, res, next)
);

router.post('/logout', (req, res) => controller.logout(req, res));

router.get('/me', requireAdmin, (req, res) => controller.me(req, res));

export default router;
