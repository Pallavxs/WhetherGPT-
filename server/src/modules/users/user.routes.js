import { Router } from 'express';
import { body } from 'express-validator';
import { protect } from '../../middlewares/authMiddleware.js';
import { validateRequest } from '../../middlewares/validateRequest.js';
import { getProfile, updateProfile } from './user.controller.js';

const router = Router();

const ALLOWED_PROFILE_FIELDS = new Set(['name', 'avatar']);

const profileUpdateValidation = [
  body().custom((value, { req }) => {
    const keys = Object.keys(req.body || {});
    if (keys.length === 0) {
      throw new Error('At least one profile field (name or avatar) is required');
    }
    const invalidFields = keys.filter((key) => !ALLOWED_PROFILE_FIELDS.has(key));
    if (invalidFields.length > 0) {
      throw new Error(`Unsupported fields cannot be updated: ${invalidFields.join(', ')}`);
    }
    return true;
  }),
  body('name')
    .optional()
    .isString()
    .withMessage('Name must be a string')
    .trim()
    .notEmpty()
    .withMessage('Name cannot be empty')
    .isLength({ min: 2, max: 80 })
    .withMessage('Name must be between 2 and 80 characters'),
  body('avatar')
    .optional()
    .isString()
    .withMessage('Avatar must be a string')
    .trim()
    .isLength({ max: 500 })
    .withMessage('Avatar URL cannot exceed 500 characters'),
];

router.use(protect);
router.get('/profile', getProfile);
router.patch('/profile', profileUpdateValidation, validateRequest, updateProfile);

export default router;
