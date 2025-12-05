import User from '#models/User.js';

/**
 * Find a user by phone or email
 */
export const findByPhoneOrEmail = async (phone, email) => {
  return await User.findOne({ $or: [ { phone }, { email } ] });
};

export const findByEmail = async (email) => {
  return await User.findOne({ email });
};

export const findByGoogleId = async (googleId) => {
  return await User.findOne({ googleId });
};

/**
 * Create a new user
 */
export const createUser = async ({ name, phone, password, email }) => {
  const user = new User({ name, phone, password, email });
  await user.save();
  return user;
};

export const updateUserGoogleId = async (userId, googleId) => {
  return await User.findByIdAndUpdate(
    userId,
    { googleId, provider: 'google' },
    { new: true }
  );
};

export const getUserById = async (userId) => {
  return await User.findById(userId);
};