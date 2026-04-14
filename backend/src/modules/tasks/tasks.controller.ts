import { Response, NextFunction } from 'express';
import Task from '../../models/Task';
import { sendResponse } from '../../utils/apiResponse';
import { AppError } from '../../middleware/errorMiddleware';
import redis from '../../config/redis';
import logger from '../../utils/logger';

const CACHE_TTL = 3600; // 1 hour

export const createTask = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { title, description, status, priority } = req.body;
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      user: req.user._id,
    });

    // Invalidate cache
    const cacheKey = req.user.role === 'ADMIN' ? 'tasks:all' : `tasks:${req.user._id}`;
    await redis.del(cacheKey);
    if (req.user.role === 'ADMIN') await redis.del(`tasks:${req.user._id}`);

    sendResponse(res, 201, 'Task created successfully', task);
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req: any, res: Response, next: NextFunction) => {
  try {
    let query: any = {};
    const cacheKey = req.user.role === 'ADMIN' ? 'tasks:all' : `tasks:${req.user._id}`;

    // Try to get from cache
    const cachedTasks = await redis.get(cacheKey);
    if (cachedTasks) {
      logger.info(`Cache hit for ${cacheKey}`);
      return sendResponse(res, 200, 'Tasks retrieved successfully (from cache)', JSON.parse(cachedTasks));
    }

    logger.info(`Cache miss for ${cacheKey}`);

    // Regular users see only their tasks, admins see all
    if (req.user.role !== 'ADMIN') {
      query.user = req.user._id;
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });

    // Store in cache
    await redis.setex(cacheKey, CACHE_TTL, JSON.stringify(tasks));

    sendResponse(res, 200, 'Tasks retrieved successfully', tasks);
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req: any, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return next(new AppError('Task not found', 404));
    }

    // Access check: owner or admin
    if (task.user.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return next(new AppError('Not authorized to access this task', 403));
    }

    sendResponse(res, 200, 'Task retrieved successfully', task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: any, res: Response, next: NextFunction) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) {
      return next(new AppError('Task not found', 404));
    }

    // Access check
    if (task.user.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return next(new AppError('Not authorized to update this task', 403));
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    // Invalidate cache
    const cacheKey = req.user.role === 'ADMIN' ? 'tasks:all' : `tasks:${req.user._id}`;
    await redis.del(cacheKey);

    sendResponse(res, 200, 'Task updated successfully', updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: any, res: Response, next: NextFunction) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return next(new AppError('Task not found', 404));
    }

    // Access check
    if (task.user.toString() !== req.user._id.toString() && req.user.role !== 'ADMIN') {
      return next(new AppError('Not authorized to delete this task', 403));
    }

    await Task.findByIdAndDelete(req.params.id);

    // Invalidate cache
    const cacheKey = req.user.role === 'ADMIN' ? 'tasks:all' : `tasks:${req.user._id}`;
    await redis.del(cacheKey);

    sendResponse(res, 200, 'Task deleted successfully');
  } catch (error) {
    next(error);
  }
};
