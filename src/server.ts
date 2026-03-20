import app from "./../app"
import { connectDB } from "../src/config/db";
import { env } from "../src/config/env";

const start = async () => {
  await connectDB();

  app.listen(env.port, () => {
      console.log(`Server running on ${env.port}`);
  });
};

start();