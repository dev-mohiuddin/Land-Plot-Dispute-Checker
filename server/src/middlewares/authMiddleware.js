import jwt from 'jsonwebtoken';
import { globalResponse } from '#utils/globalResponsUtil.js';
import catchAsync from '#utils/catchAsyncUtil.js';
import User from '#models/User.js';

const authMiddleware = catchAsync(async (req, res, next) => {
  // Get token from cookie
  const token = req.cookies?.token;
  if (!token) {
    return globalResponse.error(res, 401, 'Authentication required. No token found.', null);
  }

  // Verify JWT
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
      ignoreExpiration: false,
    });
  } catch (err) {
    return globalResponse.error(res, 401, 'Invalid or expired token.', null);
  }

  // Find user in DB
  const user = await User.findById(decoded.id).select('+role +status');
  if (!user) {
    return globalResponse.error(res, 401, 'User not found.', null);
  }

  // Optionally check user status (active, banned, etc.)
  if (user.status && user.status !== 'active') {
    return globalResponse.error(res, 403, 'User account is not active.', null);
  }

  // Attach user to request
  req.user = user;
  next();
});

export default authMiddleware;
