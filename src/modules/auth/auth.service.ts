import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Redis } from 'ioredis';
import { v4 as uuid } from "uuid";
import { env } from "../../config/env";
import { User } from "../../database/models/user.model";

interface TokenPayload {
  userId: string;
  tenantId: string;
}

interface RefreshPayload extends TokenPayload {
  tokenId: string;
}


const ACCESS_EXP = '15m';
const REFRESH_EXP = '7d';
const REFRESH_PREFIX = 'refresh:';


export class AuthService {
	constructor(private redis: Redis) {}
  	async signup(email: string, password: string, tenantId: string) {
		const existing = await User.findOne({ email, tenantId });
		if (existing) {
			throw new Error('User already exists');
		}
    	const hashedPassword = await bcrypt.hash(password, 10);

		const user = await User.create({
			email,
			password: hashedPassword,
			tenantId
		});

    	return this.generateAndStoreTokens(user.id, tenantId);
	}

  	async login(email: string, password: string) {
    	const user = await User.findOne({ email });

    	if (!user) throw new Error('User not found');

    	const match = await bcrypt.compare(password, user.password);
    	if (!match) throw new Error('Invalid credentials');

    	return this.generateAndStoreTokens(user.id, user.tenantId);
  	}

	private generateTokens(userId: string, tenantId: string) {
		const accessToken = jwt.sign({ userId, tenantId }, env.jwtSecret,{ expiresIn: ACCESS_EXP });

		const refreshToken = jwt.sign(
			{ userId, tenantId, tokenId: uuid() },
			env.jwtSecret,
			{ expiresIn: REFRESH_EXP }
		);

		return { accessToken, refreshToken };
	}

	private async storeRefreshToken(userId: string, token: string) {
		const key = `${REFRESH_PREFIX}${userId}`;

		await this.redis.set(key, token, 'EX', REFRESH_EXP);
	}

	private async validateStoredToken(userId: string, token: string) {
		const key = `${REFRESH_PREFIX}${userId}`;
		const stored = await this.redis.get(key);

		return stored === token;
	}

	// =============================
	// GENERATE + STORE
	// =============================
	private async generateAndStoreTokens(userId: string, tenantId: string) {
		const tokens = this.generateTokens(userId, tenantId);

		await this.storeRefreshToken(userId, tokens.refreshToken);

		return tokens;
	}


    async refresh(refreshToken: string) {
        let payload: RefreshPayload;

		try {
			payload = jwt.verify(refreshToken, env.jwtSecret) as RefreshPayload;
		} catch {
			throw new Error('Invalid refresh token');
		}

		const isValid = await this.validateStoredToken(payload.userId, refreshToken);

		if (!isValid) {
			throw new Error('Refresh token reused or invalid');
		}

		// ROTATE TOKEN (important security step)
		const newTokens = await this.generateAndStoreTokens(
			payload.userId,
			payload.tenantId
		);

		return newTokens;
    }

	async logout(userId: string) {
		const key = `${REFRESH_PREFIX}${userId}`;
		await this.redis.del(key);
	}
};
