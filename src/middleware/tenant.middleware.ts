import { Request, Response, NextFunction } from 'express';

export const tenantMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const tenantId =
    (req.headers['x-tenant-id'] as string) ||
    req.user?.tenantId;

  if (!tenantId) {
    return res.status(400).send('Tenant missing');
  }

  req.tenantId = tenantId;
  next();
};