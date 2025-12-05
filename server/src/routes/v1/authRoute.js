import express from 'express';
import { registerUser, loginUser, googleSync } from '#controllers/authController.js';
import validateMiddleware from '#middlewares/validateMiddleware.js';
import { registerSchema, loginSchema, googleSyncSchema } from '#validations/userValidation.js';

const router = express.Router();

router.post('/register', validateMiddleware(registerSchema), registerUser);
router.post('/login', validateMiddleware(loginSchema), loginUser);
router.post('/google-sync', validateMiddleware(googleSyncSchema), googleSync);

export default router;
