import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import * as taskController from '../controllers/task.controller';

// mergeParams exposes :projectId from the parent route
const router = Router({ mergeParams: true });

router.use(authenticate);

router.get('/', taskController.getTasks);
router.post('/', taskController.createTask);
router.get('/:taskId', taskController.getTask);
router.patch('/:taskId', taskController.updateTask);
router.delete('/:taskId', taskController.deleteTask);
router.get('/:taskId/activity', taskController.getTaskActivity);

export default router;
