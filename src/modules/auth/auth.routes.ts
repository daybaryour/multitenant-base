import { Router } from 'express';
import { container } from '../../core/di/container';

import { validate } from "../../middleware/validation.middleware";
import { signupSchema, loginSchema,refreshSchema } from './auth.validation';

import { authMiddleware } from '../../middleware/auth.middleware';
import { tenantMiddleware } from '../../middleware/tenant.middleware';

const router = Router();

const { authController } = container;



// Signup (tenant-aware)
router.post("/signup", validate(signupSchema), authController.signup);
router.post( "/login", validate(loginSchema), authController.login );
router.post("/refresh", validate(refreshSchema), authController.refresh);


// Logout
router.post("/logout", authMiddleware, tenantMiddleware, authController.logout);

export default router;