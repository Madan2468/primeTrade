import { Router } from 'express';
import * as tasksController from './tasks.controller';
import { protect } from '../../middleware/authMiddleware';
import { validate } from '../../middleware/validateMiddleware';
import { createTaskSchema, updateTaskSchema } from './tasks.validation';

const router = Router();

// All task routes are protected
router.use(protect);

router.post('/', validate(createTaskSchema), tasksController.createTask);
router.get('/', tasksController.getTasks);
router.get('/:id', tasksController.getTaskById);
router.put('/:id', validate(updateTaskSchema), tasksController.updateTask);
router.delete('/:id', tasksController.deleteTask);

export default router;
