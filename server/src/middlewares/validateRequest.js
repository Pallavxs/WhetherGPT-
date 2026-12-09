import { validationResult } from 'express-validator';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const list = errors.array();
    return res.status(400).json({
      success: false,
      message: list[0]?.msg || 'Validation failed',
      errors: list,
    });
  }

  next();
};
