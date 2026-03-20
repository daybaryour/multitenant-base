import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";

const router = Router();

router.use("/auth", authRoutes);

export default router;


// import express from "express";
// import { User } from "../database/models/user.model";
// import { BaseRepository } from "../core/base.repository";

// const router = express.Router();
// const repo = new BaseRepository(User);

// router.get("/users", async (req, res) => {
//     const users = await repo.find();
//     res.json(users);
// });

// router.post('/users', async (req, res) => {
//   const user = await repo.create(req.body);
//   res.json(user);
// });

// export default router;

