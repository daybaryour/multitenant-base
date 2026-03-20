export interface JwtPayload {
  userId: string;
  tenantId: string;
  role?: string;
}