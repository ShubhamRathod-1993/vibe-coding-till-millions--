import { z } from 'zod';

// Example model schema using Zod for validation
export const ExampleSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(3).max(100),
  description: z.string().min(10).max(500).optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Example = z.infer<typeof ExampleSchema>;

// Example data (in-memory store for demonstration)
let examples: Example[] = [
  {
    id: '1',
    name: 'Sample Example',
    description: 'This is a sample example item',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Example service methods
export const ExampleService = {
  getAll: (): Example[] => examples,
  
  getById: (id: string): Example | undefined => {
    return examples.find((example) => example.id === id);
  },
  
  create: (data: Omit<Example, 'id' | 'createdAt' | 'updatedAt'>): Example => {
    const newExample = {
      id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...data,
    };
    
    examples.push(newExample);
    return newExample;
  },
  
  update: (id: string, data: Partial<Omit<Example, 'id' | 'createdAt' | 'updatedAt'>>): Example | null => {
    const index = examples.findIndex((example) => example.id === id);
    
    if (index === -1) return null;
    
    examples[index] = {
      ...examples[index],
      ...data,
      updatedAt: new Date(),
    };
    
    return examples[index];
  },
  
  delete: (id: string): boolean => {
    const initialLength = examples.length;
    examples = examples.filter((example) => example.id !== id);
    return examples.length !== initialLength;
  },
};