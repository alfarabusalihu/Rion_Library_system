// Custom Error Classes for Better Error Handling
// Base API Error Class
export class ApiError extends Error {
  constructor(statusCode, message, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.success = false;
    this.errors = errors;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

// 400 - Bad Request
export class BadRequestError extends ApiError {
  constructor(message = "Bad request", errors = null) {
    super(400, message, errors);
  }
}

// 401 - Unauthorized
export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized - Authentication required") {
    super(401, message);
  }
}

// 403 - Forbidden
export class ForbiddenError extends ApiError {
  constructor(message = "Forbidden - Insufficient permissions") {
    super(403, message);
  }
}

// 404 - Not Found
export class NotFoundError extends ApiError {
  constructor(resource = "Resource") {
    super(404, `${resource} not found`);
  }
}

// 409 - Conflict
export class ConflictError extends ApiError {
  constructor(message = "Resource already exists") {
    super(409, message);
  }
}

// 422 - Validation Error
export class ValidationError extends ApiError {
  constructor(message = "Validation failed", errors = null) {
    super(422, message, errors);
  }
}

// 500 - Internal Server Error
export class InternalServerError extends ApiError {
  constructor(message = "Internal server error") {
    super(500, message);
  }
}

// Helper function to format Zod errors
export const formatZodErrors = (zodError) => {
  return zodError.errors.map((err) => ({
    field: err.path.join("."),
    message: err.message,
  }));
};
