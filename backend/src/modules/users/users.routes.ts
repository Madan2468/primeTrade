import { Router } from 'express';
import * as usersController from './users.controller';
import { protect, authorize } from '../../middleware/authMiddleware';

const router = Router();

router.use(protect);

router.get('/me', usersController.getMe);

// Admin only routes
router.get('/', authorize('ADMIN'), usersController.getAllUsers);
router.put('/:id/role', authorize('ADMIN'), usersController.updateUserRole);
router.delete('/:id', authorize('ADMIN'), usersController.deleteUser);

export default router;
