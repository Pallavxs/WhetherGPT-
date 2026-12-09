import { sendSuccess } from '../../utils/apiResponse.js';
import { getUserProfile, updateUserProfile } from './user.service.js';

export async function getProfile(req, res, next) {
  try {
    const user = await getUserProfile(req.user._id);
    return sendSuccess(res, {
      message: 'Profile retrieved',
      data: { user },
    });
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const user = await updateUserProfile(req.user._id, req.body);
    return sendSuccess(res, {
      message: 'Profile updated',
      data: { user },
    });
  } catch (err) {
    next(err);
  }
}
