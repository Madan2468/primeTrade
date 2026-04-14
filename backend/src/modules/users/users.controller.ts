import { Response, NextFunction } from 'express';
import User from '../../models/User';
import { sendResponse } from '../../utils/apiResponse';
import { AppError } from '../../middleware/errorMiddleware';

export const getMe = async (req: any, res: Response, next: NextFunction) => {
  try {
    sendResponse(res, 200, 'User profile retrieved', req.user);
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req: any, res: Response, next: NextFunction) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    sendResponse(res, 200, 'Users retrieved successfully', users);
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { role } = req.body;
    if (!['USER', 'ADMIN'].includes(role)) {
      return next(new AppError('Invalid role', 400));
    }

    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    if (!user) {
      return next(new AppError('User not found', 404));
    }

    sendResponse(res, 200, 'User role updated successfully', user);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: any, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return next(new AppError('User not found', 404));
    }

    sendResponse(res, 200, 'User deleted successfully');
  } catch (error) {
    next(error);
  }
};
