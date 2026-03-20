/** 
 * For Clean Architecture, we can use AsyncLocalStorage to 
 * store context information for each request. 
 * This allows us to access the context throughout the 
 * application without passing it explicitly 
 * through function parameters. 
 **/   

//Clean Tenant Handling

import { AsyncLocalStorage } from "node:async_hooks";

type ContextType = {
  tenantId?: string;
  user?: any;
};

export const asyncContext = new AsyncLocalStorage<ContextType>();

export const contextMiddleware = (req: any, res: any, next: any) => {
    const context = { tenantId: req.tenantId, user: req.user }; // Create a context object for the current request
    // You can set any context values here, for example:
    // context.set('tenantId', req.headers['x-tenant-id']);
    
    asyncContext.run(context, () => {
        next();
    });
}