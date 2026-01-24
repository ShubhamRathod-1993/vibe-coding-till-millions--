import { Response } from 'express';

export const successResponse = (
  res: Response,
  data: any,
  message: string = 'Success',
  statusCode: number = 200
) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const createdResponse = (
  res: Response,
  data: any,
  message: string = 'Created',
  statusCode: number = 201
) => {
  res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  error: string,
  message: string = 'Error',
  statusCode: number = 400
) => {
  res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};