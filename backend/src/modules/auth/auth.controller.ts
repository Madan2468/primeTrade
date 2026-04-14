import { Request, Response, NextFunction } from 'express';
import User from '../../models/User';
import RefreshToken from '../../models/RefreshToken';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt';
import { sendResponse } from '../../utils/apiResponse';
import { AppError } from '../../middleware/errorMiddleware';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError('User already exists', 400));
    }

    const user = await User.create({ name, email, password, role });
    
    // Don't generate tokens here, require login for first time or auto-login
    sendResponse(res, 201, 'User registered successfully', {
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password', 401));
    }

    const accessToken = generateAccessToken(user._id.toString(), user.role);
    const refreshTokenValue = generateRefreshToken(user._id.toString());

    // Save refresh token to DB
    await RefreshToken.create({
      token: refreshTokenValue,
      user: user._id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    });

    sendResponse(res, 200, 'Login successful', {
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      accessToken,
      refreshToken: refreshTokenValue
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return next(new AppError('Refresh token required', 400));
    }

    const storedToken = await RefreshToken.findOne({ token: refreshToken });
    if (!storedToken) {
      return next(new AppError('Invalid refresh token', 403));
    }

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);

    if (!user) {
      return next(new AppError('User not found', 404));
    }

    const newAccessToken = generateAccessToken(user._id.toString(), user.role);

    sendResponse(res, 200, 'Token refreshed', { accessToken: newAccessToken });
  } catch (error) {
    next(new AppError('Invalid refresh token', 403));
  }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;
    await RefreshToken.deleteOne({ token: refreshToken });
    sendResponse(res, 200, 'Logged out successfully');
  } catch (error) {
    next(error);
  }
};
