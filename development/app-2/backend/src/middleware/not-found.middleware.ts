import { Request, Response, NextFunction } from 'express';

export function notFoundHandler(req: Request, res: Response, next: NextFunction) {
  res.status(404).json({
    error: 'Not Found',
    message: `The requested resource ${req.url} was not found`,
  });
}
