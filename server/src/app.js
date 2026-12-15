import express from "express";
import cors from "cors";
import { clientUrl } from "./config/env.js";
import routes from "./routes/index.js";
import { handleError } from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors({ origin: clientUrl }));
app.use(express.json({ limit: "32kb" }));
app.use((req, res, next) => {
  if (["POST", "PATCH"].includes(req.method) && (!req.body || Array.isArray(req.body))) {
    return res.status(400).json({ message: "Send a JSON object." });
  }
  next();
});

app.use("/api/v1", routes);
app.use((req, res) => res.status(404).json({ message: "Route unavailable." }));
app.use(handleError);

export default app;
