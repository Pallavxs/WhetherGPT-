import { body, param } from 'express-validator';

export const sendMessageValidation = [
  body('conversationId')
    .optional({ nullable: true })
    .isMongoId()
    .withMessage('Invalid conversationId'),
  body('message')
    .isString()
    .withMessage('Message must be a string')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ max: 2000 })
    .withMessage('Message cannot exceed 2000 characters'),
  body('locationContext')
    .optional({ nullable: true })
    .isObject()
    .withMessage('locationContext must be an object'),
  body('locationContext.latitude')
    .optional()
    .isFloat({ min: -90, max: 90 })
    .withMessage('locationContext.latitude must be between -90 and 90'),
  body('locationContext.longitude')
    .optional()
    .isFloat({ min: -180, max: 180 })
    .withMessage('locationContext.longitude must be between -180 and 180'),
];

export const conversationIdValidation = [
  param('id').isMongoId().withMessage('Invalid conversation ID'),
];

export const updateTitleValidation = [
  ...conversationIdValidation,
  body('title')
    .isString()
    .withMessage('Title must be a string')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 120 })
    .withMessage('Title cannot exceed 120 characters'),
];
