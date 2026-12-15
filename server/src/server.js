import { createServer } from "node:http";
import app from "./app.js";
import { port } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { seedAdmin } from "../scripts/seedAdmin.js";
import { startSockets } from "./sockets/index.js";

try {
  await connectDB();
  await seedAdmin();

  const server = createServer(app);
  app.locals.io = startSockets(server);

  server.listen(port, () => console.log("Server running on port " + port));
} catch (error) {
  console.error(error.name, "Check MongoDB and the MONGO_URI in server/.env.");
  process.exit(1);
}
