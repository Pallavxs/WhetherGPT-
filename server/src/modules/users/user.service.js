import { ApiError } from '../../utils/ApiError.js';
import { User } from './user.model.js';

export async function getUserProfile(userId) {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  return user.toJSON();
}

export async function updateUserProfile(userId, updates) {
  const allowedUpdates = {};

  if (updates.name !== undefined) {
    allowedUpdates.name = updates.name.trim();
  }
  if (updates.avatar !== undefined) {
    allowedUpdates.avatar = updates.avatar.trim();
  }

  const user = await User.findByIdAndUpdate(userId, allowedUpdates, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user.toJSON();
}
