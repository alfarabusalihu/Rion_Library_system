import { ZodError } from "zod";
import { ValidationError, formatZodErrors } from "../utils/errors.js";

/**
 * Middleware to validate requests using Zod schemas
 * @param {ZodSchema} schema - Zod schema to validate against
 */
export const validate = (schema) => {
  return async (req, res, next) => {
    try {
      // Validate request against schema
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      // If validation passes, continue to next middleware
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Format Zod errors into a readable format
        const formattedErrors = formatZodErrors(error);
        
        // Create validation error with formatted errors
        return next(
          new ValidationError(
            "Request validation failed",
            formattedErrors
          )
        );
      }

      // If it's not a Zod error, pass it to error handler
      next(error);
    }
  };
};

/**
 * Simpler validation for single field
 * @param {string} field - Field name (body, query, params)
 * @param {ZodSchema} schema - Zod schema
 */
export const validateField = (field, schema) => {
  return async (req, res, next) => {
    try {
      await schema.parseAsync(req[field]);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = formatZodErrors(error);
        return next(
          new ValidationError(
            `${field} validation failed`,
            formattedErrors
          )
        );
      }
      next(error);
    }
  };
};

export default validate;
