import type { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export interface ValidatedRequest extends Request {
  validatedData?: any;
}

export const validateRequest =
  (schema: ZodSchema) =>
  (req: ValidatedRequest, res: Response, next: NextFunction): void => {
    try {
      const validatedData = schema.parse(req.body);
      req.validatedData = validatedData;
      next();
    } catch (error: unknown) {
      if (error instanceof Error && "errors" in error) {
        const zodError = error as any;
        const errors: { [key: string]: string } = {};
        zodError.errors.forEach((err: any) => {
          const path = err.path.join(".");
          errors[path] = err.message;
        });
        res.status(400).json({ message: "Validation failed", errors });
        return;
      }
      res.status(400).json({ message: "Validation error" });
    }
  };
