import express from "express";

import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import routes from "./src/routes";


import { authMiddleware } from "./src/middleware/auth.middleware";
import { tenantMiddleware } from "./src/middleware/tenant.middleware";
import { contextMiddleware } from "./src/middleware/context.middleware";
// import { errorMiddleware }
// import { tenantRateLimiter }

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));

//body parser
app.use(express.json());

// app.use(tenantRateLimiter);

app.use(authMiddleware, tenantMiddleware, contextMiddleware);
app.use("/api", routes);


// app.use(errorMiddleware);

export default app;