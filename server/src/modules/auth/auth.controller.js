import { sendSuccess } from '../../utils/apiResponse.js';
import { loginUser, registerUser } from './auth.service.js';

export async function register(req, res, next) {
  try {
    const result = await registerUser(req.body);
    return sendSuccess(res, {
      statusCode: 201,
      message: 'Registration successful',
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const result = await loginUser(req.body);
    return sendSuccess(res, {
      message: 'Login successful',
      data: result,
    });
  } catch (err) {
    next(err);
  }
}

export function getMe(req, res) {
  return sendSuccess(res, {
    message: 'Current user retrieved',
    data: { user: req.user.toJSON() },
  });
}

export function logout(_req, res) {
  // Stateless JWT remains valid until expiration unless token revocation is added.
  return sendSuccess(res, {
    message: 'Logout successful',
    data: null,
  });
}
