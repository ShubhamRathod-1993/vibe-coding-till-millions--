import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Validate based on request method
      if (req.method === 'GET') {
        req.query = schema.parse(req.query);
      } else if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
        req.body = schema.parse(req.body);
      }
      
      return next();
    } catch (error) {
      return next(error);
    }
  };
};