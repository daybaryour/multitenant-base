import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';

export class AuthController {
  	constructor(private authService: AuthService) {}

	// =============================
	// SIGNUP
	// =============================
	signup = async (req: Request, res: Response,next: NextFunction) => {
		try {
			const { email, password, tenantId } = req.body;

			const tokens = await this.authService.signup(
				email,
				password,
				tenantId
			);

			res.status(201).json({
				success: true,
				data: tokens
			});
		} catch (error) {
			next(error);
		}
  	};

	// =============================
	// LOGIN
	// =============================
  	login = async ( req: Request, res: Response, next: NextFunction) => {
		try {
			const { email, password } = req.body;

			const tokens = await this.authService.login(
				email,
				password
			);

			res.status(200).json({
				success: true,
				data: tokens
			});
		} catch (error) {
			next(error);
		}
  	};

	// =============================
	// REFRESH TOKEN
	// =============================
	refresh = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const { refreshToken } = req.body;

			if (!refreshToken) {
				return res.status(400).json({
				success: false,
				message: 'Refresh token required'
				});
			}

			const tokens = await this.authService.refresh(refreshToken);

			res.status(200).json({
				success: true,
				data: tokens
			});
    	} catch (error) {
      		next(error);
    	}
  	};

	// =============================
	// LOGOUT
	// =============================
  	logout = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const userId = req.user?.userId;

			if (!userId) {
				return res.status(401).json({
					success: false,
					message: 'Unauthorized'
				});
			}

			await this.authService.logout(userId);

			res.status(200).json({
				success: true,
				message: 'Logged out successfully'
			});
		} catch (error) {
			next(error);
		}
  	};
}