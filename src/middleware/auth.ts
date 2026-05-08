import { type Request, type Response, type NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';

export interface AuthRequest extends Request {
  user?: {
    kd_user: string;
    email: string;
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: false,
      message: 'Unauthorized: No token provided',
    });
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token ?? '');

  if (!decoded) {
    return res.status(401).json({
      status: false,
      message: 'Unauthorized: Invalid or expired token',
    });
  }

  req.user = decoded;
  next();
};
