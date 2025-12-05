import { registerService, loginService, googleSyncService } from '#services/authService.js';
import catchAsync from '#utils/catchAsyncUtil.js';

/**
 * Controller for user registration
 * @route POST /api/v1/auth/register
 */
export const registerUser = catchAsync(async (req, res) => {
  const { name, phone, password, email } = req.body;
  const user = await registerService({ name, phone, password, email });
  const userObj = user.toObject();
  delete userObj.password;
  res.success({
    message: 'Registration successful',
    data: userObj,
    statusCode: 201
  });
});

export const loginUser = catchAsync(async (req, res) => {
  const { phone, password } = req.body;
  const result = await loginService({ phone, password });
  res.success({
    message: 'Login successful',
    data: {
      token: result.token,
      user: result.user
    },
    statusCode: 200
  });
});

export const googleSync = catchAsync(async (req, res) => {
  const { name, email, googleId, image } = req.body;
  const result = await googleSyncService({ name, email, googleId, image });
  res.success({
    message: 'Google sync successful',
    data: {
      token: result.token,
      user: result.user
    },
    statusCode: 200
  });
});
