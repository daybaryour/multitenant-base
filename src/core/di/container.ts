import { AuthService } from '../../modules/auth/auth.service';
import { AuthController } from '../../modules/auth/auth.controller';

// External dependencies
import { redis } from '../../config/redis';

const authService = new AuthService(redis);

const authController = new AuthController(authService);

export const container = {
  authService,
  authController
};