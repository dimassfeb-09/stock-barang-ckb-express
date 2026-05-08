import { Router } from 'express';
import * as userController from '../controllers/userController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/profile', authMiddleware, userController.getProfile);
router.get('/', authMiddleware, userController.listUsers);
router.put('/update', authMiddleware, userController.update);
router.delete('/delete', authMiddleware, userController.remove);

export default router;
