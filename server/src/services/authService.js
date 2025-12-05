import User from '#models/User.js';
import * as userRepository from '#repositories/userRepository.js';
import { hashPassword, comparePassword } from '#utils/bcryptUtil.js';
import { generateJWT } from '#utils/jwtUtil.js';
import throwError from '#utils/throwErrorUtil.js';
export const registerService = async ({ name, phone, password, email }) => {
  const existing = await userRepository.findByPhoneOrEmail(phone, email);
  if (existing) {
    throwError('User with this phone or email already exists.', 409);
  }
  const user = await userRepository.createUser({ name, phone, password, email });
  return user;
};

export const loginService = async ({ phone, password }) => {
  const user = await User.findOne({ phone }).select('+password');
  if (!user) {
    throwError('Invalid phone or password.', 401);
  }
  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throwError('Invalid phone or password.', 401);
  }
  const token = generateJWT({ id: user._id, email: user.email, role: user.role });
  return { token, user: { id: user._id, email: user.email, name: user.name, role: user.role } };
};

export const googleSyncService = async ({ name, email, googleId, image }) => {
  let user = await userRepository.findByEmail(email);
  
  if (user) {
    if (!user.googleId) {
      user = await userRepository.updateUserGoogleId(user._id, googleId);
    }
  } else {
    user = await User.create({ 
      name, 
      email, 
      googleId, 
      provider: 'google',
      profile: { avatar: image || null },
      isVerified: true,
      status: 'active'
    });
  }
  
  const token = generateJWT({ id: user._id, email: user.email, role: user.role });
  return { token, user: { id: user._id, email: user.email, name: user.name, role: user.role } };
};
