import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { authController } from '../controllers/auth.controller';
import { auth } from '../middleware/auth';

const router = Router();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const validateRegister = (req: Request, res: Response, next: NextFunction) => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.format() });
  }
  req.body = result.data;
  next();
};

router.post('/register', validateRegister, authController.register);
router.post('/login', authController.login);
router.get('/me', auth, authController.getMe);

export const authRoutes=router;