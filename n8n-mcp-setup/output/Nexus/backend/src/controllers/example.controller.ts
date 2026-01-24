import { Request, Response, NextFunction } from 'express';
import { ExampleService } from '../models/example.model';
import { successResponse, createdResponse, errorResponse } from '../utils/apiResponse';
import { HttpError } from '../middleware/errorHandler';

export const getAllExamples = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const examples = ExampleService.getAll();
    successResponse(res, examples, 'Examples retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const getExampleById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const example = ExampleService.getById(id);
    
    if (!example) {
      throw new HttpError('Example not found', 404);
    }
    
    successResponse(res, example, 'Example retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const createExample = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const example = ExampleService.create(req.body);
    createdResponse(res, example, 'Example created successfully');
  } catch (error) {
    next(error);
  }
};

export const updateExample = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const example = ExampleService.update(id, req.body);
    
    if (!example) {
      throw new HttpError('Example not found', 404);
    }
    
    successResponse(res, example, 'Example updated successfully');
  } catch (error) {
    next(error);
  }
};

export const deleteExample = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const success = ExampleService.delete(id);
    
    if (!success) {
      throw new HttpError('Example not found', 404);
    }
    
    successResponse(res, null, 'Example deleted successfully');
  } catch (error) {
    next(error);
  }
};