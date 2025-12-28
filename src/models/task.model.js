import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().min(1, 'Description is required').max(1000, 'Description too long'),
});

export const taskUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().min(1).max(1000).optional(),
  status: z.enum(['pending', 'in_progress', 'completed']).optional(),
  category: z.enum(['scheduling', 'finance', 'technical', 'safety', 'general']).optional(),
  priority: z.enum(['high', 'medium', 'low']).optional(),
});

export const validateTask = (data) => {
  return taskSchema.parse(data);
};
 
export const validateTaskUpdate = (data) => {
  return taskUpdateSchema.parse(data);
};